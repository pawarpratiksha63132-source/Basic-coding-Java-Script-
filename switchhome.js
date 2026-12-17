console.log("calculator");

let num = 10;
let num1 = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition = " + (num + num1));
        break;
    case "-":
        console.log("Subtraction =" + (num - num1));
        break;
    case "*":
        console.log("Multiplication =" + (num * num1));
        break;
    case "/":
        console.log("Division=" + (num / num1));
        break;
    default:
        console.log("Invalid Operator");
}


console.log("Traffic signal");
let signal = "Green"

switch (signal) {
    case "Red":
        console.log("Stop");
        break;
    case "Yellow":
        console.log("get ready");
        break;
    case "Green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Singal");
}

console.log("Grading System");
let Grade = "C";

switch (Grade) {

    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "c":
        console.log("Average");
        break;
    case "D":
        console.log("Pass");
        break;
    case "F":
        console.log("Fail");
        break;
    default:
        console.log("Invalid Grade");
}


console.log("Admin role");
let role = "User";
switch (role) {
    case "admin":
        console.log("Full Access");
        break;
    case "Editor":
        console.log("Edit Access");
        break;
    case "User":
        console.log("View Access");
        break;
    default:
        console.log("No Access");
}