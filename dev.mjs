// Local server that behaves like the live one: static files from dist/ plus /api/chat and /api/live.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import chat from './api/chat.js';import live from './api/live.js';
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.pdf':'application/pdf','.webmanifest':'application/manifest+json'};
const H=Object.fromEntries(JSON.parse(fs.readFileSync('vercel.json')).headers[0].headers.map(h=>[h.key,h.value]));
export const server=http.createServer(async(q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
  if(u.replace(/\/$/,'')==='/api/live'){r.status=c=>(r.statusCode=c,r);r.json=o=>{r.setHeader('content-type','application/json');r.end(JSON.stringify(o))};return live(q,r)}
  if(u.replace(/\/$/,'')==='/api/chat'){let b='';for await(const c of q)b+=c;try{q.body=JSON.parse(b)}catch{}r.status=c=>(r.statusCode=c,r);r.json=o=>{r.setHeader('content-type','application/json');r.end(JSON.stringify(o))};return chat(q,r)}
  let f=path.join('dist',path.normalize(u));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');const ok=fs.existsSync(f);if(!ok)f='dist/404.html';r.writeHead(ok?200:404,{...H,'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
if(process.argv[1]?.endsWith('dev.mjs'))server.listen(process.env.PORT||3000,()=>console.log('http://localhost:3000'));
