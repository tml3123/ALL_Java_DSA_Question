package interfaces;

import java.util.Arrays;
import java.util.Scanner;

public class main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Payment pay = null;

        int choice = 0;

        Payment.paymentInfo();

        while (choice != 4) {
            System.out.println("\n1. UPI");
            System.out.println("2. credit Card");
            System.out.println("3. Net banking");
            System.out.println("4. Exit");
            System.out.println("choose Payment Method: ");
            choice = sc.nextInt();
            if (choice == 1) {
                pay = new UPIPayment();
            } else if (choice == 2) {
                pay = new CreditCardPayment();
            } else if (choice == 3) {
                pay = new NetBankingPayment();
            } else {
                break;
            }

            System.out.print("Enter Amount: ");
            int amount = sc.nextInt();

            pay.paymentStatus();
            pay.pay(amount);
            pay.refund(200);

            long start2 = System.currentTimeMillis();
            pay.paymentStatus();
            pay.pay(amount);
            pay.refund(200);
            long end2 = System.currentTimeMillis();

            System.out.println("Arrays.parallelSort() time : " + (end2 - start2) + " ms");

        }

        System.out.println("Thank you!");

    }

}
