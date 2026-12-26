(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+Math.round(n).toLocaleString('en-US'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// hero: hear the call without leaving the hero
const hv=$('[data-hv]'),au=$('[data-player] audio'),lab=$('[data-hvl]'),cap=$('[data-hvc]'),price=cap.innerHTML,ln=$$('[data-lines] li').map(l=>[+l.dataset.s,$('b',l).textContent,$('span',l).textContent]);
hv.addEventListener('click',()=>au.paused?au.play().catch(()=>{}):au.pause());let last;
const paint=()=>{const on=!au.paused&&!au.ended;hv.classList.toggle('on',on);if(!on){lab.textContent=au.currentTime>0&&!au.ended?'Keep listening':'Hear the voice AI';cap.innerHTML=price;last=null;return}lab.textContent='Pause '+Math.floor(au.currentTime/60)+':'+String(Math.floor(au.currentTime%60)).padStart(2,'0');const l=ln.filter(x=>x[0]<=au.currentTime).pop();if(l&&l!==last){last=l;cap.replaceChildren(Object.assign(document.createElement('b'),{textContent:l[1]+': '}),l[2])}};
['play','pause','ended','timeupdate'].forEach(n=>au.addEventListener(n,paint));
// plan buttons pick the plan in the form
$$('[data-plan2]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const f=$('#lead-2'),r=$(`input[name=plan][value=${a.dataset.plan2}]`,f);r.checked=true;f.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});const i=$('[data-step]:not([hidden]) input',f);i&&i.focus({preventScroll:true})}));
const ba=$('[data-brandadd]');ba.addEventListener('click',()=>{ba.setAttribute('aria-pressed',ba.getAttribute('aria-pressed')!=='true');sum()});
// pick one: the two prices follow
const pk=$('[data-pk]');const sum=()=>{const x=ba.getAttribute('aria-pressed')==='true'?+ba.dataset.cost:0,r=$('[name=pk]:checked',pk),v=r.value,k=$('[name=vp]:checked',pk),pr={site:usd(+pk.dataset.site),both:usd(+pk.dataset.site+ +k.dataset.v)+k.dataset.x,voice:usd(+k.dataset.v)+k.dataset.x},b=$('[data-pkb]',pk);$('[data-p0]',pk).textContent=usd(+r.dataset.start0.slice(1)+x);$('[data-was]',pk).textContent=usd(+pk.dataset.setup+x);$('[data-p1]',pk).textContent=pr[v];$$('[data-pe]',pk).forEach(e=>e.textContent=pr[e.dataset.pe]);$('[data-pv]',pk).hidden=v==='site';$('[data-pt]',pk).textContent=k.dataset.t;$('[data-was]',pk).hidden=v!=='both';b.dataset.plan2=v;b.textContent=v==='voice'?'Get the voice AI':'Get my free draft'};pk.addEventListener('change',e=>{if(e.target.name==='vp')document.documentElement.dataset.pack=e.target.value;sum()});sum();
// the packs under the call pick the same pack in the price box
$$('[data-pack]').forEach(b=>b.tagName==='BUTTON'&&b.addEventListener('click',()=>{const r=$(`[name=vp][value=${b.dataset.pack}]`,pk);r.checked=true;document.documentElement.dataset.pack=r.value;if($('[name=pk]:checked',pk).value==='site')$('[name=pk][value=both]',pk).checked=true;sum();$('[data-pv]',pk).scrollIntoView({behavior:still?'auto':'smooth',block:'center'});r.focus({preventScroll:true})}));
// what missed calls cost, with the visitor's own numbers
const ca=$('[data-ca]'),K=Object.fromEntries($$('[data-k]',ca).map(x=>[x.dataset.k,x])),P=+ca.dataset.price,bars=$$('.ch__c',ca),tip=$('[data-pop]',ca),box=$('.ch__b',ca);let yr=0,top=1,pick=12;
const nice=v=>{const m=10**Math.floor(Math.log10(v*1.12));return m*[1,2,3,4,6,10].find(x=>x*m>=v*1.12)},short=v=>v>=1e6?'$'+v/1e6+'M':v>=1e3?'$'+v/1e3+'k':'$'+v;
const mark=i=>{pick=i;bars.forEach((b,k)=>b.classList.toggle('on',k+1===i));$('[data-tip]',ca).textContent=usd(yr/12*i);$('[data-tl]',ca).textContent=i===12?'Lost in a year':i===1?'Lost in a month':`Lost in ${i} months`;tip.style.setProperty('--h',yr/12*i/top*100+'%');const w=box.clientWidth,h=tip.offsetWidth/2;tip.style.setProperty('--x',Math.min(w-h,Math.max(h,w*(i-.5)/12))+'px')};
const run=()=>{const w=+K.w.value,c=+K.c.value,v=+K.j.value;yr=w*52*c/100*v;top=nice(yr);Object.values(K).forEach(x=>x.style.setProperty('--p',(x.value-x.min)/(x.max-x.min)*100+'%'));$('[data-o=w]',ca).textContent=w;$('[data-o=c]',ca).textContent=c+'%';$('[data-o=j]',ca).textContent=usd(v);
$('[data-h=c]',ca).textContent=c===100?'That’s all of them':`That’s ${c%50===0?'1 in 2':c===25?'1 in 4':c===75?'3 in 4':c%20===0?c/20+' in 5':c%10===0?c/10+' in 10':c/5+' in 20'}`;
ca.classList.toggle('big',yr>=1e6);$('[data-m]',ca).textContent=usd(yr/12);$('[data-y]',ca).textContent=usd(yr);$('[data-t1]',ca).textContent=short(top);$('[data-t2]',ca).textContent=short(top/2);bars.forEach((b,i)=>b.firstChild.style.setProperty('--h',yr/12*(i+1)/top*100+'%'));$('[data-ch]',ca).setAttribute('aria-label',`Bar chart: ${usd(yr/12)} lost after 1 month, adding up to ${usd(yr)} after 12 months`);
const k=Math.floor(v/P);$('[data-pay]',ca).textContent=k>=1?`One saved job pays for ${k} month${k>1?'s':''}.`:`${Math.ceil(P/v)} saved jobs pay for a month.`;mark(pick)};
Object.values(K).forEach(x=>x.addEventListener('input',run));$$('[data-step2]',ca).forEach(b=>b.addEventListener('click',()=>{const[k,d]=b.dataset.step2.split(',');d>0?K[k].stepUp():K[k].stepDown();run()}));
bars.forEach((b,i)=>b.addEventListener('pointerenter',()=>mark(i+1)));box.addEventListener('pointerleave',()=>mark(12));new ResizeObserver(()=>mark(pick)).observe(box);run();
// phone menu closes after a pick or a tap outside
const mn=$('[data-menu]');addEventListener('click',e=>{if(mn.open&&(e.target.closest('.mn a')||!mn.contains(e.target)))mn.open=false});addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.open){mn.open=false;$('summary',mn).focus()}});
// liquid glass: a rounded lens. The rim bends the live sky behind it; the middle stays calm so text reads well. Chromium only, others keep plain glass.
if(!(window.chrome&&CSS.supports('backdrop-filter','url(#a)'))||matchMedia('(prefers-reduced-transparency:reduce)').matches)return;
const N='http://www.w3.org/2000/svg',mk=(n,a,o)=>{const x=document.createElementNS(N,n);for(const k in a)x.setAttribute(k,a[k]);return o.appendChild(x)};
$$('.af,.gl').forEach((f,n)=>{const s=mk('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'},document.body),L=mk('filter',{id:'lg'+n,x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'},s);
mk('feGaussianBlur',{in:'SourceGraphic',stdDeviation:4,result:'b'},L);const im=mk('feImage',{x:0,y:0,result:'m',preserveAspectRatio:'none'},L);mk('feDisplacementMap',{in:'b',in2:'m',scale:150,xChannelSelector:'R',yChannelSelector:'G'},L);
const c=document.createElement('canvas'),x=c.getContext('2d'),draw=()=>{const W=f.offsetWidth,H=f.offsetHeight,w=c.width=W>>1,h=c.height=H>>1,r=17,E=22,d=x.createImageData(w,h);
for(let b=0;b<h;b++)for(let a=0;a<w;a++){const px=a+.5-w/2,py=b+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),D=-(l+Math.min(Math.max(qx,qy),0)-r);let nx=0,ny=0;if(l>0){nx=ax/l;ny=ay/l}else if(qx>qy)nx=1;else ny=1;
const u=Math.min(1,Math.max(D,0)/E),k=1-Math.sqrt(1-(1-u)*(1-u)),o=(b*w+a)*4;d.data[o]=128-127*k*nx*Math.sign(px);d.data[o+1]=128-127*k*ny*Math.sign(py);d.data[o+2]=128;d.data[o+3]=255}
x.putImageData(d,0,0);im.setAttribute('href',c.toDataURL());im.setAttribute('width',W);im.setAttribute('height',H);f.style.backdropFilter=`url(#lg${n}) saturate(1.5) brightness(1.08)`};
new ResizeObserver(draw).observe(f)})})();

// preview only: icon style switch (A black and white, C frosted glass)
{const all=s=>[...document.querySelectorAll(s)];let now='bw';
const ico=async k=>{now=k;all('[data-ico]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ico===k));try{localStorage.setItem('dg-ico',k)}catch{}
const L=all('.i3').map(i=>[i,i.src.replace(/\/(bw|fg)-/,'/'+k+'-')]);await Promise.all([...new Set(L.map(x=>x[1]))].map(u=>{const n=new Image();n.src=u;return n.decode().catch(()=>{})}));if(now===k)L.forEach(([i,u])=>{i.src=u})};
addEventListener('click',e=>{const b=e.target.closest('[data-ico]');if(b)ico(b.dataset.ico)});try{if(localStorage.getItem('dg-ico')==='fg')ico('fg')}catch{}
// fetch the other set early so the first switch is instant
addEventListener('load',()=>setTimeout(()=>new Set(all('.i3').map(i=>i.src.replace(/\/(bw|fg)-/,(m,k)=>k==='bw'?'/fg-':'/bw-'))).forEach(u=>{(window.dgIco=window.dgIco||[]).push(Object.assign(new Image(),{src:u}))}),300))}
