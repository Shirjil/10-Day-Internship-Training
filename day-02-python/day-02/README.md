# Day 2: Python Development

## Project Overview
Three parts: topic exercises, an employee management system, and a CSV/JSON analyser.

## Problem Statement
Write maintainable Python that stores, checks and summarises data.

## Features
- `python-exercises/`: collections, conditions, loops, functions, lambda, comprehensions, files, exceptions, and a student system using a package, inheritance and encapsulation.
- `management-system/`: add, update, delete, search, filter, sort, statistics, list; saved to JSON.
- `csv-analysis/`: record count, missing values, duplicates, invalid numbers, average/min/max, category statistics.

## Technology Stack
Python 3.10 or newer, standard library only.

## Architecture
`main.py` (input/output) → `service.py` (rules) → `data/employees.json` (storage).
`analyze.py`: read → normalise to text → remove repeats → calculate → print JSON.

## Database Design / API Documentation
Not applicable. Each JSON record has `id` (unique positive integer), `name`, `department`, `salary`.

## Installation
From `day-02/` (virtual environment and pip practice; there is nothing third-party to install):

    python3 -m venv .venv
    source .venv/bin/activate          # Windows: .venv\Scripts\activate
    python -m pip install -r requirements.txt

On Windows, use `python` or `py` if `python3` is not found.

## Environment Variables
None.

## How to Run
    cd python-exercises && python3 basics.py && python3 student_demo.py
    cd ../management-system && python3 main.py
    cd ../csv-analysis && python3 analyze.py data/sales.csv --category region --value amount

The menu changes `data/employees.json`. To practise on a copy: `python3 main.py practice.json`.

## Testing
Run `python3 -m unittest -v` inside each of the three folders.

## Key Concepts (for explaining)
- **Why separate `service.py`?** It can be tested without typing input.
- **Why a dictionary keyed by ID?** Average O(1) lookup.
- **What does `with` do?** Closes the file even after an error.
- **Inheritance:** `Student` reuses `Person` and overrides `describe`.
- **Encapsulation:** marks are added through `add_mark`, which validates them. The `_` prefix is a convention, not enforced.

## Screenshots
Not included (terminal programs).

## Challenges Faced and Solutions
- A failed save could damage data: write a temporary file, then replace the original.
- A damaged data file could be overwritten: the program stops with an error.
- `float("nan")` is accepted by Python: `math.isfinite` rejects it.
- CSV values are all text: convert only after checking.

## Future Improvements
SQLite storage, `Decimal` for money, support for two programs editing at once.
