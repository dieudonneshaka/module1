'use strict';

const year = +prompt("Enter a year:");

let message = year + " is not a leap year.";

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    message = year + " is a leap year.";
}

document.querySelector("#target").innerHTML = message;