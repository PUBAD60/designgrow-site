(()=>{const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
/* tabs inside [data-sw] show the matching [data-p]; radios in the quote form update the message */
const group=(bs,attr,go0,start=0)=>{const go=(i,f)=>{bs.forEach((b,k)=>{b.setAttribute(attr,k===i);b.tabIndex=k===i?0:-1});go0(i);if(f)bs[i].focus()};bs.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();go((i+d+bs.length)%bs.length,1)}})});go(start)};
$$('[data-sw]').forEach(w=>{const ps=$$('[data-p]',w);group($$('.ns button',w),'aria-selected',i=>ps.forEach(p=>p.classList.toggle('on',+p.dataset.p===i)))});
const q=$('[data-q3]');if(q){const o=$$('[role=radio]',q);group(o,'aria-checked',i=>$('[data-job3]').textContent=o[i].dataset.j,1)}
const nh=$('[data-nh]'),run=()=>nh.classList.toggle('sm',scrollY>24);addEventListener('scroll',run,{passive:true});run();
/* hero light: same formula as tools/flute.py, moving slowly. The still image stays underneath. */
const box=$('[data-fl]'),cv=$('canvas',box),gl=!matchMedia('(prefers-reduced-motion:reduce)').matches&&innerWidth>900&&cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(!gl)return;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(P,x)},P=gl.createProgram();
sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}');
sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t,w;
vec3 ramp(float x){vec3 a=vec3(.165,.106,.071),b=vec3(.353,.204,.133),c=vec3(.588,.345,.227),d=vec3(.788,.561,.369),e=vec3(.902,.780,.608);x*=4.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
void main(){vec2 q=gl_FragCoord.xy;q.y=r.y-q.y;float as=r.x/r.y,f=fract(q.x/w),b=f-.5;vec2 u=q/r;float us=u.x+b*.121,v=u.y;
float k=.5+.30*sin(2.1*us*as+1.1+t)+.26*sin(3.1*v+1.7*us*as+2.53-t*.8)+.10*sin(6.*us*as-2.4*v+1.1+t*1.3);vec3 c=ramp(clamp(k,0.,1.));
vec2 g=vec2((us-.80-.10*sin(t*.9))*as,(v-.98-.06*cos(t*.7))*1.05);c=mix(c,vec3(.784,1.,.239),exp(-dot(g,g)/.25)*.95);
c*=1.+.085*cos(f*3.14159)-.05*exp(-pow((f-1.)/.06,2.));c+=(fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453)-.5)*.03;gl_FragColor=vec4(c,1.);}`);
gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(P,n),ur=U('r'),ut=U('t'),uw=U('w');let on=false,last=0,t=0,id=0;
const size=()=>{cv.width=box.clientWidth;cv.height=box.clientHeight;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(uw,46)};
const draw=n=>{id=requestAnimationFrame(draw);if(n-last<32)return;t+=Math.min(n-last,50)*.00022;last=n;gl.uniform1f(ut,t);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('on')};
size();addEventListener('resize',size);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();id=requestAnimationFrame(draw)}else if(!v&&on){on=false;cancelAnimationFrame(id)}}).observe(box)})();
