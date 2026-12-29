# Day 1: Programming Fundamentals in Java

## Overview and problem statement
Practise core Java and problem solving, then manage employee records from the command line.

## Features
- `exercises/`: 19 solved problems. Each question, idea and complexity is in the comment above its solution.
- `employee-management/`: add, update, delete, search, list, highest salary, average salary, department filter.

## Technology and dependencies
Java 17 or newer (JDK). No libraries, database, API or environment variables.

## Architecture
`EmployeeCli` (input/output) → `EmployeeService` (rules, `LinkedHashMap`) → `Employee` (validated data).
Data lives in memory and is lost on exit.

## Install and run
Install a JDK and check with `javac -version`. From `day-01/`:

    javac -d out/ex exercises/Exercises.java
    java -cp out/ex Exercises
    javac -d out/app employee-management/*.java
    java -cp out/app EmployeeServiceTest
    java -cp out/app EmployeeCli

`pom.xml` is provided for Maven users (not tested here).

## Expected output
The exercises end with `19 checks passed`; the tests print one `PASS` line each. In the app:

    Choice: 1
    ID: 1
    Name: Asha
    Department: IT
    Salary: 50000
    Added.

## Key concepts
| Topic | Meaning | Where to see it |
|---|---|---|
| Variable / constant | changeable value / `final` value | `salary` / `id` |
| Data types, operators | `int`, `double`, `boolean`, `String`; `+ % && ?:` | Q3, Q9 |
| Conditions, loops | `if`, `switch`, `for`, `while` | menu, Q14, Q17 |
| Method | named, reusable block of code | every exercise |
| Scope | a variable exists only inside its `{ }` | `mid` in Q17 |
| Class / object | blueprint / instance | `Employee` |
| Encapsulation | private data, controlled changes | `Employee.update` |
| Inheritance, polymorphism | every class extends `Object` and can override it | `toString` |
| Exceptions | signal and handle errors with `throw`, `try`, `catch` | CLI loop |
| Stack / queue | LIFO / FIFO | Q11, Q12, Q19 |
| HashMap / HashSet | key to value / unique values, average O(1) | Q6, Q7 |
| Recursion | method calls itself; needs a base case | Q15, Q18 |
| Big-O | how time or memory grows with input size `n` | comments |

## Git and GitHub
    git init
    git add .
    git commit -m "Add Day 1 Java work"
    git branch -M main
    git checkout -b feature/sorting    # new branch
    git checkout main
    git merge feature/sorting
    git remote add origin <your-repo-url>
    git push -u origin main
    git pull

A pull request is a GitHub request to review and merge one branch into another.

## Common errors
| Error | Fix |
|---|---|
| `javac` not recognized | install a JDK and add its `bin` folder to PATH |
| `Could not find or load main class` | check `-cp` and the exact class name |
| `cannot find symbol` | check spelling, scope and that all files are compiled |

## Interview questions
1. **`==` vs `equals`?** `==` compares references for objects; `equals` compares content.
2. **Why a `Map` for employees?** Average O(1) lookup by ID; a list needs O(n).
3. **Why `LinkedHashMap`?** It also keeps insertion order.
4. **Checked vs unchecked exception?** The compiler forces you to handle or declare checked ones.
5. **Binary search requirement?** Sorted data.
6. **Merge sort vs bubble sort?** O(n log n) vs O(n²); merge sort uses extra memory.
7. **Why separate service and CLI?** The rules can be tested without typing input.

## Challenges and solutions
- Mixing `nextInt` and `nextLine` leaves stray newlines: the app reads whole lines and parses them.
- `parseDouble` accepts `NaN`: `Double.isFinite` rejects it.
- A failed update could change half the object: all values are validated before assigning.

## Future improvements
File or database storage, `BigDecimal` for money, JUnit tests.
