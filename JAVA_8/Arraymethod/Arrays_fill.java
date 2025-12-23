package JAVA_8.Arraymethod;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Arrays_fill {
    public static void main(String[] args) {

        int[] arr = new int[5];
        Arrays.fill(arr, 10);
        System.out.println(Arrays.toString(arr));

        int[] arr1 = { 1, 2, 3, 4, 5 };
        Arrays.fill(arr1, 1, 4, 9);
        System.out.println(Arrays.toString(arr1));

        char[] ch = new char[4];
        Arrays.fill(ch, 'A');
        System.out.println(Arrays.toString(ch));

        List<Integer> list = new ArrayList<>();
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(4);
        Collections.fill(list, 10);
        System.out.println(list);

    }

}
