// Create a function to reverse the string
function reverseString(a) {

    // Convert the string into characters
    let b = a.split("");

    // Declare an empty string
    let c = "";

    // Loop from last character to first
    for (let i = b.length - 1; i >= 0; i--) {

        // Add each character to the reversed string
        c = c + b[i];
    }

    // Return the reversed string
    return c;
}


// Create a function to check palindrome
function isPalindrome(a) {

    // Call the reverse function
    let b = reverseString(a);

    // Check if original and reversed strings are equal
    if (a === b) {
        return true;
    }
    else {
        return false;
    }
}


// Test the function and print the result
let a = "madam";

// Print the reversed string
console.log("Reverse string: " + reverseString(a));

// Check and print palindrome result
console.log("Is Palindrome: " + isPalindrome(a));


// Test with another string
let b = "hello";

console.log("Reverse string: " + reverseString(b));
console.log("Is Palindrome: " + isPalindrome(b));