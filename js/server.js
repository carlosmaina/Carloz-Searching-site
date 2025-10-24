// asynchronous and synchronous codesi
let fileSys = require("fs");
// asynchronous code
// pathh gives absolute url to file
let pathFile = require("path");
console.log("Value:1");
// asynchronous codes
fileSys.readFile(
  pathFile.join(__dirname, "chatbot.js"),
  "utf8",
  (err, data) => {
    if (err) {
      console.log("Error reading file:", err);
      return;
    } else {
      console.log("Asynchronous read:", 2);
    }
  }
);
console.log("Value:3");
// prints 1\n 3\n Asynchronous read:2

// promises
let promise = new Promise((resolve, reject) => {
  resolve("Promise resolved successfully");
  reject("Promise rejected");
});
promise
  .then((res) => {
    console.log(res);
  })
  .catch((err) => console.log("Promise rejected"));
// function returning a promise
async function Data() {
  return "Data fetched successfully";
}
// exportingn a module
// creating a class
class sampleClass {
  constructor() {
    this.name = "Sample Class";
  }
  display() {
    return `This is a method inside ${this.name}`;
  }
}
// sample of emmiter
class emmiter {
  on(emmitFunc) {
    console.log(`Event emitted: ${emmitFunc}`);
  }
}
module.exports = { promise, sampleClass, emmiter };
// creating live server
// port where the server will listen from
let port = 8080;
let http = require("http");
let server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>It worked</h1>");
    res.end();
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.write("<p>Error while fetching Data</p>");
    res.end();
  }
});
server.listen(port, () => console.log(`server started at port ${port}`));
// showing how await is enabled in Vanilla Js;
