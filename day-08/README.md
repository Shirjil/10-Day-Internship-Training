# Day 8: Database + Laravel (CRUD API)

## Project Overview
This project completes **Day 8** of the **10-Day Intern Technical Training & Domain Assessment Program**. It implements a relational **Facility Management & Hygiene Monitoring** database using **SQL** and a clean **Laravel 11 REST API** following the architecture flow:

```text
Request -> Route -> Middleware -> Controller -> Model (Eloquent ORM) -> Database -> JSON Response
```

## Problem Statement
Organizations need a reliable backend system to track departments, employees, facilities, hygiene inspections, and user complaints with strong relational integrity, analytics queries, and RESTful CRUD endpoints.

## Features
- **Relational Database Schema (6 Tables):** `users`, `departments`, `employees`, `facilities`, `inspections`, and `complaints` with primary keys, foreign keys, `CHECK` constraints, and composite indexes.
- **SQL Practice Queries:** Department employees, average/min/max salary per department, highest-paid employee (overall and per department via subqueries), poor facilities, complaint counts, inspection history, and an atomic SQL transaction.
- **Laravel REST API:**
  - Full CRUD for **Facilities** (`/api/facilities`)
  - Full CRUD for **Inspections** (`/api/inspections`) with automatic **DB transaction** updating the parent facility's `cleanliness_score` and `status`
  - Full CRUD for **Complaints** (`/api/complaints`) with automatic `resolved_at` timestamping
  - **Analytics endpoints** (`/api/analytics/poor-facilities`, `/api/analytics/complaint-counts`, `/api/analytics/department-salaries`)
  - **Authentication basics** (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`) protected by custom `ApiTokenAuth` middleware
- **Migrations, Seeder & Feature Tests:** Ready-to-run Laravel migrations, `DatabaseSeeder.php`, and PHPUnit feature tests (`FacilityApiTest.php`).

## Technology Stack
- **Database:** MySQL 8.0+ / MariaDB (or SQLite for quick local testing)
- **Backend Framework:** Laravel 11 (PHP 8.1+)
- **ORM:** Eloquent ORM & Laravel Query Builder
- **Testing:** PHPUnit (Laravel Feature Tests)

## Folder Structure
```text
day-08/
├── sql/
│   ├── 01_schema.sql              # Full relational DDL schema & indexes
│   ├── 02_seed_data.sql           # Sample seed data for all 6 tables
│   └── 03_queries.sql             # Required JOIN, GROUP BY, HAVING, subquery & transaction queries
├── database/
│   ├── erd_and_schema_guide.md    # Mermaid ERD & normalization notes
│   └── sample_data.json           # Lightweight JSON sample snapshot
├── laravel-api/
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── Controller.php
│   │   │   │   └── Api/
│   │   │   │       ├── AnalyticsController.php
│   │   │   │       ├── AuthController.php
│   │   │   │       ├── ComplaintController.php
│   │   │   │       ├── FacilityController.php
│   │   │   │       └── InspectionController.php
│   │   │   └── Middleware/
│   │   │       └── ApiTokenAuth.php
│   │   └── Models/
│   │       ├── Complaint.php
│   │       ├── Department.php
│   │       ├── Employee.php
│   │       ├── Facility.php
│   │       ├── Inspection.php
│   │       └── User.php
│   ├── bootstrap/app.php
│   ├── database/
│   │   ├── migrations/            # 6 ordered Laravel migrations
│   │   └── seeders/DatabaseSeeder.php
│   ├── routes/api.php
│   ├── tests/Feature/FacilityApiTest.php
│   ├── .env.example
│   └── composer.json
└── README.md
```

## API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API health check |
| `POST` | `/api/auth/register` | Register a user and return a bearer token |
| `POST` | `/api/auth/login` | Log in and receive a bearer token |
| `GET` | `/api/auth/me` | Get authenticated user (requires `Authorization: Bearer <token>`) |
| `POST` | `/api/auth/logout` | Invalidate bearer token (requires auth) |
| `GET` | `/api/facilities` | List facilities (filters: `?status=`, `?facility_type=`, `?search=`) |
| `POST` | `/api/facilities` | Create a facility |
| `GET` | `/api/facilities/{id}` | Get facility with department, inspections & complaints |
| `PUT/PATCH` | `/api/facilities/{id}` | Update a facility |
| `DELETE` | `/api/facilities/{id}` | Delete a facility |
| `GET` | `/api/inspections` | List inspections (filters: `?facility_id=`, `?waste_level=`) |
| `POST` | `/api/inspections` | Record inspection & atomically update facility score/status |
| `GET/PUT/DELETE` | `/api/inspections/{id}` | Show, update, or delete an inspection |
| `GET` | `/api/complaints` | List complaints (filters: `?facility_id=`, `?status=`, `?priority=`) |
| `POST` | `/api/complaints` | Submit a complaint |
| `GET/PUT/DELETE` | `/api/complaints/{id}` | Show, update, or delete a complaint |
| `GET` | `/api/analytics/poor-facilities` | Facilities marked `poor` or score `< 50` |
| `GET` | `/api/analytics/complaint-counts` | Total, open, and resolved complaints per facility |
| `GET` | `/api/analytics/department-salaries` | Employee count, avg salary, and max salary per department |

## Installation & How to Run (Windows 11 CMD)

### 1. Run the SQL Scripts (MySQL 8.0+)
Open **Windows 11 CMD** and navigate to `day-08`:
```cmd
cd day-08
mysql -u root -p < sql\01_schema.sql
mysql -u root -p < sql\02_seed_data.sql
mysql -u root -p facility_management < sql\03_queries.sql
```

### 2. Set Up & Run the Laravel API
Prerequisites: **PHP 8.1+**, **Composer**, and **MySQL** (or SQLite).
```cmd
cd day-08\laravel-api
copy .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```
The API will be available at `http://127.0.0.1:8000/api/health`.

### 3. Run Laravel Feature Tests
```cmd
cd day-08\laravel-api
php artisan test
```

## Environment Variables (`.env`)
- `DB_CONNECTION`: `mysql` (default) or `sqlite`
- `DB_HOST`: `127.0.0.1`
- `DB_PORT`: `3306`
- `DB_DATABASE`: `facility_management`
- `DB_USERNAME`: `root`
- `DB_PASSWORD`: your MySQL password

## Challenges Faced & Solutions
1. **Keeping facility scores synchronized with new inspections:** Solved by wrapping inspection creation and facility status update inside `DB::transaction()` in `InspectionController@store` and demonstrating the equivalent `START TRANSACTION` / `COMMIT` in `sql/03_queries.sql`.
2. **Preventing accidental deletion of referenced departments:** Applied `ON DELETE RESTRICT` on `employees.department_id` and `facilities.department_id` while using `ON DELETE CASCADE` on inspection/complaint child records.

## Future Improvements
- Upgrade simple `api_token` auth to **Laravel Sanctum** for production token expiration and scopes.
- Add pagination (`->paginate(15)`) and Form Request classes (`StoreFacilityRequest`, etc.).
- Connect the Day 9 **Angular Facility Inspection Dashboard** to these REST endpoints.
