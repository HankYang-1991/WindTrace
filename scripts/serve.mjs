import http from 'node:http';
import {readFile,realpath} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml'};
const within=(root,file)=>{const relative=path.relative(root,file);return relative!==''&&!relative.startsWith('..'+path.sep)&&relative!=='..'&&!path.isAbsolute(relative);};
export function createStaticServer(root=fileURLToPath(new URL('../dist/',import.meta.url))){
 const rootPath=path.resolve(root);
 return http.createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});return res.end('Method not allowed');}
  try{
   const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   if(pathname.includes('\\')||pathname.includes('\0')||pathname.split('/').some(p=>p.startsWith('.'))){res.writeHead(403);return res.end('Forbidden');}
   const file=path.resolve(rootPath,'.'+(pathname==='/'?'/index.html':pathname));
   if(!within(rootPath,file)){res.writeHead(403);return res.end('Forbidden');}
   const [resolvedRoot,resolvedFile]=await Promise.all([realpath(rootPath),realpath(file)]);
   if(!within(resolvedRoot,resolvedFile)){res.writeHead(403);return res.end('Forbidden');}
   const bytes=await readFile(resolvedFile);
   res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':bytes.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
   res.end(req.method==='HEAD'?undefined:bytes);
  }catch(error){res.writeHead(error instanceof URIError?400:404);res.end(error instanceof URIError?'Bad request':'Not found');}
 });
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const index=process.argv.indexOf('--port');const port=Number(index>=0?process.argv[index+1]:process.env.PORT||4173);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT must be an integer from 1 to 65535');
 const server=createStaticServer();
 server.on('error',error=>{console.error(error.code==='EADDRINUSE'?`Port ${port} is already in use. Stop the previous WindTrace server or select another PORT.`:error.message);process.exitCode=1;});
 server.listen(port,'127.0.0.1',()=>console.log(`WindTrace: http://127.0.0.1:${port}`));
}
