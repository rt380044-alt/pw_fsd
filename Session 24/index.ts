// Classes - Class is a blueprint used to creat objects
// Object - Actual instance created from the blue print.
// Properties - Data stored in an objeect
// Methods - Functions defined inside a class

class User1 {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet(): void {
        console.log('hello I am ${this.name}');
    }
}

const user1 = new User("ritik", 26);
const user = new User("Amit", 23);

user1.greet();
user1.greet();

// Constructor: is an specific mathod that runs automatically when you creat an object using new.
// without parameter properties
// class Product {
//     name: string;
//     price: number;

//     constructor(name: string, price: number) {
//         this.name =name;
//         this.price = price;
//     }
// }


// With Parameter properties

class Product1 {
    constructor(
        public name: string,
        public price: number,
    ) {}
}

// const p1 = new product("Laptop", 50000);
// console.log(p1.name);

// Class Methods: a methods is a function declared inside a class which describs what an object an do.
class BankAccount {
    private blance: number = 0;

    deposit (amount: number) {
        if (amount <= 0) {
            throw new Error("Invalid amount");
        }
        this.blance += amount;
        return this.blance;
    }

    getBlance(): number {
        return this.blance;
    }
}

const account = new BankAccount();

account.deposit(1000);
// account.blance
console.log(account.getBlance());

class Temperature {
    private celcius1: number = 0;
    get fahrenheit(): number {
        return (this,this.celcius *9) / 5 + 32;
    }

    set celcius(value: number) {
        this.celcius = value;
    }
    
}

const temp = new Temperature();

temp.celcius = 25;

console.log(temp.fahrenheit);

// Inhertance

class Vehicle {
    constructor(brand: string)

    start(): void {
        console.log("Engine Running");

        class ElectricCar extends Vehicle {
            start(): void {
                console.log("Silent EV boot up");
            }
        }
    }
}
const car = new ElectricCar("Tesla");
console.log(car.brand);
car.start();



