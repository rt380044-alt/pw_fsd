"use strict";
// Type Aliases
// Type aliases allow you to create a new custom name for a type. This can be useful for simplifying complex types or for creating more readable code.
// Structure of an object type alias
//  type Person = {
//      name: string;
//     age: number;
//     isStudent: boolean;
//  };
const people = [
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
const student1 = {
    name: "Alice",
    age: 20,
    studentId: "S123"
};
const teacher1 = {
    name: "Charlie",
    age: 35,
    teacherId: "T456"
};
console.log(student1);
console.log(teacher1);
const partialPerson = {
    name: "David"
};
console.log(partialPerson);
const readonlyPerson = {
    name: "Eve",
    age: 28
};
console.log(readonlyPerson);
const personWithoutAge = {
    name: "Frank"
};
console.log(personWithoutAge);
