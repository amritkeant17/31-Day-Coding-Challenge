import http from "http";

const port = 5000;

const server = http.createServer((req, res) => {
  // Get URL path
  const url = req.url;

  // Route: /
  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to our Node server!");
  } 
  // Route: /api
  else if (url === "/api") {
    res.writeHead(200, { "Content-Type": "application/json" });
    const data = { message: "This is JSON data from the API", status: "success" };
    res.end(JSON.stringify(data));
  } 
  // Route: /contact
  else if (url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Contact us at: contact@example.com");
  } 
  // Route: Not found
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404: Page Not Found");
  }
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});