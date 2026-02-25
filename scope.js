//GLOBAL SCOPE
const std1 = "Krishna";
// let std2 = "Aatish";
var std3 = "Gaurav";

// console.log(std1);
// console.log(std2);
// console.log(std3);

// block scope - if..eslse, for, for..of, for..in, switch..case
if (true) {
  const std1 = "Aayush";
  console.log(std1);
  let std2 = "Nischal";
  var std3 = "Saroj";
}

console.log(std1);
// console.log(std2);
console.log(std3);

//--FUNCTION SCOPE--
function people() {
  pet = "meow";
}
people();
console.log(pet);

//--Lexical scope --
//closure
function one() {
  const a = "simkhada";
  console.log(b);
  function two() {
    function three() {
      const b = "Panday";
      console.log(a);
    }
    three();
  }
  two();
}

console.log(one());
