import { emit } from "cluster";
import console from "console";
import { promises, resolve } from "dns";
import { EventEmitter} from "events"

const emitter = new EventEmitter()

// on() - listen for an event
// emit() - trigger an event

emitter.on("login", () => {
    console.log("User logged in!");
}
)

emitter.emit("login")

emitter.on("orderplaced", ()=>{
    console.log("Oreder recieved");
}
)
emitter.emit("orderplaced")
emitter.on("orderplaed", (name, amount)=>{
    console.log(`${name} placed an order worth ${amount}`)
})

emitter.emit("orderPlaced", "Sumit", 2500)

emitter.on("orderplaced", (name)=>{ 
    console.log (`Generating an invoice for ${name} and for amount ${amount}`);
})

emitter.emit("orderplaced","Sumit", 2500);

emitter.on("orderplaced", async()=>{
    console.log("sending email......");

    await new promises(resolve=> setTimeout(resolve,2000))
    console.log("Email sent")
})

console.log("Before event");
emitter.emit("orderplaced")
console.log("After event");

// Crypto
// password: rahul123. 
// Hash: 1828fkj5jd38ii0fh67

// original date -> Hash
// Hash -> Original data

const hash = crypto.createHash("sha256").update('hello').digest("hex")
console.log(hash);

const randomValue = crypto.randomBytes(4)

console.log(randomValue)
// Byte -> 1 Byte = 4 bits
// 4 Byte -> 4*8 = 32 bits


// data -> encrypt -> (key)
// encrypt (key) -> data

// keys -> Public -> shared to everyone
// private -> Cannot be shsred.

const alogorithm = "aes-256-cbc" // most common encryptiom algo.

const key = crypto.randombytes(32)

const iv = crypto.randomBytes(16)

const message = "Hello Ankit and Sunil"

// cipher

const cipher = crypto.createCipheriv(alogorithm,key,iv)

let encripted = cipher.update(message, "utf-8","hex")

encripted += cipher.final("hex")
console.log("encrypted:", encripted);

// description:

const decipher = crypto.creatDecipheriv(alogorithm,key,iv)

let decrypeted = decipher.update(encripted,"hex","utf-8")

decrypeted += decipher.final("utf-8")

console.log("decrypted:", decrypeted);

// UUID'S.
// Unique identifier
// Sumit -> Diff UUID'S
// Sumit -> Diff UUID'S

// const id = crypto.randomUUID();

// console.log(id);

// Primary process - main worker used for creating and managing other workers
// worker process - A seperate node.js process that handls incoming requests




