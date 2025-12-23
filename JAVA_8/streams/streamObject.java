package JAVA_8.streams;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

public class streamObject {
    public static void main(String[] args) {

        // Stream<Object> emptystream = Stream.empty();
        // System.out.println(emptystream.count());

        List<Integer> lt2 = new ArrayList<>();
        lt2.add(12);
        lt2.add(1);
        lt2.add(142);
        Stream<Integer> st2 = lt2.stream();
        st2.forEach(System.out::println);

        // String name[] = { "hello", "kiew", "chal ooye" };
        // Stream<String> sc = Stream.of(name);
        // sc.forEach(e -> {
        // System.out.println(e);
        // });

        Stream<String> stream = Stream.<String>builder()
                .add("Alice")
                .add("Bob")
                .add("Charlie")
                .build();
        stream.forEach(System.out::println);

    }

}
