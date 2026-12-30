// Union Type- A union type allows a variable to hold  specific type multiple types of values. It is defined using the pipe (|) symbol between the types.

// Example of without union type
let value: string | number;
value = "Hello";
value = 42;

// Example of with union type
function displayValue1(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

type id = string | number;
let userId1: id = "user123";
userId1 = 456;
console.log(userId);

// Generic fxns
// function getfirstnum(arr: number[]): number {
//     return arr[0];
// }

// function getfirstnum(arr: string[]): string {
//     return arr[0];
// }

// function getfirstelem<T>(arr: T[]): T {
//     return arr[0];
// }

// const num = getfirstelem([10,20,30]);
// const str = getfirstelem(["hello", "world"]);

// console.log(num);
// console.log(str);

// interface HasLenth {
//     lenth:Number;
// }

// function logLenth<T extends HasLenth>(item: T): T {
//     console.log(item.lenth);
//     return item;
// }

// logLenth("hello");
// logLenth([10,20,30]);
// logLenth(1,2,3)

// interface Use {
//     name: string;
//     age: number;
// }

// const user: User = {
//     name: "rohit",
//     age: 22,
// }

// const user: User = {
//     name: "rohit",
//     age: 22,
// };

// interface Product {
//     name: string;
//     pricee: number;
// }

// Generic Interface
interface ApiResponse<T> {
    status: number;
    data: T;
}

interface Use {
    name: string;
    age: number;
}

const ressponse: ApiResponse<User> = {
    status: 200,
    data: {
        name: "Rohit",
        age: 26,
    },
};
console.log(ressponse.data.name);

// Utility Types
interface User {
    id: number;
    name: string;
    email: string;
}

// Partial<T>
function updateuser(id: number, data: Partial<User>): void {
    console.log(id, data);
}

updateuser(1,{
    name: "Rahul",
});

updateuser(1, {
    email: "rahul@gmail.com",
})
    
// Readonly<T>

interface Config {
    appName: string;
    version: number;
}

const config: Readonly<Config> = {
    appName: "My name",
    version: 1,
}

//config.appName = "New Name"
console.log(config.appName);

type userPreview = Pick<User, "name" | "email">;

// Record

const permission = {
    admin: true,
    editor: true,
    viewer: false,
};

// Record<k, V>
// K -> keys ka type
// V -> values ka type

type UserRoles = "admin" | "editor" | "viewer";

const permissions: Record<UserRoles, boolean> = {
    admin: true,
    editor: true,
    viewer: false,
};

type ThemeMode = "light" | "dark" | "system";

const themes: Record<ThemeMode, string> = {
    light: "white",
    dark: "black",
    system: "white|black",
};
export {};