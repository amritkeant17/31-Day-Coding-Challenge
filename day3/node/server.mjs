import http from "http";


let port = 5001;
const server = http.createServer((req, res) => {
  res.write("Hello from Node Server!");
  res.end();
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});

const server1 = http.createServer((req,res)=>{
  res.end
('hello amrit is back')
});
server1.listen(port,()=>{
  console.log("sever are working");
});