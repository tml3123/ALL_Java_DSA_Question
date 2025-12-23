package Recursion;

public class factorial {

    public static int ft(int n) {

        if (n == 0)
            return 1;

        int smallans = ft(n - 1);

        int ans = n * smallans;
        return ans;

    }

    public static void main(String[] args) {

        int n = 4;

        System.out.println(ft(n));

    }

}
