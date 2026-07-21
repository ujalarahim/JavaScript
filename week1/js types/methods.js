//Objects
//An object is a collection of key-value pairs that stores related information.
//Syntax
//const person = {
  //name: "John",
  //age: 20,
  //city: "Gilgit"
//};
//name, age, city → Keys (properties)
//"John", 20, "Gilgit" → Values
//Student
/*Name : John
Age  : 20
City : Gilgit
// Spread Operator (...)
//The spread operator copies all properties from one object into another.
//const father = {
//  name: "John",
 // age: 20,
 // city: "Gilgit"
//};

//const qualities = {
  //...father,
  //hobby: "Reading Books",
  //height: 180
//};

/*console.log(qualities);
Output
{
  name: "John",
  age: 20,
  city: "Gilgit",
  hobby: "Reading Books",
  height: 180


const qualities = {
  name: father.name,
  age: father.age,
  city: father.city
we simply write

const qualities = {
  ...father,
  hobby: "Reading Books"
};
It is shorter and easier to maintain.

3. Accessing Object Values

There are two ways.

Dot Notation
const user = {
  name: "Alex",
  age: 22,
  city: "Gilgit"
};
9

When the property name is stored in a variable.

const key = "age";

console.log(user[key]);

Output

22
4. Object Destructuring

Destructuring lets you extract values from an object into variables.

Without destructuring

const user = {
  name: "Alex",
  age: 22,
  city: "Gilgit"
};

const name = user.name;
const age = user.age;
const city = user.city;

With destructuring

const { name, age, city } = user;

console.log(name);
console.log(age);
console.log(city);

Output

Alex
22
Gilgit
Using Template Literals
const { name, age, city } = user;

console.log(`My name is ${name}, I am ${age} years old, and I live in ${city}.`);

Output

My name is Alex, I am 22 years old, and I live in Gilgit.
Summary
Concept	Purpose	Example
Object	Stores related data as key-value pairs	{ name: "Alex", age: 22 }
Spread Operator (...)	Copies or merges objects	{ ...user, country: "Pakistan" }
Dot Notation	Access properties directly	user.name
Bracket Notation	Access properties using a string or variable	user["name"] or user[key]
Destructuring	Extract properties into variables	const { name, age } = user;