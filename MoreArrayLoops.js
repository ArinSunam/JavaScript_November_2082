//filter
const nums = [1, 8, 19, 25, 12, 50];
// const agesAbove18 = [];

// nums.forEach((num) => {
//   if (num > 18) {
//     agesAbove18.push(num);
//   }
// });
// console.log("agesAbove18", agesAbove18);

const filteredArr = nums.filter((num) => num > 18);
console.log("filterdArr", filteredArr);

//MAP

const doubledNums = nums.map((num) => num * 2);
console.log("doubledNums", doubledNums);

//reduce
const arr = [1, 2, 3, 4];
// let sum = 0;
// arr.forEach((num) => {
//   sum += num;
// });
// console.log("sum", sum);

const sum = arr.reduce((total, val) => total + val, 0);
console.log("sum", sum);
