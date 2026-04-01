'use strict';

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

const studentName = prompt("Enter the student's name:");
const randomNum = getRandomInt(4);

let house = "";

if (randomNum === 0) {
    house = "Gryffindor";
} else if (randomNum === 1) {
    house = "Slytherin";
} else if (randomNum === 2) {
    house = "Hufflepuff";
} else {
    house = "Ravenclaw";
}

document.querySelector("#target").innerHTML = studentName + ", you are " + house + ".";