/* SYNTAX Workspace: real CPython in a browser worker, local projects and ZIP export. */
(() => {
  "use strict";
  const STORAGE_KEY = "syntax.workspace.v1";
  const DEFAULT_CODE = '# SYNTAX ile ilk Python programın\nisim = "Dünya"\nprint("Merhaba, " + isim)\n';
  let projects = [], activeProjectId = null, activeFile = "main.py", editor = null;
  let worker = null, workerReady = false, running = false, pendingWorkerStart = null;
  let cancelPendingWorkerStart = null, runRequestId = 0;
  const $ = id => document.getElementById(id);
  const safeName = name => String(name || "").trim().replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, "-").slice(0, 48);
  function makeProject(name) {
    return { id:"p-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7), name:name||"Yeni Proje", updatedAt:Date.now(), files:{"main.py":DEFAULT_CODE,"README.md":"# "+(name||"Yeni Proje")+"\n\nPython projem.\n","requirements.txt":"# Gerekli Python paketlerini buraya yaz.\n"} };
  }
  function activeProject(){return projects.find(p=>p.id===activeProjectId)||projects[0];}
  function saveProjects(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify({projects,activeProjectId}));$("fileSavedState").textContent="Kaydedildi";}catch(e){$("fileSavedState").textContent="Depolama dolu";}}
  function loadProjects(){
    try{
      const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");
      if(saved&&Array.isArray(saved.projects)){
        projects=saved.projects.filter(p=>p&&typeof p.id==="string"&&p.files&&typeof p.files==="object"&&!Array.isArray(p.files));
        projects.forEach(p=>{
          p.name=safeName(p.name)||"Python Projesi";
          if(!Object.keys(p.files).length)p.files["main.py"]=DEFAULT_CODE;
        });
        activeProjectId=projects.some(p=>p.id===saved.activeProjectId)?saved.activeProjectId:(projects[0]&&projects[0].id);
      }
    }catch(e){}
    if(!projects.length){
      const p=makeProject("İlk Projem");
      projects=[p];
      activeProjectId=p.id;
      saveProjects();
    }
  }
  function consoleWrite(text,kind="normal"){
    const output=$("codeOutput"),welcome=output.querySelector(".console-welcome");if(welcome)welcome.remove();
    const line=document.createElement("div");line.className="console-line "+kind;line.textContent=String(text);output.appendChild(line);output.scrollTop=output.scrollHeight;
  }
  function consoleClear(){$("codeOutput").innerHTML='<div class="console-welcome">Konsol temizlendi. Yeni çalıştırma bekleniyor.</div>';}
  function renderProjectSelector(){
    const select=$("projectSelect");select.innerHTML="";
    projects.forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.name;o.selected=p.id===activeProjectId;select.appendChild(o);});
    $("activeProjectName").textContent=activeProject().name;
  }
  function renderFiles(){
    const p=activeProject(),list=$("projectFileList");list.innerHTML="";
    Object.keys(p.files).sort((a,b)=>a==="main.py"?-1:b==="main.py"?1:a.localeCompare(b)).forEach(file=>{
      const button=document.createElement("button");button.className="project-file"+(file===activeFile?" active":"");button.type="button";
      button.innerHTML='<span class="file-type">'+(file.endsWith(".py")?"Py":file.endsWith(".md")?"Md":"·")+'</span><span class="project-file-name"></span>';
      button.querySelector(".project-file-name").textContent=file;button.addEventListener("click",()=>openFile(file));list.appendChild(button);
    });
    $("activeProjectName").textContent=p.name;$("openFileName").textContent=activeFile;
  }
  function syncEditorToProject(){const p=activeProject();p.files[activeFile]=editor?editor.getValue():$("codeEditor").value;p.updatedAt=Date.now();saveProjects();}
  function openFile(file){
    syncEditorToProject();const p=activeProject();if(!(file in p.files))return;activeFile=file;
    if(editor)editor.setValue(p.files[file]);else $("codeEditor").value=p.files[file];
    $("openFileName").textContent=file;renderFiles();$("fileSavedState").textContent="Kaydedildi";if(editor)editor.refresh();
  }
  function initializeEditor(){
    if(editor)return;
    if(window.CodeMirror){
      editor=CodeMirror.fromTextArea($("codeEditor"),{mode:"python",lineNumbers:true,indentUnit:4,tabSize:4,indentWithTabs:false,autoCloseBrackets:true,matchBrackets:true,lineWrapping:false,viewportMargin:Infinity,extraKeys:{"Ctrl-Enter":runPython,"Cmd-Enter":runPython}});
      editor.setSize("100%","min(56vh, 540px)");
      editor.on("change",()=>{$("fileSavedState").textContent="Kaydediliyor…";clearTimeout(editor._saveTimer);editor._saveTimer=setTimeout(syncEditorToProject,250);});
    }else{
      $("pythonStatus").textContent="Basit editör modu";
      $("codeEditor").addEventListener("input",()=>{$("fileSavedState").textContent="Kaydediliyor…";clearTimeout($("codeEditor")._saveTimer);$("codeEditor")._saveTimer=setTimeout(syncEditorToProject,250);});
    }
    openFile(activeFile);
    // Sayfa gizliyken ölçülen satırlar yazı tipi yüklenince kayabilir; yeniden ölç.
    if(editor){
      const tazele=()=>{try{editor.refresh();}catch(hata){}};
      setTimeout(tazele,60);
      setTimeout(tazele,400);
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(tazele);
      if(window.ResizeObserver)new ResizeObserver(tazele).observe($("workspaceEditorbar").parentNode);
      window.addEventListener("resize",tazele);
    }
  }
  function switchProject(id){
    syncEditorToProject();activeProjectId=id;activeFile=activeProject().files["main.py"]!==undefined?"main.py":Object.keys(activeProject().files)[0];
    renderProjectSelector();renderFiles();if(editor)editor.setValue(activeProject().files[activeFile]||"");else $("codeEditor").value=activeProject().files[activeFile]||"";saveProjects();
  }
  function newProject(){
    const raw=prompt("Yeni projenin adı:","Python Projem");if(raw===null)return;const name=safeName(raw);
    if(!name){alert("Geçerli bir proje adı yaz.");return;}const p=makeProject(name);projects.push(p);switchProject(p.id);
  }
  function addFile(){
    const raw=prompt("Dosya adı (ör. yardimci.py veya notlar.md):","yardimci.py");if(raw===null)return;
    const name=raw.trim().replace(/^\/+/,"");if(!name||name.includes("..")||name.includes("\\")||name.startsWith(".")){alert("Dosya adı geçersiz.");return;}
    const p=activeProject();if(p.files[name]!==undefined){alert("Bu dosya zaten var.");return;}
    p.files[name]=name.endsWith(".py")?"# "+name+"\n\n":"";saveProjects();renderFiles();openFile(name);
  }
  function renameFile(){
    if(activeFile==="main.py"){alert("main.py giriş dosyasını yeniden adlandırma; yeni bir Python dosyası oluştur.");return;}
    const raw=prompt("Yeni dosya adı:",activeFile);if(raw===null)return;const name=raw.trim(),p=activeProject();
    if(!name||name.includes("/")||name.includes("\\")||name.includes("..")||p.files[name]!==undefined){alert("Dosya adı geçersiz veya zaten kullanılıyor.");return;}
    p.files[name]=p.files[activeFile];delete p.files[activeFile];activeFile=name;saveProjects();renderFiles();openFile(name);
  }
  function deleteFile(){
    const p=activeProject();
    if(activeFile==="main.py"){alert("main.py giriş dosyası silinemez.");return;}
    if(!confirm(activeFile+" dosyasını silmek istiyor musun?"))return;
    // Silinen dosyanın editörde kalan içeriğinin main.py üzerine yazılmasını önle.
    delete p.files[activeFile];
    activeFile="main.py";
    const mainCode=p.files[activeFile]||DEFAULT_CODE;
    if(editor)editor.setValue(mainCode);else $("codeEditor").value=mainCode;
    $("openFileName").textContent=activeFile;
    renderFiles();
    saveProjects();
  }
  async function downloadProject(){
    if(!window.JSZip){alert("ZIP aracı yüklenemedi. Sayfayı internet bağlantısıyla yenile.");return;}
    syncEditorToProject();const p=activeProject(),zip=new JSZip();
    Object.entries(p.files).forEach(([path,value])=>{const clean=path.replace(/^\/+/,"");if(!clean.includes(".."))zip.file(p.name+"/"+clean,value);});
    zip.file(p.name+"/.syntax-project.json",JSON.stringify({name:p.name,createdWith:"SYNTAX"},null,2));
    const blob=await zip.generateAsync({type:"blob"}),url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download=p.name+".zip";link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);consoleWrite(p.name+".zip indirildi.","success");
  }
  async function importProject(event){
    const file=event.target.files&&event.target.files[0];if(!file)return;
    if(!window.JSZip){alert("ZIP aracı yüklenemedi.");return;}if(file.size>5*1024*1024){alert("En fazla 5 MB ZIP içe aktarılabilir.");event.target.value="";return;}
    try{
      const zip=await JSZip.loadAsync(file),files={},entries=Object.values(zip.files).filter(x=>!x.dir);if(entries.length>40)throw new Error("En fazla 40 dosya içe aktarılabilir.");
      const firstParts=entries.map(x=>x.name.split("/"));
      const commonRoot=firstParts.length&&firstParts.every(parts=>parts.length>1&&parts[0]===firstParts[0][0])?firstParts[0][0]:null;
      let extractedBytes=0;
      for(const entry of entries){
        const bits=entry.name.split("/"),path=commonRoot?bits.slice(1).join("/"):entry.name;
        if(!path||path.startsWith("/")||path.split("/").some(part=>!part||part==="."||part===".."||part.startsWith(".")))continue;
        if(!/\.(py|txt|md|json|csv|html|css|js|toml|ini|cfg)$/i.test(path))continue;
        if(path.length>240)throw new Error("ZIP içinde çok uzun bir dosya yolu var.");
        const declaredSize=Number(entry._data&&entry._data.uncompressedSize);
        if(Number.isFinite(declaredSize)&&declaredSize>5*1024*1024-extractedBytes)throw new Error("ZIP dosyalarının açılmış toplam boyutu 5 MB sınırını aşıyor.");
        const content=await entry.async("string");
        extractedBytes+=new TextEncoder().encode(content).length;
        if(extractedBytes>5*1024*1024)throw new Error("ZIP dosyalarının açılmış toplam boyutu 5 MB sınırını aşıyor.");
        files[path]=content;
      }
      if(!Object.keys(files).length)throw new Error("ZIP içinde desteklenen dosya yok.");
      if(!files["main.py"])files["main.py"]="# Proje giriş dosyası\n";
      const p={...makeProject(file.name.replace(/\.zip$/i,"")),files};projects.push(p);switchProject(p.id);consoleWrite(file.name+" içe aktarıldı.","success");
    }catch(e){alert("ZIP açılamadı: "+e.message);}finally{event.target.value="";}
  }


  function ensureWorker(){
    if(worker&&workerReady)return Promise.resolve();
    if(pendingWorkerStart)return pendingWorkerStart;
    $("pythonStatus").textContent="Python 3 indiriliyor…";
    $("workspaceRuntimeStatus").textContent="CPython motoru indiriliyor…";

    let localWorker=null,settled=false,rejectStart=null,startPromise=null,cancelStart=null,startupTimer=null;
    const failStart=(error)=>{
      if(settled)return;
      settled=true;
      if(startupTimer){clearTimeout(startupTimer);startupTimer=null;}
      if(localWorker){localWorker.terminate();}
      if(worker===localWorker){worker=null;workerReady=false;}
      if(cancelPendingWorkerStart===cancelStart)cancelPendingWorkerStart=null;
      if(rejectStart)rejectStart(error instanceof Error?error:new Error(String(error)));
    };
    cancelStart=()=>failStart(new Error("Python başlatma işlemi durduruldu."));

    startPromise=new Promise((resolve,reject)=>{
      rejectStart=reject;
      cancelPendingWorkerStart=cancelStart;
      try{
        localWorker=new Worker(new URL("./pyodide-worker.js",document.baseURI),{name:"syntax-python"});
        startupTimer=setTimeout(()=>failStart(new Error("Python motoru 90 saniyede yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.")),90000);
        worker=localWorker;
        localWorker.onmessage=event=>{
          if(worker!==localWorker)return;
          const d=event.data||{};
          if(d.type==="ready"){
            if(startupTimer){clearTimeout(startupTimer);startupTimer=null;}
            workerReady=true;
            $("pythonStatus").textContent="Python "+d.python+" hazır";
            $("pythonStatus").classList.add("python-ready");
            $("workspaceRuntimeStatus").textContent="Python "+d.python+" hazır";
            consoleWrite("Python "+d.python+" çalışma ortamı hazır.","success");
            if(!settled){
              settled=true;
              if(cancelPendingWorkerStart===cancelStart)cancelPendingWorkerStart=null;
              resolve();
            }
          }else if(d.type==="fatal"){
            $("pythonStatus").textContent="Python yüklenemedi";
            $("workspaceRuntimeStatus").textContent="Yükleme hatası";
            failStart(new Error(d.message||"Python çalışma ortamı başlatılamadı."));
          }else if(d.type==="stdout")consoleWrite(d.text);
          else if(d.type==="stderr")consoleWrite(d.text,"error");
          else if(d.type==="python-error")consoleWrite(d.message,"error");
          else if(d.type==="input"){
            $("consoleState").textContent="Girdi bekleniyor";
            $("consoleInput").placeholder=d.prompt||"Program girişini yaz…";
            $("consoleInput").focus();
            localWorker._waitingInputId=d.id;
          }else if(d.type==="done"){
            running=false;
            $("runCode").disabled=false;
            $("consoleState").textContent=d.code===0?"Tamamlandı":"Hata";
            $("consoleInput").placeholder="Program girişini buraya yaz...";
            consoleWrite("Process finished with exit code "+d.code,d.code===0?"success":"error");
            if(d.code===0)window.dispatchEvent(new CustomEvent("syntax:calistirildi"));
          }else if(d.type==="install-done"){
            consoleWrite("Paket kuruldu: "+d.package,"success");
            $("consoleState").textContent="Hazır";
          }else if(d.type==="install-error"){
            consoleWrite("Paket kurulamadı: "+d.message,"error");
            $("consoleState").textContent="Paket hatası";
          }
        };
        localWorker.onerror=event=>{
          if(worker!==localWorker)return;
          const message=event.message||"Python worker hatası";
          running=false;
          $("runCode").disabled=false;
          $("consoleState").textContent="Çalışma hatası";
          consoleWrite(message,"error");
          if(!settled){
            failStart(new Error(message));
          }else{
            if(startupTimer){clearTimeout(startupTimer);startupTimer=null;}
            localWorker.terminate();
            worker=null;
            workerReady=false;
          }
        };
        localWorker.postMessage({type:"init"});
      }catch(error){
        failStart(error);
      }
    }).finally(()=>{
      if(pendingWorkerStart===startPromise)pendingWorkerStart=null;
    });
    pendingWorkerStart=startPromise;
    return startPromise;
  }
  async function runPython(){
    if(running)return;
    if(!activeFile||!activeFile.toLowerCase().endsWith(".py")){alert("Çalıştırmak için bir .py dosyası aç.");return;}
    syncEditorToProject();
    const requestId=++runRequestId;
    const filename=activeFile;
    const files={...activeProject().files};
    consoleClear();
    running=true;
    $("runCode").disabled=true;
    $("consoleState").textContent="Python başlatılıyor…";
    consoleWrite(">>> "+filename,"command");
    try{
      await ensureWorker();
      if(requestId!==runRequestId||!worker||!workerReady)return;
      worker.postMessage({type:"run",filename,files});
    }catch(error){
      if(requestId!==runRequestId)return;
      running=false;
      $("runCode").disabled=false;
      $("consoleState").textContent="Yükleme hatası";
      consoleWrite(error.message,"error");
    }
  }
  function sendInput(){
    const value=$("consoleInput").value;$("consoleInput").value="";
    if(!worker||worker._waitingInputId===undefined){consoleWrite("Şu anda program giriş beklemiyor.","error");return;}
    const id=worker._waitingInputId;worker._waitingInputId=undefined;consoleWrite("› "+value,"command");worker.postMessage({type:"stdin",id,value});$("consoleState").textContent="Çalışıyor…";
  }
  async function installPackage(){
    const name=prompt("Pyodide ile uyumlu PyPI paket adı:","requests");if(!name)return;
    if(!/^[A-Za-z0-9_.-]+$/.test(name)){alert("Paket adı geçersiz.");return;}
    consoleWrite("Paket kuruluyor: "+name,"command");
    try{await ensureWorker();$("consoleState").textContent="Paket kuruluyor…";worker.postMessage({type:"install",package:name});}catch(e){consoleWrite(e.message,"error");}
  }
  function stopPython(){
    if(!worker&&!pendingWorkerStart)return;
    runRequestId++;
    if(cancelPendingWorkerStart)cancelPendingWorkerStart();
    if(worker)worker.terminate();
    worker=null;
    workerReady=false;
    running=false;
    $("runCode").disabled=false;
    $("consoleState").textContent="Durduruldu";
    $("pythonStatus").textContent="Yeniden başlatılacak";
    $("workspaceRuntimeStatus").textContent="Python motoru durduruldu.";
    $("consoleInput").placeholder="Program girişini buraya yaz...";
    consoleWrite("Python işlemi durduruldu. Sonraki çalıştırmada motor yeniden başlatılır.","error");
  }
  function resetCurrentFile(){
    if(!activeFile.endsWith(".py")){alert("Örnek kod yalnızca Python dosyalarına uygulanır.");return;}
    if(editor)editor.setValue(activeFile==="main.py"?DEFAULT_CODE:"# "+activeFile+"\n");else $("codeEditor").value=DEFAULT_CODE;
    syncEditorToProject();
  }
  function bindControls(){
    $("projectSelect").addEventListener("change",e=>switchProject(e.target.value));
    $("newProject").addEventListener("click",newProject);$("addProjectFile").addEventListener("click",addFile);
    $("renameProjectFile").addEventListener("click",renameFile);$("deleteProjectFile").addEventListener("click",deleteFile);
    $("downloadProject").addEventListener("click",downloadProject);$("importProject").addEventListener("change",importProject);
    $("runCode").addEventListener("click",runPython);$("sendConsoleInput").addEventListener("click",sendInput);
    $("consoleInput").addEventListener("keydown",e=>{if(e.key==="Enter")sendInput();});
    $("clearConsoleBottom").addEventListener("click",consoleClear);$("clearConsole").addEventListener("click",consoleClear);
    $("resetCode").addEventListener("click",resetCurrentFile);
    const buttons=$("workspaceEditorbar").querySelector(".ide-actions");
    const packageButton=document.createElement("button");packageButton.className="ide-quiet";packageButton.type="button";packageButton.textContent="Paket kur";packageButton.addEventListener("click",installPackage);buttons.insertBefore(packageButton,$("runCode"));
    const stop=document.createElement("button");stop.className="ide-quiet";stop.type="button";stop.textContent="Durdur";stop.addEventListener("click",stopPython);buttons.insertBefore(stop,$("runCode"));
  }
  function initWorkspace(){
    loadProjects();activeFile=activeProject().files["main.py"]!==undefined?"main.py":Object.keys(activeProject().files)[0];
    renderProjectSelector();renderFiles();$("codeEditor").value=activeProject().files[activeFile]||DEFAULT_CODE;bindControls();initializeEditor();
    $("workspaceRuntimeStatus").textContent="Python motoru ilk çalıştırmada indirilir.";
  }
  window.pythonEditoriniKur=initializeEditor;window.pythonKodunuCalistir=runPython;
  window.SYNTAXWorkspace={init:initWorkspace,run:runPython};initWorkspace();
})();