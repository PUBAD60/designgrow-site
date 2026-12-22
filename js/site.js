(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+Math.round(n).toLocaleString('en-US'),B=document.body.dataset.base||'';
const qs=new URLSearchParams(location.search);
// menu
const bg=$('[data-burger]'),nav=$('#nav');bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open')));nav.addEventListener('click',()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')});
// "Get my draft site": on the home page, go to the nearest form instead of reloading
$$('[data-start]').forEach(a=>a.addEventListener('click',e=>{const f=$$('[data-lead]');if(!f.length)return;e.preventDefault();const t=f.reduce((x,y)=>Math.abs(y.getBoundingClientRect().top)<Math.abs(x.getBoundingClientRect().top)?y:x);t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});const l=$$('[data-step]:not([hidden]) input',t)[0];l&&l.focus({preventScroll:true})}));
// lead form
$$('[data-lead]').forEach(f=>{const st=$$('[data-step]',f),bar=$('[data-bar]',f),cnt=$('[data-count]',f),back=$('[data-back]',f),msg=$('[data-status]',f);let i=0;
 const show=(n,foc)=>{i=n;st.forEach((s,k)=>s.hidden=k!==n);bar.style.transform=`scaleX(${(n+1)/st.length})`;cnt.textContent=`Step ${n+1} of ${st.length}`;back.hidden=!n;msg.textContent='';if(foc)$('legend',st[n]).focus({preventScroll:true})};
 const pl=qs.get('plan');if(pl){const r=$(`input[name=plan][value="${CSS.escape(pl)}"]`,f);if(r)r.checked=true}
 const next=()=>{let n=i+1;if(n===2&&pl&&f.plan.value)n=3;show(n,true)};
 // click or Enter/Space moves on; arrow keys only move the selection
 st.slice(0,3).forEach(s=>{$$('.opt',s).forEach(o=>o.addEventListener('click',e=>{if(e.detail&&e.target.tagName==='INPUT')setTimeout(next,170)}));s.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.type==='radio'){e.preventDefault();e.target.checked=true;next()}})});
 back.addEventListener('click',()=>show(i===3&&pl?1:i-1,true));
 f.addEventListener('submit',async e=>{e.preventDefault();if(i<3)return;const el=f.elements,bad=[['name',el.name.value.trim(),'Add your name.'],['business',el.business.value.trim(),'Add your business name.'],['email',el.email.value&&el.email.validity.valid,'Add a valid email so we can send the draft.']];
  $$('[aria-invalid]',f).forEach(x=>x.removeAttribute('aria-invalid'));let b=bad.find(x=>!x[1]);const d=el.phone.value.replace(/\D/g,'');if(!b&&d&&(d.length<8||d.length>15))b=['phone',0,'Check the phone number, or leave it empty.'];
  if(b){const x=el[b[0]];x.setAttribute('aria-invalid','true');x.focus();msg.textContent=b[2];return}
  const btn=$('button[type=submit]',f),lab=btn.textContent;btn.disabled=true;btn.textContent='Sending...';msg.textContent='';
  const names={both:'Website + voice AI',site:'Website',voice:'Voice AI'},add=[names[el.plan.value]||'Plan not picked'];if(qs.get('brand')==='1')add.push('Brand pack');
  try{const r=await fetch('https://dg-optin.builtforsaas-cora.workers.dev/optin',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:el.name.value,business:el.business.value,email:el.email.value,phone:el.phone.value,phone_country:'US',phone_e164:'',trade:el.trade.value,message:'Loses work to: '+(el.pain.value||'not said'),addons:add,website:el.website.value,sms:false,marketing:false,page:location.href})});const j=await r.json();if(!j.ok)throw 0;
   st.forEach(s=>s.hidden=true);$('.lead__top',f).hidden=$('.lead__bar',f).hidden=$('.lead__foot',f).hidden=true;const dn=$('[data-done]',f);$('[data-who]',dn).textContent=', '+el.name.value.trim().split(/\s+/)[0];dn.hidden=false;dn.focus({preventScroll:true})}
  catch{msg.textContent="That didn't send. ";const w=document.createElement('a');w.target='_blank';w.rel='noopener';w.textContent='Send it on WhatsApp instead';w.href=(document.querySelector('a[href*="wa.me"]')?.href.split('?')[0]||'https://wa.me/14693937879')+'?text='+encodeURIComponent(`Hi, I'd like a draft site.\nName: ${el.name.value}\nBusiness: ${el.business.value}\nTrade: ${el.trade.value}\nEmail: ${el.email.value}\nPlan: ${add}`);msg.append(w);btn.disabled=false;btn.textContent=lab}})});
