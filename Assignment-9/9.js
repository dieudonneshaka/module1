'use strict';

const num = +prompt("Enter an integer:");
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    document.querySelector("#target").innerHTML = num + " is a prime number.";
} else {
    document.querySelector("#target").innerHTML = num + " is NOT a prime number.";
}