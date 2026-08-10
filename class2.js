//This is single line comment
/*This is
multiline code */

//ARITMETIC OPERATORS

console.log(2**3); //Exponential
console.log(6 % 3); //Modulus

let a =10;
let b = 20;
console.log("a = ",a," & b =",b);
console.log("a + b = ",a+b);

//Unary operator - Increment(++), Decrement(--)
a++;
console.log("Increment of a: ",a);

console.log("Increment of b: ",++b);

//Post increment first prints the value and then increments it, whereas pre increment - increments it and then prints.
//Similarly for Decrement also.

//ASSIGNMENT OPERATOR (+=, -=, *=, /=, %=, **=)

let c = 5;
c+=4;

let d = "20";

//COMPARISON OPERATORS (==, !=, >, <, >=, <=)

console.log("10==20 is",a==b);
console.log("10 != 20", a!=b); // Here when there is only one number in string, it is converted to number and then compared.
console.log("20 === 20", b===d);

//Difference between (== and ===), (!= and !==) is first one compares only the value, second one compares value as well as the datatype.


//LOGICAL OPERATORS (&&, ||, !)


let a1 = 40;
let a2 = 30;
let cond1 = a1>a2;
let cond2 = a1===40;
console.log("cond1 || cond2",cond1 || cond2);
console.log("!cond1", !cond1);


// CONDITIONAL STATEMENTS

//IF STATEMENT

let age = 15;

if (age > 18){
    console.log("Allowed to get DL");
}
else{
    console.log("Not Allowed to get DL");
}

let marks = 98;
// IF ELSE

if (marks > 90){
    console.log("First Class");
}
else{
    oonsole.log("Better luck next time");
}


// TERNARY OPERATOR (conditon ? true output : false output) - compact if-else statement

let result = marks > 90 ? "Congrats" : "Better luck";
console.log(result);

let op = "+";

// Switch case 
switch(op){
    case  "+":
        console.log(a1+a2);
        break;
    case  "-":
        console.log(a-b);
        break;
}


//PRACTICE QUESTION 1

//alert("Welcome"); This is used just to display text
let num = prompt("Enter a number:"); //It is used to take an input
console.log("Number:",num);


//To check if a num is multiple / divisible, its remainder must be 0
if (num % 5 === 0){
    console.log(num, "is a multiple of 5");
}
else{
    console.log(num, "is not a multiple of 5");
}



let score = prompt("Enter your score:");

if (score >= 90 && score <=100){
    console.log("Grade is A");
}
else if (score >= 70 && score < 90){
    console.log("Grade is B");
}
else if (score >= 60 && score < 70){
    console.log("Grade is C");
}
else if (score >= 50 && score < 60){
    console.log("Grade is D");
}
else if (score >= 0 && score < 50){
    console.log("Grade is F");
}