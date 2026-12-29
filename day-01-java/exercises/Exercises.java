import java.util.*;
import java.util.function.Supplier;

/** Day 1 problems. Each has: question, idea, Time (T) and extra Space (S). */
public class Exercises {
    // Q1 Reverse a string. StringBuilder does it in one pass. T O(n), S O(n)
    static String reverse(String s) { return new StringBuilder(s).reverse().toString(); }

    // Q2 Palindrome? Ignore case/symbols, compare with its reverse. T O(n), S O(n)
    static boolean isPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return clean.equals(reverse(clean));
    }

    // Q3 Largest and second-largest DISTINCT numbers, one pass. T O(n), S O(1)
    static int[] topTwo(int[] a) {
        Integer first = null, second = null;
        for (int x : a) {
            if (first == null || x > first) { second = first; first = x; }
            else if (x < first && (second == null || x > second)) second = x;
        }
        if (second == null) throw new IllegalArgumentException("Need two distinct values");
        return new int[] {first, second};
    }

    // Q4 Remove duplicates, keep order (a Set stores unique values). T O(n), S O(n)
    static List<Integer> unique(List<Integer> list) { return new ArrayList<>(new LinkedHashSet<>(list)); }

    // Q5 One number from 1..n is missing: expected sum - actual sum. T O(n), S O(1)
    static int missing(int[] a) {
        long n = a.length + 1, sum = n * (n + 1) / 2;
        for (int x : a) sum -= x;
        return (int) sum;
    }

    // Q6 Find repeated numbers: Set.add returns false if already seen. T O(n), S O(n)
    static Set<Integer> duplicates(int[] a) {
        Set<Integer> seen = new HashSet<>(), repeated = new LinkedHashSet<>();
        for (int x : a) if (!seen.add(x)) repeated.add(x);
        return repeated;
    }

    // Q7 Character frequency with a map. T O(n), S O(n)
    static Map<Character, Integer> frequency(String s) {
        Map<Character, Integer> map = new LinkedHashMap<>(); // keeps insertion order
        for (char c : s.toCharArray()) map.merge(c, 1, Integer::sum);
        return map;
    }

    // Q8 First non-repeating character (null if none). T O(n), S O(n)
    static Character firstUnique(String s) {
        for (Map.Entry<Character, Integer> e : frequency(s).entrySet())
            if (e.getValue() == 1) return e.getKey();
        return null;
    }

    // Q9 Merge two sorted arrays with two pointers. T O(n+m), S O(n+m)
    static int[] merge(int[] a, int[] b) {
        int[] out = new int[a.length + b.length];
        int i = 0, j = 0;
        for (int k = 0; k < out.length; k++)
            out[k] = (j >= b.length || (i < a.length && a[i] <= b[j])) ? a[i++] : b[j++];
        return out;
    }

    // Q10 Common elements of two arrays. T O(n+m), S O(n+m)
    static Set<Integer> common(int[] a, int[] b) {
        Set<Integer> first = new HashSet<>(), result = new LinkedHashSet<>();
        for (int x : a) first.add(x);
        for (int x : b) if (first.contains(x)) result.add(x);
        return result;
    }

    // Q11 Stack (last in, first out) on a growing array. push/pop amortised O(1)
    static class Stack {
        private int[] data = new int[2];
        private int size;
        void push(int x) {
            if (size == data.length) data = Arrays.copyOf(data, size * 2);
            data[size++] = x;
        }
        int pop() {
            if (size == 0) throw new IllegalStateException("Stack is empty");
            return data[--size];
        }
    }

    // Q12 Queue (first in, first out) as a circular array. add/remove O(1)
    static class Queue {
        private final int[] data;
        private int head, size;
        Queue(int capacity) { data = new int[capacity]; }
        void add(int x) {
            if (size == data.length) throw new IllegalStateException("Queue is full");
            data[(head + size++) % data.length] = x;
        }
        int remove() {
            if (size == 0) throw new IllegalStateException("Queue is empty");
            int x = data[head];
            head = (head + 1) % data.length;
            size--;
            return x;
        }
    }

    // Q13 Maximum subarray sum (Kadane): extend the run or restart. T O(n), S O(1)
    static int maxSubarray(int[] a) {
        if (a.length == 0) throw new IllegalArgumentException("Empty array");
        int current = a[0], best = a[0];
        for (int i = 1; i < a.length; i++) {
            current = Math.max(a[i], current + a[i]);
            best = Math.max(best, current);
        }
        return best;
    }

    // Q14 Bubble sort without built-in sort. T O(n^2), best O(n), S O(n) for the copy
    static int[] bubbleSort(int[] input) {
        int[] a = input.clone();
        boolean swapped = true;
        for (int end = a.length - 1; swapped && end > 0; end--) {
            swapped = false;
            for (int i = 0; i < end; i++)
                if (a[i] > a[i + 1]) { int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; swapped = true; }
        }
        return a;
    }

    // Q15 Merge sort: recursion splits in half, then Q9 merges. T O(n log n), S O(n)
    static int[] mergeSort(int[] a) {
        if (a.length < 2) return a.clone(); // base case
        int mid = a.length / 2;
        return merge(mergeSort(Arrays.copyOfRange(a, 0, mid)),
                     mergeSort(Arrays.copyOfRange(a, mid, a.length)));
    }

    // Q16 Linear search works on any array. T O(n), S O(1)
    static int linearSearch(int[] a, int target) {
        for (int i = 0; i < a.length; i++) if (a[i] == target) return i;
        return -1;
    }

    // Q17 Binary search needs a SORTED array. T O(log n), S O(1)
    static int binarySearch(int[] a, int target) {
        int low = 0, high = a.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2; // avoids int overflow
            if (a[mid] == target) return mid;
            if (a[mid] < target) low = mid + 1; else high = mid - 1;
        }
        return -1;
    }

    // Q18 Factorial by recursion (long holds up to 20!). T O(n), S O(n) call stack
    static long factorial(int n) {
        if (n < 0 || n > 20) throw new IllegalArgumentException("n must be 0..20");
        return n <= 1 ? 1 : n * factorial(n - 1);
    }

    // Q19 Balanced brackets: push the expected closer, then match it. T O(n), S O(n)
    static boolean balanced(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            switch (c) {
                case '(' -> stack.push(')');
                case '[' -> stack.push(']');
                case '{' -> stack.push('}');
                case ')', ']', '}' -> { if (stack.isEmpty() || stack.pop() != c) return false; }
                default -> { }
            }
        }
        return stack.isEmpty();
    }

    // ---------- Test runner and console output ----------

    private static int passed;
    private static int failed;

    /** Turns arrays, text and collections into readable text. */
    private static String format(Object value) {
        if (value instanceof int[] array) return Arrays.toString(array);
        if (value instanceof String text) return "\"" + text + "\"";
        if (value instanceof Character c) return "'" + c + "'";
        // Sets and maps are equal in any order, so show them sorted
        if (value instanceof Set<?> set) return new TreeSet<>(set).toString();
        if (value instanceof Map<?, ?> map) return new TreeMap<>(map).toString();
        return String.valueOf(value);
    }

    /**
     * Runs one exercise and prints its report.
     * Supplier delays the method call, so an exception is reported as FAIL
     * and the remaining exercises still run.
     */
    private static void check(String name, String input, Supplier<Object> method, Object expected) {
        boolean ok;
        String actual;
        try {
            Object result = method.get();
            ok = Objects.deepEquals(result, expected); // deepEquals compares array contents
            actual = format(result);
        } catch (Exception e) {
            ok = false;
            actual = "Exception: " + e;
        }
        if (ok) passed++; else failed++;

        System.out.println("-".repeat(60));
        System.out.println(name);
        System.out.println("  Input    : " + input);
        System.out.println("  Actual   : " + actual);
        System.out.println("  Expected : " + format(expected));
        System.out.println("  Status   : " + (ok ? "PASS" : "FAIL"));
    }

    public static void main(String[] args) {
        System.out.println("=".repeat(60));
        System.out.println("  DAY 1 - JAVA PROGRAMMING EXERCISES");
        System.out.println("=".repeat(60));

        String text1 = "java";
        check("Q1: Reverse a string", format(text1),
                () -> reverse(text1), "avaj");

        String text2 = "Never odd or even";
        check("Q2: Palindrome check", format(text2),
                () -> isPalindrome(text2), true);

        int[] numbers3 = {5, 9, 9, 2};
        check("Q3: Largest and second-largest number", format(numbers3),
                () -> topTwo(numbers3), new int[] {9, 5});

        List<Integer> list4 = List.of(3, 1, 3, 1);
        check("Q4: Remove duplicates", format(list4),
                () -> unique(list4), List.of(3, 1));

        int[] numbers5 = {1, 2, 4, 5};
        check("Q5: Find the missing number", format(numbers5),
                () -> missing(numbers5), 3);

        int[] numbers6 = {1, 2, 2, 3, 1};
        check("Q6: Find duplicate numbers", format(numbers6),
                () -> duplicates(numbers6), Set.of(1, 2));

        String text7 = "aab";
        check("Q7: Character frequency", format(text7),
                () -> frequency(text7), Map.of('a', 2, 'b', 1));

        String text8 = "swiss";
        check("Q8: First non-repeating character", format(text8),
                () -> firstUnique(text8), 'w');

        int[] left9 = {1, 4};
        int[] right9 = {2, 3, 9};
        check("Q9: Merge sorted arrays", format(left9) + " and " + format(right9),
                () -> merge(left9, right9), new int[] {1, 2, 3, 4, 9});

        int[] left10 = {1, 2, 3};
        int[] right10 = {3, 2, 7};
        check("Q10: Common elements", format(left10) + " and " + format(right10),
                () -> common(left10, right10), Set.of(2, 3));

        check("Q11: Stack (last in, first out)", "push 1, 2, 3, then pop once",
                () -> {
                    Stack stack = new Stack();
                    for (int i = 1; i <= 3; i++) stack.push(i);
                    return stack.pop();
                }, 3);

        check("Q12: Queue (first in, first out)",
                "capacity 2: add 1, add 2, remove, add 3, remove twice (first * 10 + second)",
                () -> {
                    Queue queue = new Queue(2);
                    queue.add(1);
                    queue.add(2);
                    queue.remove();
                    queue.add(3); // wraps around to the start of the array
                    return queue.remove() * 10 + queue.remove();
                }, 23);

        int[] numbers13 = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        check("Q13: Maximum subarray sum (Kadane)", format(numbers13),
                () -> maxSubarray(numbers13), 6);

        int[] numbers14 = {4, -1, 3};
        check("Q14: Bubble sort", format(numbers14),
                () -> bubbleSort(numbers14), new int[] {-1, 3, 4});

        int[] numbers15 = {5, 2, 8, 2};
        check("Q15: Merge sort", format(numbers15),
                () -> mergeSort(numbers15), new int[] {2, 2, 5, 8});

        int[] numbers16 = {7, 3, 9};
        check("Q16: Linear search (returns index)", format(numbers16) + ", target = 9",
                () -> linearSearch(numbers16, 9), 2);

        int[] numbers17 = {1, 3, 5, 7};
        check("Q17: Binary search (returns index)", format(numbers17) + ", target = 7",
                () -> binarySearch(numbers17, 7), 3);

        check("Q18: Factorial (recursion)", "5",
                () -> factorial(5), 120L);

        check("Q19: Balanced brackets", "\"{[()]}\" must be balanced and \"(]\" must not",
                () -> balanced("{[()]}") && !balanced("(]"), true);

        System.out.println("=".repeat(60));
        System.out.println("  SUMMARY");
        System.out.println("  Total exercises : " + (passed + failed));
        System.out.println("  Passed          : " + passed);
        System.out.println("  Failed          : " + failed);
        System.out.println("=".repeat(60));

        if (failed > 0) System.exit(1); // non-zero exit code signals a failure
    }
}
