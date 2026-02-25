//filter
const ages = [1, 2, 4, 19, 16, 21, 50];
const nums = [1, 2, 3, 4];
// let agesAbove18 = [];
// ages.forEach((age) => {
//   if (age > 18) {
//     agesAbove18.push(age);
//   }
// });
// console.log("agesAbove18", agesAbove18);

const filteredAges = ages.filter((age) => age > 18);
console.log("filtered ages", filteredAges);

//map
const doubleedNums = nums.map((el) => el * 2);
console.log("doubled Nums", doubleedNums);

//reduce
// let sum = 0;
// nums.forEach((el) => {
//   sum += el;
// });
// console.log(sum);

const sumByReduce = nums.reduce((total, current) => total + current, 0);
console.log("sum by reduce", sumByReduce);
