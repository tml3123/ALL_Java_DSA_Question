package JAVA_8.Arraymethod;

import java.util.Arrays;
import java.util.Random;

public class parallelsort {

    public static void main(String[] args) {

        int size = 5_000_000; // big array to see difference
        int[] arr1 = new int[size];
        int[] arr2 = new int[size];

        Random r = new Random();

        // fill array with random numbers
        for (int i = 0; i < size; i++) {
            int val = r.nextInt();
            arr1[i] = val;
            arr2[i] = val;
        }

        // ---------- Arrays.sort() ----------
        long start1 = System.currentTimeMillis();
        Arrays.sort(arr1);
        long end1 = System.currentTimeMillis();

        System.out.println("Arrays.sort() time  : " + (end1 - start1) + " ms");

        // ---------- Arrays.parallelSort() ----------
        long start2 = System.currentTimeMillis();
        Arrays.parallelSort(arr2);
        long end2 = System.currentTimeMillis();

        System.out.println("Arrays.parallelSort() time : " + (end2 - start2) + " ms");

    }
}
