# Database Design & Entity Relationship Diagram (ERD)

## Overview
The **Facility Management & Hygiene Monitoring** database consists of 6 normalized relational tables designed to support employee management, facility tracking, inspection logging, and complaint resolution.

## Mermaid ERD

```mermaid
erDiagram
    USERS ||--o| EMPLOYEES : "has optional account"
    USERS ||--o{ INSPECTIONS : "conducts"
    USERS ||--o{ COMPLAINTS : "reports"
    DEPARTMENTS ||--o{ EMPLOYEES : "employs"
    DEPARTMENTS ||--o{ FACILITIES : "manages"
    FACILITIES ||--o{ INSPECTIONS : "undergoes"
    FACILITIES ||--o{ COMPLAINTS : "receives"

    USERS {
        bigint id PK
        string name
        string email UK
        string password
        enum role
        string api_token UK
    }

    DEPARTMENTS {
        bigint id PK
        string name UK
        string code UK
        string location
        decimal budget
    }

    EMPLOYEES {
        bigint id PK
        bigint user_id FK
        bigint department_id FK
        string employee_code UK
        string full_name
        string email UK
        string job_title
        decimal salary
        date hire_date
        enum status
    }

    FACILITIES {
        bigint id PK
        bigint department_id FK
        string facility_code UK
        string name
        string location
        enum facility_type
        decimal cleanliness_score
        enum status
    }

    INSPECTIONS {
        bigint id PK
        bigint facility_id FK
        bigint inspector_id FK
        decimal cleanliness_score
        decimal odor_score
        enum waste_level
        boolean water_availability
        int footfall
        text remarks
        timestamp inspected_at
    }

    COMPLAINTS {
        bigint id PK
        bigint facility_id FK
        bigint reported_by FK
        string title
        text description
        enum priority
        enum status
        timestamp resolved_at
    }
```

## Key Design Decisions
- **Normalization (3NF):** Department details live in `departments` instead of repeating in `employees` or `facilities`.
- **Referential Integrity:**
  - `ON DELETE RESTRICT` on `departments` prevents accidental deletion of a department that still has employees or facilities.
  - `ON DELETE CASCADE` on `inspections.facility_id` and `complaints.facility_id` cleans up child records when a facility is deleted.
  - `ON DELETE SET NULL` on `employees.user_id` and `complaints.reported_by` preserves historical records even if a user account is removed.
- **Indexing:** Composite indexes target frequent queries (`(department_id, salary)`, `(status, cleanliness_score)`, `(facility_id, inspected_at)`, `(facility_id, status)`).
