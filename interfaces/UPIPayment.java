package interfaces;

public class UPIPayment implements Payment {

    public void pay(int amount) {
        if (amount <= MAX_LIMIT) {

            System.out.println("Paid " + amount + " using UpI");
        }
    }

    public void refund(int refund) {

        System.out.println("Refunded " + refund + " via UPI");
    }

}
