// Type Aliases
// Type aliases allow you to create a new custom name for a type. This can be useful for simplifying complex types or for creating more readable code.
// Structure of an object type alias
//  type Person = {
//      name: string;
//     age: number;
//     isStudent: boolean;
//  };

//  // Example usage of the Person type alias
// const student: Person = {
//  name: "Alice",
//   age: 20,
//   isStudent: true,
// };
// console.log(student);

//  type userId = string | number;
// const user1: userId = "user123";
// const user2: userId = 456;
// console.log(user1, user2);

// export {}; // This line is added to ensure the file is treated as a module

// Interfaces
// An intrerface acias blueprints for objects, classes, or functions. It defines the structure that an object should adhere to. Interfaces can be extended and implemented by classes, making them a powerful tool for defining contracts in your code.

interface Person {
    name: string;
    age: number;
    isStudent: boolean;
}

const student: Person = {
    name: "Alice",
    age: 20,
    isStudent: true,
};
console.log(student);
interface admin {
    name: string;
    age: number;
    isAdmin: boolean;
}
const adminUser: admin = {
    name: "Bob",
    age: 30,
    isAdmin: true,
};
console.log(adminUser);
interface userId {
    id: string | number;
}
const user1: userId = { id: "user123" };
const user2: userId = { id: 456 };
console.log(user1, user2);

