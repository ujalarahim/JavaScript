//Getters and Setters in JavaScript
//etters and setters are special methods in JavaScript that allow 
// you to control how object properties are read and updated. 
// They provide a way to add logic when accessing or modifying a property, 
// while still using normal property syntax.
//Getter
//A getter is a method that runs when you read a property. It is defined using the get keyword.

Syntax
const person = {
  firstName: "John",
  lastName: "Doe",

  get fullName() {
    return this.firstName + " " + this.lastName;
  }
};

console.log(person.ful