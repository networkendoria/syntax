importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
    let pyodide = null, pending = new Map(), inputCounter = 0;
    self.sendInput = promptText => new Promise(resolve => {
      const id = ++inputCounter; pending.set(id, resolve);
      self.postMessage({ type:"input", id, prompt:String(promptText || "") });
    });
    async function boot() {
      pyodide = await loadPyodide({ indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/" });
      pyodide.setStdout({ batched:text => self.postMessage({type:"stdout",text}) });
      pyodide.setStderr({ batched:text => self.postMessage({type:"stderr",text}) });
      pyodide.registerJsModule("syntax_host",{send_input:self.sendInput});
      await pyodide.runPythonAsync("import ast, os, sys\nfrom js import syntax_host\nasync def _syntax_input(prompt=''):\n    if prompt: print(prompt, end='')\n    return str(await syntax_host.send_input(prompt))\nclass _SyntaxInputTransformer(ast.NodeTransformer):\n    def visit_Call(self, node):\n        self.generic_visit(node)\n        if isinstance(node.func, ast.Name) and node.func.id == 'input':\n            return ast.copy_location(ast.Await(ast.Call(ast.Name('_syntax_input', ast.Load()), node.args, node.keywords)), node)\n        return node\nasync def _syntax_run(source, filename):\n    tree = _SyntaxInputTransformer().visit(ast.parse(source, filename=filename))\n    ast.fix_missing_locations(tree)\n    code = compile(tree, filename, 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n    namespace = {'__name__': '__main__', '__file__': os.path.abspath(filename), '_syntax_input': _syntax_input}\n    result = eval(code, namespace)\n    if result is not None: await result");
      self.postMessage({type:"ready",python:pyodide.runPython("import sys; sys.version.split()[0]")});
    }
    self.onmessage = async event => {
      const data=event.data||{};
      if(data.type==="stdin"){const resolve=pending.get(data.id);if(resolve){pending.delete(data.id);resolve(data.value);}return;}
      if(data.type==="init"){try{await boot();}catch(error){self.postMessage({type:"fatal",message:error.message||String(error)});}return;}
      if(data.type==="run"&&pyodide){
        try{
          await pyodide.runPythonAsync("import shutil\nshutil.rmtree('/home/pyodide/syntax_project', ignore_errors=True)");
          pyodide.FS.mkdirTree("/home/pyodide/syntax_project");
          for(const [path,content] of Object.entries(data.files||{})){
            const clean=path.replace(/^\/+/, "");if(!clean||clean.includes(".."))continue;
            const full="/home/pyodide/syntax_project/"+clean;
            pyodide.FS.mkdirTree(full.split("/").slice(0,-1).join("/"));pyodide.FS.writeFile(full,content);
          }
          pyodide.globals.set("__syntax_filename",data.filename||"main.py");
          await pyodide.runPythonAsync("os.chdir('/home/pyodide/syntax_project')\nif os.getcwd() not in sys.path: sys.path.insert(0, os.getcwd())\nimport importlib\nimportlib.invalidate_caches()\n# Önceki çalıştırmadan bellekte kalan proje modüllerini temizle.\nfor _name, _module in list(sys.modules.items()):\n    _file = getattr(_module, '__file__', None)\n    if _file and _file.startswith('/home/pyodide/syntax_project/'):\n        del sys.modules[_name]\nsource = open(__syntax_filename, encoding='utf-8').read()");
          await pyodide.loadPackagesFromImports(pyodide.globals.get("source"));
          await pyodide.runPythonAsync("await _syntax_run(source, __syntax_filename)");
          self.postMessage({type:"done",code:0});
        }catch(error){self.postMessage({type:"python-error",message:error.message||String(error)});self.postMessage({type:"done",code:1});}
      }
      if(data.type==="install"&&pyodide){
        try{await pyodide.loadPackage("micropip");pyodide.globals.set("__syntax_package",data.package);await pyodide.runPythonAsync("import micropip\nawait micropip.install(__syntax_package)");self.postMessage({type:"install-done",package:data.package});}
        catch(error){self.postMessage({type:"install-error",message:error.message||String(error)});}
      }
    };
