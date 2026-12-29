// Checks every built page, then the assistant against a stand-in for the Gemini service.
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const files=[];(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):p.endsWith('.html')&&files.push(p)}})('dist');
const T=new Set,D=new Set,ids={};const H=Object.fromEntries(files.map(f=>[f,fs.readFileSync(f,'utf8')]));for(const f in H)ids[f]=new Set([...H[f].matchAll(/ id="([^"]+)"/g)].map(m=>m[1]));
for(const f of files){const h=H[f],g=r=>h.match(r)?.[1];const t=g(/<title>([^<]+)/),d=g(/name="description" content="([^"]+)/);
 ok(t&&t.length<=68,f+' title '+t?.length);ok(d&&(d.length<=165),f+' desc '+d?.length);ok(!T.has(t),f+' duplicate title');ok(!D.has(d),f+' duplicate description');T.add(t);D.add(d);
 ok((h.match(/<h1/g)||[]).length===1,f+' h1 count');ok(/rel="canonical"/.test(h),f+' canonical');ok(!/<img(?![^>]*alt=)/.test(h),f+' alt');
 let L=0;for(const m of h.matchAll(/<h([1-6])/g)){ok(+m[1]<=L+1,f+` heading jumps to h${m[1]}`);L=+m[1]}
 try{JSON.parse(g(/ld\+json">(.+?)<\/script>/s))}catch{ok(false,f+' json-ld')}
 ok(!/\b(?:img|og|cv)\/[\w-]+\.(?:webp|jpg|png|pdf)(?!\?v=[0-9a-f]{8})/.test(h),f+' picture or CV without a version');
 ok(!/undefined|\[object/i.test(h),f+' unwanted word');
 for(const [,u] of h.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(https?:|mailto:|tel:|data:)/.test(u))continue;const [p0,a]=u.split('#'),p=p0.split('?')[0];let q=p===''?f:p.startsWith('/')?'dist'+p:path.join(path.dirname(f),p);if(fs.existsSync(q)&&fs.statSync(q).isDirectory())q=path.join(q,'index.html');ok(fs.existsSync(q),f+' broken link '+u);if(a&&ids[q])ok(ids[q].has(a),f+' missing anchor '+u)}
 const og=g(/og:image" content="[^"]*(\/og\/[^"]+)/);if(!f.endsWith('404.html'))ok(fs.existsSync('dist'+og.split('?')[0]),f+' share image '+og)}
const sm=fs.readFileSync('dist/sitemap.xml','utf8');ok((sm.match(/<loc>/g)||[]).length===files.filter(f=>!/name="robots" content="noindex"/.test(H[f])).length,'sitemap count');
// assistant
let mode='ok',seen=[];const fake=http.createServer(async(q,r)=>{let b='';for await(const c of q)b+=c;seen.push({u:q.url,k:q.headers['x-goog-api-key'],b:JSON.parse(b)});const first=q.url.includes('3.5-flash-lite');if(mode==='down'||(mode==='retired'&&first)){r.statusCode=404;return r.end('{}')}r.end(JSON.stringify({candidates:[{content:{parts:mode==='empty'?[]:[{text:'thinking',thought:true},{text:'**Hello** from '+(first?'A':'B')}]}}]}))}).listen(0);
await new Promise(r=>fake.once('listening',r));process.env.GEMINI_BASE='http://127.0.0.1:'+fake.address().port;delete process.env.GEMINI_API_KEY;console.error=()=>{};
const {default:chat,prompt}=await import('./api/chat.js');
const call=async(body,h={},method='POST',ip='1')=>{let c,o;await chat({method,body,headers:{host:'site.test','x-forwarded-for':ip,...h}},{setHeader(){},status(x){c=x;return this},json(x){o=x}});return[c,o]};
const hi={messages:[{role:'user',text:'hi'}]};
ok((await call(hi))[0]===503,'no key');process.env.GEMINI_API_KEY='k';
let r=await call(hi);ok(r[0]===200&&r[1].reply==='Hello from A','reply '+JSON.stringify(r));ok(seen[0].k==='k'&&!seen[0].u.includes('key='),'key in header');
mode='retired';r=await call(hi);ok(r[0]===200&&r[1].reply.endsWith('B'),'falls back to next model');mode='down';ok((await call(hi))[0]===502,'both down');mode='empty';ok((await call(hi))[0]===502,'empty reply');mode='ok';
ok((await call(hi,{origin:'https://evil.test'}))[0]===403,'other site');ok((await call(hi,{origin:'https://site.test'}))[0]===200,'same site');ok((await call(hi,{origin:'null'}))[0]===403,'null origin');ok((await call(null,{},'GET'))[0]===405,'GET');
for(const x of [undefined,{},{messages:'x'},{messages:[{role:'system',text:'x'}]},{messages:[{role:'user',text:'  '}]},{messages:[{role:'model',text:'x'}]}])ok((await call(x,{},'POST','2'))[0]===400,'bad body');
seen=[];await call({messages:[{role:'user',text:'a'.repeat(5000)}]},{},'POST','3');ok(seen[0].b.contents[0].parts[0].text.length===500,'long text cut');
let last;for(let i=0;i<14;i++)last=await call(hi,{},'POST','9');ok(last[0]===429,'rate limit');ok(prompt.length<24000,'prompt '+prompt.length);
fake.close();console.log(`${n-bad} of ${n} checks passed; ${files.length} pages; prompt ${prompt.length} characters`);process.exit(bad?1:0);
