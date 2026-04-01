'use strict';

const start = +prompt("Enter the start year:");
const end = +prompt("Enter the end year:");

let list = "<ul>";

for (let year = start; year <= end; year++) {
    if ((year % 4 === 0 && year % 100 !== 0)
        || year % 400 === 0) {
        list += "<li>" + year + "</li>";
    }
}

list += "</ul>";
document.querySelector("#target").innerHTML = list;