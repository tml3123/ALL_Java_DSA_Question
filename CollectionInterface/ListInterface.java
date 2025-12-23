package CollectionInterface;

import java.util.*;

public class ListInterface {

    static void ArrayListElement() {

        // can use LinkList on ArrayList with same methods
        ArrayList<Integer> al = new ArrayList<>();
        al.add(1);
        al.add(2);
        al.add(3);
        al.add(4);
        System.out.println(al);
        System.out.println(al.get(2));
        al.set(2, 66);
        System.out.println(al);

        System.out.println(al.contains(66));

    }

    static void Linkedlit() {
        LinkedList<Integer> al = new LinkedList<>();
        al.add(1);
        al.add(2);
        al.add(3);
        al.add(4);
        System.out.println(al);
        System.out.println(al.get(2));
        al.set(2, 66);
        System.out.println(al);

        System.out.println(al.contains(66));
    }

    static void stacts() {
        Stack<String> st = new Stack<>();
        st.push("pw");
        st.push("2nd");
        st.push("3rd");
        st.push("4th");
        st.push("5th");
        System.out.println(st);
        System.out.println(st.peek());
        System.out.println(st.pop());
        System.out.println(st.size());
        System.out.println(st.empty());

    }

    public static void main(String[] args) {

        ArrayListElement();

    }

}
