#!/usr/bin/env python3
"""Build demo.html from index.html (offline demo: no login, no cloud, sample data in a separate 'demo::' storage).
Usage: python3 scripts/make-demo.py   (run from repo root)"""
import re,sys
src=open('index.html',encoding='utf-8').read()
old=open('demo.html',encoding='utf-8').read() if __import__('os').path.exists('demo.html') else ''
# reuse demo seed + banner from the existing demo file (kept as the single source of sample data)
m=re.search(r'function demoSeed\(\)\{.*?\nfunction demoReset\(\).*?\nfunction demoBoot\(\)\{.*?\}\n',old,re.S)
seed=open('scripts/demo-seed.js',encoding='utf-8').read() if __import__('os').path.exists('scripts/demo-seed.js') else (m.group(0) if m else None)
if seed is None: sys.exit('no demo seed found')
bm=re.search(r'<style>#demob\{.*?</style>',old,re.S)
banner=open('scripts/demo-banner.css.html',encoding='utf-8').read() if __import__('os').path.exists('scripts/demo-banner.css.html') else (bm.group(0) if bm else '')
open('scripts/demo-seed.js','w',encoding='utf-8').write(seed)
open('scripts/demo-banner.css.html','w',encoding='utf-8').write(banner)
ns="<script>(function(){window.SHOPK='';var P=Storage.prototype,g=P.getItem,s=P.setItem,r=P.removeItem;function m(k){return typeof k==='string'?'demo::'+k:k}P.getItem=function(k){return g.call(this,this===localStorage?m(k):k)};P.setItem=function(k,v){return s.call(this,this===localStorage?m(k):k,v)};P.removeItem=function(k){return r.call(this,this===localStorage?m(k):k)}})()</script>"
out=src
# 1. replace the shop-switch storage script (line with SHOPK) by the demo namespace script
out,n=re.subn(r'<script>\(function\(\)\{var K=\'\';try\{K=localStorage\.getItem\(\'pos_shop\'\).*?\)\(\)</script>',lambda _:ns,out,count=1,flags=re.S)
if n!=1: sys.exit('namespace script not found')
SHIM="<script>window.DEMO=true;(function(){function mk(){var d={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}['localStorage','sessionStorage'].forEach(function(n){var ok=true;try{window[n].getItem('x')}catch(e){ok=false}if(!ok){try{Object.defineProperty(window,n,{value:mk(),configurable:true})}catch(e){}}})})()</script>"
out=out.replace('<head>','<head>'+SHIM,1)
# 2. noindex + title
out=out.replace('<head>','<head><meta name="robots" content="noindex">',1)
out=re.sub(r'<title>.*?</title>','<title>Musafir POS · Demo</title>',out,count=1)
# 3. no cloud: disable module scripts
out=out.replace('<script type="module">','<script type="x-demo-disabled">')
# 4. banner css
out=out.replace('</head>',banner+'</head>',1) if banner else out
# 5. boot -> demoBoot, with latest-release switches on
rel=re.search(r'window\.APP_REL=(\d+)',src); relv=rel.group(1) if rel else '12'
boot_hook="function boot(){demoBoot();return;"
if 'function boot(){' not in out: sys.exit('boot() not found')
cloud=open('scripts/demo-cloud.js',encoding='utf-8').read()
out=out.replace('function boot(){',seed.rstrip()+'\n'+cloud.rstrip()+"\nwindow.P3F=true;window.APP_REL=%s;\n"%relv+boot_hook,1)
# 6. seed must switch the new release features on
out=out.replace("S={shop:'Demo Cafe'","S={v2on:true,v2rel:%s,shop:'Demo Cafe'"%relv,1)
open('demo.html','w',encoding='utf-8').write(out)
print('demo.html written',len(out),'bytes, release',relv)
