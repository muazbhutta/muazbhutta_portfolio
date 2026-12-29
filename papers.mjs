// The drawn papers on the "what comes in" side. Every name, number and amount here is invented.
const qr=()=>{let r=7,o='';const f=(x,y)=>`<path d="M${x} ${y}h7v7h-7z"/><path fill="#fff" d="M${x+1} ${y+1}h5v5h-5z"/><path d="M${x+2} ${y+2}h3v3h-3z"/>`;for(let y=0;y<21;y++){let d='';for(let x=0;x<21;x++){r=(r*1103515245+12345)&0x7fffffff;if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if((r>>16)&1)d+=`M${x} ${y}h1v1h-1z`}if(d)o+=`<path d="${d}"/>`}return `<svg class="qr" viewBox="0 0 21 21" shape-rendering="crispEdges">${f(0,0)+f(14,0)+f(0,14)+o}</svg>`};
// photos from the clients' own websites; {{name}} becomes the picture address when a page is built
const pic=(n,w,h)=>`<img src="{{${n}}}" width="${w}" height="${h}" loading="lazy" alt="">`;
export const papers=w=>{const d=w.rtl?' dir="rtl"':'',
 bill=`<div class="pa bill"${d}><b>${w.bill[0]}</b><span>${w.bill[1]}</span><i></i><p><span>${w.bill[2]}</span><span>400.00</span></p><p><span>${w.bill[3]}</span><span>60.00</span></p><i></i><p class="t"><span>${w.bill[4]}</span><span>460.00</span></p>${qr()}</div>`,
 cash=`<div class="pa cash"${d}><b>${w.cash[0]}</b><p>${w.cash[1]}</p></div>`,
 pass=`<div class="pa pass" dir="ltr"><div><svg viewBox="0 0 62 78"><path fill="#dfe9e4" d="M0 0h62v78H0z"/><circle cx="31" cy="30" r="13" fill="#8fb3a5"/><path d="M6 78c0-18 11-27 25-27s25 9 25 27z" fill="#8fb3a5"/></svg><dl><dt>Surname</dt><dd>LAURENT</dd><dt>Given names</dt><dd>AMINA</dd><dt>Passport no.</dt><dd>6100000001</dd></dl></div><p>P&lt;FRALAURENT&lt;&lt;AMINA${'&lt;'.repeat(9)}<br>6100000001FRA${'&lt;'.repeat(13)}</p></div>`,
 sheet=`<div class="pa sheet"${d}><b>${w.sheet[0]}</b><table><tr><th></th>${w.sheet[1].map(x=>`<th>${x}</th>`).join('')}</tr>${w.sheet[2].map((n,i)=>`<tr><td>${n}</td>${[...['✓✓✓–✓','✓✓✓✓✓','–✓✓✓✓','✓✓–✓✓'][i]].map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`,
 quest=`<div class="pa quest"${d}><b>${w.quest[0]}</b><p>${w.quest[1]}</p></div>`,
 slip=(x,l,c)=>`<p class="pa slip ${c}" lang="${l}" dir="${l==='en'?'ltr':'rtl'}">${x}</p>`;
 const srch=(a,b)=>`<div class="pa srch"${d}><b>${a}</b>${b.map(x=>`<p>${x}</p>`).join('')}</div>`;
 const T=`<div class="pa tkt"${d}><b>${w.tick[0]}</b><ul><li>${w.tick[1]}</li><li>${w.tick[2]}</li></ul></div>`;
 return {ask:srch(...w.ask),tick:T,it:T,two:sheet+quest,pile:{sheet,bill,quest,pass},
  als:slip('Do you have a car for 5 people from Jeddah airport?','en','s1')+slip('هل لديكم سيارة لخمسة أشخاص من مطار جدة؟','ar','s2')+slip('مکہ سے مدینہ کے لیے گاڑی چاہیے','ur','s3'),
  ops:`<div class="pa note"${d}><b>${w.log[0]}</b>${w.log.slice(1).map((x,i)=>`<p${i===1||i===3?' class="q"':''}>${x}</p>`).join('')}</div>`,
  mw:srch(...w.srch),kbh:bill+cash,
  mo:`<div class="pa pola p1">${pic('ph-mo1',372,280)}</div><div class="pa pola p3">${pic('ph-mo3',270,330)}</div><div class="pa pola p2">${pic('ph-mo2',340,300)}</div>`,
  ugc:`<div class="clips" dir="ltr">${(w.rtl?['حذاء','شامبو','سيروم']:['Shoes','Shampoo','Serum']).map((x,i)=>`<div class="pa clip c${i}">${pic('ph-u'+(i+1),270,430)}<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgb(16 21 28/.55)"/><path d="M9.500 7.500v9l7-4.500z" fill="#fff"/></svg><span>${x}</span></div>`).join('')}</div>`,kas:pass}};
