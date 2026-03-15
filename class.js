class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    hello() {
        return `Hi, my name is ${this.name}nd I am ${this.age} years old`;
    }
}
let person1 = new Person("Kevin", 21)
console.log(person1.hello());

class Product {
    constructor(name, product, price) {
        this.name = name
        this.product = product
        this.price = price
    }

    purchase() {
        return `${this.name} purchased ${this.product} and it cost $${this.price}`;
    }
}

let buyer1 = new Product("Lanre", "jeans, jacket, sneakers,with a sunglass, 1500");
console.log(buyer1.purchase());

class Car {
    constructor(color, model, price) {
        this.color = color
        this.model = model
        this.price = price
    }
    purchase() {
        return `Mr Badmus  purchased ${this.model} and it cost $${this.price}`;
    }
}

let owner1 = new Car("A black", "Mercede Benz", 30000);
console.log(owner1.purchase())

//INHERITANCE
class Student extends Person {
    constructor(name, age, course) {
        super(name, age)
        this.course = course
    }

    study() {
        return `${this.name} is studying ${this.course} at the age of ${this.age}`
    }
}

let student1 = new Student("Alice", 23, "Web Development")
console.log(student1.study())
console.log(student1.hello())

// ENCAPSULATION
class BankAccount {
    #balance;

    constructor(balance) {
        this.#balance = balance;
    }

    getBalance() {
        return this.#balance
    }

    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid amount");
            return;
        }
        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("Insufficient funds")
            return;
        }
        this.#balance -= amount
    }
}

let account1 = new BankAccount(1000000)
account1.deposit(1000000)
account1.withdraw(500000)
console.log(account1.getBalance())

// ABSTRACTION

class CoffeeMachine {
    start () {
        console.log("The machine has started");
    }

    brew() {
        console.log("The coffee is brewing")
    }
    makeCoffee() {
        this.start();
        this.brew();
        console.log("Coffee is ready")
    }
 }
 let coffee = new CoffeeMachine()
 coffee.makeCoffee();

 // POLYMORPHISM

class ATM {
    pay(amount) {
        return `You have paid $${amount} using the ATM`
    }
}
class OnlinePayment extends ATM {
    pay(amount) {
        return `You paid $${amount} using online payment method`
    }
}

class BankTransfer extends ATM {
    pay(amount) {
        return `You used bank transfer to pay amount $${amount}`
    }
}
let payments = [new ATM(), new OnlinePayment(), new BankTransfer()]

payments.forEach((payment) => {
    console.log(payment.pay(2000))
})

// //HTTP REQUEST METHODS
// 1. GET Request
// 2. POST Request
// 3. PUT Request
// 4. PATCH Request
// 5. DELETE Request