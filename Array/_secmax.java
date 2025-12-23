package Array;

public class _secmax {

    public static void main(String[] args) {

        int arr[] = { 1, 2, 3, 4, 5, 6 };

        int L = arr[0];
        int S = -1;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] > L) {
                S = L;
                L = arr[i];
            }

        }

        System.out.println("2nd lan : " + S);
    }

}
