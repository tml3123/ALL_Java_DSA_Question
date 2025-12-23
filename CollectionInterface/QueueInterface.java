package CollectionInterface;

import java.util.ArrayDeque;
import java.util.Comparator;
import java.util.Deque;
import java.util.LinkedList;
import java.util.PriorityQueue;

public class QueueInterface {

    static void DequeExam() {
        Deque<Integer> d = new ArrayDeque<>();
        d.addLast(4);

        d.addFirst(3);

        d.addLast(4);

        System.out.println(d);

    }

    static void PriorityQueuecomparator() {
        PriorityQueue<Integer> p = new PriorityQueue<>(Comparator.reverseOrder());
        p.add(10);
        p.add(7);
        p.add(0);
        p.add(2);
        System.out.println(p);
        System.out.println(p.peek());
        System.out.println(p);

    }

    static void PriorityQueue() { // it give min val on priority basis
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(10);
        pq.add(7);
        pq.add(0);
        pq.add(2);
        System.out.println(pq);
        System.out.println(pq.peek());
        System.out.println(pq);

    }

    static void Linkedlistqueue() {

        LinkedList<Integer> q = new LinkedList<>();

        q.offer(1);
        q.offer(2);
        q.offer(3);

        System.out.println(q);
        System.out.println(q.peek());
        System.out.println(q.poll());
        System.out.println(q.peek());
        System.out.println(q.isEmpty());
        System.out.println(q.size());

    }

    public static void main(String[] args) {

        // Linkedlistqueue();
        // PriorityQueue();
        // PriorityQueuecomparator();
        DequeExam();

    }

}
