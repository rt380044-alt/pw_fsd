// QuerrySelecter
// QuerrySelecter it returns the first matching element 

const heeading = document.querySelector("h1");
const btn = document.querySelector(".btn")

// QuerySelectorAll

const buttons = document.querySelectorAll(".btn");

// Return Nodelist

buttons.forEach((buttons)=>{
    console.log(buttons.textContent);
});


const emailInput = document.querySelector("email") as HTMLInputElement
console.log(emailInput.value);

// Ts Generally Seens this as Element | null

// Event Listeners

// Syntax: element.addEventListener("event",handler)

const btn = document.querySelector("button");

btn?.addEventListener("click",()=>{
    console.log("button Clicked");
});
function handleclick(){
    console.log("Button Clicked");
}

btn?.removeEventListener("click", handleclick)

const from = document.querySelector("form");

from?.addEventListener("submit", (e)=>{
    e.preventDefault()
    console.log("From has been submitted");

})
// UI - Dynamic Update

const input = document.querySelector("#name") as HTMLInputElement;
const display = document.querySelector("#displayy")!;

input.addEventListener("input", ()=>{
    const currentVal = input.value

    display.innerHTML = currentVal
});

// From Handling

const form = document.querySelector("#SignupFrom")!
const nameInput = document.querySelector("#name") as HTMLInputElement

const emailInput = document.querySelector("#email") as HTMLInputElement
// FromData

const FormData = new FormData(form);






