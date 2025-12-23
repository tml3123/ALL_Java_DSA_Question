package String;

import java.util.Arrays;

public class replacecharwithoccurence {
    public static void main(String[] args) {
        String str = "hellotrn";
        char RC = 'l';
        if (str.indexOf(RC) == -1) {
            System.out.println("not find any character you find");
            System.exit(0);
        }

        char[] arr = str.toCharArray();

        int cnt = 1;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == RC) {
                arr[i] = String.valueOf(cnt).charAt(0);
                cnt++;
            }
        }
        System.out.println(Arrays.toString(arr));

    }
}
