package interfaces;

public class CreditCardPayment implements Payment {

    public void pay(int amount) {
        System.out.println("refunded " + amount + " via UPI");
    }

    public void refund(int amount) {
        System.out.println("refunded " + amount + " to credit Card");
    }

}
