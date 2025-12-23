package BIT_manipulation;

import Array.reverse;

public class bit_manupulation {

    public static void main(String[] args) {

        int n = 1;
        StringBuilder res = new StringBuilder();
        while (n > 0) {
            if (n % 2 == 1) {
                res.append('1');
            } else
                res.append('0');
            n = n / 2;
        }

        System.out.println(res.reverse());
    }

}
