package Array;

import java.util.Arrays;

public class searchDuplicateelement {
    public static void main(String[] args) {

        int arr[] = { 1, 2, 3, 2, 4, 1, 5 };

        int i = 0;

        while (i < arr.length) {

            int j = i + 1;
            while (j < arr.length) {

                if (arr[i] == arr[j]) {
                    System.out.println("that's duplicates vales :" + arr[i]);
                    break;
                }
                j++;

            }
            i++;

        }

        // another way

        Arrays.sort(arr);

        for (int k = 0; k < arr.length - 1; k++) {
            if (arr[k] == arr[k + 1]) {
                System.out.println("duplicates :" + arr[k]);
            }
        }

    }

}
