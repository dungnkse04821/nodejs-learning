const http = require('http');

const server = http.createServer((req, res) => {    
    if(req.url === '/api' || req.method === 'GET'){
        res.setHeader('Content-Type', 'application/json')
        res.statusCode = 200
        res.end("Test", "utf8", () => console.log("End response"));
    }
});

server.listen(3000, () => {
    console.log("Server đang chạy tại http://localhost:3000");
});