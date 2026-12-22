// Hand-drawn graphics for the service pages.
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||24}" font-weight="${o.w||600}" fill="${o.f||'#fff'}" text-anchor="${o.a||'start'}">${s}</text>`;
const wrap=(vb,label,b)=>`<svg class="art" viewBox="0 0 ${vb}" role="img" aria-label="${label}">${b}</svg>`;
const card=(x,y,w,h,f='#fff',r=18)=>`<rect x="${x+5}" y="${y+10}" width="${w}" height="${h}" rx="${r}" fill="#0b0d24" opacity=".28"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const line=(d,c='#fff',w=4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const dot=(x,y,c='#ffc58a')=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`;
export const seo=wrap('720 440','Customers ask Google, ChatGPT or Gemini, reach the website, and send an enquiry',
 [['Google search',50,'g'],['ChatGPT',175,'c'],['Gemini',300,'s']].map(([t,y,k])=>card(8,y,262,86)+(
  k=='g'?`<circle cx="62" cy="${y+40}" r="15" fill="none" stroke="#2b4aa8" stroke-width="6"/>${line(`M73 ${y+52}l12 12`,'#2b4aa8',7)}`:
  k=='c'?`<path d="M44 ${y+26}h42a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H66l-12 12v-12h-10a8 8 0 0 1-8-8V${y+34}a8 8 0 0 1 8-8z" fill="#0d6650"/><g fill="#fff"><circle cx="54" cy="${y+44}" r="3.5"/><circle cx="65" cy="${y+44}" r="3.5"/><circle cx="76" cy="${y+44}" r="3.5"/></g>`:
  `<path d="M64 ${y+18}c3 17 8 22 25 25c-17 3-22 8-25 25c-3-17-8-22-25-25c17-3 22-8 25-25z" fill="#8b3d78"/>`)+T(104,y+52,t,{f:'#1b1238',z:21})).join('')
 +line('M270 93C330 93 330 215 384 215','#ffc58a',5)+line('M270 218H384','#ffc58a',5)+line('M270 343C330 343 330 221 384 221','#ffc58a',5)+dot(384,218)
 +card(400,92,290,232)+`<path d="M400 128v-18a18 18 0 0 1 18-18h254a18 18 0 0 1 18 18v18z" fill="#20233f"/><g><circle cx="422" cy="110" r="5" fill="#ff6b5e"/><circle cx="440" cy="110" r="5" fill="#ffc04d"/><circle cx="458" cy="110" r="5" fill="#37c871"/></g>`
 +T(424,170,'Your website',{f:'#1b1238',z:26,w:700})+`<g fill="#d9d5e6"><rect x="424" y="190" width="212" height="12" rx="6"/><rect x="424" y="212" width="170" height="12" rx="6"/></g><rect x="424" y="248" width="196" height="50" rx="12" fill="#1fa855"/>`+T(522,281,'WhatsApp us',{a:'middle',z:22})
 +line('M560 324v34','#ffc58a',5)+card(424,358,250,62,'#ffd3a3')+T(549,397,'New enquiry',{a:'middle',f:'#1b1238',z:25,w:700}));