// hero: type each trade. Stops for good once the visitor uses the form.
const ty=$('[data-ty]');if(ty){const w=$('span',ty),W=['roofers','plumbers','electricians','landscapers','remodelers','HVAC techs'],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,t));let on=true,seen=true;
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(ty);const idle=async()=>{while(on&&(!seen||document.hidden))await wait(400)};
 const type=async x=>{ty.classList.add('busy');while(w.textContent&&on){w.textContent=w.textContent.slice(0,-1);await wait(28)}for(const ch of x){if(!on)return;w.textContent+=ch;await wait(62)}ty.classList.remove('busy')};
 if(!still)addEventListener('load',async()=>{let k=0;await wait(1800);while(on){k=(k+1)%W.length;await idle();if(!on)break;await type(W[k]);await wait(2300)}});
 const f=$('#lead-1'),stop=()=>{if(!on)return;on=false;setTimeout(()=>{if(!W.includes(w.textContent)&&!f.elements.trade.value)w.textContent='contractors';ty.classList.remove('busy')},80)};f.addEventListener('pointerdown',stop);f.addEventListener('focusin',stop);
 f.addEventListener('change',e=>{if(e.target.name!=='trade')return;on=false;setTimeout(()=>{w.textContent={Roofing:'roofers',Plumbing:'plumbers',Electrical:'electricians',HVAC:'HVAC techs',Landscaping:'landscapers'}[e.target.value]||'contractors';ty.classList.remove('busy')},90)})}
// example sites strip
const ex=$('[data-ex]');if(ex){const b=$('[data-expause]',ex);b.addEventListener('click',()=>{const s=ex.classList.toggle('stop');b.textContent=s?'Play':'Pause';b.setAttribute('aria-pressed',s)})}
// calculator
const c=$('[data-calc]');if(c){const P=+c.dataset.price,r=$$('input',c),o=$$('output',c),pb=$$('[data-per]',c);let per=1;const run=()=>{const [m,j,h]=r.map(x=>+x.value),raw=m*4.33*h/10,mc=Math.round(m*4.33),hc=Math.round(raw),l=hc?hc*j:Math.round(raw*j/10)*10,T=l*per,U=P*per;r.forEach(x=>x.style.setProperty('--p',(x.value-x.min)/(x.max-x.min)*100+'%'));o[0].textContent=m;o[1].textContent=usd(j);o[2].textContent=h+' in 10';$('[data-loss]',c).textContent=usd(T);
 $('[data-other]',c).textContent=per===1?`That is ${usd(l*12)} a year.`:`That is ${usd(l)} a month.`;$('[data-l2]',c).textContent=usd(T);$('[data-l3]',c).textContent=usd(U);
 $('[data-b1]',c).style.setProperty('--w',Math.max(.02,l>=P?1:l/P));$('[data-b2]',c).style.setProperty('--w',Math.max(.02,l>=P?P/l:1));$('[data-mc]',c).textContent=mc;$('[data-hc]',c).textContent=hc||'Under 1';const dd=$('[data-dots]',c);dd.classList.toggle('sm',mc>66);dd.classList.toggle('lg',mc<27);while(dd.children.length<mc)dd.append(document.createElement('i'));while(dd.children.length>mc)dd.lastChild.remove();[...dd.children].forEach((x,n)=>x.classList.toggle('o',n<hc));const mo=Math.floor(j/P);$('[data-pay]',c).textContent=mo>=1?`One saved job pays for ${mo} month${mo>1?'s':''}.`:`${Math.ceil(P/j)} saved jobs pay for a month.`};
 r.forEach(x=>x.addEventListener('input',run));pb.forEach(b=>b.addEventListener('click',()=>{per=+b.dataset.per;pb.forEach(x=>x.setAttribute('aria-pressed',x===b));run()}));run()}
