"""Uses the school package. Run: python3 student_demo.py"""
from school.models import Student

students = [Student(1, "Asha"), Student(2, "Ravi")]
for student, marks in zip(students, ([90, 84], [70, 66])):
    for mark in marks:
        student.add_mark(mark)

for student in sorted(students, key=lambda s: s.average, reverse=True):
    print(student.describe())
