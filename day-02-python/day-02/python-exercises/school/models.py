"""Classes, inheritance and encapsulation."""


class Person:
    def __init__(self, person_id, name):
        if not name.strip():
            raise ValueError("name is required")
        self.person_id = person_id
        self.name = name.strip()

    def describe(self):
        return f"#{self.person_id} {self.name}"


class Student(Person):  # inherits from Person
    def __init__(self, person_id, name):
        super().__init__(person_id, name)
        self._marks = []  # leading underscore: internal data

    def add_mark(self, mark):
        if not 0 <= mark <= 100:
            raise ValueError("mark must be 0..100")
        self._marks.append(mark)

    @property
    def average(self):
        return sum(self._marks) / len(self._marks) if self._marks else 0.0

    def describe(self):  # overrides Person.describe
        return f"{super().describe()} (average {self.average:.1f})"
