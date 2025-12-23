package Array;

public class _secmin {

    public static void main(String[] args) {
        int arr[] = { 1, 2, 3, 4, 5, 6 };

        int min = Integer.MAX_VALUE;
        int Sec = Integer.MAX_VALUE;

        for (int i = 0; i < arr.length; i++) {

            if (arr[i] < min) {
                Sec = min;
                min = arr[i];
            } else if (arr[i] < Sec && arr[i] != min) {
                Sec = arr[i];
            }
        }

        System.out.println("2nd min : " + Sec);
    }
}