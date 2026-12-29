# Day 5: JavaScript Employee Dashboard

## Project Overview
Modern JavaScript practice and an employee dashboard backed by a small REST API.

## Problem Statement
Manage employee records in the browser and keep them saved on a server.

## Features
List, search, department filter, sort, details, add, edit, delete, validation and error messages.

## Technology Stack
HTML, CSS, JavaScript modules, Node.js 20+ standard library. No packages to install.

## Architecture
`app.js` (screen) → `api.js` (fetch) → `server.js` (REST API) → `data/employees.json`.
`logic.js` holds validation, search, filter and sort, and is shared by browser and server.

## Database Design
JSON records: `id`, `name`, `department`, `email`, `salary`.

## API Documentation
| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/employees | | 200 list | |
| GET | /api/employees/:id | | 200 | 404 |
| POST | /api/employees | name, department, email, salary | 201 | 400 |
| PUT | /api/employees/:id | all four fields | 200 | 400, 404 |
| DELETE | /api/employees/:id | | 204 | 404 |

## Installation
Install Node.js, then check with `node --version`.

## Environment Variables
`PORT` (default 3000), `DATA_FILE` (default `employee-dashboard/data/employees.json`).

## How to Run
From `day-05/`:

    npm start            # then open http://localhost:3000
    npm test
    npm run concepts

Open the page through the server. Double-clicking `index.html` will not work.

## Screenshots
![Dashboard](employee-dashboard/screenshot.png)

## Key Concepts
- **Closure:** a function that remembers variables from where it was created (`makeCounter`).
- **Hoisting:** function declarations are usable early; `let` and `const` are not.
- **Promise / async-await:** a future result / readable syntax for promises.
- **Event loop:** synchronous code runs first, then promise jobs, then timers.
- **fetch:** does not fail on 404 or 400, so check `response.ok`.

## Challenges Faced and Solutions
- Typed text could run as HTML: use `textContent`.
- Browser checks can be bypassed: the server validates again.
- The server must not expose its own files: only listed files are served.

## Future Improvements
Database, login, pagination, IDs that are never reused.
