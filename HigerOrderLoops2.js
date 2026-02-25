//for...of
const arr = ["Garuav", "Arin", "meow", "meowni"];
// for (const i of arr) {
//   console.log(i);
// }

// const str = "Gaurav"
// for (const char of str){
// console.log('char', char)
// }

// const person = {
//   name: "Gaurav",
//   age: 25,
// };
// for (const pers of person) {
//   console.log(pers);
// }

//for...in
// for (const pers in person) {
//   console.log(`key ${pers} has value ${person[pers]}`);
// }

//forEach
// const val = arr.forEach((el, i, arr) => {
//   console.log(`Index ${i} has value ${el} in ${arr}`);
// });
// console.log(val);

// double the given numbers in an array
const nums = [1, 2, 3, 4];
let doubledNums = [];
nums.forEach((num) => {
  doubledNums.push(num * 2);
});

console.log(doubledNums);
