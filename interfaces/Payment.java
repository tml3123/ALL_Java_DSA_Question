package interfaces;

interface Payment {

    int MAX_LIMIT = 1000000;

    void pay(int amount);

    void refund(int refund);

    default void paymentStatus() {
        System.out.println("Payment is proceed");

    }

    static void paymentInfo() {
        System.out.println("Support UPI, CARD, NETBANKING");
    }

}
