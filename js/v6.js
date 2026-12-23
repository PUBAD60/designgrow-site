(()=>{const p=document.querySelector('[data-bg]'),b=[...p.querySelectorAll('.at button')],set=v=>{p.dataset.bg=v;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};
b.forEach(x=>x.addEventListener('click',()=>{set(x.dataset.v);history.replaceState(null,'','?bg='+x.dataset.v)}));
if(new URLSearchParams(location.search).get('bg')==='photo')set('photo')})();
