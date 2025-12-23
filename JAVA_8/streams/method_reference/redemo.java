package JAVA_8.streams.method_reference;

public class redemo {
    public static void main(String[] args) {
        System.out.println("learning method reference: ");

        // interdowork iw = () -> {
        // System.out.println("this is do task new method..");
        // };

        interdowork iw = stuff::dostuff;
        iw.dowork();

    }
}
