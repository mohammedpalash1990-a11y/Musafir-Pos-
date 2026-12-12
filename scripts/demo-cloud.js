/* DEMO ONLY: simulated cloud (no Firebase). Behaves like Firestore for the POS sync code: while "offline" writes wait and the
   promise stays pending (so the sale keeps its pn flag), when "online" they are saved, acknowledged and listeners fire. */
var DC={on:true,q:[],ls:{},cloud:null};
function dcSave(){try{localStorage.setItem('pos_demo_cloud',JSON.stringify(DC.cloud))}catch(e){}}
function dcSnap(c){var m=DC.cloud[c]||{};return{docs:Object.keys(m).map(function(id){return{id:id,data:function(){return JSON.parse(JSON.stringify(m[id]))}}}),metadata:{fromCache:false}}}
function dcFire(c){(DC.ls[c]||[]).forEach(function(l){setTimeout(function(){if(DC.on)l.ok(dcSnap(c))},120)})}
function dcWrite(c,fn){return new Promise(function(res){var job=function(){DC.cloud[c]=DC.cloud[c]||{};fn(DC.cloud[c]);dcSave();res();dcFire(c)};if(DC.on)setTimeout(job,250);else DC.q.push(job)})}
function dcNet(on){DC.on=on;try{Object.defineProperty(navigator,'onLine',{configurable:true,get:function(){return DC.on}})}catch(e){}
 window.dispatchEvent(new Event(on?'online':'offline'));dcBtn();
 if(on){var q=DC.q;DC.q=[];q.forEach(function(j,i){setTimeout(j,350*(i+1))});setTimeout(function(){dcFire('pos');dcFire('sales')},350*(q.length+1)+200)}}
function dcBtn(){var b=document.getElementById('demoNet');if(!b)return;b.className=DC.on?'on':'off';b.textContent=DC.on?(S.lang=='bn'?'🟢 অনলাইন':'🟢 Online'):(S.lang=='bn'?'🔴 অফলাইন':'🔴 Offline')}
window.FB={watch:function(){},stop:function(){DC.ls={}},out:function(){return Promise.resolve()},verify:function(){return Promise.resolve()},
 listen:function(c,ok,err){(DC.ls[c]=DC.ls[c]||[]).push({ok:ok,err:err});if(DC.on)setTimeout(function(){ok(dcSnap(c))},150)},
 set:function(c,i,d){var v=JSON.parse(JSON.stringify(d));return dcWrite(c,function(m){m[i]=v})},
 del:function(c,i){return dcWrite(c,function(m){delete m[i]})},
 pub:function(){return Promise.resolve(null)},setPub:function(){return Promise.resolve()},delPub:function(){return Promise.resolve()}};
function demoCloud(){try{DC.cloud=JSON.parse(localStorage.getItem('pos_demo_cloud'))}catch(e){}
 if(!DC.cloud){H.forEach(function(x){delete x.lc});DC.cloud={pos:{settings:JSON.parse(JSON.stringify(S)),products:{list:P},due:{list:[]}},sales:{}};H.forEach(function(x){DC.cloud.sales['s'+x.no]=JSON.parse(JSON.stringify(x))});dcSave();lsave()}
 CU='demo-user';ready=false;upl=false;sy('off');
 var e=document.getElementById('demob');if(e){var b=document.createElement('button');b.id='demoNet';b.onclick=function(){dcNet(!DC.on)};b.title='Simulated cloud';e.insertBefore(b,e.querySelector('button'));var t=document.createElement('em');t.textContent='simulated cloud';e.insertBefore(t,b)}
 dcBtn();FB.listen('pos',onPos,onErr);FB.listen('sales',onSales,onErr);setInterval(function(){try{window.__pendBar&&__pendBar()}catch(e){}},1500)}
