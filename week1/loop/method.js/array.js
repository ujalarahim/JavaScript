//forEach()
L//loops through every element.
//Does not return a new array.
//Example 1: Print all names
const names = ["Sheraz", "Alex", "John"];
names.forEach((name) => {
    console.log(name);
});
//Example 2: Print index and value
const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach((fruit, index) => {
    console.log(index, fruit);
});
const numbers = [10, 20, 30, 40];

//let sum = 0;

numbers.forEach((num) => {
    sum += num;
});

console.log(sum);
//map()
//Creates a new array.
//Original array remains unchanged.
//Example 1: Double numbers
const numbers = [1, 2, 3, 4];
const doubled = numbers.map((num) => num * 2);
console.log(doubled);
//Output
//[2, 4, 6, 8]
//Example 2: Convert to uppercase
const names = ["sheraz", "alex", "john"];
const upper = names.map((name) => name.toUpperCase());
console.log(upper);
//Output
//["SHERAZ", "ALEX", "JOHN"]
//Example 3: Add "Mr." before names
const names = ["Ali", "Ahmed", "Usman"];
const newNames = names.map((name) => "Mr. " + name);
console.log(newNames);
//Output
//["Mr. Ali", "Mr. Ahmed", "Mr. Usman"]
//Log in
////Sign up for free
//You said:
//Most Important Array Methods

//forEach

//Loop over every item.
// Returns nothing.

const array = ["sheraz","alex","jhone","michle"]

// array.forEach((item)=>{
//     console.log(item);

// })

//paremeters

// array.forEach((item,index,array)=>{
//     console.log("here are the items " + item + " here are the index " + index + " and here is array " +array);

// })


//Map()
// Create a new array.
// /Original array stays unchanged.
const numbers = [1,2,3,4,5,6,7,8,9]
const double = numbers.map(numbers=>numbers*2)
const newArr = numbers.map((numbers)=>{  // always returns
    return numbers})

/ console.log(double);

console.log(newArr);


const toString = numbers.map((numbers)=>{
    return numbers.toString()
})

console.log(toString);


//Filter()

const age = [22,33,44,12,3,4,66]

const childs = age.filter((age => age<10))

const adults = age.filter((age)=>{
   return age>18
})

const old = age.filter((age)=>{
   return age>40
})

console.log(childs);
console.log(adults);
console.log(old);



2. map()
Creates a new array.
Original array remains unchanged.
Example 1: Double numbers
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((num) => num * 2);

console.log(doubled);

Output

[2, 4, 6, 8]

Example 2: Convert to uppercase
const names = ["sheraz", "alex", "john"];

const upper = names.map((name) => name.toUpperCase());

console.log(upper);

Output

["SHERAZ", "ALEX", "JOHN"]

Example 3: Add "Mr." before names
const names = ["Ali", "Ahmed", "Usman"];

const newNames = names.map((name) => "Mr. " + name);

console.log(newNames);

Output

["Mr. Ali", "Mr. Ahmed", "Mr. Usman"]

//3. filter()
//Returns a new array.
//Keeps only elements that satisfy the condition.
//Example 1: Even numbers
const numbers = [1, 2, 3, 4, 5, 6];
const even = numbers.filter((num) => num % 2 === 0);
console.log(even);
//Output
//[2, 4, 6]
//Example 2: Adults (18+)
const ages = [12, 18, 22, 15, 30];
const adults = ages.filter((age) => age >= 18);
console.log(adults);
//Output
//[18, 22, 30]
//Example 3: Long words
const words = ["cat", "elephant", "dog", "computer"];
const longWords = words.filter((word) => word.length > 3);
console.log(longWords);