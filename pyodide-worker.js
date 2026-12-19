importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");

const PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

// Python tarafındaki köprü. input() çağrıları await'e çevrilir; input() kullanan
// fonksiyonlar da async'e çevrilip çağrı yerlerinde await edilir. Böylece input()
// fonksiyon içinde de çalışır. Metin String.raw ile yazılır, kaçış karakteri yok.
const PYTHON_BOOTSTRAP = String.raw`
import ast
import os
import sys

import syntax_host


async def _syntax_input(prompt=''):
    # Soru metnini konsola arayüz yazar; Python tarafı yalnızca cevabı bekler.
    return str(await syntax_host.send_input(str(prompt)))


def _call_name(node):
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Attribute):
        return node.attr
    return None


def _uses_browser_input(node, async_names):
    for child in ast.walk(node):
        if isinstance(child, ast.Call):
            name = _call_name(child.func)
            if name == 'input' or name in async_names:
                return True
    return False


def _async_function_names(tree):
    names = set()
    functions = [node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
    changed = True
    while changed:
        changed = False
        for function in functions:
            if function.name in names or function.name in ('__init__', '__new__'):
                continue
            if _uses_browser_input(function, names):
                names.add(function.name)
                changed = True
    return names


class _InputAwaitTransformer(ast.NodeTransformer):
    def __init__(self, async_names):
        self.async_names = async_names

    def visit_Call(self, node):
        self.generic_visit(node)
        name = _call_name(node.func)
        if name == 'input':
            call = ast.Call(ast.Name('_syntax_input', ast.Load()), node.args, node.keywords)
            return ast.copy_location(ast.Await(call), node)
        if name in self.async_names:
            return ast.copy_location(ast.Await(node), node)
        return node


class _AsyncFunctionTransformer(ast.NodeTransformer):
    def __init__(self, async_names):
        self.async_names = async_names

    def visit_FunctionDef(self, node):
        self.generic_visit(node)
        if node.name not in self.async_names:
            return node
        converted = ast.AsyncFunctionDef(
            name=node.name,
            args=node.args,
            body=node.body,
            decorator_list=node.decorator_list,
            returns=node.returns,
            type_comment=getattr(node, 'type_comment', None),
            type_params=getattr(node, 'type_params', []),
        )
        return ast.copy_location(converted, node)


async def _syntax_run(source, filename):
    tree = ast.parse(source, filename=filename)
    async_names = _async_function_names(tree)
    tree = _InputAwaitTransformer(async_names).visit(tree)
    tree = _AsyncFunctionTransformer(async_names).visit(tree)
    ast.fix_missing_locations(tree)
    code = compile(tree, filename, 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    namespace = {
        '__name__': '__main__',
        '__file__': os.path.abspath(filename),
        '_syntax_input': _syntax_input,
    }
    result = eval(code, namespace)
    if result is not None:
        await result
`;

let pyodide = null, pending = new Map(), inputCounter = 0;

function sendInput(promptText) {
  return new Promise(resolve => {
    const id = ++inputCounter;
    const prompt = String(promptText || "");
    pending.set(id, resolve);
    // Soru metnini konsola yaz; Python tarafı yalnızca cevabı bekler.
    if (prompt) self.postMessage({ type: "stdout", text: prompt });
    self.postMessage({ type: "input", id, prompt });
  });
}

const PYTHON_SETUP = String.raw`
import os
import sys

os.chdir('/home/pyodide/syntax_project')
if os.getcwd() not in sys.path:
    sys.path.insert(0, os.getcwd())

import importlib
importlib.invalidate_caches()

# Önceki çalıştırmadan bellekte kalan proje modüllerini temizle.
for _name, _module in list(sys.modules.items()):
    _file = getattr(_module, '__file__', None)
    if _file and _file.startswith('/home/pyodide/syntax_project/'):
        del sys.modules[_name]
`;

async function boot() {
  pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX });
  pyodide.setStdout({ batched: text => self.postMessage({ type: "stdout", text }) });
  pyodide.setStderr({ batched: text => self.postMessage({ type: "stderr", text }) });
  pyodide.registerJsModule("syntax_host", { send_input: sendInput });
  await pyodide.runPythonAsync(PYTHON_BOOTSTRAP);
  self.postMessage({ type: "ready", python: pyodide.runPython("import sys; sys.version.split()[0]") });
}

async function runScript(data) {
  await pyodide.runPythonAsync("import shutil\nshutil.rmtree('/home/pyodide/syntax_project', ignore_errors=True)");
  pyodide.FS.mkdirTree("/home/pyodide/syntax_project");
  for (const [path, content] of Object.entries(data.files || {})) {
    const clean = path.replace(/^\/+/, "");
    if (!clean || clean.includes("..")) continue;
    const full = "/home/pyodide/syntax_project/" + clean;
    const parts = full.split("/").slice(0, -1).join("/");
    if (parts) pyodide.FS.mkdirTree(parts);
    pyodide.FS.writeFile(full, content);
  }
  const filename = data.filename || "main.py";
  await pyodide.runPythonAsync(PYTHON_SETUP);
  pyodide.globals.set("__syntax_filename", filename);
  const source = String((data.files || {})[filename] ?? "");
  await pyodide.loadPackagesFromImports(source);
  pyodide.globals.set("__syntax_source", source);
  await pyodide.runPythonAsync("await _syntax_run(__syntax_source, __syntax_filename)");
}

self.onmessage = async event => {
  const data = event.data || {};
  if (data.type === "stdin") {
    const resolve = pending.get(data.id);
    if (resolve) { pending.delete(data.id); resolve(data.value); }
    return;
  }
  if (data.type === "init") {
    try { await boot(); }
    catch (error) { self.postMessage({ type: "fatal", message: error.message || String(error) }); }
    return;
  }
  if (data.type === "run" && pyodide) {
    pending.clear();
    try {
      await runScript(data);
      self.postMessage({ type: "done", code: 0 });
    } catch (error) {
      self.postMessage({ type: "python-error", message: error.message || String(error) });
      self.postMessage({ type: "done", code: 1 });
    }
  }
  if (data.type === "install" && pyodide) {
    try {
      await pyodide.loadPackage("micropip");
      pyodide.globals.set("__syntax_package", data.package);
      await pyodide.runPythonAsync("import micropip\nawait micropip.install(__syntax_package)");
      self.postMessage({ type: "install-done", package: data.package });
    } catch (error) {
      self.postMessage({ type: "install-error", message: error.message || String(error) });
    }
  }
};
