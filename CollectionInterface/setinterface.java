package CollectionInterface;

import java.util.HashSet;
import java.util.LinkedHashSet;

public class setinterface {

    static void Linkedlisthashset() { // preverse order
        LinkedHashSet<Integer> h = new LinkedHashSet<>();

        h.add(2);

        h.add(4);
        h.add(7);
        h.add(2);
        h.add(45);
        h.add(6);
        h.add(76);
        for (Integer i : h) {
            System.out.println(i);
        }

    }

    static void hashset() { // unorder--------

        HashSet<Integer> h = new HashSet<>();
        h.add(2);

        h.add(4);
        h.add(7);
        h.add(2);
        h.add(45);
        h.add(6);
        h.add(76);
        System.out.println(h);
    }


    public static void main(String[] args) {

        hashset();
    }

}
