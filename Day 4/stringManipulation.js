// Create a function to reverse a string
function reverseString(a) {

    // Declare an empty string
    let b = "";

    // Read the string from last character to first
    for (let i = a.length - 1; i >= 0; i--) {

        // Add each character to the new string
        b = b + a[i];
    }

    // Return the reversed string
    return b;
}

// Call the function and print the result
console.log(reverseString("testleaf"));

// Test with another string
console.log(reverseString("hello"));