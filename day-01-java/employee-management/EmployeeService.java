import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Optional;

/**
 * Manages the collection of employees. No keyboard input or printing here.
 * Throws IllegalArgumentException for bad input and
 * NoSuchElementException when an employee does not exist.
 */
public class EmployeeService {
    private final Map<Integer, Employee> employees = new LinkedHashMap<>(); // keeps insertion order

    public void add(Employee employee) {
        if (employee == null) {
            throw new IllegalArgumentException("Employee is required");
        }
        if (employees.putIfAbsent(employee.getId(), employee) != null) {
            throw new IllegalArgumentException("Employee ID " + employee.getId() + " already exists");
        }
    }

    public Employee get(int id) {
        requirePositiveId(id);
        Employee employee = employees.get(id);
        if (employee == null) {
            throw notFound(id);
        }
        return employee;
    }

    public void update(int id, String name, String department, double salary) {
        get(id).update(name, department, salary);
    }

    public void delete(int id) {
        requirePositiveId(id);
        if (employees.remove(id) == null) {
            throw notFound(id);
        }
    }

    /** Returns a new list, so adding to or clearing it does not affect the service. */
    public List<Employee> list() {
        return new ArrayList<>(employees.values());
    }

    /** Matches part of a name (ignoring case) or an exact ID. Never returns null. */
    public List<Employee> search(String keyword) {
        String key = requireText(keyword, "Search keyword").toLowerCase(Locale.ROOT);
        return employees.values().stream()
                .filter(e -> e.getName().toLowerCase(Locale.ROOT).contains(key)
                        || String.valueOf(e.getId()).equals(key))
                .toList();
    }

    public List<Employee> byDepartment(String department) {
        String wanted = requireText(department, "Department");
        return employees.values().stream()
                .filter(e -> e.getDepartment().equalsIgnoreCase(wanted))
                .toList();
    }

    /** If salaries are tied, returns the employee who was added first. */
    public Optional<Employee> highestPaid() {
        return employees.values().stream()
                .max(Comparator.comparingDouble(Employee::getSalary));
    }

    /** Returns 0 when there are no employees. */
    public double averageSalary() {
        return employees.values().stream()
                .mapToDouble(Employee::getSalary)
                .average()
                .orElse(0);
    }

    private static void requirePositiveId(int id) {
        if (id <= 0) {
            throw new IllegalArgumentException("Employee ID must be positive");
        }
    }

    private static String requireText(String value, String label) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(label + " is required");
        }
        return value.strip();
    }

    private static NoSuchElementException notFound(int id) {
        return new NoSuchElementException("No employee with ID " + id);
    }
}
