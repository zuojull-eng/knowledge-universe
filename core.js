const $=id=>document.getElementById(id)
const avatars=['🚀','🛰️','🦖','🦊','🐳','🪐']
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const fresh=(name,avatar=0)=>({name,avatar,d:null,n:0,w:0,miss:words.map(()=>0)})
let db=[],p,saved=true,started=Date.now()
try{
 const old=JSON.parse(localStorage.dino01||'[]')
 const state=JSON.parse(localStorage.cosmos1||'null')
 db=state?.users||old
 p=db[state?.active||0]
}catch{saved=false}
if(!p){p=fresh('游客');db.push(p)}
function init(){
 p.avatar??=0;p.scores??={};p.runs??={};p.days??={};p.likes??=[];p.goal??=10
 p.allowMic??=true;p.best??={};p.pets??=p.d==null?[]:[p.d]
}
function save(){
 try{localStorage.cosmos1=JSON.stringify({users:db,active:db.indexOf(p)})}
 catch{saved=false}
 if(!saved&&$('storage'))$('storage').textContent='存档不可用，本次进度可能丢失'
}
init();save()
function day(d=new Date()){return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function today(){return p.days[day()]??={seconds:0,count:0,hits:0}}
function record(subject,key,hit){
 const s=p.scores[subject]??={}
 const x=s[key]??={right:0,wrong:0,streak:0,time:0}
 const at=Date.now()
 x.time+=Math.max(0,Math.min(90000,at-started));started=at
 if(hit){x.right++;x.streak++;today().hits++}else{x.wrong++;x.streak=0}
 x.due=at+[60000,86400000,259200000,604800000][Math.min(3,x.streak)]
 today().count++;save()
}
function priority(subject,key){
 let x=p.scores[subject]?.[key]
 return !x?1:x.due<=Date.now()?4:x.streak===0?2:0
}
function total(){return Object.values(p.days).reduce((sum,d)=>sum+d.hits,0)}
function blocked(){return p.limit>0&&today().seconds>=p.limit*60}
let last=Date.now(),lastAction=last
for(const e of ['pointerdown','keydown','focus'])window.addEventListener(e,()=>lastAction=Date.now())
function tick(){
 const now=Date.now()
 if(!document.hidden&&now-lastAction<90000&&document.body.dataset.playing==='yes'){
  today().seconds+=Math.min(5,(now-last)/1000);save()
  if(blocked())location.replace('index.html#report')
 }
 last=now
}
setInterval(tick,5000)
window.addEventListener('pagehide',tick)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('storage',e=>{
 if(e.key!=='cosmos1')return
 document.body.dataset.playing='no'
 if(typeof pauseVoice==='function')pauseVoice()
 document.body.innerHTML='<main>另一页已更新档案。<a style="color:white" href="index.html">回大厅重新载入</a></main>'
})
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{})
