// --ARROW FUNCTION --

print();

function print() {
  console.log("print inside classic function");
}

const print2 = () => {
  console.log("print inside arrow function");
};
print2();

// const add = (a, b = 0) => {
//   return a + b;
// };

// console.log(add(1, 2));

// function subtract(a, b) {
//   return a - b;
// }
// console.log(subtract(3, 1));

// const subtract2 = (a, b) => a - b;
// const printObj = () => ({ name: "Gaurav", age: 25 });

// console.log(printObj());
// console.log(subtract2(4, 1));

//iife - immediately invoked function expression

(function greet() {
  console.log("Hello gaurav");
})();
