const prom = new Promise((resolve, reject) => {
  setTimeout(() => {
    let error = true;
    if (!error) {
      resolve({ message: "Promise resolved successfully" });
    } else {
      reject({ message: "Promise rejected" });
    }
  }, 2000);
});
console.log("promise default", prom);
prom
  .then((res) => console.log("success", res))
  .catch((err) => console.log("error", err));
