package MapInterface;

import java.util.HashMap;
import java.util.Map;
import java.util.Map.Entry;

public class Mapinterface {

    static void Mapinter() {

        Map<Integer, String> mp = new HashMap<>();
        mp.put(1, "taran");
        mp.put(2, "hello");
        mp.put(3, "ravi");
        // System.out.println(mp);
        // System.out.println(mp.get(2));
        // System.out.println(mp.containsKey(1));
        // System.out.println(mp.containsValue("ravi"));
        // System.out.println(mp.entrySet());
        // System.out.println(mp.remove(1));
        // System.out.println(mp.entrySet());

        for (Integer Key : mp.keySet()) {

            System.out.printf(" %d is %s \n", Key, mp.get(Key));

        }

        for (Entry<Integer, String> e : mp.entrySet()) {

            System.out.printf("%d is %s \n", e.getKey(), e.getValue());

        }

    }

    public static void main(String[] args) {

        Mapinter();
    }

}
