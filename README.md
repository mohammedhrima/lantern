<p align="center">
  <img src="https://raw.githubusercontent.com/uranest/core/main/assets/logo.png" width="110" alt="Ura">
</p>

<h1 align="center">Lantern</h1>

<p align="center">
  Private local chat with guest mode and saved history.<br>
  UraJS on the page, Ura on the server, `@/ai` for replies.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ura-0.0.1-2F74E8" alt="ura 0.0.1">
  <img src="https://img.shields.io/badge/frontend-UraJS-555" alt="UraJS">
  <img src="https://img.shields.io/badge/llm-Ollama-555" alt="Ollama">
  <img src="https://img.shields.io/badge/db-MongoDB-555" alt="MongoDB">
</p>

```
  frontend/   UraJS landing and chat
     │  HTTP
     ▼
  backend/    settings, modules, native vault
     │
     ▼
  database/   schema, MongoDB collections
```

## Run

From this folder:

```
make test
make run
```

`make run` serves `http://127.0.0.1:8092`. Ollama should already be listening on `127.0.0.1:11434`. The first `make` starts MongoDB on `127.0.0.1:27017`.

## Pages

| Path | Role |
|---|---|
| `/` | landing |
| `/login` | sign in or create an account |
| `/chat` | guest chat, or saved chats after sign in |
| `/docs` | API routes with input and output |

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port, MongoDB name, Ollama host |
| `backend/modules/` | auth, chats, volumes, lamps, notes, marks, tags, stats, health |
| `backend/native/` | libmongoc C ABI |
| `backend/shared/` | request body, static UI |
| `database/` | users, sessions, chats, messages, volumes, lamps, notes, marks, tags |
| `frontend/src/` | UraJS pages and layout |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, run, reset |

## Stack

- [Ura](https://github.com/uranest/ura)
- [UraJS](https://github.com/uranest/ura-js)
- Ollama
- MongoDB C driver (`libmongoc`)
- [uranest/ai](https://github.com/uranest/ai)
- [uranest/http](https://github.com/uranest/http)
- [uranest/json](https://github.com/uranest/json)
- [uranest.github.io/website](https://uranest.github.io/website)
- [github.com/uranest](https://github.com/uranest)
