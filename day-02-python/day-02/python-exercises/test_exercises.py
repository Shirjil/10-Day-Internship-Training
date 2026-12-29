import os
import tempfile
import unittest

import basics
from school.models import Student


class ExerciseTests(unittest.TestCase):
    def test_functions(self):
        self.assertEqual([basics.grade(s) for s in (80, 60, 0)], ["A", "B", "C"])
        self.assertEqual(basics.total([]), 0)
        self.assertEqual(basics.even_squares([1, 2, 4]), [4, 16])
        self.assertEqual(basics.sort_by_score({"a": 1, "b": 2})[0], ("b", 2))
        with self.assertRaises(ValueError):
            basics.grade(101)

    def test_file(self):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "notes.txt")
            self.assertEqual(basics.save_and_read(path, ["x", "y"]), ["x", "y"])

    def test_student(self):
        student = Student(1, " Asha ")
        self.assertEqual(student.average, 0.0)
        student.add_mark(80)
        self.assertEqual(student.describe(), "#1 Asha (average 80.0)")
        with self.assertRaises(ValueError):
            student.add_mark(-1)


if __name__ == "__main__":
    unittest.main()
