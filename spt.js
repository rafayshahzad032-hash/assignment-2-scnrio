// Q1

let studentName = "Ali";
const totalMarks = 300;

let english = 85;
let math = 78;
let science = 92;

let obtainedMarks = english + math + science;
let percentage = (obtainedMarks / totalMarks) * 100;

let grade;

if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}

document.write(`
<h1>Mark Sheet</h1>
<p>Student Name: ${studentName}</p>
<p>English: ${english}</p>
<p>Math: ${math}</p>
<p>Science: ${science}</p>
<p>Obtained Marks: ${obtainedMarks}</p>
<p>Percentage: ${percentage}%</p>
<p>Grade: ${grade}</p>
`);


// Q2

function myReduce(arr, callback, initialValue) {

    let accumulator;
    let startIndex;

    if (initialValue !== undefined) {
        accumulator = initialValue;
        startIndex = 0;
    } else {
        accumulator = arr[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i]);
    }

    return accumulator;
}

let numbers = [1, 2, 3, 4];

let sum = myReduce(numbers, function(total, num) {
    return total + num;
});

console.log(sum);

let multiply = myReduce(numbers, function(total, num) {
    return total * num;
}, 1);

console.log(multiply);


// Q3

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length / 2; i++) {

    let temp = arr[i];

    arr[i] = arr[arr.length - 1 - i];

    arr[arr.length - 1 - i] = temp;
}

console.log(arr);


// Q4

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let merged = [];

for (let i = 0; i < arr1.length; i++) {
    merged[merged.length] = arr1[i];
}

for (let j = 0; j < arr2.length; j++) {
    merged[merged.length] = arr2[j];
}

console.log(merged);


// Q5

let sentence = "hello world";

let words = sentence.split(" ");

let reversedSentence = "";

for (let i = words.length - 1; i >= 0; i--) {

    reversedSentence += words[i];

    if (i !== 0) {
        reversedSentence += " ";
    }
}

console.log(reversedSentence);


// Q6

// var hoisting

console.log(a);

var a = 10;


// let hoisting

// console.log(b);

// let b = 20;


// const hoisting

// console.log(c);

// const c = 30;


// function hoisting

greet();

function greet() {
    console.log("Hello");
}


// Differences

/*
var:
- hoisted
- initialized with undefined
- can access before declaration

let:
- hoisted
- cannot access before declaration

const:
- hoisted
- cannot access before declaration

function:
- fully hoisted
- can call before declaration
*/


// Q7

function login() {

    if (isLoggedIn) {
        console.log("Welcome User");
    }

    var isLoggedIn = true;
}

login();


function loginFixed() {

    let isLoggedIn = true;

    if (isLoggedIn) {
        console.log("Welcome User");
    }
}

loginFixed();


// Q8

function generateEmail(name, product, status) {

    let email = `
Hello ${name},

Your order for ${product} has been ${status}.

Thank you for shopping with us.

Regards,
ABC Store
`;

    return email;
}

let result = generateEmail("Ali", "Laptop", "confirmed");

console.log(result);


// Q9

// Performance issue example

let data = "";

for (let i = 0; i < 10000; i++) {

    data += `
    <div>
        <h1>User ${i}</h1>
    </div>
    `;
}

console.log(data);


// Better approach

let htmlArray = [];

for (let i = 0; i < 10000; i++) {

    htmlArray[htmlArray.length] = `
    <div>
        <h1>User ${i}</h1>
    </div>
    `;
}

let finalData = htmlArray.join("");

console.log(finalData);
