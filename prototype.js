//ARRAY-- > OBJECT-- > null; // PROTOTYPAL INHERITANCE -- PROTOTYPAL CHAINING
String.prototype.greet = function () {
  console.log("Hello user");
  return 1;
};
const str = "Gaurav";
console.log(str.greet());
