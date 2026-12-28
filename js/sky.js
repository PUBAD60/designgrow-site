// Live pixel sky. Real cloud photo (360 strip) + real hills, dithered on the GPU to a small palette.
// <canvas data-sky data-time="day|dawn|noon|dusk|night" data-yaw data-top="px of dissolve"> ; --fade on the canvas = left dissolve "a b" (0..1 of width)
(()=>{const cs=[...document.querySelectorAll('canvas[data-sky]')];if(!cs.length)return;
const base=document.body.dataset.base||'',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const H=s=>s.split(' ').flatMap(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255));
// sky from top to horizon (5), clouds from dark to light (5), light on the land, stars
const T={day:['12324a 1b4f74 3c7f9c a9b9a8 f0cf9e 7f5a50 bd7a4e e8ab6c f9d6a4 fff4e0',[1,1,1],0],
dawn:['3b4a78 7d7fa6 d9a3a6 f6c7a2 ffe6bf 6b5a7c a9788e e39c94 f9c9a8 ffeed2',[.95,.84,.88],0],
noon:['2c6ea3 4b93bf 86bcd3 c4dde0 eaf0e0 8fa7b5 bccbd0 dde5e2 f2f3ea ffffff',[1.06,1.08,1.02],0],
dusk:['1c2146 43336b 93466f d9705e f7ab66 33264f 6d3a62 b5546a ea8663 fbc07f',[.66,.5,.62],0],
night:['070d1c 0b1830 11284a 1a3a5a 2a5570 0f1a30 182743 23385c 34507a 5b7fa0',[.2,.3,.44],1]};
const K=Object.fromEntries(Object.entries(T).map(([k,v])=>[k,[...H(v[0]),...v[1],v[2]]])),LAND=H('1d240f 35431a 5c6b22 8a9434 c0b657 e6d48c 17394f 2a6280 5b93a5 a8633c');
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',FS=`precision highp float;
uniform sampler2D S,G;uniform vec2 R;uniform float t,yaw,Z,X,top,bot,star;uniform vec2 fd;uniform vec3 P[10],L[10],tint;
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float bay(vec2 a){return b2(.25*a)*.0625+b2(.5*a)*.25+b2(a);}
float hs(vec2 p){p=mod(floor(p+.5),4096.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 ramp(float x,int o){x=clamp(x,0.,1.)*4.;vec3 c=vec3(0);for(int i=0;i<5;i++){float w=max(0.,1.-abs(x-float(i)));if(o==0)c+=P[i]*w;else c+=P[i+5]*w;}return c;}
void main(){vec2 px=vec2(floor(gl_FragCoord.x),floor(R.y-gl_FragCoord.y));float d=bay(px);
 // scene is 800x500 cells, anchored to the bottom
 float s=max(R.x/800.,R.y/500.)*Z;s=max(s,R.x/800.);vec2 q=vec2((px.x-R.x*X)/s+800.*X,500.-(R.y-px.y)/s);
 vec4 g=vec4(0);if(q.y>0.){vec2 u=vec2(q.x/800.,q.y/500.);float w=smoothstep(.62,1.,u.y);u.x+=w*.0016*sin(u.y*70.+t*1.3+u.x*24.);g=texture2D(G,clamp(u,.001,.999));}
 vec3 c;
 if(g.a>.5){vec3 a=g.rgb+(d-.5)*.243;float m=9.;for(int i=0;i<10;i++){vec3 e=(a-L[i])*vec3(.55,.8,.5);float k=dot(e,e);if(k<m){m=k;c=L[i];}}c*=tint;}
 else{vec2 r=vec2(q.x-400.,250.-q.y)/550.;float cp=.9744,sp=.2249;vec3 v=normalize(vec3(r.x,r.y*cp+sp,cp-r.y*sp));float el=degrees(asin(v.y)),az=degrees(atan(v.x,v.z))+yaw;
  vec2 n=vec2(ns(vec2(az*.35,el*.35+t*.05)),ns(vec2(az*.35+40.,el*.35-t*.04)))-.5;az+=n.x*1.6;float e2=el+n.y*1.2;
  vec2 k=texture2D(S,vec2(fract(az/360.),clamp((52.-e2)/53.,.004,.996))).rg;float cl=k.r*smoothstep(3.,12.,el);
  vec3 sk=ramp(1.-(el-4.)/34.,0),a=mix(sk,ramp(k.g,1),cl)+(d-.5)*.3;float m=9.;
  for(int i=0;i<10;i++){vec3 e=(a-P[i])*vec3(.55,.8,.5);float z=dot(e,e);if(z<m){m=z;c=P[i];}}
  if(star>.0&&cl<.25){float h=hs(px);if(h>.9982)c=mix(c,vec3(.86,.92,1.),star*(.55+.45*sin(t*1.1+h*9000.)));}}
 float f=1.;if(fd.y>0.){float x=px.x/R.x;f=smoothstep(fd.x,fd.y,x+(ns(px*.02+t*.03)-.5)*(fd.y-fd.x)*.45);}
 if(top>0.)f=min(f,smoothstep(0.,top,px.y+(ns(vec2(px.x*.05,t*.05))-.5)*top*.22));
 if(bot>0.)f=min(f,smoothstep(0.,bot,R.y-px.y+(ns(vec2(px.x*.05,t*.05+9.))-.5)*bot*.22));
 gl_FragColor=f>d*.98+.01?vec4(c,1.):vec4(0);}`;
const load=n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=`${base}/img/${n}.webp`});
const photo=c=>{const d=document.createElement('div');d.className='sky off';c.replaceWith(d)};
let imgs;const need=()=>imgs||(imgs=Promise.all([load('sky'),load('hills')])),all=[];
const mk=async cv=>{const [A,B]=await need(),gl=cv.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!gl)throw 0;
 const pr=gl.createProgram();for(const [ty,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return}gl.attachShader(pr,s)}
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 [A,B].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)});
 const u=n=>gl.getUniformLocation(pr,n),U={};for(const n of ['R','t','yaw','Z','X','top','bot','star','fd','P','L','tint'])U[n]=u(n);gl.uniform1i(u('S'),0);gl.uniform1i(u('G'),1);gl.uniform3fv(U.L,LAND);
 const o={cv,cur:[...K[cv.dataset.time||'day']],to:K[cv.dataset.time||'day'],vis:false,yaw0:+(cv.dataset.yaw||262)};
 const size=()=>{cv.width=Math.max(2,Math.ceil(cv.offsetWidth/2));cv.height=Math.max(2,Math.ceil(cv.offsetHeight/2));const st=getComputedStyle(cv),f=(st.getPropertyValue('--fade')||'').trim().split(/\s+/).map(Number);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.fd,f[0]||0,f[1]||0);gl.uniform1f(U.Z,+(st.getPropertyValue('--zoom')||1)||1);gl.uniform1f(U.X,+(st.getPropertyValue('--focus')||.6)||.6);gl.uniform1f(U.top,(+cv.dataset.top||0)/2);gl.uniform1f(U.bot,(+cv.dataset.bot||0)/2);o.draw(o.last||0)};
 o.draw=ms=>{o.last=ms;const t=ms/1000,c=o.cur;let mv=0;for(let i=0;i<c.length;i++){const d=o.to[i]-c[i];c[i]+=still?d:d*.13;mv+=Math.abs(d)}o.moving=mv>.02;gl.uniform1f(U.t,t%3600);gl.uniform1f(U.yaw,o.yaw0+t*.45);gl.uniform3fv(U.P,c.slice(0,30));gl.uniform3fv(U.tint,c.slice(30,33));gl.uniform1f(U.star,c[33]);gl.drawArrays(gl.TRIANGLES,0,3)};
 cv.setTime=n=>{o.to=K[n]||o.to;cv.dataset.time=n;if(still)o.draw(0)};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();o.dead=true;photo(cv)});
 new ResizeObserver(size).observe(cv);new IntersectionObserver(e=>{o.vis=e[0].isIntersecting}).observe(cv);all.push(o);cv.classList.add('on')};
// the hero first, the others one by one while the page is idle, so nothing is prepared in the middle of a scroll
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:2500}):setTimeout(f,300);
(async()=>{for(const c of cs){await mk(c).catch(()=>photo(c));await new Promise(idle)}})();
let sc=0;addEventListener('scroll',()=>sc=performance.now(),{passive:true});
// about 12 pictures a second is enough for clouds, and keeps the glass cheap
let last=0;const tick=n=>{requestAnimationFrame(tick);if(n-last<80||document.hidden)return;last=n;const mv=n-sc<140;for(const o of all)if(o.vis&&!o.dead&&(!mv||!o.last||o.moving))o.draw(n)};if(!still)requestAnimationFrame(tick)})();
