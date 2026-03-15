function greet() {
    console.log("Welcome to function in JavaScript")
}

greet();

function greetUser(name = "Guest") {
    console.log("Welcome, Mr/Mrs" + name)
}
greetUser("Alice");
greetUser()


function add(a,b) {
    return a+b
}
console.log(add(20,15))

function getNum(num) {
    if (num % 2 ===0) {
        return num + " is an Even number"
    }
    else {
        return num + " is an Odd number"
    }
}
console.log(getNum(15))

// function area(r) {
//     return 3.142 * r**2
// }
// console.log(area(15))

function triangle(b,h) {
return  (b*h)/2
}
console.log(triangle(10,15))

//TYPES OF FUNCTION
// 1. In-built functions
// Created for programmers by JavaScript
// 2. Custom functions
// Created by the programmer to solve particular problems
// 3. Arrow functions
// It is the modern way of creating functions
// Introduced in ES6


const area = (radius) => 3.142 * radius ** 2

console.log(area(15))