package Recursion;

public class fibonacci {

    static int fab(int n) {
        if (n == 0 || n == 1)
            return n;

        int cur = fab(n - 1) + fab(n - 2);

        return cur;
    }

    public static void main(String[] args) {

        int n = 6;
        System.out.println(fab(n));

    }

}
