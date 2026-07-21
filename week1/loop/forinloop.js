//for...in Loop
//Used to loop through object properties.
let student = {
  name: "Ali",
  age: 20,
  city: "Skardu"
};

for (let key in student) {
  console.log(key, student[key]);
}


// for...in

// Best for objects

const user = {
    name: "sheraz",
    age: 20,
    class: 2
}

for (const key in user) {

    console.log(key,user[key]);



}