-- =============================================================================
-- Day 8: Practice & Assessment SQL Queries
-- Demonstrates: SELECT, WHERE, ORDER BY, GROUP BY, HAVING, JOIN, Subqueries,
--               CRUD, Indexes, and Transactions
-- =============================================================================

-- 1. Department Employees (INNER JOIN + ORDER BY)
SELECT
    d.name AS department_name,
    e.employee_code,
    e.full_name,
    e.job_title,
    e.salary,
    e.status
FROM employees e
INNER JOIN departments d ON e.department_id = d.id
ORDER BY d.name ASC, e.salary DESC;

-- 2. Average Salary per Department (GROUP BY + HAVING + Aggregates)
SELECT
    d.name AS department_name,
    COUNT(e.id) AS employee_count,
    ROUND(AVG(e.salary), 2) AS average_salary,
    MIN(e.salary) AS min_salary,
    MAX(e.salary) AS max_salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id, d.name
HAVING COUNT(e.id) >= 1
ORDER BY average_salary DESC;

-- 3. Highest-Paid Employee Overall (Subquery)
SELECT
    e.employee_code,
    e.full_name,
    e.job_title,
    d.name AS department_name,
    e.salary
FROM employees e
INNER JOIN departments d ON e.department_id = d.id
WHERE e.salary = (SELECT MAX(salary) FROM employees);

-- 4. Highest-Paid Employee in Each Department (Correlated Subquery)
SELECT
    d.name AS department_name,
    e.full_name,
    e.job_title,
    e.salary
FROM employees e
INNER JOIN departments d ON e.department_id = d.id
WHERE e.salary = (
    SELECT MAX(e2.salary)
    FROM employees e2
    WHERE e2.department_id = e.department_id
)
ORDER BY d.name;

-- 5. Poor Facilities (WHERE + ORDER BY)
SELECT
    f.facility_code,
    f.name AS facility_name,
    f.location,
    f.cleanliness_score,
    f.status,
    d.name AS responsible_department
FROM facilities f
INNER JOIN departments d ON f.department_id = d.id
WHERE f.status = 'poor' OR f.cleanliness_score < 50.00
ORDER BY f.cleanliness_score ASC;

-- 6. Complaint Counts per Facility (LEFT JOIN + GROUP BY + CASE)
SELECT
    f.facility_code,
    f.name AS facility_name,
    COUNT(c.id) AS total_complaints,
    SUM(CASE WHEN c.status = 'open' THEN 1 ELSE 0 END) AS open_complaints,
    SUM(CASE WHEN c.status = 'in_progress' THEN 1 ELSE 0 END) AS in_progress_complaints,
    SUM(CASE WHEN c.status IN ('resolved', 'closed') THEN 1 ELSE 0 END) AS resolved_complaints
FROM facilities f
LEFT JOIN complaints c ON f.id = c.facility_id
GROUP BY f.id, f.facility_code, f.name
ORDER BY total_complaints DESC, f.name ASC;

-- 7. Inspection History with Facility & Inspector Details (Multi-table JOIN)
SELECT
    i.id AS inspection_id,
    f.facility_code,
    f.name AS facility_name,
    u.name AS inspector_name,
    i.cleanliness_score,
    i.odor_score,
    i.waste_level,
    i.water_availability,
    i.footfall,
    i.remarks,
    i.inspected_at
FROM inspections i
INNER JOIN facilities f ON i.facility_id = f.id
INNER JOIN users u ON i.inspector_id = u.id
ORDER BY i.inspected_at DESC;

-- 8. Facilities with More Than 1 Open/Active Complaint (GROUP BY + HAVING)
SELECT
    f.name AS facility_name,
    COUNT(c.id) AS active_complaints
FROM facilities f
INNER JOIN complaints c ON f.id = c.facility_id
WHERE c.status IN ('open', 'in_progress')
GROUP BY f.id, f.name
HAVING COUNT(c.id) > 1
ORDER BY active_complaints DESC;

-- 9. Transaction Example (MySQL) - Atomic Inspection Recording + Facility Score Update
START TRANSACTION;

INSERT INTO inspections (facility_id, inspector_id, cleanliness_score, odor_score, waste_level, water_availability, footfall, remarks)
VALUES (1, 2, 72.00, 3.00, 'low', 1, 250, 'Post-cleaning follow-up inspection.');

UPDATE facilities
SET cleanliness_score = 72.00,
    status = 'needs_attention'
WHERE id = 1;

COMMIT;
-- Use ROLLBACK; instead of COMMIT; if any validation or update fails.
