'use strict';

const numRolls = +prompt("How many dice do you want to roll?");
let sum = 0;

for (let i = 1; i <= numRolls; i++) {
    const roll = Math.floor(Math.random() * 6) + 1;
    sum += roll;
}

document.querySelector("#target").innerHTML =
    "The sum of " + numRolls + " dice rolls is " + sum + ".";