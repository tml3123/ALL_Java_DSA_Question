package Abstrantion;

public class PaymentApp {
    public static void main(String[] args) {
        Payment payment; // abstraction ref
        payment = new UPIPayment();
        payment.paymentStarted();
        payment.pay(400);

        payment = new CreditCardPayment();
        payment.paymentStarted();
        payment.pay(1000);

    }

}
