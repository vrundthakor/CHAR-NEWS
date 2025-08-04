class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }


class Dog extends Animal {
    void sound() {   // Overriding
        System.out.println("Dog barks");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();  // Upcasting (runtime polymorphism)
        a.sound();  // Dog's sound() is called, not Animal's
    }
}
