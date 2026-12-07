import java.util.*;

public class leaky {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int cap, rate, n, count = 0, sent, drop;
        int inp[] = new int[25];

        System.out.print("Enter Bucket Size: ");
        cap = sc.nextInt();
        System.out.print("Enter Operation Rate: ");
        rate = sc.nextInt();
        System.out.print("Enter Number of Seconds: ");
        n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            System.out.print("Enter packet size at second " + (i + 1) + ": ");
            inp[i] = sc.nextInt();
        }

        System.out.println("\nSec\tReceived\tSent\tLeft\tDropped");

        for (int i = 0; i < n; i++) {
            count += inp[i];
            drop = Math.max(0, count - cap);
            count = Math.min(count, cap);
            sent = Math.min(count, rate);
            count -= sent;

            System.out.println((i + 1) + "\t" + inp[i] + "\t\t"
                    + sent + "\t" + count + "\t" + drop);
        }

        while (count > 0) {
            sent = Math.min(count, rate);
            count -= sent;
            System.out.println("   \t0\t\t" + sent + "\t" + count + "\t0");
        }
        sc.close();
    }
}
