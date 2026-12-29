"""Employee rules and JSON storage. No input() or print() here."""
import json
import math
import os

FIELDS = ("id", "name", "department", "salary")


def validate(emp_id, name, department, salary):
    """Return a clean record or raise ValueError."""
    if not isinstance(emp_id, int) or emp_id <= 0:
        raise ValueError("ID must be a positive whole number")
    if not isinstance(name, str) or not name.strip():
        raise ValueError("name is required")
    if not isinstance(department, str) or not department.strip():
        raise ValueError("department is required")
    if not isinstance(salary, (int, float)) or not math.isfinite(salary) or salary <= 0:
        raise ValueError("salary must be a positive number")
    return dict(zip(FIELDS, (emp_id, name.strip(), department.strip(), float(salary))))


class EmployeeService:
    def __init__(self, path):
        self.path = path
        self._employees = {}
        if os.path.exists(path):
            self._load()

    def _load(self):
        try:
            with open(self.path, encoding="utf-8") as file:
                for row in json.load(file):
                    record = validate(*(row[field] for field in FIELDS))
                    if record["id"] in self._employees:
                        raise ValueError(f"duplicate ID {record['id']}")
                    self._employees[record["id"]] = record
        except (ValueError, KeyError, TypeError) as error:
            # Stop instead of continuing, so a damaged file is never overwritten
            raise ValueError(f"cannot read {self.path}: {error}") from error

    def _save(self, employees):
        """Write a temp file then swap it in; memory changes only on success."""
        temp = self.path + ".tmp"
        with open(temp, "w", encoding="utf-8") as file:
            json.dump(list(employees.values()), file, indent=2)
        os.replace(temp, self.path)
        self._employees = employees

    def get(self, emp_id):
        if emp_id not in self._employees:
            raise KeyError(f"no employee with ID {emp_id}")
        return dict(self._employees[emp_id])

    def add(self, emp_id, name, department, salary):
        record = validate(emp_id, name, department, salary)
        if emp_id in self._employees:
            raise ValueError(f"ID {emp_id} already exists")
        self._save({**self._employees, emp_id: record})

    def update(self, emp_id, name, department, salary):
        self.get(emp_id)
        record = validate(emp_id, name, department, salary)
        self._save({**self._employees, emp_id: record})

    def delete(self, emp_id):
        self.get(emp_id)
        self._save({k: v for k, v in self._employees.items() if k != emp_id})

    def all(self):
        return [dict(e) for e in self._employees.values()]

    def search(self, text):
        key = text.strip().lower()
        if not key:
            raise ValueError("search text is required")
        return [e for e in self.all() if key in e["name"].lower() or key == str(e["id"])]

    def filter(self, department):
        wanted = department.strip().lower()
        return [e for e in self.all() if e["department"].lower() == wanted]

    def sort(self, field):
        if field not in FIELDS:
            raise ValueError(f"sort field must be one of {', '.join(FIELDS)}")
        return sorted(self.all(), key=lambda e: e[field].lower() if isinstance(e[field], str) else e[field])

    def statistics(self):
        salaries = [e["salary"] for e in self._employees.values()]
        if not salaries:
            return {"count": 0}
        departments = {}
        for e in self._employees.values():
            departments[e["department"]] = departments.get(e["department"], 0) + 1
        return {"count": len(salaries), "average": sum(salaries) / len(salaries),
                "minimum": min(salaries), "maximum": max(salaries), "departments": departments}
