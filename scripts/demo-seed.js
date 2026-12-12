function demoSeed(){try{if(localStorage.getItem('pos_p'))return}catch(e){}
 var rs=7;function rnd(){rs=(rs*16807)%2147483647;return rs/2147483647}
 var it=[['Tea','চা',20,'Tea & Coffee'],['Milk Tea','দুধ চা',30,'Tea & Coffee'],['Coffee','কফি',60,'Tea & Coffee'],['Cold Coffee','কোল্ড কফি',120,'Tea & Coffee'],
 ['Samosa','সমুচা',15,'Snacks'],['Singara','সিঙ্গারা',15,'Snacks'],['Egg Toast','ডিম টোস্ট',60,'Snacks'],['Chicken Sandwich','চিকেন স্যান্ডউইচ',120,'Snacks'],['French Fries','ফ্রেঞ্চ ফ্রাই',90,'Snacks'],['Noodles','নুডলস',110,'Snacks'],
 ['Beef Burger','বিফ বার্গার',220,'Burgers'],['Chicken Burger','চিকেন বার্গার',180,'Burgers'],['Cheese Burger','চিজ বার্গার',200,'Burgers'],
 ['Biryani','বিরিয়ানি',250,'Rice'],['Fried Rice','ফ্রাইড রাইস',180,'Rice'],
 ['Water','পানি',20,'Drinks'],['Coca-Cola','কোকা-কোলা',40,'Drinks'],['Lemon Juice','লেবুর শরবত',50,'Drinks'],['Mango Juice','ম্যাঙ্গো জুস',80,'Drinks'],
 ['Cake Slice','কেক',90,'Sweets'],['Brownie','ব্রাউনি',110,'Sweets'],['Ice Cream','আইসক্রিম',70,'Sweets'],['Pudding','পুডিং',60,'Sweets']];
 var pl=it.map(function(x,i){return{id:101+i,name:x[0],bn:x[1],price:x[2],cat:x[3],stock:''}});
 var PM=[['Cash',50],['bKash',30],['Nagad',10],['Rocket',5],['BanglaQR',5]];
 var now=Date.now(),hs=[],no=1000,D=864e5,t0=new Date();t0.setHours(0,0,0,0);var ses=[];
 for(var d=13;d>=0;d--){var ds=t0.getTime()-d*D,n=9+Math.floor(rnd()*9)+((new Date(ds).getDay()==5)?6:0);if(d==0)n=Math.max(3,Math.min(n,8));
  var span=d==0?Math.max(36e5,Math.min(now-ds-9*36e5,12*36e5)):13*36e5,st=ds+(d==0?Math.min(9*36e5,Math.max(0,now-ds-span-1)):9*36e5);
  var ts=[];for(var k=0;k<n;k++)ts.push(st+Math.floor(rnd()*span));ts.sort(function(a,b){return a-b});
  ts.forEach(function(t,k){if(t>now)t=now-k*6e4;var ni=1+Math.floor(rnd()*3),used={},li=[],sub=0;while(li.length<ni){var p=pl[Math.floor(rnd()*pl.length)];if(used[p.id])continue;used[p.id]=1;var q=1+Math.floor(rnd()*3);li.push({id:p.id,name:p.name,bn:p.bn,price:p.price,qty:q});sub+=p.price*q}
   var r=rnd()*100,m='Cash',c=0;for(var z=0;z<PM.length;z++){c+=PM[z][1];if(r<c){m=PM[z][0];break}}
   no++;hs.push({no:no,sn:k+1,t:t,items:li,sub:sub,disc:0,tax:0,total:sub,pay:m,pays:[{m:m,a:sub}],recv:sub,chg:0,src:'pos',rid:no,lc:true})});
  if(d>0)ses.push({no:ses.length+1,a:ts[0]-6e4,b:ts[ts.length-1]+36e5})}
 hs.sort(function(a,b){return b.t-a.t});
 S={shop:'Demo Cafe',cur:'৳',tax:0,lang:'bn',country:'BD',addr:'ধানমন্ডি, ঢাকা',vat:{enabled:false,rate:0,pricesIncludeVat:false},ses:{last:ses.length?ses[ses.length-1].b+1:0,list:ses}};
 P=pl;H=hs;try{lsave()}catch(e){}}
function demoReset(){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('demo::')===0)localStorage.removeItem(k.slice(6))})}catch(e){}location.reload()}
function demoBoot(){demoSeed();$('#lgn').classList.remove('show');CU=null;sy('off');render();
 var e=document.createElement('div');e.id='demob';e.innerHTML='<span>DEMO</span> '+'নমুনা ডেটা, যা খুশি চেপে দেখুন <button onclick="demoReset()">Reset</button>';document.body.appendChild(e);try{demoCloud()}catch(x){}}
