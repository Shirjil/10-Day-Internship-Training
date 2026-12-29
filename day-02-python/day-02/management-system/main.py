"""Menu. Run: python3 main.py [data-file]"""
import os
import sys

from service import EmployeeService

DEFAULT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "employees.json")
MENU = "\n1 Add 2 Update 3 Delete 4 Search 5 Filter 6 Sort 7 Statistics 8 List 0 Exit"


def ask_id():
    return int(input("ID: "))


def details():
    return input("Name: "), input("Department: "), float(input("Salary: "))


def show(rows):
    for e in rows:
        print(f"#{e['id']} | {e['name']} | {e['department']} | {e['salary']:.2f}")
    if not rows:
        print("No employees found.")


def main():
    try:
        service = EmployeeService(sys.argv[1] if len(sys.argv) > 1 else DEFAULT)
    except (ValueError, OSError) as error:
        sys.exit(f"Error: {error}")
    while True:
        print(MENU)
        try:
            choice = input("Choice: ").strip()
            if choice == "0":
                break
            if choice == "1":
                service.add(ask_id(), *details())
                print("Added.")
            elif choice == "2":
                emp_id = ask_id()
                show([service.get(emp_id)])
                service.update(emp_id, *details())
                print("Updated.")
            elif choice == "3":
                service.delete(ask_id())
                print("Deleted.")
            elif choice == "4":
                show(service.search(input("Name or ID: ")))
            elif choice == "5":
                show(service.filter(input("Department: ")))
            elif choice == "6":
                show(service.sort(input("Field (id/name/department/salary): ").strip().lower()))
            elif choice == "7":
                print(service.statistics())
            elif choice == "8":
                show(service.all())
            else:
                print("Unknown choice.")
        except (ValueError, KeyError, OSError) as error:
            print("Error:", error)
        except (EOFError, KeyboardInterrupt):
            break
    print("Goodbye.")


if __name__ == "__main__":
    main()