// demo tabs
const pick=(bs,b)=>bs.forEach(x=>x.setAttribute('aria-selected',x===b)),tabs=(sel,fn)=>{const bs=$$(sel);bs.forEach((b,i)=>{b.addEventListener('click',()=>{pick(bs,b);fn(i)});b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=bs[(i+d+bs.length)%bs.length];n.focus();n.click()}})})};
// website functions: both screens scroll to the part you pick
const dv=$('#dmv');if(dv){const bs=$$('[data-fn]'),S=[['d',$('[data-dmd]')],['m',$('[data-dmm]')]];let cur=0;const go=i=>{cur=i;const b=bs[i];dv.setAttribute('aria-label',$('b',b).textContent);S.forEach(([k,v])=>{const m=$('img',v),H=m.clientWidth*m.getAttribute('height')/m.getAttribute('width');m.style.transform=`translateY(${-Math.round(Math.max(0,Math.min(b.dataset[k]*H,H-v.clientHeight)))}px)`})};tabs('[data-fn]',go);addEventListener('resize',()=>go(cur))}
const TH=[null,[['msg__e n','Quote form, 12:20 pm'],['me','Hi Chris, it\'s Brightline Electric. Thanks for the panel request. How old is the house?'],['you','Built in 1978'],['me','Thanks. We can take a look on Friday at 10. Does that suit you?'],['you','Yes please'],['me','You are on the calendar. See you Friday.'],['ev','Panel check, Friday 10:00 am']],[['msg__e n','Instagram, 7:15 am'],['you','Do you do weekly mowing?'],['me','We do. Is it the front, the back or both?'],['you','Both'],['me','Great. I can book a free look this week. When are you home?'],['you','Thursday afternoon'],['me','Thursday at 2 is yours.'],['ev','Free look, Thursday 2:00 pm']]];
const th=$('[data-thread]');if(th){TH[0]=$$('p',th).map(p=>[p.className,p.textContent]);tabs('[data-th]',i=>{const w=[['DM','Dana M.','Text message'],['CP','Chris P.','Text message'],['LR','Lee R.','Instagram']][i];$('[data-ta]').textContent=w[0];$('[data-tn]').textContent=w[1];$('[data-tc]').textContent=w[2];$$('[data-tb]').forEach((x,k)=>x.classList.toggle('on',k===i));th.classList.remove('go');th.replaceChildren(...TH[i].map((m,k)=>{const p=document.createElement('p');p.className=m[0];p.textContent=m[1];p.style.setProperty('--i',k);return p}));void th.offsetWidth;th.classList.add('go')})}
const jb=$('[data-job]');if(jb){const rv=$('[data-rv]');$$('.stars svg',rv).forEach((s,i)=>s.style.setProperty('--i',i));jb.addEventListener('click',()=>{rv.classList.remove('go');void rv.offsetWidth;rv.classList.add('go')})}
// sample call
const pl=$('[data-player]');if(pl){const a=$('audio',pl),pb=$('[data-play]',pl),w=$('[data-wave]',pl),br=$$('i',w),ls=$$('[data-lines] li',pl),box=$('[data-lines]',pl),fx=$$('[data-at]',pl),nw=$('[data-now]',pl),dur=+pl.dataset.dur;let raf,cur=null;
 const paint=()=>{const t=a.currentTime,k=t/dur*br.length;br.forEach((b,i)=>b.classList.toggle('p',i<k));nw.textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');w.setAttribute('aria-valuenow',Math.round(t));fx.forEach(f=>f.classList.toggle('in',t>=+f.dataset.at));
  const n=t>0?ls.filter(l=>t>=+l.dataset.s).pop():null;if(n!==cur){ls.forEach(l=>l.classList.toggle('now',l===n));cur=n;if(n)box.scrollTo({top:n.offsetTop-box.clientHeight/2+n.offsetHeight/2,behavior:'smooth'})}};
 const loop=()=>{paint();raf=requestAnimationFrame(loop)},seek=t=>{pl.classList.add('has-run');a.currentTime=Math.max(0,Math.min(dur-.05,t));paint()},play=()=>a.play().catch(()=>{});
 a.addEventListener('play',()=>{pl.classList.add('is-on','has-run');pb.setAttribute('aria-label','Pause the sample call');cancelAnimationFrame(raf);loop()});
 a.addEventListener('pause',()=>{pl.classList.remove('is-on');pb.setAttribute('aria-label','Play the sample call');cancelAnimationFrame(raf);paint()});
 a.addEventListener('ended',()=>{pl.classList.remove('has-run');a.currentTime=0});
 pb.addEventListener('click',()=>a.paused?play():a.pause());
 const at=e=>{const r=w.getBoundingClientRect();seek((e.clientX-r.left)/r.width*dur)};w.addEventListener('pointerdown',e=>{w.setPointerCapture(e.pointerId);at(e)});w.addEventListener('pointermove',e=>{if(e.buttons)at(e)});
 w.addEventListener('keydown',e=>{const d={ArrowRight:3,ArrowLeft:-3}[e.key];if(d){e.preventDefault();seek(a.currentTime+d)}});
 ls.forEach(l=>$('button',l).addEventListener('click',()=>{seek(+l.dataset.s);play()}));
 const hr=$('[data-hear]');hr&&hr.addEventListener('click',()=>{play();$('#voice').scrollIntoView({behavior:'smooth'})})}
