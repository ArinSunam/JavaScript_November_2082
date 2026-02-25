// print();
// function print() {
//   console.log("hello world");
// }

// print();

// function add(a, b = 0) {
//   console.log("meow ");
//   const sum = a + b;
//   return sum;
// }

// const sum = add(1, 4);
// console.log(sum);

// const subtract = (a, b = 0) => {
//   console.log("subraction value", a - b);
// };
// subtract(2, 1);

// const multi = (a, b) => a * b;
// console.log(multi(1, 2));

// const returnObj = () => ({
//   name: "arin",
// });
// console.log(returnObj());
//rest operator
function cart(a, b, ...items) {
  console.log("a", a);
  console.log("item", items);
}

cart("bag", "phone", "newItem", "laptop", "watch");

// add(1);
//iife
// (function print2() {
//   console.log("nmeow");
// })();
