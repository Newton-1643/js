// Primitive

// 7 types : String, Number, Boolean, null, undefined, symbol, bigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 34323252353243252135n


// Reference (Non primitive)

// Array, Objects, Functions

const heroes = ["shaktimnan", "naagraj", "doga"];
let myObj = {
    name : "rahul",
    age : 22, 
}

const myFunction = function(){
    console.log("Hello World");
}

console.log(typeof bigNumber);

// https://262.ecma-international.org/5.1/#sec-11.4.3