// plan picker
const p=$('[data-plan]');if(p){const d=p.dataset,S=+d.site,V=+d.voice,U=+d.setup,R=+d.brand,bx=$('[data-brandbox]',p),rs=$$('input[name=p]',p);const q=qs.get('plan'),m=rs.find(r=>r.value===q);if(m)m.checked=true;if(qs.get('brand')==='1')bx.checked=true;
 const run=()=>{const v=rs.find(r=>r.checked).value,mo=(v!=='voice'?S:0)+(v!=='site'?V:0),su=v==='both'?0:U,top=n=>v==='site'?'':'–'+usd(n+(+p.dataset.voicemax-V))+'+';$('[data-mo]',p).textContent=usd(mo)+top(mo);$('[data-su]',p).innerHTML=su?usd(su):`<s>${usd(U)}</s> $0`;$('[data-br]',p).hidden=!bx.checked;$('[data-first]',p).textContent=(n=>usd(n)+top(n))(mo+su+(bx.checked?R:0));$('[data-go]',p).href=`${B}/?plan=${v}${bx.checked?'&brand=1':''}#start`};
 [...rs,bx].forEach(x=>x.addEventListener('change',run));run();
 // on the home page keep the choice without a reload
 }

/* chapters: progress line and rail */

/* quote form demo */
$$('[data-qf]').forEach(w=>$$('[data-q]',w).forEach(b=>b.addEventListener('click',()=>{$$('[data-q]',w).forEach(x=>x.setAttribute('aria-pressed',x===b));const n=$('[data-qn]',w);n.textContent=b.dataset.q;const c=$('.qf__b',w);c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit')})));

/* first paint skips far sections; lay them out right after, so menu jumps land exactly */
{const f=()=>document.documentElement.classList.add('rdy');requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(f,120)));['pointerdown','keydown','wheel','touchstart','hashchange'].forEach(e=>addEventListener(e,f,{once:true,capture:true,passive:true}))}

/* reeded glass: slow waves of colour refracted through vertical ribs. One WebGL renderer feeds every panel on screen. */
{const els=$$('[data-fx]');const boot=()=>{const G=document.createElement('canvas'),g=G.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g||!els.length)return;
const F=`precision highp float;uniform vec2 r;uniform float t,n,fade;uniform vec3 a,b,c,d;uniform vec2 dpx;void main(){vec2 u=gl_FragCoord.xy/r;float fx=u.x*n,f=fract(fx),id=floor(fx);float x=(id+.5+(f-.5)*3.2)/n;float as=dpx.x/700.;vec2 p=vec2(x*as,u.y*dpx.y/700.);
float w1=sin(p.x*2.1+p.y*2.6+t*.42+1.3*sin(p.y*2.1-t*.27));float w2=sin(p.x*2.9-p.y*1.9-t*.33+1.6*sin(p.x*1.3+t*.21));float w3=sin(p.x*1.2+p.y*3.4+t*.25+1.1*sin(p.x*2.4-t*.3));
vec3 k=mix(a,b,smoothstep(-.7,.8,w1));k=mix(k,c,smoothstep(.05,1.,w2)*.92);k=mix(k,d,smoothstep(.35,1.,w3)*.85);
k+=(f-.5)*.055;k*=1.-.07*smoothstep(.86,1.,f);k+=.06*(1.-smoothstep(.0,.16,f));
if(fade>0.){float m=smoothstep(.30,.92,u.x+(u.y-.5)*.18*fade+.05*sin(u.y*5.+t*.4));k=mix(a,k,m);}
gl_FragColor=vec4(clamp(k,0.,1.),1.);}`;
const mk=(T,S)=>{const o=g.createShader(T);g.shaderSource(o,S);g.compileShader(o);return o};const P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,'attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,F));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'q');g.vertexAttribPointer(g.getAttribLocation(P,'q'),2,g.FLOAT,false,0,0);
const L={};['r','t','n','fade','a','b','c','d','dpx'].forEach(k=>L[k]=g.getUniformLocation(P,k));const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const C={hero:['#fefef7','#c9ee62','#2fa679','#ffc873',1,34],fresh:['#eef8cf','#cdee86','#93d9b4','#ffe39a',0,26],warm:['#fdf3c4','#dff09a','#b9e4b4','#ffcf8a',0,26],cool:['#dcf3dc','#b7e6bf','#86d3bf','#e9f29c',0,26],dark:['#08251d','#0d3b2e','#23835e','#c9ee4f',1,34],full:['#e6f59a','#a5df72','#2f9f78','#ffcb70',0,34]};
const live=new Set(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const items=els.map((e,i)=>{const c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');e.prepend(c);return{e,c,x:c.getContext('2d'),p:C[e.dataset.fx]||C.fresh,o:i*7.3}});
const draw=(m,t)=>{const w=m.c.clientWidth,h=m.c.clientHeight;if(!w||!h)return;const W=Math.min(1500,Math.round(w*.9)),H=Math.max(40,Math.round(h*.22));if(m.c.width!==W||m.c.height!==H){m.c.width=W;m.c.height=H}if(G.width<W||G.height<H){G.width=Math.max(G.width,W);G.height=Math.max(G.height,H)}g.viewport(0,0,W,H);g.uniform2f(L.r,W,H);g.uniform2f(L.dpx,w,h);g.uniform1f(L.t,t+m.o);g.uniform1f(L.n,Math.max(6,Math.round(w/m.p[5])));g.uniform1f(L.fade,m.p[4]);['a','b','c','d'].forEach((k,i)=>g.uniform3fv(L[k],hx(m.p[i])));g.drawArrays(g.TRIANGLES,0,3);m.x.drawImage(G,0,G.height-H,W,H,0,0,W,H);m.c.classList.add('on')};
/* the clock stops while the page scrolls, so scrolling stays smooth and the colour carries on from where it was */
let last=0,run=false,ck=0,sc=-1e3;addEventListener('scroll',()=>{sc=performance.now()},{passive:true});const tick=n=>{if(!live.size||document.hidden){run=false;return}requestAnimationFrame(tick);if(n-sc<140){last=n;return}if(n-last<32)return;ck+=Math.min(n-last,60)/1000;last=n;live.forEach(m=>draw(m,ck))};const go=()=>{if(!run&&!still){run=true;requestAnimationFrame(tick)}};
const io=new IntersectionObserver(l=>l.forEach(x=>{const m=items.find(i=>i.c===x.target);if(x.isIntersecting){live.add(m);draw(m,ck);go()}else live.delete(m)}),{rootMargin:'80px'});items.forEach(m=>io.observe(m.c));document.addEventListener('visibilitychange',go);if(still)addEventListener('resize',()=>live.forEach(m=>draw(m,4)))};
const later=()=>setTimeout(boot,80);document.readyState==='complete'?later():addEventListener('load',later)}
})();
