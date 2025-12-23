package String;

public class test {
    public static void main(String[] args) {
        String str = "hello";

        // for (int i = ch.length - 1; i >= 0; i--) {
        // System.out.print(ch[i]);

        // }

        // for (int i = str.length() - 1; i >= 0; i--) {
        // System.out.print(str.charAt(i));
        // }

        // StringBuffer sb = new StringBuffer(str);
        // System.out.print(sb.reverse());

        StringBuilder sbl = new StringBuilder(str);
        System.out.println("reverse : " + sbl.reverse());
    }

}
