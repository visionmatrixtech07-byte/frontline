
const h=document.querySelector('header');addEventListener('scroll',()=>h.classList.toggle('s',scrollY>8));
document.getElementById('mb').onclick=()=>document.querySelector('nav').classList.toggle('o');
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const md=document.getElementById('md');
function openD(i){const d=DEST[i];md.querySelector('.im').innerHTML='<img src="'+d.i+'" alt="'+d.n+'" onerror="this.remove()">';md.querySelector('h3').textContent=d.n+', '+d.c;md.querySelector('p').textContent=d.h;md.querySelector('a').href='enquiry.html?dest='+encodeURIComponent(d.c);md.classList.add('on')}
md.onclick=e=>{if(e.target===md||e.target.className==='x')md.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape')md.classList.remove('on')});
document.querySelectorAll('.f button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.f button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('[data-r]').forEach(c=>c.style.display=(b.dataset.f==='All'||c.dataset.r===b.dataset.f)?'':'none')});
const q=new URLSearchParams(location.search).get('dest');if(q&&document.getElementById('dest'))document.getElementById('dest').value=q;
function wa(f){const v=n=>f.elements[n]?f.elements[n].value:'';const m='Hello Frontline Holidays, I would like a quote.%0AName: '+v('name')+'%0APhone: '+v('phone')+'%0AEmail: '+v('email')+'%0ADestination: '+v('dest')+'%0ATravel date: '+v('date')+'%0ATravellers: '+v('pax')+'%0AMessage: '+v('msg');window.open('https://wa.me/919880597733?text='+m.replace(/\n/g,'%0A').replace(/ /g,'%20'),'_blank');return false}
