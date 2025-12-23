package Array;

public class RemoveFromParticularLocation {

    public static void main(String[] args) {
        int arr[] = { 1, 2, 3, 4, 5, 6 };

        int k = 2;

        int newarr[] = new int[arr.length - 1];

        int j = 0;
        for (int i = 0; i < arr.length; i++) {
            if (i != k) {
                newarr[j] = arr[i];
                j++;
            }
        }

        for (int x : newarr) {
            System.out.print(x);
        }

    }
}
