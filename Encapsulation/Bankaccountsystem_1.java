package Encapsulation;

public class Bankaccountsystem_1 {

    public static void main(String[] args) {

        Banktransaction_1 t = new Banktransaction_1();

        t.deposite(2000);
        System.out.println(t.getbalance());

    }
}
