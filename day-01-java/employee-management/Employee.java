/** One employee. Private fields and validation keep every object in a valid state. */
public class Employee {
    private final int id; // never changes after creation
    private String name;
    private String department;
    private double salary;

    public Employee(int id, String name, String department, double salary) {
        if (id <= 0) {
            throw new IllegalArgumentException("Employee ID must be positive");
        }
        validateDetails(name, department, salary);
        this.id = id;
        this.name = name.strip();
        this.department = department.strip();
        this.salary = salary;
    }

    /** All values are checked before any field changes, so there are no partial updates. */
    public void update(String name, String department, double salary) {
        validateDetails(name, department, salary);
        this.name = name.strip();
        this.department = department.strip();
        this.salary = salary;
    }

    // private methods cannot be overridden, so calling this from the constructor is safe
    private static void validateDetails(String name, String department, double salary) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name is required");
        }
        if (department == null || department.isBlank()) {
            throw new IllegalArgumentException("Department is required");
        }
        if (!Double.isFinite(salary) || salary <= 0) {
            throw new IllegalArgumentException("Salary must be a finite number greater than zero");
        }
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public String getDepartment() { return department; }
    public double getSalary() { return salary; }

    @Override
    public String toString() {
        return String.format("#%d | %s | %s | %.2f", id, name, department, salary);
    }
}
