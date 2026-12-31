// console.log((0.1+0.2). toFixed(1))
// 0.1, 0.2

// const name = "Ritik";
// const age = 26;

console.log(process.argv);

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("What is your name?", (name) =>{
    console.log('Hello ${name}!');
    rl.close();
});

