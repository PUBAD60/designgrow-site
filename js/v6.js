(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+Math.round(n).toLocaleString('en-US'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// tabs with arrow keys
const tabs=(bs,fn)=>{const go=(i,f)=>{bs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});if(f)bs[i].focus();fn(i)};bs.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();go((i+d+bs.length)%bs.length,1)}})});return go};
// example sites
const tb=$$('[data-s]'),sg=$$('.sg'),st=$('#stage');const site=tabs(tb,i=>{sg.forEach((g,k)=>g.classList.toggle('on',k===i));$$('img',sg[i]).forEach(m=>m.loading='eager');st.style.setProperty('--c',sg[i].dataset.c);st.setAttribute('aria-labelledby','ts-'+i)});
new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){$$('img',st).forEach(m=>m.loading='eager');o.disconnect()}},{rootMargin:'600px'}).observe(st);
// the trade picked in the form also opens its example site
$('#lead-1').addEventListener('change',e=>{if(e.target.name==='trade'){const i=tb.findIndex(b=>b.dataset.trade===e.target.value);if(i>-1)site(i)}});
// a day on the job: moves on by itself until someone picks a time
const dp=$('[data-day]'),dv=$$('.dv',dp),dt=$$('[role=tab]',dp),cv=$('canvas',dp);let at=0,own=still,seen=false;
const day=tabs(dt,i=>{at=i;dv.forEach((v,k)=>{v.hidden=k!==i;v.classList.toggle('on',k===i)});cv.dataset.time=dv[i].dataset.time;cv.setTime&&cv.setTime(dv[i].dataset.time)});
['pointerdown','keydown','focusin'].forEach(n=>dp.addEventListener(n,()=>own=true));dp.addEventListener('pointerenter',()=>seen=false);dp.addEventListener('pointerleave',()=>seen=vis);let vis=false;
new IntersectionObserver(e=>{vis=seen=e[0].isIntersecting},{threshold:.5}).observe(dp);setInterval(()=>{if(!own&&seen&&!document.hidden)day((at+1)%dt.length)},6000);
// hero: hear the call without leaving the hero
const hv=$('[data-hv]'),au=$('[data-player] audio'),lab=$('[data-hvl]'),cap=$('[data-hvc]'),price=cap.innerHTML,ln=$$('[data-lines] li').map(l=>[+l.dataset.s,$('b',l).textContent,$('span',l).textContent]);
hv.addEventListener('click',()=>au.paused?au.play().catch(()=>{}):au.pause());let last;
const paint=()=>{const on=!au.paused&&!au.ended;hv.classList.toggle('on',on);if(!on){lab.textContent=au.currentTime>0&&!au.ended?'Keep listening':'Hear the voice AI';cap.innerHTML=price;last=null;return}lab.textContent='Pause '+Math.floor(au.currentTime/60)+':'+String(Math.floor(au.currentTime%60)).padStart(2,'0');const l=ln.filter(x=>x[0]<=au.currentTime).pop();if(l&&l!==last){last=l;cap.replaceChildren(Object.assign(document.createElement('b'),{textContent:l[1]+': '}),l[2])}};
['play','pause','ended','timeupdate'].forEach(n=>au.addEventListener(n,paint));
// plan buttons pick the plan in the form
$$('[data-plan2]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const f=$('#lead-1'),r=$(`input[name=plan][value=${a.dataset.plan2}]`,f);r.checked=true;f.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});const i=$('[data-step]:not([hidden]) input',f);i&&i.focus({preventScroll:true})}));
const ba=$('[data-brandadd]');ba.addEventListener('click',()=>{const on=ba.getAttribute('aria-pressed')!=='true';ba.setAttribute('aria-pressed',on);ba.textContent=on?'Added':'Add it'});
// missed calls, with the visitor's own numbers
const cl=$('[data-cl]'),j=$('[data-j]',cl),n=$('[data-n]',cl),P=+cl.dataset.price,run=()=>{const m=j.value*n.value,k=Math.floor(j.value/P);[j,n].forEach(x=>x.style.setProperty('--p',(x.value-x.min)/(x.max-x.min)*100+'%'));$('[data-o1]',cl).textContent=usd(j.value);$('[data-o2]',cl).textContent=n.value;$('[data-m]',cl).textContent=usd(m);$('[data-y]',cl).textContent=usd(m*12);$('[data-pay]',cl).textContent=k>=1?`One saved job pays for ${k} month${k>1?'s':''}.`:`${Math.ceil(P/j.value)} saved jobs pay for a month.`};[j,n].forEach(x=>x.addEventListener('input',run));run();
// liquid glass: a rounded lens. The rim bends the live sky behind it; the middle stays calm so text reads well. Chromium only, others keep plain glass.
const f=$('.af');if(!(window.chrome&&CSS.supports('backdrop-filter','url(#a)'))||matchMedia('(prefers-reduced-transparency:reduce)').matches)return;
const N='http://www.w3.org/2000/svg',mk=(n,a,o)=>{const x=document.createElementNS(N,n);for(const k in a)x.setAttribute(k,a[k]);return o.appendChild(x)};
const s=mk('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'},document.body),L=mk('filter',{id:'lg',x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'},s);
mk('feGaussianBlur',{in:'SourceGraphic',stdDeviation:4,result:'b'},L);const im=mk('feImage',{x:0,y:0,result:'m',preserveAspectRatio:'none'},L);mk('feDisplacementMap',{in:'b',in2:'m',scale:150,xChannelSelector:'R',yChannelSelector:'G'},L);
const c=document.createElement('canvas'),x=c.getContext('2d'),draw=()=>{const W=f.offsetWidth,H=f.offsetHeight,w=c.width=W>>1,h=c.height=H>>1,r=17,E=22,d=x.createImageData(w,h);
for(let b=0;b<h;b++)for(let a=0;a<w;a++){const px=a+.5-w/2,py=b+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),D=-(l+Math.min(Math.max(qx,qy),0)-r);let nx=0,ny=0;if(l>0){nx=ax/l;ny=ay/l}else if(qx>qy)nx=1;else ny=1;
const u=Math.min(1,Math.max(D,0)/E),k=1-Math.sqrt(1-(1-u)*(1-u)),o=(b*w+a)*4;d.data[o]=128-127*k*nx*Math.sign(px);d.data[o+1]=128-127*k*ny*Math.sign(py);d.data[o+2]=128;d.data[o+3]=255}
x.putImageData(d,0,0);im.setAttribute('href',c.toDataURL());im.setAttribute('width',W);im.setAttribute('height',H);f.classList.add('lg')};
new ResizeObserver(draw).observe(f)})();
