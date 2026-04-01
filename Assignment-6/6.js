'use strict';

const confirmCalc = confirm("Should I calculate the square root?");

let output = "";

if (confirmCalc) {
    const num = +prompt("Enter a number:");
    if (num < 0) {
        output = "The square root of a negative number is not defined.";
    } else {
        const sqrt = Math.sqrt(num);
        output = "The square root of " + num + " is " + sqrt + ".";
    }
} else {
    output = "The square root is not calculated.";
}

document.querySelector("#target").innerHTML = output;