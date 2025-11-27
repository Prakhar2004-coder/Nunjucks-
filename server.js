const http = require("http");
const nunjucks = require("nunjucks");

nunjucks.configure('.', { autoescape: true });

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  const html = nunjucks.render("source.html");
  res.end(html);
}).listen(3000, () => console.log("Server running at http://localhost:3000"));

