(()=>{const p=document.querySelector('[data-bg]'),b=[...p.querySelectorAll('.at button')],set=v=>{p.dataset.bg=v;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};
b.forEach(x=>x.addEventListener('click',()=>{set(x.dataset.v);history.replaceState(null,'','?bg='+x.dataset.v)}));
if(new URLSearchParams(location.search).get('bg')==='painted')set('painted');
/* liquid glass: bend the picture along the rounded edge, like a lens. Chromium only; others keep plain glass. */
const f=document.querySelector('.af');if(!(window.chrome&&CSS.supports('backdrop-filter','url(#a)'))||matchMedia('(prefers-reduced-transparency:reduce)').matches)return;
const N='http://www.w3.org/2000/svg',mk=(n,a,o)=>{const x=document.createElementNS(N,n);for(const k in a)x.setAttribute(k,a[k]);return o.appendChild(x)};
const s=mk('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'},document.body),F=mk('filter',{id:'lg',x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'},s);
mk('feGaussianBlur',{in:'SourceGraphic',stdDeviation:5,result:'b'},F);const im=mk('feImage',{x:0,y:0,result:'m',preserveAspectRatio:'none'},F);mk('feDisplacementMap',{in:'b',in2:'m',scale:90,xChannelSelector:'R',yChannelSelector:'G'},F);
const c=document.createElement('canvas'),x=c.getContext('2d'),draw=()=>{const W=f.offsetWidth,H=f.offsetHeight,w=c.width=W>>1,h=c.height=H>>1,r=14,E=17,d=x.createImageData(w,h);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),dist=-(l+Math.min(Math.max(qx,qy),0)-r);let nx=0,ny=0;if(l>0){nx=ax/l;ny=ay/l}else if(qx>qy)nx=1;else ny=1;
const k=dist<E?Math.pow(1-Math.max(dist,0)/E,2):0,o=(j*w+i)*4;d.data[o]=128-127*k*nx*Math.sign(px);d.data[o+1]=128-127*k*ny*Math.sign(py);d.data[o+2]=128;d.data[o+3]=255}
x.putImageData(d,0,0);im.setAttribute('href',c.toDataURL());im.setAttribute('width',W);im.setAttribute('height',H);f.classList.add('lg')};
new ResizeObserver(draw).observe(f)})();
