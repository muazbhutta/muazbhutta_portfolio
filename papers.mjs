// The drawn papers on the "what comes in" side. Every name, number and amount here is invented.
const qr=()=>{let r=7,o='';const f=(x,y)=>`<path d="M${x} ${y}h7v7h-7z"/><path fill="#fff" d="M${x+1} ${y+1}h5v5h-5z"/><path d="M${x+2} ${y+2}h3v3h-3z"/>`;for(let y=0;y<21;y++){let d='';for(let x=0;x<21;x++){r=(r*1103515245+12345)&0x7fffffff;if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if((r>>16)&1)d+=`M${x} ${y}h1v1h-1z`}if(d)o+=`<path d="${d}"/>`}return `<svg class="qr" viewBox="0 0 21 21" shape-rendering="crispEdges">${f(0,0)+f(14,0)+f(0,14)+o}</svg>`};
const room=c=>`<svg viewBox="0 0 120 96"><path fill="${c[0]}" d="M0 0h120v96H0z"/><path fill="${c[1]}" d="M0 0h120L92 30H28z"/><path fill="none" stroke="${c[2]}" stroke-width="2.500" d="M24 7h72L82 23H38z"/><path fill="${c[2]}" d="M54 12h12l-2 6h-8z"/><path fill="${c[3]}" d="M28 30h64v42H28z"/><path fill="${c[0]}" d="M42 40h36v18H42z"/><path fill="${c[1]}" d="M34 66h52v12H34z"/></svg>`;
export const papers=w=>{const d=w.rtl?' dir="rtl"':'',
 bill=`<div class="pa bill"${d}><b>${w.bill[0]}</b><span>${w.bill[1]}</span><i></i><p><span>${w.bill[2]}</span><span>400.00</span></p><p><span>${w.bill[3]}</span><span>60.00</span></p><i></i><p class="t"><span>${w.bill[4]}</span><span>460.00</span></p>${qr()}</div>`,
 cash=`<div class="pa cash"${d}><b>${w.cash[0]}</b><p>${w.cash[1]}</p></div>`,
 pass=`<div class="pa pass" dir="ltr"><div><svg viewBox="0 0 62 78"><path fill="#dfe9e4" d="M0 0h62v78H0z"/><circle cx="31" cy="30" r="13" fill="#8fb3a5"/><path d="M6 78c0-18 11-27 25-27s25 9 25 27z" fill="#8fb3a5"/></svg><dl><dt>Surname</dt><dd>LAURENT</dd><dt>Given names</dt><dd>AMINA</dd><dt>Passport no.</dt><dd>6100000001</dd></dl></div><p>P&lt;FRALAURENT&lt;&lt;AMINA${'&lt;'.repeat(9)}<br>6100000001FRA${'&lt;'.repeat(13)}</p></div>`,
 sheet=`<div class="pa sheet"${d}><b>${w.sheet[0]}</b><table><tr><th></th>${w.sheet[1].map(x=>`<th>${x}</th>`).join('')}</tr>${w.sheet[2].map((n,i)=>`<tr><td>${n}</td>${[...['✓✓✓–✓','✓✓✓✓✓','–✓✓✓✓','✓✓–✓✓'][i]].map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`,
 quest=`<div class="pa quest"${d}><b>${w.quest[0]}</b><p>${w.quest[1]}</p></div>`,
 slip=(x,l,c)=>`<p class="pa slip ${c}" lang="${l}" dir="${l==='en'?'ltr':'rtl'}">${x}</p>`;
 const srch=(a,b)=>`<div class="pa srch"${d}><b>${a}</b>${b.map(x=>`<p>${x}</p>`).join('')}</div>`;
 return {ask:srch(...w.ask),tick:`<div class="pa tkt"${d}><b>${w.tick[0]}</b><ul><li>${w.tick[1]}</li><li>${w.tick[2]}</li></ul></div>`,two:sheet+quest,pile:{sheet,bill,quest,pass},
  als:slip('Do you have a car for 5 people from Jeddah airport?','en','s1')+slip('هل لديكم سيارة لخمسة أشخاص من مطار جدة؟','ar','s2')+slip('مکہ سے مدینہ کے لیے گاڑی چاہیے','ur','s3'),
  mw:srch(...w.srch),kbh:bill+cash,
  mo:`<div class="pa pola p1">${room(['#efe3c8','#fbf5e6','#c99a3a','#dcc79c'])}</div><div class="pa pola p2">${room(['#d9dfe0','#f6f8f8','#8c9a9c','#bcc7c9'])}</div>`,
  ugc:`<div class="clips" dir="ltr">${['serum','unbox','hair'].map((x,i)=>`<div class="pa clip c${i}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg><span>${x}.mp4</span></div>`).join('')}</div>`,kas:pass}};
