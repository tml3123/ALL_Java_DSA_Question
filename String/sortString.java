package String;

import java.util.Arrays;

public class sortString {

    public static void main(String[] args) {
        String str = "rock";

        char temp;
        char ch[] = str.toCharArray();

        for (int i = 0; i < ch.length; i++) {
            for (int j = i + 1; j < ch.length; j++) {

                if (ch[i] > ch[j]) {
                    temp = ch[i];
                    ch[i] = ch[j];
                    ch[j] = temp;
                }

            }
        }

        System.out.println(new String(ch));

        String st = "herry";
        char[] chA = st.toCharArray();
        Arrays.sort(chA);
        System.out.println(new String(chA));

    }

}
