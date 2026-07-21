// lets you to make desision in you program

// why we use them
//Sometimes we want to run code only when something is true.

// For example:

// Login only if password is correct.
// Give discount only if age > 18.
// Show Admin Panel only if user is admin.
// Pass student only if marks >= 50.



// const isLoggedIn = true;

// if (isLoggedIn) {
//     console.log("Welcome Back!");
// }

// const age = 16;

// if (age >= 18) {
//     console.log("Adult");
// } else {
//     console.log("Minor");
// }

// const password = "12345";

// if (password === "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Wrong Password");
// }

// const marks = 82;

// if (marks >= 90) {
//     console.log("Grade A");
// }
// else if (marks >= 80) {
//     console.log("Grade B");
// }
// else if (marks >= 70) {
//     console.log("Grade C");
// }
// else {
//     console.log("Fail");
// }

// nested if

// const isLoggedIn = true;
// const isAdmin = true;

// if (isLoggedIn) {

//     if (isAdmin) {
//         console.log("Open Admin Dashboard");
//     }

// }

//Ternary Operator
// condition ? valueIfTrue : valueIfFalse

// const age = 20;

// const result = age >= 18
//     ? "Adult"
//     : "Minor";

// console.log(result);


//Switch Statement

// const day = 3;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     default:
//         console.log("Invalid Day");
// }


// finnal example

// const user = {
//     role: "admin",
//     isLoggedIn: true,
// };

// if (user.isLoggedIn && user.role === "admin") {
//     console.log("Open Admin Panel");
// } else {
//     console.log("Access Denied");
// }