# SYNTAX

SYNTAX is a Turkish, mobile-friendly coding-learning website with a project-based Python workspace.

## Python workspace

- CPython compiled to WebAssembly through Pyodide, loaded on first run in a dedicated Web Worker.
- CodeMirror Python editor with syntax highlighting, line numbers, indentation and bracket completion.
- Separate terminal output and interactive `input()` prompt for script input calls.
- Multiple projects and files, with local browser storage.
- Create, rename, delete and switch project files.
- Download a complete project as ZIP and import a ZIP project.
- Install compatible PyPI packages through `micropip`; common Pyodide-supported imports are loaded automatically.
- Stop a running Python worker and restart it on the next run.
- Files in the active project are mounted into the Pyodide virtual filesystem before execution.

## Runtime architecture and limits

GitHub Pages serves static files; it does not run a server-side Python process. SYNTAX therefore downloads the Pyodide CPython/WebAssembly runtime into the browser and executes code locally in a Web Worker. This is actual CPython-based Python execution, not a JavaScript output simulator, but it is not a full desktop installation of Python or PyCharm. Some native operating-system features, packages requiring unsupported native extensions, sockets, threading and multiprocessing are unavailable or restricted by WebAssembly/browser limits.

The first run needs an internet connection to download the runtime. The editor, ZIP tools and runtime are also loaded from pinned CDN versions. Project files are saved in the current browser's local storage; clearing browser data or changing browsers does not sync them. Export ZIP files to keep backups.

The interactive `input()` flow works for top-level script calls and for calls inside user-defined functions: a function that uses `input()` runs as a coroutine, and its call sites are awaited automatically. This is not a complete terminal/PTY implementation. Some advanced patterns (`__init__`, lambdas, generators that use `input()`) are not supported by the asynchronous browser input bridge.

## Learning areas

- Python beginner lessons and XP progress.
- Unlimited study sessions with topic review and quizzes.
- School topics derived from the PDFs provided for the project.


## Install as an app

The site includes a web app manifest, an application icon and a service worker. On supported browsers, use the **SYNTAX'i yükle** control when it appears. On iPhone/iPad, use the browser's Share menu and choose **Add to Home Screen**.

The service worker caches the app shell after the first successful online visit. This is not a complete offline IDE: CodeMirror, JSZip and the Pyodide runtime are delivered by external CDNs, so their first load and Python startup still require an internet connection. The browser can keep the cached site shell available offline, but offline Python execution is not guaranteed.

## Navigation

Main sections are addressable with URL hashes such as `#learn`, `#practice`, `#school` and `#achievements`. Browser back/forward navigation is supported.

## Run locally

Serve this folder over HTTP (for example, with any static web server) or publish it through GitHub Pages. Opening as a `file://` URL may prevent browser workers and runtime loading from working correctly.

## Files

- `index.html` — application layout
- `styles.css` — responsive UI
- `app.js` — page navigation, lesson flow and screen rendering
- `lessons.js` — Python lessons with a question bank (8 questions per lesson, 4 drawn at random each visit)
- `progress.js` — XP, levels, daily streak, daily goal (5 correct answers) and badges
- `school.js` — school lessons page and study mode (10-question rounds)
- `audio.js` — sound effects and background music
- `workspace.js` — Python IDE, project/file management, Web Worker runtime and ZIP import/export
- `school-data.js` — school lesson data
- `manifest.json` — installable web app metadata
- `sw.js` — offline app-shell cache
- `assets/syntax-icon.svg` — application icon

## Hosting note

For a server-managed, native Python service with full operating-system access, a separate Python backend must be deployed on a Python-capable host and connected to this frontend through an API. GitHub Pages alone cannot provide that backend.
