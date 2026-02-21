// import fs from 'fs';

// fs.writeFile('amrit2.txt', 'amrit', (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//         return;
//     }
//     console.log('File write complete!');
// });

// fs.readFile('amrit2.txt','utf8',(err,data) => {
//     if (err) {
//         console.error('Error writing file:', err);
//         return;}
//         console.log(data);
        
//     } )

// import http from "http";

// const server = http.createServer((req,res)=>{
    
//      const now = new Date();
//     res.end(`Current date and time: ${now}`)
// })
// server.listen(5000,()=>{
//   console.log("sever are working");}
// )
import http from "http";

const server = http.createServer((req,res)=>{
    if (req.url === '/') {
       res.writeHead(200, { 'Content-Type': 'text/plain' });
       res.end('WELCOME'); 
   } 
    else if (req.url === '/hello') {
       res.writeHead(200, { 'Content-Type': 'text/plain' });
       res.end('Hello amrit'); 
   } 
    
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Route not found');
    }
});

server.listen(5000,()=>{
  console.log("sever are working");}
)