package Array;

public class missingNum {
    public static void main(String[] args) {
        int[] ar = { 1, 2, 4, 5 };
        int n = 5;

        // Step 1: Find missing number
        int exp = n * (n + 1) / 2;

        int act = 0;
        int i = 0;

        while (i < ar.length) {
            act += ar[i];
            i++;
        }

        int missing = exp - act;
        System.out.println("Missing Number = " + missing);

        // Step 2: Insert missing number into new array
        int arr[] = new int[ar.length + 1];

        int j = 0, k = 0;

        while (j < ar.length) {
            if (ar[j] < missing) {
                arr[k] = ar[j];
                j++;
                k++;
            } else {
                break;
            }
        }

        // insert missing number
        arr[k] = missing;
        k++;

        // copy remaining elements
        while (j < ar.length) {
            arr[k] = ar[j];
            j++;
            k++;
        }

        // print final array
        System.out.println("Array after inserting missing element:");
        for (int x : arr) {
            System.out.println(x);
        }
    }
}
