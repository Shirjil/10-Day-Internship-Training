-- =============================================================================
-- Day 8: Database + Laravel - Relational Schema (MySQL 8.0+ / MariaDB Compatible)
-- Tables: users, departments, employees, facilities, inspections, complaints
-- =============================================================================

CREATE DATABASE IF NOT EXISTS facility_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE facility_management;

-- Drop tables in reverse dependency order for clean re-runs
DROP TABLE IF EXISTS complaints;
DROP TABLE IF EXISTS inspections;
DROP TABLE IF EXISTS facilities;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS users;

-- 1. Users table (authentication basics & role-based access)
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'inspector', 'staff') NOT NULL DEFAULT 'staff',
    api_token VARCHAR(80) NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Departments table
CREATE TABLE departments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(20) NOT NULL UNIQUE,
    location VARCHAR(120) NULL,
    budget DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Employees table (belongs to a Department, optionally linked to a User)
CREATE TABLE employees (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    employee_code VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    job_title VARCHAR(100) NOT NULL,
    salary DECIMAL(12, 2) NOT NULL CHECK (salary >= 0),
    hire_date DATE NOT NULL,
    status ENUM('active', 'inactive', 'on_leave') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_employees_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_employees_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE RESTRICT
);

-- 4. Facilities table (belongs to a managing Department)
CREATE TABLE facilities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    department_id BIGINT UNSIGNED NOT NULL,
    facility_code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(200) NOT NULL,
    facility_type ENUM('washroom', 'cafeteria', 'lobby', 'corridor', 'parking', 'classroom') NOT NULL DEFAULT 'washroom',
    cleanliness_score DECIMAL(4, 2) NOT NULL DEFAULT 0.00 CHECK (cleanliness_score BETWEEN 0 AND 100),
    status ENUM('good', 'needs_attention', 'poor', 'under_maintenance') NOT NULL DEFAULT 'good',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_facilities_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE RESTRICT
);

-- 5. Inspections table (many inspections belong to one Facility and one Inspector User)
CREATE TABLE inspections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    facility_id BIGINT UNSIGNED NOT NULL,
    inspector_id BIGINT UNSIGNED NOT NULL,
    cleanliness_score DECIMAL(4, 2) NOT NULL CHECK (cleanliness_score BETWEEN 0 AND 100),
    odor_score DECIMAL(4, 2) NOT NULL CHECK (odor_score BETWEEN 0 AND 10),
    waste_level ENUM('low', 'medium', 'high', 'critical') NOT NULL DEFAULT 'low',
    water_availability TINYINT(1) NOT NULL DEFAULT 1,
    footfall INT UNSIGNED NOT NULL DEFAULT 0,
    remarks TEXT NULL,
    inspected_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_inspections_facility FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
    CONSTRAINT fk_inspections_inspector FOREIGN KEY (inspector_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- 6. Complaints table (belongs to a Facility, optionally reported by a User)
CREATE TABLE complaints (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    facility_id BIGINT UNSIGNED NOT NULL,
    reported_by BIGINT UNSIGNED NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    priority ENUM('low', 'medium', 'high', 'critical') NOT NULL DEFAULT 'medium',
    status ENUM('open', 'in_progress', 'resolved', 'closed') NOT NULL DEFAULT 'open',
    resolved_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_complaints_facility FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
    CONSTRAINT fk_complaints_user FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =============================================================================
-- INDEXES (Improve JOIN, WHERE, and ORDER BY query performance)
-- =============================================================================
CREATE INDEX idx_employees_department_salary ON employees(department_id, salary);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_facilities_status_score ON facilities(status, cleanliness_score);
CREATE INDEX idx_inspections_facility_date ON inspections(facility_id, inspected_at);
CREATE INDEX idx_complaints_facility_status ON complaints(facility_id, status);
CREATE INDEX idx_complaints_priority ON complaints(priority);
