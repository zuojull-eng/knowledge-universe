const names=['霸王龙','三角龙','翼龙'],parts=['喷射翼','能量盾','钻头']
let timer,locked=false,sequence=0,q
function btn(t,a,c=''){return '<button class="'+c+'" onclick="'+a+'">'+t+'</button>'}
function draw(i,s){window.scrollTo(0,0);window.speechSynthesis?.cancel();$('screen').innerHTML='<div class="art '+(i>=4?'b':'')+'" style="background-position:'+(i%2*100)+'% '+(Math.floor(i%4/2)*100)+'%"></div><div class="panel">'+s+'</div>'
$('statusbar').textContent=(p?p.name+' · '+(names[p.d]||'新兵')+' · 已通关 '+p.w+' 次　':'')+(saved?'进度保存在本浏览器':'无法存档，请勿刷新')}
function stopFight(){
 sequence++;clearTimeout(timer);locked=false
}
function level(){return data.forms}
const data=(p.runs[unit.id]??={stars:{},stage:0,round:0,health:90,forms:1,clears:0})
let group=null,queue=[],recall=false,hinted=false,autoStory=false
const earned=()=>words.filter(([w])=>data.stars[w]===2).length
p.lastUnit=unit.id
save()
document.title=unit.label+' · 机甲恐龙'
window.addEventListener('hashchange',()=>location.reload())
// Every first independent recall raises power. The final tier needs the complete set.
const power=()=>earned()===words.length?30:6+Math.floor(earned()*24/words.length)
const forms=['幼龙','装甲','机械','雷霆','星耀']
let recharge=false

