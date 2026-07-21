// ===== 1. Creating an array =====
let fruits = ["apple", "banana", "kiwi"];
console.log(fruits); 
// Output: [ 'apple', 'banana', 'kiwi' ]
// An array is a container that holds multiple values in one variable, in a fixed order.


// ===== 2. Accessing items by index =====
console.log(fruits[0]); // apple
console.log(fruits[1]); // banana
console.log(fruits[2]); // kiwi
console.log(fruits[fruits.length - 1]); // kiwi
// Every item has a position called an "index", starting from 0, not 1.
// So the first item is [0], second is [1], and so on.
// fruits.length gives the total number of items, so length - 1 always points to the last item.


// ===== 3. Changing an item =====
fruits[1] = "mango";
console.log(fruits); 
// Output: [ 'apple', 'mango', 'kiwi' ]
// You can update any item just by targeting its index and assigning a new value.


// ===== 4. push() - add item to the END =====
fruits.push("orange");
console.log(fruits); 
// Output: [ 'apple', 'mango', 'kiwi', 'orange' ]
// push() adds one or more new items to the end of the array.
// The array's length increases by 1.


// ===== 5. pop() - remove item from the END =====
fruits.pop();
console.log(fruits); 
// Output: [ 'apple', 'mango', 'kiwi' ]
// pop() removes the LAST item from the array and returns it.
// Opposite of push().


// ===== 6. unshift() - add item to the START =====
fruits.unshift("grape");
console.log(fruits); 
// Output: [ 'grape', 'apple', 'mango', 'kiwi' ]
// unshift() adds a new item to the BEGINNING of the array.
// Note: this shifts all other items one position to the right.


// ===== 7. shift() - remove item from the START =====
fruits.shift();
console.log(fruits); 
// Output: [ 'apple', 'mango', 'kiwi' ]
// shift() removes the FIRST item from the array.
// Opposite of unshift().


// ===== 8. length - count items in array =====
console.log(fruits.length); // 3
// length tells you how many items are currently in the array.
// Very useful for loops, since it tells you where the array ends.


// ===== 9. indexOf() - find position of an item =====
console.log(fruits.indexOf("mango")); // 1
// indexOf() searches the array and returns the INDEX of the first match.
// If the item is not found, it returns -1.


// ===== 10. includes() - check if item exists =====
console.log(fruits.includes("kiwi"));   // true
console.log(fruits.includes("banana")); // false
// includes() just checks YES or NO whether an item exists in the array.
// Simpler than indexOf() when you don't care about the position, only existence.


// ===== 11. for loop - go through each item =====
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
// Output: apple  mango  kiwi
// A traditional loop: i starts at 0, and keeps going while i is less than the array's length.
// On each round, fruits[i] gives you the item at that position.


// ===== 12. forEach() - cleaner way to loop =====
fruits.forEach(function (fruit) {
    console.log(fruit);
});
// Output: apple  mango  kiwi
// forEach() automatically loops through every item for you.
// No need to manage "i" or write a condition — it's shorter and easier to read than a for loop.


// ===== 13. map() - create a NEW array by transforming each item =====
let upperFruits = fruits.map(function (fruit) {
    return fruit.toUpperCase();
});
console.log(upperFruits); 
// Output: [ 'APPLE', 'MANGO', 'KIWI' ]
// map() goes through every item, applies a transformation (here: uppercase),
// and returns a BRAND NEW array. The original array (fruits) stays unchanged.


// ===== 14. filter() - create a NEW array with items that pass a test =====
let numbers = [1, 2, 3, 4, 5, 6];
let evenNumbers = numbers.filter(function (num) {
    return num % 2 === 0;
});
console.log(evenNumbers); 
// Output: [ 2, 4, 6 ]
// filter() checks every item against a condition (here: num % 2 === 0 means "is it even?").
// Only items that return true are kept in the new array.


// ===== 15. join() - turn array into a string =====
console.log(fruits.join(", ")); 
// Output: apple, mango, kiwi
// join() combines all array items into a single string,
// with whatever separator you pass in (here: ", ").
// 1
let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits);

// 2
let colors = ["Red", "Green", "Blue"];
console.log(colors);

// 3
let numbers = [10, 20, 30];
console.log(numbers);

// 4
let cities = ["Gilgit", "Skardu", "Hunza"];
console.log(cities);

// 5
let animals = ["Cat", "Dog", "Cow"];
console.log(animals);

// 6
let cars = ["Honda", "Toyota", "Suzuki"];
console.log(cars);

// 7
let days = ["Monday", "Tuesday", "Wednesday"];
console.log(days);

// 8
let subjects = ["Math", "English", "Science"];
console.log(subjects);

// 9
let flowers = ["Rose", "Lily", "Sunflower"];
console.log(flowers);

// 10
let games = ["Cricket", "Football", "Hockey"];
console.log(games);