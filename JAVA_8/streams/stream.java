package JAVA_8.streams;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class stream {
    public static void main(String[] args) {

        // create list to print even number

        List<Integer> lt1 = List.of(2, 4, 50, 3, 22, 5);

        // List<Integer> stream = lt1.stream()
        // .filter(i -> i % 2 == 0)
        // .collect(Collectors.toList());

        // List<Integer> newlist =
        // stream.filter(i->i%2==0).collect(Collectors.toList());

        // System.out.println(stream);

        List<Integer> newlist1 = lt1.stream().map(i -> i % 2 == 0 ? i : null).collect(Collectors.toList());
        newlist1.forEach(
                System.out::println);

    }

}
