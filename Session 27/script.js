// Synchronous

console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

// Asynchronous
console.log("Task 1");

setTimeout(() => {
    console.log("Task 2");
}, 2000);

console.log("Task 3");

// Bloking I/0
// I/0 -> Input/Output

// const fs = require("fs");
// const data = fs.readFileSync("text.txt", "utf-8",)

// Non Bloking I/0
const fs = require("fs");
 fs.readFile("text.txt", "utf-8", (err, data) =>{
    if(err) {
        console.log(err);
        return;
    }
console.log(data);
console.log("Next task");
 })



