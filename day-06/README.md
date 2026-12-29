# Day 6: TypeScript and React

## Project Overview
TypeScript practice, the Day 5 employee application converted to TypeScript, and a React dashboard.

## Problem Statement
Manage employees with type-checked code and reusable interface components.

## Features
Total employees, average salary, departments; list, search, filter, sort, details, add, edit, delete; validation and loading/error messages.

## Technology Stack
TypeScript, React, Vite, Node.js 22.12+.

## Architecture
React components → `useEmployees` hook → `api.ts` → Vite proxy → `typescript/employee/server.ts` → `employees.json`.
`types.ts` and `logic.ts` are shared by the browser and the server.

## Database Design
JSON records: `id`, `name`, `department`, `email`, `salary`.

## API Documentation
| Method | Path | Success | Errors |
|---|---|---|---|
| GET | /api/employees, /api/employees/:id | 200 | 404 |
| POST | /api/employees | 201 | 400 |
| PUT | /api/employees/:id | 200 | 400, 404 |
| DELETE | /api/employees/:id | 204 | 404 |

POST and PUT take `name`, `department`, `email`, `salary`.

## Installation
From `day-06/`: `npm ci`

## Environment Variables
`API_PORT` (default 3001), `DATA_FILE` (default `typescript/employee/employees.json`).

## How to Run
Use two terminals in `day-06/`:

    npm run api          # terminal 1
    npm run dev          # terminal 2, then open the address it prints

Other commands: `npm run concepts`, `npm test`, `npm run typecheck`, `npm run build`.
The build output needs the same `/api` path to be served; the dev proxy does this only in development.

## Screenshots
![Dashboard](react-app/screenshot.png)

## Key Concepts
- **Interface / type alias:** describe the shape of data.
- **Union and narrowing:** a value may be one of several types; check before using it.
- **Props / state:** data passed in / data a component owns.
- **useState / useEffect:** remember values / run work such as loading data.
- **Custom hook:** reusable state logic (`useEmployees`).
- **key:** identifies list items; changing the form's key resets it.

## Challenges Faced and Solutions
- Types disappear at runtime: the server still validates every request.
- Repeated clicks could add duplicates: Save is disabled while saving.
- A deleted department could stay selected: the filter falls back to all.

## Future Improvements
Database, login, component tests, pagination.
