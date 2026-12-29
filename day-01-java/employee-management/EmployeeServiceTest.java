import java.util.List;
import java.util.NoSuchElementException;

/** Dependency-free tests. Run: java -cp out EmployeeServiceTest */
public class EmployeeServiceTest {
    private static int passed;
    private static int failed;

    public static void main(String[] args) {
        testMainOperations();
        testInvalidEmployees();
        testDuplicatesAndMissing();
        testSearchAndFilter();
        testBoundaries();

        System.out.println("\nPassed: " + passed + ", Failed: " + failed);
        if (failed > 0) System.exit(1);
    }

    private static void testMainOperations() {
        EmployeeService s = new EmployeeService();
        check(s.averageSalary() == 0 && s.highestPaid().isEmpty(), "empty list");
        s.add(new Employee(1, "Asha", "IT", 50000));
        s.add(new Employee(2, "Ravi", "HR", 40000));
        check(s.list().size() == 2, "add and list");
        check(rejects(() -> s.add(new Employee(1, "X", "IT", 1))), "duplicate ID rejected");
        check(rejects(() -> new Employee(3, "X", "IT", Double.NaN)), "NaN salary rejected");
        check(rejects(() -> s.update(1, "New", "IT", -5)) && s.get(1).getName().equals("Asha"),
                "bad update changes nothing");
        s.update(2, "Ravi K", "HR", 60000);
        check(s.highestPaid().orElseThrow().getId() == 2, "update and highest");
        check(s.averageSalary() == 55000, "average");
        check(s.search("ash").size() == 1 && s.search("2").size() == 1, "search");
        check(s.byDepartment("it").size() == 1, "department filter");
        s.delete(1);
        check(s.list().size() == 1 && missing(() -> s.get(1)), "delete");
    }

    private static void testInvalidEmployees() {
        EmployeeService s = new EmployeeService();
        check(rejects(() -> s.add(null)), "null employee rejected");

        for (String bad : new String[] {null, "", "   ", "\t"}) {
            String shown = bad == null ? "null" : "blank(length " + bad.length() + ")";
            check(rejects(() -> new Employee(1, bad, "IT", 100)), "name " + shown + " rejected");
            check(rejects(() -> new Employee(1, "Asha", bad, 100)), "department " + shown + " rejected");
        }

        double[] badSalaries = {0, -1, Double.NaN,
                Double.POSITIVE_INFINITY, Double.NEGATIVE_INFINITY};
        for (double salary : badSalaries) {
            check(rejects(() -> new Employee(1, "Asha", "IT", salary)), "salary " + salary + " rejected");
        }

        s.add(new Employee(1, "Asha", "IT", 100));
        String before = s.get(1).toString();
        check(rejects(() -> s.update(1, null, "HR", 200)), "update with null name rejected");
        check(rejects(() -> s.update(1, "New", " ", 200)), "update with blank department rejected");
        check(rejects(() -> s.update(1, "New", "HR", 0)), "update with zero salary rejected");
        check(s.get(1).toString().equals(before), "rejected updates leave all fields unchanged");
    }

    private static void testDuplicatesAndMissing() {
        EmployeeService s = new EmployeeService();
        check(missing(() -> s.delete(1)), "delete from empty service");
        s.add(new Employee(1, "Asha", "IT", 100));
        check(rejects(() -> s.add(new Employee(1, "Ravi", "HR", 200))), "second ID 1 rejected");
        check(s.get(1).getName().equals("Asha"), "duplicate does not overwrite original");
        check(missing(() -> s.get(99)), "get nonexistent");
        check(missing(() -> s.update(99, "Ravi", "HR", 200)), "update nonexistent");
        check(missing(() -> s.delete(99)), "delete nonexistent");
        check(s.list().size() == 1, "failed operations keep data");
        s.delete(1);
        check(missing(() -> s.delete(1)), "delete same employee twice");
        for (int id : new int[] {0, -1}) {
            check(rejects(() -> s.get(id)), "get ID " + id + " rejected");
            check(rejects(() -> s.update(id, "A", "IT", 1)), "update ID " + id + " rejected");
            check(rejects(() -> s.delete(id)), "delete ID " + id + " rejected");
            check(rejects(() -> new Employee(id, "A", "IT", 1)), "create ID " + id + " rejected");
        }
    }

    private static void testSearchAndFilter() {
        EmployeeService s = new EmployeeService();
        check(s.search("asha").isEmpty() && s.byDepartment("IT").isEmpty(), "empty service results");
        s.add(new Employee(1, "  Asha  ", "  IT ", 100));
        check(s.get(1).getName().equals("Asha") && s.get(1).getDepartment().equals("IT"),
                "surrounding spaces removed");
        check(s.search("  ASHA ").size() == 1, "search ignores case and spaces");
        check(s.byDepartment(" it ").size() == 1, "filter ignores case and spaces");
        check(s.search("zzz").equals(List.of()), "no match gives empty list");
        check(s.byDepartment("Sales").isEmpty(), "unknown department gives empty list");
        check(rejects(() -> s.search(null)), "null keyword rejected");
        check(rejects(() -> s.search("   ")), "blank keyword rejected");
        check(rejects(() -> s.byDepartment(null)), "null department filter rejected");
        check(rejects(() -> s.byDepartment("")), "empty department filter rejected");
        s.list().clear();
        check(s.list().size() == 1, "clearing returned list keeps data");
    }

    private static void testBoundaries() {
        EmployeeService s = new EmployeeService();
        s.add(new Employee(Integer.MAX_VALUE, "A", "B", Double.MIN_VALUE));
        check(s.get(Integer.MAX_VALUE).getSalary() > 0, "largest ID and smallest salary accepted");
        s.add(new Employee(1, "C", "B", 500));
        s.add(new Employee(2, "D", "B", 500));
        check(s.highestPaid().orElseThrow().getId() == 1, "salary tie returns first added");
    }

    private static void check(boolean condition, String testName) {
        if (condition) passed++; else failed++;
        System.out.println((condition ? "PASS " : "FAIL ") + testName);
    }

    /** True if the action rejects bad input. */
    private static boolean rejects(Runnable action) {
        return throwsType(IllegalArgumentException.class, action);
    }

    /** True if the action reports a missing employee. */
    private static boolean missing(Runnable action) {
        return throwsType(NoSuchElementException.class, action);
    }

    // Checking the exact type stops an accidental NullPointerException from passing a test
    private static boolean throwsType(Class<? extends RuntimeException> type, Runnable action) {
        try {
            action.run();
            return false;
        } catch (RuntimeException e) {
            return type.isInstance(e);
        }
    }
}
