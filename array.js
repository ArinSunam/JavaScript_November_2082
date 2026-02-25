const arr = [1, 2, 3];
const newArr = [3, 4, 2, 100, 166, 123, 22, 6, 1];

const [meow, krishna] = arr;
console.log(meow, krishna);

// console.log("+", arr + newArr);
console.log("array length", arr.length);
// console.log("arrr", arr);

// // console.log(arr.indexOf(2));
// console.log("printing single value", arr[0]);

// POP , PUSH
// const poppedArr = arr.pop();
// console.log("original arr", arr);
// console.log("poppedArr", poppedArr);

// const pushedArr = arr.push();
// console.log("original arr", arr);
// console.log("pushedArr", pushedArr);

// const shiftedArr = arr.shift();
// console.log("original arr", arr);
// console.log("shiftedArr", shiftedArr);

// const unShiftedArr = arr.unshift(9);
// console.log("original arr", arr);
// console.log("unshiftedArr", unShiftedArr);

// const reversedArray = arr.reverse();
// console.log("original arr", arr);
// console.log("reversedArray", reversedArray);

// function ascending(a, b) {
//   return a- b;
// }

// function descending(a, b) {
//   return b - a;
// }

// const sortedArr = newArr.sort(ascending);
// console.log("original", newArr);
// console.log("sorted arr", sortedArr);

// const slicedArr = newArr.slice(0, 3);
// console.log("original", newArr);
// console.log("slice arr", slicedArr);

// const splicedArr = newArr.splice(0, 3);
// console.log("original", newArr);
// console.log("splice arr", splicedArr);

// console.log("concat", arr.concat(newArr));

const spreadArr = [...arr, ...newArr];
console.log("spread operator", spreadArr);
