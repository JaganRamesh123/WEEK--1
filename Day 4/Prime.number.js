// Create a function to check prime number
function isPrime(a) {

    // 1 is not a prime number
    if (a <= 1) {
        return false;
    }

    // Check divisibility from 2 to the given number
    for (let i = 2; i < a; i++) {

        // If divisible, it is not a prime number
        if (a % i === 0) {
            return false;
        }
    }

    // If not divisible, it is a prime number
    return true;
}

// Declare an empty string to store prime numbers
let b = "";

// Loop from 1 to 100
for (let i = 1; i <= 100; i++) {

    // Check whether the number is prime
    if (isPrime(i)) {

        // Add prime number to the string
        b = b + i + ", ";
    }
}

// Print all prime numbers
console.log(b);
