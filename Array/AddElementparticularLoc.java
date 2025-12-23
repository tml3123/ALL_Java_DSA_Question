package Array;

public class AddElementparticularLoc {

    public static void main(String[] args) {
        int arr[] = { 1, 2, 3, 4, 5, 6 };
        int loc = 3;
        int ele = 7;
        int addar[] = new int[arr.length + 1];
        int j = 0;
        for (int i = 0; i < addar.length; i++) {
            if (i == loc) {
                addar[i] = ele;

            } else {
                addar[i] = arr[j];
                j++;
            }
        }

        for (int x : addar) {
            System.out.println(x);
        }
    }

}
