"use strict";
// Union Type- A union type allows a variable to hold  specific type multiple types of values. It is defined using the pipe (|) symbol between the types.
// Example of without union type
let value;
value = "Hello";
value = 42;
// Example of with union type
function displayValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(2));
    }
}
let userId = "user123";
userId = 456;
console.log(userId);
const ressponse = {
    status: 200,
    data: {
        name: "Rohit",
        age: 26,
    },
};
console.log(ressponse.data.name);
// Partial<T>
function updateuser(id, data) {
    console.log(id, data);
}
updateuser(1, {
    name: "Rahul",
});
updateuser(1, {
    email: "rahul@gmail.com",
});
const config = {
    appName: "My name",
    version: 1,
};
//config.appName = "New Name"
console.log(config.appName);
// Record
const permission = {
    admin: true,
    editor: true,
    viewer: false,
};
const permissions = {
    admin: true,
    editor: true,
    viewer: false,
};
const themes = {
    light: "white",
    dark: "black",
    system: "white|black",
};
