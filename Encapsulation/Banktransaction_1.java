package Encapsulation;

public class Banktransaction_1 {

    private int balance;

    public void deposite(int dep) {

        balance += dep;
    }

    public void withdrawl(int wd) {

        balance -= wd;

    }

    public double getbalance() {
        return balance;
    }

}
