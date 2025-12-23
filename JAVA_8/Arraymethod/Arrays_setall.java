package JAVA_8.Arraymethod;

import java.util.Arrays;

public class Arrays_setall {

    public static void main(String[] args) {

        // Arrays.setAll() is used to set each element of an array using a function
        // (lambda).
        int[] arr = new int[5];
        Arrays.setAll(arr, i -> i * 10);
        System.out.println(Arrays.toString(arr));

    }
}
