const http=require('http');
const fs=require('fs');

const PORT=3550;

function serveHtml(res,filename){
    fs.readFile(filename,(err,content)=>{
        if(err){
            res.writeHead(500,{'Content-type':'text/plain'});
            res.end('internal server error');
        }
        else{
            res.writeHead(200,{'Content-type':'text/html'});
            res.end(content);
        }
    }
)};

const server=http.createServer((req,res)=>{
    if(req.url==='/'||req.url==='/home'){
        serveHtml(res,'home.html');
    }
    else{
        res.writeHead(404,{'Content-type':'text/plain'});
        res.end('404 not found');
    }
});
server.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
});