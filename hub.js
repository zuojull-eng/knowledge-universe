const view=$('view')
let stage=0,grade=2,sub='全部'
let term
function unitShelf(){
 const last=units.find(x=>x.id===p.lastUnit)||units[0]
 const volume=term||last.term
 const entries=units.filter(u=>u.term===volume)
 return `<div class="row volumes">${['上册','下册'].map((v,i)=>`<button class="${volume===v?'on':''}" aria-pressed="${volume===v}" onclick="term=this.textContent;hub()">${v}</button>`).join('')}<small>已通关 ${entries.filter(u=>p.runs[u.id]?.clears).length} / 6</small></div>
 <div class="grid">${entries.map(u=>{
 const record=p.runs[u.id]
 const count=u.words.filter(([w])=>record?.stars[w]===2).length
 const state=record?.clears?'✓ 已通关':record&&Object.keys(record.stars).length?'继续第 '+(record.stage+1)+' 战':'进入基地'
 return `<a class="card" data-icon="${u.icon}" href="battle.html#${u.id}"><em>${u.title}</em><h3>${u.theme}</h3><p>熟练 ${count} / ${u.words.length}　·　12 句任务</p><progress value="${count}" max="${u.words.length}"></progress><b>${state}</b></a>`
 }).join('')}</div>`
}
const link=(c,txt)=>'<a class="go" href="'+c.href+'">'+txt+'</a>'
function choose(i){stage=i;grade=i===0?2:0;sub='全部';hub()}
function hub(){
 const [name,years,subjects]=schools[stage],last=units.find(u=>u.id===p.lastUnit)||units[0],eng={href:'battle.html#'+last.id}
 const list=lessons.filter(c=>c.stage===stage&&c.grade===grade&&(sub==='全部'||sub===c.subject))
 const hero=stage===0&&grade===2&&['全部','英语'].includes(sub)
 view.innerHTML=(hero?`<article><figure></figure><div class="intro"><em>三年级英语　/　人教 PEP</em><h1>机甲恐龙 · 觉醒</h1><p>上下册 12 个单元 · 练单词升级，用句子战斗。</p>${link(eng,p.d===null?'从第一单元开始':'继续 · '+last.term+' '+last.number+' 单元')}</div></article>`:'')+
 `<h2>探索课程</h2><nav>${schools.map(([s],i)=>`<button aria-pressed="${i===stage}" class="${i===stage?'on':''}" onclick="choose(${i})">${s}</button>`).join('')}</nav>
 <div class="row"><select aria-label="年级" onchange="grade=+this.value;hub()">${years.split(' ').map((s,i)=>`<option value="${i}" ${i===grade?'selected':''}>${s}${stage<2?'年级':''}</option>`).join('')}</select><select aria-label="学科" onchange="sub=this.value;hub()">${('全部 '+subjects).split(' ').map(s=>`<option value="${s}" ${s===sub?'selected':''}>${s==='全部'?'全部学科':s}</option>`).join('')}</select><small>${list.length} 项可玩</small></div>
 ${list.filter(c=>c.id==='math').map(c=>`<section class="sheet" style="padding:16px;border-radius:20px;background:linear-gradient(120deg,#136559,#17336d);margin:18px 0"><em>三年级数学 · 3D 试玩</em><h2>${c.title}</h2><p>开采水晶，规划围墙，建造自己的星兽营地。</p>${link(c,p.island3?'继续探索':'登陆浮空岛')}</section>`).join('')}
 ${hero?unitShelf():''}
 ${list.length?'':'<p>该年级的这门课还没有上线。</p><div class="row"><button onclick="choose(0)">查看三年级英语</button></div>'}
 <article class="sheet"><em>成长舱　 /　Lv. ${1+Math.floor(total()/10)}</em><p>今天已答对 ${today().hits} 次 · 目标 ${p.goal} 次</p><progress max="${p.goal}" value="${today().hits}"></progress><p>记录保存在当前浏览器。共用设备时请切换档案。</p><div class="row"><a href="#players">管理档案</a><a href="#settings">家长设置</a><button onclick="offline(this)">离线准备</button></div></article>`
}
async function offline(b){
 b.disabled=true;b.textContent='正在缓存课程和语音模型…'
 try{
 if(!navigator.serviceWorker||location.protocol==='file:')throw Error()
 const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(no,10000))])
 const channel=new MessageChannel()
 channel.port1.onmessage=e=>{b.textContent=e.data?'本机已缓存课程和识别模型':'缓存失败，请检查空间或网络';b.disabled=false}
 reg.active.postMessage('cache',[channel.port2])
 }catch{b.disabled=false;b.textContent='请用本机服务或 HTTPS 打开'}
}
function players(){
 view.innerHTML=`<article class="sheet"><h2>谁在探险？</h2><div class="row">${db.map((v,i)=>`<button class="${p===v?'on':''}" onclick="selectPlayer(${i})">${avatars[v.avatar||0]} ${esc(v.name)}</button>`).join('')}</div>
 <h3>创建本机档案</h3><form id="create" class="row"><select id="face" aria-label="头像">${avatars.map((a,i)=>'<option value="'+i+'">'+a+'</option>').join('')}</select><input id="nickname" maxlength="12" required placeholder="昵称，请勿填真实姓名"><button class="go">创建并切换</button></form><p id="message">无需注册。每个档案分别保存游戏和学习记录。</p><a href="#">返回大厅</a></article>`
 $('create').onsubmit=e=>{e.preventDefault();const name=$('nickname').value.trim()
 if(!name||db.some(v=>v.name===name))return $('message').textContent='请换一个尚未使用的昵称'
 db.push(fresh(name,+$('face').value));selectPlayer(db.length-1)}
}
function selectPlayer(i){term=null;p=db[i];init();save();location.hash=''}
function settings(){
 view.innerHTML=`<article class="sheet"><h2>家长设置 · ${esc(p.name)}</h2>
 <form id="prefs"><label>每日答对目标　<input id="goal" type="number" required min="1" max="100" value="${p.goal}"></label>
 <label>每天游戏分钟数　<input id="limit" type="number" required min="0" max="180" value="${p.limit||0}"></label>
 <p>填 0 不限时。只统计前台活跃游戏时间，每 5 秒检查一次。此设置不加锁。</p>
 <label><input type="checkbox" id="allow" ${p.allowMic?'checked':''}> 允许此档案开始连续跟读</label>
 <p>识别模型在本机运行，不保留录音。示范朗读使用设备语音服务。浏览器的麦克风授权请在系统设置中管理。</p>
 <button class="go">保存设置</button> <a href="#">取消</a></form></article>`
 $('prefs').onsubmit=e=>{e.preventDefault();p.goal=+$('goal').value;p.limit=+$('limit').value;p.allowMic=$('allow').checked;save();location.hash=''}
}
function report(){
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return p.days[day(d)]}).filter(Boolean)
 const sum=k=>days.reduce((a,v)=>a+v[k],0)
 const rate=(a,b)=>b?Math.round(100*a/b)+'%':'暂无作答'
 view.innerHTML=`<article class="sheet"><em>${esc(p.name)} · 近 7 天</em><h2>成长记录</h2>
 ${blocked()?'<p class="warn">今天的游戏时间到了，休息一下吧。</p>':''}
 <div class="stats"><span>今日游戏<br><b>${Math.floor(today().seconds/60)} 分钟</b></span><span>七天作答<br><b>${sum('count')} 次</b></span><span>答对比例<br><b>${rate(sum('hits'),sum('count'))}</b></span></div>
 <p>学习等级 Lv. ${1+Math.floor(total()/10)} · 已完成 ${p.w} 次英语远征 · 收集恐龙 ${p.pets.length} / 3</p>
 <div class="row"><a href="#">学习大厅</a><a href="#settings">家长设置</a></div></article>
 <h2>分单元累计表现</h2>${units.map(u=>{
 const c={id:u.scoreId,subject:u.label,href:'battle.html#'+u.id}
 const rows=Object.entries(p.scores[c.id]||{}),a=rows.reduce((n,[,v])=>n+v.right,0),b=rows.reduce((n,[,v])=>n+v.wrong,0)
 const weak=rows.filter(([,v])=>v.wrong&&v.streak<2).map(([k])=>esc(k))
 const ms=rows.reduce((n,[,v])=>n+v.time,0)
 return rows.length?`<article class="sheet"><h3>${c.subject} · ${rate(a,a+b)}</h3><p>答对 ${a} 次 · 失误 ${b} 次 · 平均用时约 ${(ms/(a+b)/1000).toFixed(1)} 秒</p><p>${weak.length?'待复习　'+weak.join('、'):'暂无待巩固的错题'}</p>${link(c,'进入课程')}</article>`:''}).join('')||'<p>完成第一次挑战后，这里会出现分科记录。</p>'}`
}

function route(){
 $('profile').textContent=avatars[p.avatar]+' '+p.name
 switch(location.hash){
 case '#players':return players()
 case '#settings':return settings()
 case '#report':return report()
 default:hub()
 }
}
window.onhashchange=route
route()
