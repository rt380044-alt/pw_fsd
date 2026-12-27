// Try and Catch

console.log("Program starts");

try {
    console.log("Inside try block");
    let result = 10 / 0;
    console.log(result);
} catch (error: any) {
    console.log("An error occurred:", error.message);
} finally {
    console.log("Finally block executed");
}

try{
    throw new Error("This is a custom error");
} catch (error: any) {
    console.log("An error occurred:", error.message);
} finally {
    console.log("Finally block executed");
}

try {
    let obj: any = null;
    console.log(obj.property); // This will throw an error
} catch (error: any) {
    console.log("An error occurred:", error.message);
} finally {
    console.log("Finally block executed");
}

//API

//Rest API
//Representation State Transfer
//Rest API generally uses HTTP methods
//GET -> Fetching products
// POST -> add a new user details
// PUT -> update an existing user details
// DELETE -> deleting info from backend
// PATCH -> sirf username ko update karna

// API
// 1. Network failure
// 2. Server error - 500 Internal Server Error
// 3. wrong eror - HTTP bad(request)(api/product/99999)

try {
    let response = await fetch("https://api.example.com/products/99999");
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    let data = await response.json();
    console.log(data);
} catch (error: any) {
    console.error("An error occurred:", error.message);
}

//number of products
try {
    let response = await fetch("https://api.example.com/products");
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    let data = await response.json();
    console.log(data);
} catch (error: any) {
    console.error("An error occurred:", error.message);
}

//null
try {
    let response = await fetch("https://api.example.com/products/99999");
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    let data = await response.json();
    console.log(data);
} catch (error: any) {
    console.error("An error occurred:", error.message);
}
const user:any = null;
try {
    console.log(user?.name); // This will throw an error
} catch (error: any) {
    console.error("An error occurred:", error.message);
}

// null vs undefined
let a: number | null = null;
console.log(a); // Output: null

let b: number | undefined = undefined;
console.log(b); // Output: undefined

const obj: { name?: string } = {};
console.log(obj.name); // Output: undefined

const obj2: { name: string | null } = { name: null };
console.log(obj2.name); // Output: null
// null = null value, explicitly assigned
const obj3: { name: string | undefined } = { name: undefined };
console.log(obj3.name); // Output: undefined
// undefined = value not assigned, default value

const username: string | null = null;
if (username === null) {
    console.log("Username is null");
} else {
    console.log("Username is:", username);
}

// Json
const jsonData = '{"name": "John", "age": 30}';
const parsedData = JSON.parse(jsonData);
console.log(parsedData.name); // Output: John
console.log(parsedData.age); // Output: 30

// Accessing properties using bracket notation
const propertyName = "name";
console.log(parsedData[propertyName]); // Output: John

// Accessing properties using dot notation
console.log(parsedData.name); // Output: John
console.log(parsedData.age); // Output: 30

// Accessing properties using bracket notation with variables
const ageProperty = "age";
console.log(parsedData[ageProperty]); // Output: 30

// Accessing properties using bracket notation with string literals
console.log(parsedData["name"]);

// Accessing properties using bracket notation with string literals
console.log(parsedData["age"]); // Output: 30

// Accessing properties using bracket notation with variables
const nameProperty = "name";
console.log(parsedData[nameProperty]); // Output: John

// Accessing properties using bracket notation with variables
const ageProperty2 = "age";
console.log(parsedData[ageProperty2]); // Output: 30

// Get
console.log(parsedData["name"]); // Output: John
console.log(parsedData["age"]); // Output: 30


const jsonString = JSON.stringify(parsedData);
console.log(jsonString); // Output: {"name":"John","age":30}
export {};