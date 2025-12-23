package Recursion;

public class Reverse {

    static void reverse(int[] arr, int st, int end) {

        if (st >= end) {
            return;
        }

        int temp;
        temp = arr[st];
        arr[st] = arr[end];
        arr[end] = temp;

        reverse(arr, st + 1, end - 1);

    }

    public static void main(String[] args) {

        int arr[] = { 1, 2, 3, 4, 5, 6 };
        int start = 0;
        int end = arr.length - 1;

        reverse(arr, start, end);

        for (int x : arr) {
            System.out.print(" " + x);
        }

    }

}
