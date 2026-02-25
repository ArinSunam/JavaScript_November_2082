// 1.Use for...of on a string to join each character with - (e.g., "hello" → "h-e-l-l-o").
// 2.Use for...in to loop through an object and return a new object with all string values in uppercase.
// 3.Given an array of lowercase strings, use for...of to create a new array with all strings in uppercase.
// 4.Use .forEach() on an array of names to log "Hello, [name]!"
// 5.Use .forEach() to find the sum of all numbers in an array.
// 6.Given an array of numbers, use .forEach() to double each number and push to a new array.

//1.Solution
// const letter = "Hello";

// let newStr = "";

// for (const str of letter) {
//   newStr += str + "-";
// }
// const slicedStr = newStr.slice(0, -1);
// console.log(slicedStr);

// 2.Solution
const person = {
  name: "Aatish",
  age: 21,
  gender: "male",
};

// const newObj = {};
// for (const pers in person) {
//   if (typeof person[pers] === "string") {
//     newObj[pers] = person[pers].toUpperCase();
//   } else {
//     newObj[pers] = person[pers];
//   }
// }
// console.log("newObj", newObj);

// 5.Task: Group books into genres using a single reduce.
const books = [
  { title: "1984", genre: "Dystopian" },
  { title: "Brave New World", genre: "Dystopian" },
  { title: "The Hobbit", genre: "Fantasy" },
];
// Expected Ouptut:
// {
//   Dystopian: ["1984", "Brave New World"],
//   Fantasy: ["The Hobbit"]
// }

const output = books.reduce((acc, current) => {
  const genre = current.genre;
  if (acc[genre]) {
    acc[genre] = [];
  }
  acc[genre].push(current.title);
  return acc;
}, {});
