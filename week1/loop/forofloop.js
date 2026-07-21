//for...of Loop
//Used to loop through arrays and strings.
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}
//e2
let name = "JavaScript";

for (let letter of name) {
  console.log(letter);
}
for (let i of string) {
  consolo.log("i=" ,i);
}
//print even numbers from 0 to 100
for (let i = 0; i <= 100; i++){
  if(i%2 == 0){
    console.log("i=",i);
  }

}
/for...of

// Best for arrays and strings.


const array = ["car","bike","plane"]

const name = "sheraz"


for (const i of name) {
    console.log(i);

}