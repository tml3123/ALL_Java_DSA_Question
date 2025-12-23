package Abstrantion;

public class UPIPayment extends Payment {

    @Override
    void pay(double amount) {
        System.out.println("paid Rs" + amount + " using UPI");
    }

}
