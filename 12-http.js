const http = require('http');

const server = http.createServer((req, res)=>{
    if(req.url === '/'){
        res.end("Welcome to my homepage");
        return;
    }
    if (req.url ==='/about'){
        res.end("Message us on igwearthur@omt.itci.com");
        return;
    }
    res.end(`
        <h1>Ooops!</h1>
        <p>We can't seem to find your request</p>
        <a href="/"> Homepage </a>
        `);
});

server.listen(5000);