package JAVA_8.streams;

import java.util.List;
import java.util.stream.Collectors;

public class streamMethods {

    public static void main(String[] args) {

        // filter is the boolean value fun and take predicate

        // map(function )
        // we can perform each element operation

        List<String> names = List.of("Aman", "ankit", "arun", "athrv", "anat", "herry");
        List<String> newNames = names.stream().filter(e -> e.startsWith("A")).collect(Collectors.toList());

        newNames.forEach(
                System.out::println);

    }

}
