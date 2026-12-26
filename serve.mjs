import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve(process.argv[2]||'.'),types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.wav':'audio/wav','.pdf':'application/pdf'};
createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);return res.end()}if((await stat(p)).isDirectory())p=resolve(p,'index.html');if(!(await stat(p)).isFile())throw Error();res.setHeader('content-type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res)}catch{res.writeHead(404);res.end('Not found')}}).listen(process.env.PORT||8080,()=>console.log('http://localhost:'+(process.env.PORT||8080)));
