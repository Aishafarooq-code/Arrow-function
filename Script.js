
let add = (a, b) => a + b;
let subtract = (a, b) => a - b;
let multiply = (a, b) => a * b;
let divide = (a, b) => a / b;

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(divide(10, 5));


function calculate(callback) {
    console.log(callback(4, 5));
}

calculate((a, b) => a * b);


async function loadData() {
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log("Data Loaded Successfully");
}

loadData();


function checkMarks(marks, callback) {
    if (marks >= 40) {
        callback("Passed");
    } else {
        callback("Failed");
    }
}

checkMarks(75, function(result) {
    console.log(result);
});
