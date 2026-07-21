//Function Declaration
//A function is declared using the function keyword.
//Syntax:
//function functionName() {
  // code
//}
function greet() {
  console.log("Hello World");
}

greet();
function add(a, b) {
  console.log(a + b);
}

add(5, 10); // Output: 15
//Function Expression
//A function is assigned to a variable.
//Syntax:
//const functionName = function() {
  // code
//};
const greet = function() {
  console.log("Hello World");
};

greet();
const add = function(a, b) {
  console.log(a + b);
};

add(20, 30); // Output: 50
//Arrow Function
//provide a shorter syntax for writing functions.

//Syntax:
//const functionName = () => {
  // code
//}
const greet = () => {
  console.log("Hello World");
};

greet();
example2
const add = (a, b) => {
  return a + b;
};

console.log(add(3, 7)); // Output: 10