const readyForStory=()=>unit.groups[0][1].every(([w])=>data.stars[w])
const currentScene=()=>unit.scenes[data.stage]
const phrase=()=>currentScene()[2][data.round%currentScene()[2].length]
const nextGroup=()=>unit.groups.findIndex(g=>g[1].some(([w])=>data.stars[w]!==2))
function norm(t){
 return t.toLowerCase().replace(/’/g,"'").replace(/\bshe's\b/g,'she is').replace(/\bhe's\b/g,'he is').replace(/\bthey're\b/g,'they are').replace(/\bwe're\b/g,'we are').replace(/\bneighbour\b/g,'neighbor').replace(/\bcolourful\b/g,'colorful').replace(/\bcolour\b/g,'color').replace(/\bmr\b/g,'mister').replace(/\busa\b/g,'u s a').replace(/\buk\b/g,'u k').replace(/\bit's\b/g,'it is').replace(/\bo['’ ]?clock\b/g,'oclock').replace(/’/g,"'").replace(/\bi'm\b/g,'i am').replace(/\bwhat's\b/g,'what is').replace(/[^a-z ]/g,' ').trim().replace(/ +/g,' ')
}
function correct(t){
 const text=norm(t)
 if(group!==null)return text===norm(q)||(q==='eye'&&text==='i')
 return [phrase()[0],...phrase()[3]||[]].some(a=>norm(a)===text)
}
function grammar(){
 const set=new Set(['[unk]'])
 if(group!==null){
 for(const [word] of words)set.add(norm(word))
 // All words in the unit compete, including confusable pairs, without privileging the expected answer.
 if(set.has('oclock'))set.add("o'clock")
 return [...set]
 }
 for(const [, ,lines] of unit.scenes)for(const [target,,cue,others=[]] of lines){
 for(const line of [target,cue,...others].filter(Boolean)){
 const text=norm(line);set.add(text)
 if(text.includes('i am'))set.add(text.replace('i am',"i'm"))
 }}
 for(const phrase of [...set])if(phrase.includes('oclock'))set.add(phrase.replace('oclock',"o'clock"))
 return [...set]
}
function task(){
 if(group===null){
 const [target,tip,cue]=phrase()
 return {target,audio:cue||target,prompt:cue||target,tip}
 }
 const [,icon,cn]=words.find(w=>w[0]===q)
 return {target:q,audio:recall?'':q,prompt:recall?icon+' '+cn:q,tip:recall?'看中文说英文，不听提示才算熟练。':icon+' '+cn+' · 听完跟读'}
}
function resetScreen(){
 if(audio)pauseVoice()
 else window.speechSynthesis?.cancel()
 stopFight();document.body.dataset.playing='no'
}
function base(){
 resetScreen();recharge=false;group=null
 if(blocked())return location.replace('index.html#report')
 if(p.d==null)return draw(2,'<small>'+unit.label+' · '+unit.theme+'</small><h2>选择你的机甲伙伴</h2><p>先读三个单词启动武器，再用英语句子战斗。</p>'+names.map((n,i)=>btn(n,'hatch('+i+')')).join(''))
 p.gear??=0
 const grow=p.pets.length<=p.w?names.map((n,i)=>p.pets.includes(i)?'':btn('孵化'+n,'hatch('+i+')')).join(''):''
 const active=readyForStory()
 draw(1,`<small>${unit.label}　/　${esc(p.name)}</small><h2>${names[p.d]} · ${forms[data.forms-1]}形态</h2>
 <div class="loadout"><span>武器威力 <b>${power()}</b></span><progress max="${words.length}" value="${earned()}"></progress><span>熟练 ${earned()} / ${words.length}</span></div>
 <p>${active?'第 '+(data.stage+1)+' 战 · '+currentScene()[0]+'　'+currentScene()[1]:'首次启动 · 跟读 '+unit.groups[0][1].map(v=>v[0]).join('、')+' 后自动进入句子战。'}</p>
 ${btn(active?'继续句子战 · 开麦':'启动武器 · 开麦',active?'launch()':'train(0,true)','go')}
 ${btn('单词武器库','arsenal()')}${btn('主线地图','mapView()')}
 <p>先跟读，再独立说对，逐词强化武器。全部熟练解锁 30 点满火力。</p>
 <details><summary>切换搭档和装备</summary>
 ${p.pets.map(i=>btn(names[i],'hatch('+i+')',i===p.d?'chosen':'')).join('')+grow}<br>
 ${parts.map((n,i)=>btn(n,'gear('+i+')',p.gear===i?'chosen':'')).join('')}
 <p>喷射翼发射双束光，能量盾挡下每战首次反击，钻头首击额外造成 2 点伤害。</p></details>
 <p class="fine">请家长同意后开麦。语音在本机识别，不保存录音。</p>`)
}
function hatch(i){
 const first=!p.pets.includes(i)
 if(first&&p.pets.length>p.w)return
 if(first)p.pets.push(i)
 p.d=i;p.gear??=0;save();base()
 if(first){const egg=document.createElement('span');egg.className='egg';egg.textContent='🥚';document.querySelector('.art').append(egg)}
}
function gear(i){p.gear=i;save();base()}
function speechText(text){return ({Mr:'Mister',UK:'U K',USA:'U S A'})[text]||text}
function listenExample(text){
 if(!window.speechSynthesis)return $('statusbar').textContent='请先安装设备英语语音包'
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(speechText(text));u.lang='en-US';u.rate=.8
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))$('statusbar').textContent='请检查英语语音包'}
 speechSynthesis.speak(u)
}
function arsenal(){
 resetScreen()
 draw(6,`<h2>单词武器库 · ${power()} 攻击力</h2><p>点单词听示范。★ 跟读通过，★★ 独立说对。重复刷同一个词不再加威力。</p>
 ${unit.groups.map(([title,items],i)=>`<div class="rack"><b>${i+1}. ${title}</b><div>${items.map(([w,,cn])=>btn(w+' · '+cn+' '+['☆☆','★☆','★★'][data.stars[w]||0],'listenExample(words['+words.findIndex(v=>v[0]===w)+'][0])')).join('')}</div>${btn(items.every(([w])=>data.stars[w]===2)?'复习':'练这组','train('+i+')',i===nextGroup()?'go':'')}</div>`).join('')}
 ${btn('返回基地','base()')}`);document.querySelector('.art').hidden=true
}
function mapView(){
 resetScreen()
 draw(7,'<small>'+unit.label+'</small><h2>句子主线</h2>'+unit.scenes.map(([name,,lines],i)=>'<details class="route"><summary>'+(data.stage>i?'✓ 通过':data.stage===i?'◆ 当前':'◇')+'　'+name+'</summary>'+lines.map(([s,cn,cue],j)=>btn((cue?cue+'　':'')+s+' · '+cn,'listenExample(unit.scenes['+i+'][2]['+j+'][0])')).join('')+'</details>').join('')+btn('返回基地','base()')+btn(readyForStory()?'进入句子战':'先启动武器',readyForStory()?'launch()':'train(0,true)','go'))
}
function train(i,first=false){
 resetScreen();recharge=false;group=i;autoStory=first
 const all=unit.groups[i][1].map(w=>w[0])
 const initial=all.filter(w=>!data.stars[w])
 const test=all.filter(w=>data.stars[w]!==2)
 if(!test.length)test.push(...all)
 test.sort((a,b)=>priority(unit.scoreId,b)-priority(unit.scoreId,a))
 if(test.length>1&&test[0]===initial.at(-1))test.push(test.shift())
 queue=initial.map(w=>[w,false])
 if(!first)queue.push(...test.map(w=>[w,true]))
 if(!queue.length)return launch()
 document.body.dataset.playing='yes';p.hp=3;nextWord();startLive()
}
// Brief optional power-up between passes of the same three sentence tasks.
// A missed recharge never blocks a return to the scene.
function fieldTraining(){
 const waiting=words.map(([w])=>w).filter(w=>data.stars[w]!==2)
 const pool=waiting.filter(w=>data.stars[w]===1)
 const candidates=pool.length?pool:waiting
 if(!candidates.length)return fight()
 candidates.sort((a,b)=>priority(unit.scoreId,b)-priority(unit.scoreId,a))
 const word=candidates.find(w=>w!==data.lastReview)||candidates[0]
 data.lastReview=word
 group=unit.groups.findIndex(([,items])=>items.some(([w])=>w===word))
 queue=[[word,!!data.stars[word]]]
 recharge=true;autoStory=true
 nextWord()
}
function nextWord(){
 if(!queue.length){
 if(autoStory){recharge=false;group=null;return fight()}
 resetScreen()
 return draw(6,'<h2>本组训练结束</h2><p>已熟练 '+earned()+' 个词 · 武器威力 '+power()+'</p>'+btn('返回武器库','arsenal()')+btn(readyForStory()?'进入句子战':'启动第一组',readyForStory()?'launch()':'train(0,true)','go'))
 }
 ;[q,recall]=queue[0];hinted=false
 const t=task()
 draw(6,'<small>'+(recharge?'战中补给':'武器训练')+'　/　'+unit.groups[group][0]+' · '+(recall?'独立回忆':'跟读')+'</small><h2>'+t.prompt+'</h2><p>'+t.tip+'</p><p id="result" aria-live="polite"></p><div id="controls"></div><p>威力 '+power()+'　·　还剩 '+queue.length+' 次练习　·　'+(recharge?'说完自动回战场':'训练不扣血')+'</p>')
 document.querySelector('.art').classList.add('forge')
 buttons();if(audio)demonstrate()
}
function launch(){
 resetScreen()
 if(!readyForStory())return train(0,true)
 recharge=false;group=null;document.body.dataset.playing='yes'
 fight();if(p.hp)startLive()
}
function fight(){
 p.stage=data.stage;p.gear??=0;p.combo=data.combo||0;p.hp=data.hp??3;p.shield=p.gear===1&&!data.usedShield
 if(!p.hp){resetScreen();return draw(1,'<h2>护甲耗尽</h2><p>单词强化和已通过的战区会保留。</p>'+btn('强化武器','arsenal()')+btn('重试本战','retryFight()','go'))}
 const t=task(),[title,,lines]=currentScene()
 const stageRoute=unit.scenes.map((s,i)=>'<i class="'+(i<data.stage?'done':i===data.stage?'here':'')+'"></i>').join('')
 const shield=p.gear===1&&p.shield?' · 护盾就绪':''
 draw(5,`<div class="routebar" aria-label="战区进度">${stageRoute}</div><small>第 ${data.stage+1} 战 · ${title}　/　第 ${data.round%lines.length+1} 句　/　${p.combo} 连击</small>
 <h2>${t.prompt}</h2><p>${t.tip}</p><p id="result" aria-live="polite"></p><div id="controls"></div>
 <p>${parts[p.gear]} · 威力 ${power()}${shield}　${btn('强化单词','arsenal()')}</p><small>连击加伤，补给练词。没听清不扣血。</small>`)
 document.querySelector('.art').innerHTML='<canvas width="840" height="380" id="scene"></canvas><div class="bars"><b id="hero"></b><b id="boss"></b></div><div class="life"><b id="health"></b></div><div id="fx"></div>'
 scene();bars();buttons();if(audio)demonstrate()
}
function bars(){
 $('hero').textContent='护甲 '+ '◆'.repeat(p.hp)+'◇'.repeat(3-p.hp)
 $('health').style.width=data.health/90*100+'%'
 $('boss').textContent='敌方 '+data.health+' / 90'
}
function restart(){Object.assign(data,{round:0,health:90,hp:3,combo:0,usedShield:false})}
function retryFight(){restart();save();launch()}
function strike(hit,raw){
 if(locked||!p.hp)return
 locked=true
 const token=++sequence,target=task().target
 record(unit.scoreId,target,hit)
 let msg,after,delay
 if(group!==null){
 const old=data.stars[q]||0
 const mastered=hit&&recall&&!hinted&&old>=1
 if(hit)data.stars[q]=Math.max(old,mastered?2:1)
 msg=!hit?'听到了 '+raw+' · 先听示范再试试':mastered&&old<2?'武器升级！威力 '+power():hinted&&recall?'提示后读对了，再独立试一次':'✓ '+q+' · 读对了'
 if(recharge){queue.shift();if(!hit)msg='记住这个词：'+q+' · 回战场再试'}
 else if(hit&&(!recall||!hinted))queue.shift()
 else{queue.push(queue.shift());if(!hit&&recall)queue.unshift([q,false])}
 after=nextWord;delay=hit?850:1500
 }else{
 const shielded=!hit&&p.gear===1&&p.shield
 let damage=0
 if(hit){
 data.combo=++p.combo
 const bonus=(p.combo>=2?2:0)+(p.gear===2&&data.round===0?2:0)
 const remaining=Math.max(0,currentScene()[2].length-data.round-1)
 damage=Math.min(power()+bonus,earned()===words.length?30:29,data.health-remaining)
 data.health-=damage;data.round++
 }else{
 p.combo=data.combo=0
 if(shielded){p.shield=false;data.usedShield=true}else p.hp--
 }
 data.hp=p.hp;bars()
 msg=hit?(p.combo>=3?'黄金机甲！':p.combo===2?'连击！':'命中！')+' −'+damage:(shielded?'护盾拦截！':'敌人反击！')+' 试试 '+target
 let evolved=false
 if(!data.health){
 data.stage++;evolved=data.stage+1>data.forms;data.forms=Math.max(data.forms,data.stage+1)
 msg+=evolved?'　进化为'+forms[data.forms-1]+'形态！':'　战区通过！'
 if(data.stage===unit.scenes.length){data.stage=0;p.w++;data.clears++;after=win}
 restart()
 }
 else if(hit&&data.round%currentScene()[2].length===0&&earned()<words.length){
 after=fieldTraining
 }
 const fx=$('fx');fx.className=hit?(p.gear===0?'laser double':'laser'):'counter'
 fx.innerHTML='<i></i><strong>−'+(shielded?0:damage||1)+'</strong>'
 const a=document.querySelector('.art');if(p.combo>=3)a.classList.add('gold')
 impact(hit,damage,shielded);a.style.animation='quake .35s .35s'
 after??=fight;delay=evolved?1750:hit?950:1850
 if(evolved){a.classList.add('evolving');fx.insertAdjacentHTML('beforeend','<span class=level>进化 · '+forms[data.forms-1]+'</span>')}
 if(!p.hp||after===win)pauseVoice()
 }
 save();notice(msg);$('controls').innerHTML=''
 timer=setTimeout(()=>{if(sequence!==token)return;locked=false;after()},delay)
}
function nextUnit(){location.hash=units[units.indexOf(unit)+1].id}
function win(){
 resetScreen()
 draw(3,'<small>'+unit.label+'　/　完成 '+data.clears+' 次</small><h2>'+unit.theme+'任务完成！</h2><p>四场战斗全部通过 · 已熟练 '+earned()+' / '+words.length+' 个单词</p>'+btn('回基地','base()','go')+btn('继续强化','arsenal()')+(units[units.indexOf(unit)+1]?btn('下一单元','nextUnit()'):''))
}
base()
