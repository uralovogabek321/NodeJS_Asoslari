const http = require("http");
const hostname = "localhost";
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(`
        <h2>Send name</h2>
        <form method="post" action"/">
            <input name="name" type="text" placeholder="Enter your name"/>
            <button type="submit">Send name</button>
        </form>
    `);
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
