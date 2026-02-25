const obj = {
  name: "Arin",
  age: 25,
  gender: "male",
  "is married": false,
  sickness: null,
};

const person1 = {
  name: "Aatish",
};

const { name: person1Name } = person1;
console.log("person1", person1Name);
console.log("person1 . name", person1.name);
const { name } = obj;
console.log("name", name);

const person = {
  hobbies: ["games", "guitar", "code"],
};

// const spreadObj = { ...obj, ...person };
// console.log("speadObject", spreadObj);
// obj.name = "Krishna";

// obj.meow_education = "BCA ";
// console.log("obj", obj);
// const email = "krishna@test.com";
// const mailobj = { email };
// console.log("mail Obj", mailobj);

// console.log("martial status", obj["is married"]);
// console.log("name", obj.name);
// console.log("age", obj["age"]); //bracket notation

const objKeys = Object.keys(obj);
console.log("Obj Keys", objKeys);

const objValues = Object.values(obj);
console.log("obj values", objValues);

const objEntries = Object.entries(obj);
console.log("object entries", objEntries);
