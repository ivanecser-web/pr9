const http = require("http");
const fs = require("fs");
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // GET /items
  if (req.method === "GET" && req.url === "/items") {
    fs.readFile("data.json", "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, {
          "Content-Type": "application/json",
        });
        return res.end(
          JSON.stringify({
            error: "Cannot read file",
          }),
        );
      }

      let items;
      try {
        items = JSON.parse(data);
      } catch (e) {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });
        return res.end(
          JSON.stringify({
            error: "Invalid JSON",
          }),
        );
      }

      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify(items));
    });

    return;
  }

  // errors
  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      error: "Not found",
    }),
  );
});

server.listen(port);
