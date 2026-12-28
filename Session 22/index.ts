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

// interface Person {
//     name: string;
//     age: number;
//     isStudent: boolean;
// }

// const student: Person = {
//     name: "Alice",
//     age: 20,
//     isStudent: true,
// };
// console.log(student);
// interface admin {
//     name: string;
//     age: number;
//     isAdmin: boolean;
// }
// const adminUser: admin = {
//     name: "Bob",
//     age: 30,
//     isAdmin: true,
// };
// console.log(adminUser);
// interface userId {
//     id: string | number;
// }
// const user1: userId = { id: "user123" };
// const user2: userId = { id: 456 };
// console.log(user1, user2);


// optional properties in interfaces
// type Person = {
//     name: string;
//     age: number;
//     isStudent?: boolean; // Optional property
// };

// const student: Person = {
//     name: "Alice",
//     age: 20,
//     isStudent: true
// };
// console.log(student);

// const studentWithoutIsStudent: Person = {
//     name: "Bob",
//     age: 25
// };
// console.log(studentWithoutIsStudent);
// // optional and readonly properties in interfaces
// interface Person {
//     name: string;
//     age: number;
//     isStudent?: boolean; // Optional property
//     readonly id: string; // Readonly property
// }

// Type Array of Objects
type Person = {
    name: string;
    age: number;
    isStudent?: boolean; // Optional property
};

const people: Person2[] = [
    {
        name: "Alice",
        age: 20,
        isStudent: true
    },
    {
        name: "Bob",
        age: 25
    }
];
console.log(people);

// Type Array of Objects with Readonly Properties
interface PersonWithId {
    name: string;
    age: number;
    readonly id: string;
}

// Reusable object modeling

type Person2 = {
    name: string;
    age: number;
    isStudent?: boolean; // Optional property
};

type Student = Person & {
    studentId: string;
};
type Teacher = Person & {
    teacherId: string;
};
const student: Student = {
    name: "Alice",
    age: 20,
    studentId: "S123"
};
const teacher: Teacher = {
    name: "Charlie",
    age: 35,
    teacherId: "T456"
};
console.log(student1);
console.log(teacher1);

// utility types in TypeScript

type PartialPerson = Partial<Person>;
const partialPerson: PartialPerson = {
    name: "David"
};
console.log(partialPerson);

 type ReadonlyPerson = Readonly<Person>;
const readonlyPerson: ReadonlyPerson = {
    name: "Eve",
    age: 28
};
console.log(readonlyPerson);

// omitting properties from a type using Omit
type PersonWithoutAge = Omit<Person, "age">;
const personWithoutAge: PersonWithoutAge = {
    name: "Frank"
};
console.log(personWithoutAge);
export {}; // This line is added to ensure the file is treated as a module

// Type Aliases vs Interfaces
// Type aliases and interfaces can often be used interchangeably, but there are some differences. Interfaces can be extended and implemented by classes, while type aliases cannot. Type aliases can represent more complex types, such as unions and intersections, while interfaces are primarily used for object shapes.
