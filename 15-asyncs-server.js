const http = require("http");

const server = http.createServer((req, res)=>{
    if(req.url === '/'){
        res.end("Homepage");
        return;
    }
    if (req.url ==='/about'){
        for(let i = 0; i < 1000; i++){
            for(let j = 0; j < 1000; j++){   //
                console.log(`${i}, ${j}`);
            }
        }
        res.end("About Page");
        return;
    }
    res.end('Oops! Page Not Found');
});

server.listen(5000, ()=>{
    console.log("server is live on port 5000...")
});