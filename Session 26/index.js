"use strict";
// Symbols It is a data type that creates a unique value every time you call.
const id1 = Symbol("userId");
const id2 = Symbol("userId");
console.log(id1 === id2);
const secrectid = Symbol("id");
const user = {
    id: 101,
    name: "krish",
    [secrectid]: 999,
};
console.log(user.id);
console.log(user[secrectid]);
;
const bankAcount = {
    balance: 500,
};
const accountProxy = new Proxy(bankAcount, {
    get(target, prop, reciver) {
        console.log('Accessing property: ${String(prop)}');
        return Reflect.get(target, prop, reciver);
    }
});
console.log(accountProxy.balance);
