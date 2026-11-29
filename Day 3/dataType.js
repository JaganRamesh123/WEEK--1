// Declare and initialize a variable with -5
let a = -5;

// Create a function to check the number
function checkNumber() {

    // Check if the number is greater than 0
    if (a > 0) {
        return "Positive";
    }

    // Check if the number is less than 0
    else if (a < 0) {
        return "Negative";
    }

    // If the number is neither positive nor negative, it is zero
    else {
        return "Zero";
    }
}

// Call the function and store the returned value in b
let b = checkNumber();

// Print the number and its result
console.log(a + " is " + b);