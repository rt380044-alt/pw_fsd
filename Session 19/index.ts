// objects

// An object is a collection of properties, where each property is a key-value pair. In TypeScript, we can define objects using interfaces or type aliases to ensure type safety.

// Example of defining an object using an interface
interface Person {
  name: string;
  age: number;
  email: string;
}

const person: Person = {
  name: "John Doe",
  age: 30,
  email: "john.doe@example.com"
};

console.log(person);

// Example of defining an object using a type alias
type Car = {
  make: string;
  model: string;
  year: number;
};

const car: Car = {
  make: "Toyota",
  model: "Camry",
  year: 2020
};

console.log(car);

// dot notation and bracket notation
// We can access object properties using dot notation or bracket notation.

console.log(person.name); // Output: John Doe
console.log(car["model"]); // Output: Camry

// dot notation
console.log(person.name); // Output: John Doe
// bracket notation
console.log(person["age"]); // Output: 30

// note: key names in objects can be strings or symbols, and they can also be computed dynamically using expressions inside square brackets.
const propertyName = "email";
console.log(person[propertyName]); // Output: john.doe@example.com

// console.log(user["name"]); // Output: John Doe
const user = {
  name: "John Doe",
  age: 30,
  email: "john.doe@example.com"
};
console.log(user["name"]); // Output: John Doe

// without destructuring
const name = user.name;
const age = user.age;
const email = user.email;

// with destructuring
const { name: userName, age: userAge, email: userEmail } = user;

console.log(userName); // Output: John Doe
console.log(userAge); // Output: 30
console.log(userEmail); // Output: john.doe@example.com


