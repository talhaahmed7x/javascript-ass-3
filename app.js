// ================= CHAPTER 9–10 =================

// TASK 01
var city = prompt("Enter your city name");
if (city && city.toLowerCase() === "karachi") {
    alert("Welcome to city of lights");
}

// TASK 02
var gender = prompt("Enter your gender");
if (gender && gender.toLowerCase() === "male") {
    alert("Good Morning Sir");
} else if (gender && gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am");
}

// TASK 03
var color = prompt("Enter traffic signal color");
if (color && color.toLowerCase() === "red") {
    alert("Must Stop");
} else if (color && color.toLowerCase() === "yellow") {
    alert("Ready to move");
} else if (color && color.toLowerCase() === "green") {
    alert("Move now");
}

// TASK 04
var fuel = +prompt("Enter remaining fuel in car (in litres)");
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// TASK 05
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === materialCost + laborCost) {
    alert("The cost equals");
}

if (true) {
    alert("True");
}

if ("car" < "cat") {
    alert("car is smaller than cat");
}

// TASK 06
var totalMarks = 300;
var marksObtained = +prompt("Enter your marks obtained");
var percentage = (marksObtained / totalMarks) * 100;

document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br>");

if (percentage >= 80) {
    document.write("Grade: A-one<br>Remarks: Excellent");
} else if (percentage >= 70) {
    document.write("Grade: A<br>Remarks: Good");
} else if (percentage >= 60) {
    document.write("Grade: B<br>Remarks: You need to improve");
} else {
    document.write("Grade: Fail<br>Remarks: Sorry");
}

// TASK 07
var secretNumber = 7;
var guessNumber = +prompt("Guess the secret number between 1 to 10");
if (guessNumber === secretNumber) {
    alert("Bingo! Correct answer");
} else if (guessNumber === secretNumber + 1) {
    alert("Close enough to the correct answer");
}

// TASK 08
var number = +prompt("Enter a number divisible by 3");
if (number % 3 === 0) {
    alert(number + " is divisible by 3");
}

// TASK 09
var number2 = +prompt("Enter a number to check even or odd");
if (number2 % 2 === 0) {
    alert(number2 + " is an even number");
} else {
    alert(number2 + " is an odd number");
}

// TASK 10
var temperature = +prompt("Enter temperature");
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today’s Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

// TASK 11
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");
var result;

if (operation === "+") result = num1 + num2;
else if (operation === "-") result = num1 - num2;
else if (operation === "*") result = num1 * num2;
else if (operation === "/") result = num1 / num2;
else if (operation === "%") result = num1 % num2;

if (result !== undefined) {
    alert("Result: " + result);
}

// ================= CHAPTER 12–13 =================

// TASK 01
var char = prompt("Enter a character");
var ascii = char.charCodeAt(0);
if (ascii >= 65 && ascii <= 90) alert("Uppercase letter");
else if (ascii >= 97 && ascii <= 122) alert("Lowercase letter");
else if (ascii >= 48 && ascii <= 57) alert("Number");

// TASK 02
var int1 = +prompt("Enter first integer");
var int2 = +prompt("Enter second integer");
if (int1 > int2) alert(int1 + " is larger");
else if (int2 > int1) alert(int2 + " is larger");
else alert("Both are equal");

// TASK 03
var num = +prompt("Enter a number");
if (num > 0) alert("Positive number");
else if (num < 0) alert("Negative number");
else alert("Zero");

// TASK 04
var ch = prompt("Enter a character");
if ("aeiouAEIOU".includes(ch)) alert("Vowel");
else alert("Not a vowel");

// TASK 05
var password = "Moin@123";
var userPassword = prompt("Enter your password");
if (!userPassword) alert("Please enter your password");
else if (userPassword === password) alert("Correct password");
else alert("Incorrect password");

// TASK 06
var greeting = "Good day";
var hour = 13;
if (hour < 18) alert(greeting);

// TASK 07
var time = +prompt("Enter time in 24-hour format (e.g. 1900)");
if (time >= 0 && time < 1200) alert("Good morning!");
else if (time < 1700) alert("Good afternoon!");
else if (time < 2100) alert("Good evening!");
else if (time <= 2359) alert("Good night!");
