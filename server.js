const http = require("http"); //COMMONJS
const server = http.createServer((req, res) => {
  const { url, method } = req;

  if (url === "/" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello Gaurav");
  } else if (url === "/message" && method === "GET") {
    const data = {
      message: "Response successful!!",
      student: "Gaurav Hancy",
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Not Found");
  }
});

const PORT = 5000;
server.listen(PORT, () =>
  console.log(`Server listening at http://localhost:${PORT}`)
);

//METHODS:
//CRUD
//POST (Create)
//GET  (Read)
//PATCH
// -------(Update)
//PUT
//DELETE (Delete)

// {
//     name: 'Aron',
//     age: 25,
//     isMarried: false
// }
