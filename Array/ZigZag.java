package Array;

public class ZigZag {

    public static void main(String[] args) {
        int a[] = { 1, 3, 5, 6, 7 };
        int b[] = { 2, 4 };

        int c[] = new int[a.length + b.length];

        int temp = 0, temp1 = 0, i = 0;

        for (int j = 0; j < c.length; j++) {

            if (temp < a.length) {
                c[i++] = a[temp++];
            }
            if (temp1 < b.length) {
                c[i++] = b[temp1++];
            }

        }

        for (int x : c) {
            System.out.println(x);
        }

    }
}
