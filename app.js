// answer 1
function ans1() {
    let num = 3.45214;
    document.write("Number: " + num + "<br>");
    document.write("Round off value: " + Math.round(num) + "<br>");
    document.write("Floor value: " + Math.floor(num) + "<br>");
    document.write("Ceil value: " + Math.ceil(num) + "<br>");
}

// answer 2
function ans2() {
    let num = -2.673;
    document.write("Number: " + num + "<br>");
    document.write("Round off value: " + Math.round(num) + "<br>");
    document.write("Floor value: " + Math.floor(num) + "<br>");
    document.write("Ceil value: " + Math.ceil(num) + "<br>");
}

// answer 3
function ans3() {
    let num = -4;
    document.write("The absolute value of " + num + " is " + Math.abs(num) + "<br>");
}

// answer 4
function ans4() {
    let diceRoll = Math.floor(Math.random() * 6) + 1;
    document.write("Random dice value: " + diceRoll + "<br>");
}

// answer 5
function ans5() {
    let coinFlip = Math.floor(Math.random() * 2) + 1;
    let result = (coinFlip === 1) ? "Heads" : "Tails";
    document.write("Random coin value: " + result + "<br>");
}

// answer 6
function ans6() {
    let randomNum = Math.floor(Math.random() * 100) + 1;
    document.write("Random number between 1 and 100: " + randomNum + "<br>");
}

// answer 7
function ans7() {
    let userWeight = prompt("Enter your weight in kilograms:");
    document.write("Your weight is " + userWeight + " kilograms.<br>");
}

// answer 8
function ans8() {
    let secretNumber = Math.floor(Math.random() * 10) + 1;
    let userGuess = prompt("Guess the secret number between 1 and 10:");
    if (userGuess == secretNumber) {
        document.write("Congratulations! You guessed the correct number.<br>");
    } else {
        document.write("Sorry, the correct number was " + secretNumber + ".<br>");
    }
}