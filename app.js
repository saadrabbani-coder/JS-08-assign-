// 01
let num = parseFloat(prompt("Enter a positive number:"));
if(num>=0){
document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num)+"<br><br>");
}else{
    document.writeln("Plz Enter positive floating point number only."+"<br><br>");
}
//02
let nums = parseFloat(prompt("Enter a NEGATIVE floating point number:"));

if (nums < 0) {
    document.write("Number: " + nums + "<br>");
    document.write("Round off value: " + Math.round(nums) + "<br>");
    document.write("Floor value: " + Math.floor(nums) + "<br>");
    document.write("Ceil value: " + Math.ceil(nums)+"<br><br>");
} else {
    document.write(" Please enter a NEGATIVE floating point number only."+"<br><br>");
}
//03

let userValue = parseFloat(prompt("Enter any number:"));

document.write("Absolute value of"+userValue+"is" + Math.abs(userValue)+"<br><br>");
//04

let diceResult = Math.floor(Math.random() * 6) + 1;
let diceRes = Math.floor(Math.random() * 6) + 1;
document.write("Dice value: " + diceRes+"<br><br>");
document.write("Dice value: " + diceResult+"<br><br>");

//05
let coinOutcome = Math.floor(Math.random() * 2);

if (coinOutcome === 0) {
    document.write("Coin Value: Head"+"<br><br>");
} else {
    document.write("Coin Value: Tail"+"<br><br>");
}

//06

let randomValue = Math.floor(Math.random() * 100) + 1;

document.write("Random number between 1 and 100: " + randomValue+"<br><br>");

//07

let userWeightInput = prompt("Enter your weight (e.g., 50, 50kgs, 50.2kgs):");

let userWeight = parseFloat(userWeightInput);

if (!isNaN(userWeight) && userWeight > 0) {
    document.write("Your Weight is "+userWeight + " kg");
} else {
    document.write("Invalid input!"+"<br><br>");
}
//08

let secretNumber = Math.floor(Math.random() * 10) + 1;

let userGuess = parseInt(prompt("Guess the secret number (1-10):"));

if (!isNaN(userGuess) && userGuess >= 1 && userGuess <= 10) {
    if (userGuess === secretNumber) {
        document.write(" Congrats! You guessed it!");
    } else {
        document.write("Try again! Secret number was: " + secretNumber);
    }
} else {
    document.write("Invalid input!");
}


