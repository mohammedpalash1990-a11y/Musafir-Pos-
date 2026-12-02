/* Cinematic QR menu (P13). Loaded by order.html only when the shop turned it on.
   Product images: put cin/<itemId>.png|svg, or cin/1.png|svg, cin/2.png ... in item order. */
(function(){
var PAL=[['#f7b01c','#c97a00','#7a3d00'],['#f4a3c0','#c4476f','#7d1f40'],['#ff6b5e','#c22d28','#6b1210'],['#9bd35a','#4f8a1f','#244a0a'],['#ffb36b','#e0701e','#7a3406'],['#a98bf0','#5b3fc4','#2c1a78'],['#ffd86b','#d99a00','#6b4a00'],['#6fd6c8','#1f8f85','#0b4a45']];
var A,root,idx=0,busy=0,n=0,list=[];
function css(){
if(document.getElementById('cn-css'))return;
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@700;800&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap';document.head.appendChild(l);
var s=document.createElement('style');s.id='cn-css';s.textContent='\
#cn{position:fixed;inset:0;z-index:60;overflow:hidden;color:var(--ct);background:var(--c1);transition:background .9s cubic-bezier(.22,1,.36,1);font-family:"Plus Jakarta Sans","Hind Siliguri",system-ui,sans-serif;touch-action:pan-y;-webkit-user-select:none;user-select:none}\
#cn *{box-sizing:border-box}body:has(#cn) .it-t{display:none!important}body:has(#cn) .ov{z-index:80}\
#cn .cn-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top)) 18px 0;z-index:5}\
#cn .cn-brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:15px;letter-spacing:.2px}\
#cn .cn-brand img{width:34px;height:34px;border-radius:10px;object-fit:contain;background:#fff}\
#cn .cn-acts{display:flex;gap:8px}\
#cn .cn-b{height:40px;border-radius:99px;padding:0 16px;border:1.5px solid color-mix(in srgb,var(--ct) 35%,transparent);background:color-mix(in srgb,var(--ct) 8%,transparent);color:var(--ct);font:700 13.5px/1 inherit;font-family:inherit;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}\
#cn .cn-b i{font-style:normal;margin-left:6px;background:var(--ct);color:var(--c1);border-radius:99px;padding:2px 7px;font-size:12px}\
#cn .cn-sl{position:absolute;inset:0;pointer-events:none}\
#cn .cn-w{position:absolute;left:50%;top:41%;transform:translate(-50%,-50%);font:800 clamp(120px,46vw,420px)/1 "Noto Serif Bengali","Plus Jakarta Sans",serif;color:var(--c3);opacity:0;white-space:nowrap;transition:transform 1.2s cubic-bezier(.22,1,.36,1),opacity .9s;letter-spacing:-.02em}\
#cn .cn-p{position:absolute;left:50%;top:41%;width:min(66vw,46vh,380px);aspect-ratio:3/4;transform:translate(-50%,-50%) translateX(var(--x,0)) rotate(var(--r,0deg)) scale(var(--s,.8));opacity:0;transition:transform 1.1s cubic-bezier(.22,1,.36,1),opacity .7s,filter .9s;filter:blur(var(--bl,6px)) drop-shadow(0 30px 40px color-mix(in srgb,var(--c3) 55%,transparent))}\
#cn .cn-p img{width:100%;height:100%;object-fit:contain;display:block}\
#cn .cn-ph{width:100%;height:100%;border-radius:38% 38% 22% 22%/12% 12% 22% 22%;background:linear-gradient(160deg,#fff9 0%,#fff3 35%,var(--c2) 36%,var(--c3) 100%);border:2px solid #fff6}\
#cn .on .cn-w{opacity:.22;transform:translate(-50%,-50%)}\
#cn .on .cn-p{opacity:1;--x:0;--r:0deg;--s:1;--bl:0px;animation:cnf 6s ease-in-out 1.2s infinite}\
#cn .prev .cn-w{transform:translate(-120%,-50%)}#cn .next .cn-w{transform:translate(20%,-50%)}\
#cn .prev .cn-p{--x:-70vw;--r:-24deg}#cn .next .cn-p{--x:70vw;--r:24deg}\
@keyframes cnf{50%{transform:translate(-50%,-50%) translateY(-10px) rotate(1.5deg)}}\
#cn .cn-i{position:absolute;left:0;right:0;bottom:calc(86px + env(safe-area-inset-bottom));padding:0 22px;text-align:center;transition:opacity .6s .25s,transform .9s cubic-bezier(.22,1,.36,1) .15s;opacity:0;transform:translateY(24px)}\
#cn .on .cn-i{opacity:1;transform:none}#cn .cn-i button{pointer-events:none}#cn .on .cn-i button{pointer-events:auto}\
#cn .cn-n{font:800 clamp(30px,8vw,52px)/1.1 "Noto Serif Bengali","Plus Jakarta Sans",serif;margin:0}\
#cn .cn-pr{font:800 24px/1 "Plus Jakarta Sans",sans-serif;margin:8px 0 14px}\
#cn .cn-o{display:flex;align-items:center;justify-content:center;gap:10px}\
#cn .cn-st{display:flex;align-items:center;gap:4px;height:50px;border-radius:99px;padding:0 6px;background:color-mix(in srgb,var(--ct) 12%,transparent);border:1.5px solid color-mix(in srgb,var(--ct) 30%,transparent)}\
#cn .cn-st button{width:38px;height:38px;border-radius:50%;border:0;background:transparent;color:var(--ct);font:700 22px/1 inherit;font-family:inherit;cursor:pointer}\
#cn .cn-st b{min-width:22px;text-align:center;font-size:17px}\
#cn .cn-add{height:50px;border-radius:99px;border:0;padding:0 26px;background:var(--ct);color:var(--c1);font:800 15.5px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 14px 28px -12px #0007;transition:transform .2s}\
#cn .cn-add:active{transform:scale(.96)}\
#cn .cn-d{position:absolute;left:0;right:0;bottom:calc(26px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:10px;z-index:5}\
#cn .cn-d button{width:30px;height:30px;border-radius:50%;border:2px solid color-mix(in srgb,var(--ct) 35%,transparent);padding:0;cursor:pointer;background:var(--dc);transition:transform .35s,border-color .35s}\
#cn .cn-d button.on{transform:scale(1.25);border-color:var(--ct)}\
@media(min-width:900px){#cn .cn-p{left:50%;top:50%;width:min(34vw,60vh)}#cn .cn-w{top:50%;font-size:clamp(200px,24vw,420px)}#cn .cn-i{left:6vw;right:auto;bottom:16vh;text-align:left;width:32vw}#cn .cn-o{justify-content:flex-start}#cn .cn-n{font-size:clamp(40px,4vw,64px)}}\
@media(prefers-reduced-motion:reduce){#cn *{transition-duration:.01s!important;animation:none!important}}';
document.head.appendChild(s)}
function nm(i){return(A.lang()==='en'?(i.e||i.n):i.n)||''}
function fmt(i){return A.m(i.p)}
function imgFor(i,k){var u=['cin/'+i.id+'.png','cin/'+i.id+'.svg','cin/'+(k+1)+'.png','cin/'+(k+1)+'.svg'],el=new Image(),p=0;
 var box=document.createElement('div');box.className='cn-ph';
 function nx(){if(p>=u.length)return;el.src=u[p++]}
 el.onerror=nx;el.onload=function(){box.replaceWith(el)};el.alt='';el.draggable=false;nx();return box}
function build(){
 list=A.items().filter(function(i){return +i.p>0}).slice(0,12);n=list.length;
 if(!n){return false}
 root.innerHTML='<div class="cn-top"><div class="cn-brand"><img src="'+A.logo()+'" alt=""><span>'+esc(A.name())+'</span></div><div class="cn-acts"><button class="cn-b" data-cn="menu">'+A.t('মেনু','Menu')+'</button><button class="cn-b" data-cn="cart">'+A.t('কার্ট','Cart')+'<i id="cn-c">0</i></button></div></div><div class="cn-sl" id="cn-sl"></div><div class="cn-d" id="cn-d"></div>';
 var sl=root.querySelector('#cn-sl'),dd=root.querySelector('#cn-d');
 list.forEach(function(i,k){var pl=PAL[k%PAL.length],d=document.createElement('div');d.className='cn-s';d.dataset.k=k;d.style.cssText='position:absolute;inset:0;pointer-events:none';
  d.innerHTML='<div class="cn-w">'+esc(nm(i))+'</div><div class="cn-p"></div><div class="cn-i"><h2 class="cn-n">'+esc(nm(i))+'</h2><div class="cn-pr">'+esc(fmt(i))+'</div><div class="cn-o"><div class="cn-st"><button data-cn="m" data-cid="'+i.id+'" aria-label="-">−</button><b data-q="'+i.id+'">0</b><button data-cn="p" data-cid="'+i.id+'" aria-label="+">+</button></div><button class="cn-add" data-cn="add" data-cid="'+i.id+'">'+A.t('কার্টে যোগ করুন','Add to cart')+'</button></div></div>';
  d.querySelector('.cn-p').appendChild(imgFor(i,k));sl.appendChild(d);
  var b=document.createElement('button');b.dataset.k=k;b.style.setProperty('--dc',pl[1]);b.setAttribute('aria-label',nm(i));dd.appendChild(b)});
 return true}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function qtys(){var c=0;list.forEach(function(i){var q=A.qty(i.id);c+=q;var e=root.querySelector('[data-q="'+i.id+'"]');if(e)e.textContent=q});var t=root.querySelector('#cn-c');if(t)t.textContent=A.count()}
function show(k){k=(k+n)%n;idx=k;var pl=PAL[k%PAL.length];root.style.setProperty('--c1',pl[0]);root.style.setProperty('--c2',pl[1]);root.style.setProperty('--c3',pl[2]);root.style.setProperty('--ct',k%PAL.length===6||k%PAL.length===0||k%PAL.length===4?'#3a1c00':'#fff');
 root.querySelectorAll('.cn-s').forEach(function(s){var j=+s.dataset.k;s.classList.remove('on','prev','next');if(j===k)s.classList.add('on');else if(((j-k+n)%n)>n/2||j<k)s.classList.add('prev');else s.classList.add('next')});
 root.querySelectorAll('#cn-d button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===k)});qtys()}
function go(d){if(busy||n<2)return;busy=1;show(idx+d);setTimeout(function(){busy=0},650)}
function bind(){
 var x0=null,y0=null,wt=0;
 root.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 root.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(dx<0?1:-1);else if(Math.abs(dy)>60)go(dy<0?1:-1)},{passive:true});
 root.addEventListener('wheel',function(e){var now=Date.now();if(now-wt<700)return;wt=now;go((e.deltaY||e.deltaX)>0?1:-1)},{passive:true});
 document.addEventListener('keydown',function(e){if(!root.isConnected)return;if(e.key==='ArrowRight'||e.key==='ArrowDown')go(1);if(e.key==='ArrowLeft'||e.key==='ArrowUp')go(-1)});
 root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.cn;if(!a&&!(b.parentNode&&b.parentNode.id==='cn-d'))return;
  if(b.parentNode&&b.parentNode.id==='cn-d'){if(!busy){busy=1;show(+b.dataset.k);setTimeout(function(){busy=0},650)}return}
  if(a==='p'||a==='add'){A.add(b.dataset.cid,1);qtys()}
  else if(a==='m'){A.add(b.dataset.cid,-1);qtys()}
  else if(a==='cart'){A.cart()}
  else if(a==='menu'){try{sessionStorage.setItem('cin0','1')}catch(_){}CIN.unmount();A.rerender()}})}
var CIN={
 mount:function(api){A=api;css();if(root&&root.isConnected){CIN.refresh();return}
  root=document.createElement('div');root.id='cn';root.setAttribute('role','region');
  if(!build())return;document.body.appendChild(root);bind();document.documentElement.style.overflow='hidden';show(0)},
 refresh:function(){if(!root)return;var k=idx;if(build()){show(Math.min(k,n-1))}},
 unmount:function(){if(root){root.remove();root=null}document.documentElement.style.overflow=''},
 sync:function(){if(root)qtys()},
 on:function(){return !!(root&&root.isConnected)}};
window.CIN=CIN})();
