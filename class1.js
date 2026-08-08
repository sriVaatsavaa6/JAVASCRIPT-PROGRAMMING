// Javascript is a dynamically typed language, case-sensitive

// var - redeclared and updated (global scoped), 
// let = cannot redeclare but can be updated (block scoped means within {})
// const = cannot be redeclared and updated (block scoped means within {})
// use only let and const
// typeof only works in browser console direct and typeof null is object.
// Onject (Non primitive datatype) is a collection of values with key : value (like Struct in C).
// All other datatypes like string, number ,boolean etc are primitive datatypes.
// String concatenation "Akshay"+1 = Akshay1


console.log("Hello World");
let a = 15;
let b = 30;
x = null;
y = undefined; 
// undefined means a variable has not been assigned a value yet, while null is an intentional assignment representing an empty value.
console.log(x);
console.log(y);
const radius = 8;
a = 20;
console.log(3.1415*radius);

let big = BigInt("123");

const student = {
    fullName : "Rahul",
    age : 18,
    cgpa : 9.5,
    isPass : true
};

console.log(student['fullName']);
console.log(student.age);

const product = {
    name : "Parker Jotter",
    rating : 4,
    isDeal : true,
    price : 750
};
