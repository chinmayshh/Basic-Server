const http = require("http");

const hostname = "127.0.0.1";
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.statusCode = 200;
    res.setHeader("content-type", "text/plain");
    res.end("Hello world");
  } else if (req.url === "/ice-te") {
    res.statusCode = 200;
    res.setHeader("content-type", "text/plain");
    res.end("Thanks for oredering ice Tea ");
  } else {
    res.statusCode = 404;
    res.setHeader("content-type", "text/plain");
    res.end("404 not found ");
  }
});

server.listen(port, hostname, () => {
  console.log(`server is listening at http://${hostname}:${port}`);
});
