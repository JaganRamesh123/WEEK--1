// Create a function to check whether the number is odd or even
function isOddOrEven(number) {

    // Check if the number is divisible by 2
    if (number % 2 === 0) {
        return "Even";
    } else {
        // If the number is not divisible by 2, it is odd
        return "Odd";
    }
}

// Declare and initialize a variable
let num = 7;

// Call the function and print the result
console.log(num + " is " + isOddOrEven(num));