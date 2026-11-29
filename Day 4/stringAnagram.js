// Create a function to find the length of the last word
function lastWordLength(a) {

    // Remove extra spaces
    let b = a.trim();

    // Split the string into words
    let c = b.split(" ");

    // Get the last word
    let d = c[c.length - 1];

    // Return the length of the last word
    return d.length;
}

// Call the function and print the result
console.log(lastWordLength("Hello World"));
console.log(lastWordLength("   fly me   to   the moon  "));


// Create a function to check if two strings are anagrams
function isAnagram(a, b) {

    // Remove spaces and convert to lowercase
    let c = a.replaceAll(" ", "").toLowerCase();
    let d = b.replaceAll(" ", "").toLowerCase();

    // Sort the characters
    let e = c.split("").sort().join("");
    let f = d.split("").sort().join("");

    // Compare the sorted strings
    if (e === f) {
        return true;
    }
    else {
        return false;
    }
}

// Call the function and print the result
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));