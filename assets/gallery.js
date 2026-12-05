(function(){var lb=document.getElementById('lb'),im=lb.querySelector('img'),cp=lb.querySelector('figcaption'),A=[],k=0,tx=0;
function show(){var d=A[k];im.src=d.s;im.alt=d.c;cp.textContent=d.c+'  ('+(k+1)+'/'+A.length+')';}
function open(a,i){A=JSON.parse(a.getAttribute('data-album'));k=i;show();lb.classList.add('on');document.body.style.overflow='hidden';}
function close(){lb.classList.remove('on');document.body.style.overflow='';im.src='';}
function go(n){k=(k+n+A.length)%A.length;show();}
document.querySelectorAll('.alb').forEach(function(a){a.querySelectorAll('.ph-i').forEach(function(b){b.onclick=function(){open(a,+b.dataset.i)}})});
lb.querySelector('.lx').onclick=close;lb.querySelector('.lp').onclick=function(){go(-1)};lb.querySelector('.ln').onclick=function(){go(1)};
lb.onclick=function(e){if(e.target===lb)close()};
addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
lb.addEventListener('touchstart',function(e){tx=e.changedTouches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(d<0?1:-1)},{passive:true});})();