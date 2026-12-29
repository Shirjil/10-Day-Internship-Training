import java.util.*;

/** Menu and input handling. */
public class EmployeeCli {
    private static final Scanner IN = new Scanner(System.in);
    private static final EmployeeService SERVICE = new EmployeeService();

    public static void main(String[] args) {
        while (true) {
            System.out.println("\n1 Add  2 Update  3 Delete  4 Search  5 List"
                    + "  6 Highest  7 Average  8 Department  0 Exit");
            try {
                switch (ask("Choice")) {
                    case "1" -> {
                        SERVICE.add(new Employee(askId(), ask("Name"), ask("Department"), askSalary()));
                        System.out.println("Added.");
                    }
                    case "2" -> {
                        int id = askId();
                        System.out.println("Current: " + SERVICE.get(id));
                        SERVICE.update(id, ask("New name"), ask("New department"), askSalary());
                        System.out.println("Updated.");
                    }
                    case "3" -> { SERVICE.delete(askId()); System.out.println("Deleted."); }
                    case "4" -> show(SERVICE.search(ask("Name or ID")));
                    case "5" -> show(SERVICE.list());
                    case "6" -> show(SERVICE.highestPaid().stream().toList());
                    case "7" -> System.out.printf("Average salary: %.2f%n", SERVICE.averageSalary());
                    case "8" -> show(SERVICE.byDepartment(ask("Department")));
                    case "0" -> { System.out.println("Goodbye."); return; }
                    default -> System.out.println("Unknown choice.");
                }
            } catch (NumberFormatException e) { // must come before IllegalArgumentException
                System.out.println("Error: please enter a valid number.");
            } catch (IllegalArgumentException | NoSuchElementException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

    private static String ask(String label) {
        System.out.print(label + ": ");
        if (!IN.hasNextLine()) System.exit(0); // input closed (Ctrl+D / Ctrl+Z)
        return IN.nextLine().trim();
    }

    private static int askId() { return Integer.parseInt(ask("ID")); }

    private static double askSalary() { return Double.parseDouble(ask("Salary")); }

    private static void show(List<Employee> list) {
        if (list.isEmpty()) System.out.println("No employees found.");
        else list.forEach(System.out::println);
    }
}
