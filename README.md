<p align="center">
  <img src="https://raw.githubusercontent.com/uranest/core/main/assets/logo.png" width="110" alt="Ura">
</p>

<h1 align="center">Lantern</h1>

<p align="center">
  Private local chat with guest mode and saved history.<br>
  UraJS on the page, Ura on the server, <code>@/ai</code> for replies.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ura-0.0.1-2F74E8" alt="ura 0.0.1">
  <img src="https://img.shields.io/badge/frontend-UraJS-555" alt="UraJS">
  <img src="https://img.shields.io/badge/llm-Ollama-555" alt="Ollama">
  <img src="https://img.shields.io/badge/db-MongoDB-555" alt="MongoDB">
</p>

![Lantern landing page](assets/home.jpg)

```
  frontend/   UraJS landing and chat
     │  HTTP
     ▼
  backend/    settings, modules, shared
     │
     ▼
  database/   schema, MongoDB collections
```

## Run

From this folder:

```
ura install
make test
make run
```

`make run` serves `http://127.0.0.1:8092`. The build starts MongoDB on `127.0.0.1:27017` when nothing listens there.

At boot the app looks for Ollama on `127.0.0.1:11435`. When nothing answers there, it starts `ollama/ollama:0.5.7` in Docker as `lantern-ai` and pulls `qwen2.5:3b`.

## Pages

| Path | Role |
|---|---|
| `/` | landing |
| `/login` | sign in |
| `/signup` | create an account |
| `/chat` | guest chat, or saved chats after sign in |
| `/shelf` | saved chats: open or delete |
| `/account` | your email and sign out |
| `/docs` | API routes with input and output |

![A guest chat with a reply from the local model](assets/chat.jpg)

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port, MongoDB name, Ollama host, port, model and Docker image |
| `backend/modules/` | auth, brain, chats, volume, lamp, note, mark, tag, stats, health |
| `backend/shared/` | placeholder: request body and static UI come from `@/http` |
| `database/` | users, sessions, chats, messages, volumes, lamps, notes, marks, tags |
| `frontend/src/` | UraJS pages and layout |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, mongo, run, test, reset, clean |

## Built with

| Tool | Used for |
|---|---|
| [Ura](https://github.com/uranest/ura) | the compiler |
| [cstd](https://github.com/uranest/cstd) | C standard library bindings |
| [core](https://github.com/uranest/core) | Ura standard library: Array, String, io, sockets, time |
| [http](https://github.com/uranest/http) | HTTP/1.1 server with Express-style routing |
| [sqlite](https://github.com/uranest/sqlite) | the SQLite driver `db` links; Lantern stores no data in SQLite |
| [db](https://github.com/uranest/db) | `Db::Migrate`, which runs the MongoDB index and seed steps |
| [json](https://github.com/uranest/json) | JSON parse, build and encode |
| [orm](https://github.com/uranest/orm) | `Orm::DTO`, the base of the JSON models |
| [test](https://github.com/uranest/test) | checks for the test suite |
| [mongo](https://github.com/uranest/mongo) | MongoDB bindings over libmongoc |
| [ai](https://github.com/uranest/ai) | chat replies through Ollama |
| [docker](https://github.com/uranest/docker) | Docker Engine API: images and containers |
| [UraJS](https://github.com/uranest/ura-js) | the frontend framework, written in TypeScript |
| [Node.js](https://github.com/nodejs/node) | runs the frontend build (`npm install`, `npm run build`) |
| [TypeScript](https://github.com/microsoft/TypeScript) | compiles the `.tsx` pages |
| [linkedom](https://github.com/WebReflection/linkedom) | prerenders the pages at build time |
| [Ollama](https://github.com/ollama/ollama) | runs the language model |
| [MongoDB](https://github.com/mongodb/mongo) | stores users and chats |
| [MongoDB C driver](https://github.com/mongodb/mongo-c-driver) | libmongoc, the client under mongo |
| [Docker](https://github.com/moby/moby) | runs Ollama in a container |

More about Ura: [uranest.github.io/website](https://uranest.github.io/website)
