package String;

public class removespecialcharacter {

    public static void main(String[] args) {
        String str = "%t$a&r*a^n";

        String t = str.replaceAll("[^a-zA-Z0-9]", "");

        System.out.println(t);

    }
}
