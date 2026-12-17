let audio=null,stream=null,processor=null,engine=null,current=null,mode='off',epoch=0,watch,tries=0,rec=null
function notice(s){
 const el=$('result')
 if(!el)return
 el.textContent=s
 el.dataset.mode=mode
 if(mode!=='listen')el.style.removeProperty('--energy')
}
function buttons(){
 if(!$('controls')||locked||!p.hp)return
 $('controls').innerHTML=audio?btn('暂停并关麦','pauseVoice()')+btn('再听一遍','demonstrate()')+btn('提示','demonstrate(true)'):btn('🎙 开始连续跟读','startLive()','go')
}
function clearTurn(){
 epoch++;clearTimeout(watch);mode='off';current=null
 if(rec){rec.remove();rec=null}
 window.speechSynthesis?.cancel()
}
function pauseVoice(){
 clearTurn()
 if(processor){processor.disconnect();processor.onaudioprocess=null;processor=null}
 if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
 if(audio){audio.close().catch(()=>{});audio=null}
 buttons();notice('已关麦，点开始继续')
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&audio)pauseVoice()})
window.addEventListener('pagehide',()=>{if(audio)pauseVoice()})
let loading
function loadLibrary(){
 if(window.Vosk)return Promise.resolve()
 return loading??=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.onload=resolve;script.onerror=()=>{loading=null;reject(Error('识别组件加载失败'))}
 script.src='vosk.js';document.head.append(script)
 })
}
async function startLive(){
 if(!p.allowMic)return notice('此档案已关闭麦克风，请家长在大厅的家长设置中开启。')
 if(blocked())return location.replace('index.html#report')
 if(audio||locked||document.hidden)return
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return notice('此地址无法使用实时麦克风，请用手机浏览器打开本机入口或 HTTPS 版。')
 let id=++epoch
 try{
 audio=new AudioContext({sampleRate:16000})
 const running=audio.resume()
 watch=setTimeout(()=>{if(id===epoch){pauseVoice();notice('麦克风或模型准备超时，未扣血，请重试。')}},60000)
 $('controls').innerHTML=btn('取消','pauseVoice()')
 notice('请允许麦克风，正在准备英语识别…')
 let input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false})
 if(id!==epoch){input.getTracks().forEach(t=>t.stop());return}
 stream=input
 input.getAudioTracks()[0].onended=()=>{if(stream===input)pauseVoice()}
 await running
 if(id!==epoch)return
 notice('首次加载本地语音模型，准备好后自动开始…')
 await loadLibrary();if(id!==epoch)return
 engine??=Vosk.createModel(new URL('english.tar.gz',location.href).href,-1).catch(e=>{engine=null;throw e})
 await engine
 if(id!==epoch)return
 processor=audio.createScriptProcessor(1024,1,1)
 processor.onaudioprocess=e=>hear(e.inputBuffer.getChannelData(0))
 audio.createMediaStreamSource(stream).connect(processor);processor.connect(audio.destination)
 tries=0;buttons();demonstrate()
 }catch(e){if(id===epoch){pauseVoice();notice(e.name==='NotAllowedError'?'请在浏览器里允许麦克风后重试':'启动失败 · '+e.name+'，请检查麦克风和模型连接')}}
}
function demonstrate(hint=false){
 if(!audio||locked||!processor||document.hidden)return
 clearTurn()
 if(hint&&group!==null&&recall)hinted=true
 const id=epoch,t=task(),text=hint?t.target:t.audio
 const prompt=document.querySelector('.panel h2')
 if(prompt)prompt.textContent=hint?t.target:t.prompt
 notice(hint?t.target:text?(group===null&&phrase()[2]?'🔊 听完后用英语回答':'🔊 先听示范…'):'看中文说英文')
 let once=false
 function ready(){
 if(once||epoch!==id)return
 once=true;clearTimeout(watch)
 watch=setTimeout(()=>{if(epoch===id)arm()},350)
 }
 if(!text)return ready()
 try{
 let u=new SpeechSynthesisUtterance(speechText(text));u.rate=.82;u.lang='en-US';u.onend=ready;u.onerror=()=>{if(id===epoch&&!once){pauseVoice();notice('设备无法播放英语示范，请检查英语语音包后重试。')}}
 speechSynthesis.speak(u);watch=setTimeout(()=>{if(id===epoch){pauseVoice();notice('示范朗读超时，请检查英语语音。')}},5200)
 }catch{pauseVoice();notice('示范朗读不可用')}
}
function again(){
 if(!audio)return
 clearTurn()
 if(++tries>=4){pauseVoice();notice('先休息一下，已关麦。准备好后点开始。');return}
 notice('没听清，再说一次吧 · 不扣血')
 watch=setTimeout(()=>tries===2?demonstrate():arm(),850)
}
function arm(){
 if(!audio||locked||!processor||document.hidden)return
 started=lastAction=Date.now();current={floor:.005,frames:[],started:false,quiet:0,total:0}
 mode='listen';notice('🟢 轮到你了，直接说英语')
 watch=setTimeout(again,8500)
}
function hear(data){
 if(mode!=='listen'||!current)return
 let sum=0;for(let v of data)sum+=v*v
 const rms=Math.sqrt(sum/data.length)
 $('result')?.style.setProperty('--energy',Math.min(100,Math.round(rms*650))+'%')
 const loud=rms>Math.max(.008,Math.min(.035,current.floor*2.7))
 if(!current.started&&!loud)current.floor=.85*current.floor+.15*rms
 const c=current,dt=data.length/audio.sampleRate
 c.frames.push(data.slice())
 if(!c.started&&!loud){if(c.frames.length*dt>.36)c.frames.shift();return}
 if(!c.started){c.started=true;clearTimeout(watch);watch=setTimeout(again,8500);notice('🎙 正在听…')}
 c.total+=dt;c.quiet=loud?0:c.quiet+dt
 if(c.total>7)return again()
 if(c.quiet>(group===null?.88:.5)){
 mode='judge';clearTimeout(watch);notice('正在判定…')
 const buf=new Float32Array(c.frames.length*data.length)
 c.frames.forEach((f,i)=>buf.set(f,i*data.length))
 current=null;judge(buf,epoch)
 }
}
// Include quiet context before the first phoneme, even when speech begins on the first frame.
function prepareSpeech(buf,hz){
 const pad=Math.round(hz*.23)
 const out=new Float32Array(buf.length+pad+Math.round(hz*.12))
 out.set(buf,pad)
 return out
}
function uncertain(result){
 const text=result.text?.trim()
 const tokens=result.result
 if(!text||text.includes('[unk]')||!tokens?.length)return true
 return tokens.some(v=>!Number.isFinite(v.conf)||v.conf<.55)
}
async function judge(buf,id){
 try{
 let model=await engine
 if(id!==epoch)return
 const phrases=grammar()
 rec=new model.KaldiRecognizer(audio.sampleRate,JSON.stringify(phrases))
 rec.setWords(true)
 rec.on('result',e=>{
 if(epoch!==id||mode!=='judge')return
 let raw=e.result?.text?.trim()
 if(!raw)return
 if(uncertain(e.result))return again()
 // A truncated utterance can lose its first or last word at the microphone boundary.
 const actual=norm(raw),goal=norm(task().target)
 if(group===null&&!correct(raw)&&(goal.startsWith(actual+' ')||goal.endsWith(' '+actual)))return again()
 clearTurn();tries=0;strike(correct(raw),raw)

 })
 rec.acceptWaveformFloat(prepareSpeech(buf,audio.sampleRate),audio.sampleRate);rec.retrieveFinalResult()
 watch=setTimeout(again,2600)
 }catch{if(id===epoch)again()}
}
