package Abstrantion;

abstract public class Payment {

    abstract void pay(double amount);

    void paymentStarted() {

        System.out.println("payment process started...");
    }

}
