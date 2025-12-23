package Encapsulation;

public class Loginvalidation {

    private String username = "taran";
    private int password = 1221;

    public boolean validation(String s, int p) {

        if (username.equals(s) && password == p) {

            System.out.println("you are valid user");
            return true;
        } else {
            System.out.println("invalid:");
        }

        return false;

    }

}