const bill=(x,y)=>`<g transform="rotate(-6 ${x+70} ${y+100})">`+card(x,y,150,205,'#fffaf2',10)+`<g fill="#1b1238"><rect x="${x+18}" y="${y+22}" width="78" height="11" rx="5"/></g><g fill="#cfc8d8"><rect x="${x+18}" y="${y+46}" width="114" height="8" rx="4"/><rect x="${x+18}" y="${y+64}" width="96" height="8" rx="4"/><rect x="${x+18}" y="${y+82}" width="108" height="8" rx="4"/></g>`+[[0,0],[2,0],[3,0],[5,0],[0,1],[3,1],[1,2],[2,2],[4,2],[5,2],[0,3],[2,3],[5,3],[1,4],[3,4],[4,4],[0,5],[2,5],[3,5],[5,5]].map(([a,b])=>`<rect x="${x+38+a*12}" y="${y+112+b*12}" width="12" height="12" fill="#1b1238"/>`).join('')+'</g>';
export const auto=wrap('720 440','A bill photo is read by AI, sorted as petty cash or invoice, and added to a report',
 bill(34,96)+line('M20 118V84h34M196 84h34v34M230 296v34h-34M54 330H20v-34','#ffc58a',6)+line('M18 208H232','#ffc58a',4)
 +line('M252 208h52','#fff',5)+`<circle cx="352" cy="208" r="48" fill="#fff"/><path d="M352 172c5 26 12 32 36 36c-24 4-31 10-36 36c-5-26-12-32-36-36c24-4 31-10 36-36z" fill="#d7527a"/>`
 +line('M400 200C440 190 436 122 474 122','#fff',5)+line('M400 216C440 226 436 294 474 294','#fff',5)
 +[['Petty cash',82,'SAR 45'],['Invoice',254,'SAR 1,840']].map(([t,y,s])=>card(480,y,216,86)+`<path d="M500 ${y+28}h16l6 7h24v28h-46z" fill="#f2a23c"/>`+T(560,y+38,t,{f:'#1b1238',z:21,w:700})+T(560,y+64,s,{f:'#5b4a6e',z:19})).join('')
 +T(130,400,'Photo',{a:'middle'})+T(352,300,'AI reads it',{a:'middle'})+T(588,400,'Filed and reported',{a:'middle'}));
export const net=wrap('720 440','An office network: internet, firewall and VPN, switch, computers, printer, CCTV and server',
 line('M360 96v52M360 208v50M120 330V290H600V330M280 290v40M440 290v40M360 258v32','#8fc0ff',5)
 +`<path d="M300 98a34 34 0 0 1 8-66a48 48 0 0 1 90-6a36 36 0 0 1 24 72z" fill="#fff"/>`+T(360,76,'Internet',{a:'middle',f:'#1d2b74',z:20})
 +card(246,146,228,62)+`<path d="M276 158l20 7v13c0 12-9 19-20 23c-11-4-20-11-20-23v-13z" fill="#1fa27c"/>`+line('M268 178l6 7 11-12','#fff',4)+T(310,185,'Firewall, VPN',{f:'#1b1238',z:21})
 +`<rect x="230" y="236" width="260" height="42" rx="9" fill="#ffd3a3"/><g fill="#1b1238">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${248+i*18}" y="249" width="11" height="15" rx="2"/>`).join('')}</g>`+T(478,264,'Switch',{a:'end',f:'#1b1238',z:19})
 +card(66,330,108,68,'#fff',8)+`<rect x="74" y="338" width="92" height="52" rx="3" fill="#2b4aa8"/><path d="M106 398h28l6 14h-40z" fill="#fff"/>`
 +card(226,346,108,46,'#fff',8)+`<rect x="246" y="326" width="68" height="24" fill="#dfe6ff"/><rect x="242" y="372" width="76" height="38" rx="3" fill="#dfe6ff"/><circle cx="318" cy="360" r="4" fill="#1fa27c"/>`
 +`<g transform="rotate(12 440 356)"><rect x="392" y="334" width="96" height="44" rx="12" fill="#fff"/><circle cx="478" cy="356" r="17" fill="#1b1238"/><circle cx="478" cy="356" r="7" fill="#4c8fe6"/></g><path d="M424 384l-6 26h28l-6-24z" fill="#dfe6ff"/>`
 +[326,354,382].map(y=>`<rect x="548" y="${y}" width="106" height="26" rx="5" fill="#fff"/><circle cx="564" cy="${y+13}" r="4" fill="#1fa27c"/><circle cx="578" cy="${y+13}" r="4" fill="#f2a23c"/><rect x="600" y="${y+11}" width="42" height="4" rx="2" fill="#9fb0dd"/>`).join('')
 +[['Computers',120],['Printer',280],['CCTV',440],['Server',600]].map(([t,x])=>T(x,434,t,{a:'middle',z:19})).join(''));
