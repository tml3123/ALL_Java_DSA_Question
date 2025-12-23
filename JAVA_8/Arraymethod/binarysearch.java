package JAVA_8.Arraymethod;

import java.util.Arrays;

public class binarysearch {
    public static void main(String[] args) {
        int[] arr = { 4, 2, 4, 6, 7, 8, 4 };
        int a = Arrays.binarySearch(arr, 7);
        System.out.println(a);
    }

}
