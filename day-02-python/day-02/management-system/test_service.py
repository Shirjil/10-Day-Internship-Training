import os
import tempfile
import unittest

from service import EmployeeService


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.path = os.path.join(self.folder.name, "e.json")
        self.service = EmployeeService(self.path)
        self.service.add(1, "Ravi", "HR", 40000)
        self.service.add(2, "asha", "IT", 60000)

    def test_crud_is_saved(self):
        self.service.update(1, "Ravi K", "HR", 45000)
        self.service.delete(2)
        reloaded = EmployeeService(self.path)
        self.assertEqual([e["name"] for e in reloaded.all()], ["Ravi K"])

    def test_queries(self):
        self.assertEqual(len(self.service.search("ASH")), 1)
        self.assertEqual(len(self.service.filter("it")), 1)
        self.assertEqual([e["id"] for e in self.service.sort("name")], [2, 1])
        self.assertEqual(self.service.statistics()["average"], 50000)

    def test_bad_input(self):
        for args in [(1, "X", "IT", 1), (0, "X", "IT", 1), (3, " ", "IT", 1),
                     (3, "X", "IT", float("nan")), (3, "X", "IT", -1)]:
            with self.assertRaises(ValueError):
                self.service.add(*args)
        with self.assertRaises(KeyError):
            self.service.delete(99)
        self.assertEqual(len(self.service.all()), 2)

    def test_empty_statistics(self):
        empty = EmployeeService(os.path.join(self.folder.name, "none.json"))
        self.assertEqual(empty.statistics(), {"count": 0})

    def test_damaged_file_is_kept(self):
        with open(self.path, "w") as file:
            file.write("not json")
        with self.assertRaises(ValueError):
            EmployeeService(self.path)
        with open(self.path) as file:
            self.assertEqual(file.read(), "not json")


if __name__ == "__main__":
    unittest.main()
