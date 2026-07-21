

//let a = null;// null nothing
//let b = 304;// any value
//let c = true; //can also be false
//let d = BigInt("556")//
//let e =  "ali"//string
// let f = symbol('i am a nice symbol')
//let g = undefiend// not given value
//console.log(a,b,c,d,e,f,g);
// Number()
//let str = "123";
//let num = Number(str);

//console.log(num);      // 123
//console.log(typeof num); // number
//parseInt
//let value = "2px";


//console.log(parseInt(value));
//length
//nlet text = "JavaScript";

//console.log(text.length);
/*let fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(fruit => {
    console.log(fruit);
});
const myname = "sheraz"

console.log(myname.length);  // this tells the length of the word exist in the string

console.log(myname.toUpperCase()); // it changes all to the uppercase

console.log(myname.toLowerCase()); // it changes all characters to the lower case


const coffee = "margirita     "

console.log(coffee.trim()); // it removes the empty spaces


const photo = "myphoto.png"

console.log(photo.includes("png"));


const starts = "moon far from sun"

console.log(starts.startsWith("moon"));


console.log(starts.endsWith("n"));

const greet = "hello"

console.log(greet.endsWith("o",5));


//index of

console.log(greet.indexOf("o"));

//slice

console.log(greet.slice(0,3));

//replace

console.log(greet.replace("lo","xyz"));

//splice


console.log(greet.split("e"));


let fname ="sheraz"
let lname = "ahmad"

let fullName = fname.concat(" ",lname)

console.log(fullName);[1:32 PM]let age = 40;
const ageToString = age.toString()
console.log(typeof ageToString);

// toFixed

let marks = 40.88
console.log(marks.toFixed(1));

//toPrecision

let gpa =3.2

console.log(gpa.toPrecision(1));


//Number

let vegtable ="88";
console.log(Number(vegtable));

//parsInt

let mobilePrice = "13000"
console.log(parseInt(mobilePrice));*/


//length
//Returns the number of characters in a string.
const myname = "sheraz";
console.log(myname.length); // 6
//toUpperCase()
//Converts all letters to uppercase.
const myname = "sheraz";
console.log(myname.toUpperCase());// SHERAZ
//toLowerCase()
//Converts all letters to lowercase.
const myname = "SHERAZ";
console.log(myname.toLowerCase());// sheraz
//trim()
//Removes spaces from the beginning and end of a string.not reove space from middle
const coffee = "margarita     ";
console.log(coffee.trim());// "margarita"
//includes()
//Checks whether a string contains another string.
const photo = "myphoto.png";
console.log(photo.includes("png"));// return true or false
//startsWith()
//Checks whether a string begins with specific text.
const starts = "moon far from sun";
console.log(starts.startsWith("moon"));// true
//endsWith()
//Checks whether a string ends with specific text.
console.log(starts.endsWith("sun"));// true
//indexOf()
//Returns the position (index) of the first occurrence of a character or substring.
const greet = "hello";
console.log(greet.indexOf("o"));// 4
//slice()
//Extracts part of a string.
const greet = "hello";
console.log(greet.slice(0,3));// hel
//replace()
//Replaces the first matching text.
const greet = "hello";
console.log(greet.replace("lo","xyz"));// helxyz
//split()
//Splits a string into an array.
const greet = "hello";
console.log(greet.split("e"));
//concat()
//Joins two or more strings.
let fname ="sheraz";
let lname ="ahmad";
let fullName = fname.concat(" ", lname);
console.log(fullName);// sheraz ahmad


//Number Methods
//toString()
//Converts a number into a string.
let age = 40;
let ageToString = age.toString();
console.log(typeof ageToString);// string
//toFixed()
//Rounds a number and returns it with a fixed number of decimal places.
let marks = 40.88;
console.log(marks.toFixed(1));// "40.9"
//toPrecision()
//Formats a number to a specified number of significant digits.
let gpa = 3.2;
console.log(gpa.toPrecision(1));// "3"
//Number()
//Converts a value into a number.
let vegetable = "88";
console.log(Number(vegetable));// 88
//parseInt()
//Converts a string into an integer (whole number).
let mobilePrice = "13000";
console.log(parseInt(mobilePrice));// 13000


