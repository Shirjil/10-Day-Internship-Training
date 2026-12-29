# Day 7: Next.js and Node.js/Express

## Project Overview
The employee dashboard as a full-stack application: a Next.js front end and an Express REST API.

## Problem Statement
Manage employees with server-rendered pages and a structured backend.

## Features
List with totals, search, filter and sort; details, add, edit, delete; loading, error and not-found states; validation and API-key protection on writes.

## Technology Stack
Next.js (App Router), React, TypeScript, Node.js 22+, Express.

## Architecture
Browser → Next.js route handlers (`app/api`) → Express: routes → middleware → controllers → services → models → JSON file.
Server pages call Express directly. The API key stays on the server.

- **Server components** (`page.tsx`) fetch data and run only on the server.
- **Client components** (`'use client'`) handle clicks, state and forms.

## Database Design
JSON records: `id`, `name`, `department`, `email`, `salary`.

## API Documentation
Base URL `http://localhost:4000`. Writes need the header `x-api-key`.

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | /api/employees, /api/employees/:id | 200 | 404 |
| POST | /api/employees | 201 | 400, 401 |
| PUT | /api/employees/:id | 200 | 400, 401, 404 |
| DELETE | /api/employees/:id | 204 | 401, 404 |

## Installation
    cd node-api && npm ci && cp .env.example .env
    cd ../nextjs-app && npm ci && cp .env.example .env.local

In Windows Command Prompt use `copy` instead of `cp`.

## Environment Variables
| File | Variable | Meaning |
|---|---|---|
| node-api/.env | PORT, API_KEY, DATA_FILE | port, required key, optional data path |
| nextjs-app/.env.local | API_URL, API_KEY | API address and the same key |

## How to Run
    cd node-api && npm start          # terminal 1
    cd nextjs-app && npm run dev      # terminal 2, open http://localhost:3000

API tests: `npm test` in `node-api/`. Production check: `npm run build` in `nextjs-app/`.

## Screenshots
![Employees page](nextjs-app/screenshot.png)

## Challenges Faced and Solutions
- A key in browser code would be public: Next.js adds it on the server.
- Stale lists after saving: fetch without cache and call `router.refresh()`.
- Errors spread across handlers: one Express error middleware.

## Future Improvements
User login (anyone who can open the web app can currently edit), a database, a single-employee fetch on the details page, component tests.
