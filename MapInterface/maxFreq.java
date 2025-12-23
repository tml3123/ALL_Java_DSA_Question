package MapInterface;

import java.util.HashMap;

public class maxFreq {

    public static void main(String[] args) {
        int arr[] = { 1, 2, 3, 2, 1, 3, 5, 6, 3, 5, 3, 0 };

        HashMap<Integer, Integer> h = new HashMap<>();

        for (Integer ele : arr) {
            if (!h.containsKey(ele)) {
                h.put(ele, 1);
            } else {
                h.put(ele, h.get(ele) + 1);
            }
        }
        System.out.println(h.entrySet());

        int maxfeq = 0, anskey = -1;

        for (var e : h.entrySet()) {
            if (e.getValue() > maxfeq) {
                maxfeq = e.getValue();
                anskey = e.getKey();
            }
        }

        System.out.println(anskey);
    }

}
