package interfaces;

public class NetBankingPayment implements Payment {

    public void pay(int amount) {
        System.out.println("Paid " + amount + " using Net Banking ");
    }

    public void refund(int amount) {
        System.out.println("Refunded " + amount + " via Net Banking");
    }
}
