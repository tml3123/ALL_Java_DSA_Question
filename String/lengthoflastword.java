package String;

public class lengthoflastword {

    public static void main(String[] args) {
        String str = "hello i am tarundeep";
        String st[] = str.split(" ");

        String last = st[st.length - 1];

        System.out.println(last.length());

        // another way using charAt

        int count = 0;
        for (int i = str.length() - 1; i >= 0; i--) {
            if (str.charAt(i) != ' ') {
                count++;
            } else {
                break;
            }
        }
        System.out.println("another: " + count);

    }

}
