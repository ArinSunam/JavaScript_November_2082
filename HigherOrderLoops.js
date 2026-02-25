// TODO: RESEARCH-
// 1.How to take index in for...of loop
// 2.Objects are iterable in forEach loop

const arr = ["krisna", "aatish", "Bises"];
const num = [1, 2, 3, 4];
const str = "meow";
const person = {
  name: "Alil",
  age: 30,
  gender: "male",
};

//for...of
// for (const el of arr) {
//   console.log("element", el);
// }

// for (const el of str) {
//   console.log("str", el);
// } string are iterable in  for..of loop

// for (const obj of person) {
//   console.log("obj", obj);
// } //object are not iterable in  for..of loop

//for..in

// for (const pers in person) {
//   console.log(`The key ${pers} has value ${person[pers]}`);
// }

//forEach

// const returnVal = arr.forEach((el, index, arr) => {
//   console.log(`${index} : ${el} in ${arr}`);
// });

// console.log(returnVal);

//dobule the provided numbers in array
const doubledNums = [];
num.forEach((el) => {
  doubledNums.push(el * 2);
});
console.log(doubledNums);
