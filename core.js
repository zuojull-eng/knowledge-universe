const $=id=>document.getElementById(id)
const avatars=['🚀','🛰️','🦖','🦊','🐳','🪐']
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const fresh=(name,avatar=0)=>({name,avatar,d:null,n:0,w:0,miss:words.map(()=>0)})
let snapshot,stale=false,db=[],p,saved=true,started=Date.now()
try{
 const old=JSON.parse(localStorage.dino01||'[]')
 const state=JSON.parse(localStorage.cosmos1||'null')
 snapshot=state&&JSON.parse(JSON.stringify(state))
 db=state?.users||old
 p=db[state?.active||0]
}catch{saved=false}
if(!p){p=fresh('游客');db.push(p)}
function init(){
 p.avatar??=0;p.scores??={};p.runs??={};p.days??={};p.likes??=[];p.goal??=10
 p.allowMic??=true;p.best??={};p.pets??=p.d==null?[]:[p.d]
}
// Keep live game objects intact. A different tab can update other subjects and the daily timer.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function suspendTab(message){
 if(stale)return false
 stale=true
 document.body.dataset.playing='no'
 if(typeof pauseVoice==='function')pauseVoice()
 const d=document.createElement('dialog')
 d.style.cssText='background:#142649;color:white;border:2px solid #75ddff;border-radius:20px;padding:24px;max-width:90vw'
 d.innerHTML='<p>'+message+'</p><button style="padding:10px 16px">载入最新进度</button>'
 d.querySelector('button').onclick=()=>location.reload()
 d.oncancel=e=>e.preventDefault()
 document.body.append(d);d.showModal()
 return false
}
function syncState(latest){
 if(stale)return false
 if(!snapshot||same(snapshot,latest))return true
 if(!latest||latest.active!==snapshot.active||latest.users[latest.active]?.name!==snapshot.users[snapshot.active]?.name)
  return suspendTab('其他页面切换了玩家，已暂停以保护存档。')
 const index=latest.active,local=db[index],before=snapshot.users[index],remote=latest.users[index]
 const math=!!$('world'),english=!!$('screen')
 for(const k of Object.keys(remote)){
  if(same(remote[k],before[k]))continue
  if(k==='days'){
   for(const [date,row] of Object.entries(remote.days)){
    const prev=before.days?.[date]||{},cur=local.days[date]??={seconds:0,hits:0,count:0}
    for(const field of ['seconds','hits','count'])cur[field]=(cur[field]||0)+(row[field]||0)-(prev[field]||0)
   }
  }else if(k==='island3'&&math){
   if(!same(local[k],remote[k]))return suspendTab('另一页正在建设这座岛，已保留最新存档。')
  }else if(k==='runs'&&english){
   if(!same(local[k],remote[k]))return suspendTab('另一页更新了英语战斗进度。')
  }else local[k]=remote[k]
 }
 if(db.length>snapshot.users.length&&latest.users.length>snapshot.users.length)return suspendTab('玩家列表有更新，请重新载入。')
 latest.users.forEach((u,i)=>{if(i!==index)db[i]=u})
 snapshot=JSON.parse(JSON.stringify(latest))
 if(english&&local.allowMic===false&&typeof pauseVoice==='function')pauseVoice()
 return true
}
function save(){
 if(stale)return
 try{
  if(!syncState(JSON.parse(localStorage.cosmos1||'null')))return
  const raw=JSON.stringify({users:db,active:db.indexOf(p)})
  localStorage.cosmos1=raw;snapshot=JSON.parse(raw)
 }catch{saved=false}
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
 if(e.key!=='cosmos1'&&e.key!==null)return
 try{syncState(JSON.parse(localStorage.cosmos1||'null'))}catch{saved=false}
})
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{})
