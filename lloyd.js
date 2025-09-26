// 1. If Statement: Check if age is 18 or above
function checkAge() {
    let age = parseInt(document.getElementById("ageInput").value);
    let output = "";

    if (!isNaN(age)) {
        if (age >= 18) {
            output = "You are an adult.";
        } else {
            output = "You are not an adult.";
        }
    } else {
        output = "Please enter a valid age.";
    }

    document.getElementById("ageOutput").textContent = output;
}

// 2. If...Else Statement: Check if number is even or odd
function checkEvenOdd() {
    let number = parseInt(document.getElementById("numberInput").value);
    let output = "";

    if (!isNaN(number)) {
        if (number % 2 === 0) {
            output = "The number is even.";
        } else {
            output = "The number is odd.";
        }
    } else {
        output = "Please enter a valid number.";
    }

    document.getElementById("numberOutput").textContent = output;
}

// 3. Nested If Statement: Check score category
function checkScore() {
    let score = parseInt(document.getElementById("scoreInput").value);
    let output = "";

    if (!isNaN(score)) {
        if (score >= 90) {
            output = "Excellent";
        } else if (score >= 80) {
            output = "Good";
        } else if (score >= 70) {
            output = "Fair";
        } else {
            output = "Failed";
        }
    } else {
        output = "Please enter a valid score.";
    }

    document.getElementById("scoreOutput").textContent = output;
}
