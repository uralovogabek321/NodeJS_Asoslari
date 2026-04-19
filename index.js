const http = require("http");
const fs = require("fs");
const path = require("path");

const hostname = "localhost";
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");

    if (req.url === "/") {
      fs.readFile(
        path.join(__dirname, "templates", "index.html"),
        "utf-8",
        (err, content) => {
          if (err) throw new Error();
          res.end(content);
        },
      );
    } else if (req.url === "/about") {
      fs.readFile(
        path.join(__dirname, "templates", "about.html"),
        "utf-8",
        (err, content) => {
          if (err) throw new Error();
          res.end(content);
        },
      );
    } else if (req.url === "/contact") {
      fs.readFile(
        path.join(__dirname, "templates", "contact.html"),
        "utf-8",
        (err, content) => {
          if (err) throw new Error();
          res.end(content);
        },
      );
    } else if (req.url === "/api/admin") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/json");

      const admin = {
        name: "Og'abek",
        job: "Teacher, Mentor, Backend Developer",
      };
      res.end(JSON.stringify(admin));
    }
  } else if (req.method === "POST") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    const name = [];

    req.on("data", (data) => {
      name.push(Buffer.from(data));
    });

    req.on("end", () => {
      const message = name.toString().split("=")[1];
      res.end(`Name successfully added: ${message}`);
    });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running an http://${hostname}:${port}`);
});
