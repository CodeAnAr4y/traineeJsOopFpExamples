"use strict";

/*
OOP principles
1) Encapsulation -> hide internal state + control access (private fields, getters/setters)
2) Abstraction -> expose a simple public API
3) Inheritance -> reuse/extend behavior from a parent class
4) Polymorphism -> same method name, different behavior depending on the object
*/

class BankAccount {
  // Encapsulation
  #balance = 0;

  constructor(owner, startingBalance = 0) {
    this.owner = owner;
    this.deposit(startingBalance);
  }

  // Public method to change private state
  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit must be > 0");
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("Withdraw must be > 0");
    if (amount > this.#balance) throw new Error("Not enough funds");
    this.#balance -= amount;
  }

  // Getter to read private state
  get balance() {
    return this.#balance;
  }
}

class NotificationService {
  // Base method describes what subclasses must implement
  send(message) {
    throw new Error("send() must be implemented by subclasses");
  }

  // Internal helper
  _format(message) {
    return `[NoticeService] ${message}`;
  }
}

// Inheritence
class EmailNotification extends NotificationService {
  constructor(emailAddress) {
    super();
    this.emailAddress = emailAddress;
  }
  send(message) {
    const formatted = this._format(message);
    console.log(`Email to ${this.emailAddress}: ${formatted}`);
  }
}

class SMSNotification extends NotificationService {
  constructor(phoneNumber) {
    super();
    this.phoneNumber = phoneNumber;
  }
  send(message) {
    const formatted = this._format(message);
    console.log(`SMS to ${this.phoneNumber}: ${formatted}`);
  }
}

function notifyAll(services, message) {
  // Polymorphism: each service decides how to send
  services.forEach((s) => s.send(message));
}

// Encapsulation demo:
const acc = new BankAccount("My Name", 100);
acc.deposit(50);
console.log("Balance via getter:", acc.balance);
// acc.#balance = 999; getting error (private field)

// Inheritance + Abstraction + Polymorphism demo:
const services = [
  new EmailNotification("my_name@example.com"),
  new SMSNotification("+1234567890"),
];
notifyAll(services, "Welcome!");
