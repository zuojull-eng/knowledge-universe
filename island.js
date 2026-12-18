(()=>{
'use strict'
if(blocked()){location.replace('index.html#report');return}
document.body.dataset.playing='yes'
const T=window.THREE,canvas=$('world'),levels=[
 {name:'萌芽草原',limit:16,area:12,rate:4,color:0x5cce87},
 {name:'蜜糖高地',limit:20,area:24,rate:5,color:0xfeb649},
 {name:'紫晶之巅',limit:24,area:36,rate:6,color:0xae8ee9}
]
let renderer
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){$('note').textContent='3D 加载失败，请用支持 WebGL 的浏览器打开';return}
const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,160)
renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
scene.add(new T.HemisphereLight(0xfffaff,0xc4baf9,1.8))
let sun=new T.DirectionalLight(0xfff0cc,2.05);sun.position.set(-7,12,6);scene.add(sun)
const cache={},cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,12,9),crystal=new T.OctahedronGeometry(),cone=new T.ConeGeometry(1,1,7),disk=new T.CylinderGeometry(1,1,1,16)
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function mesh(o,geo,c,x,y,z,a,b,d){
 let mat=cache[c]??=new T.MeshStandardMaterial({color:c,roughness:.78,flatShading:geo!==round})
 let m=new T.Mesh(geo,mat);o.add(m);m.position.set(x,y,z);m.scale.set(a,b,d);return m
}
const box=(o,...args)=>mesh(o,cube,...args),ball=(o,c,x,y,z,a,b=a,d=a)=>mesh(o,round,c,x,y,z,a,b,d)
function shade(o,w=1){let m=mesh(o,disk,0x183f54,0,.022,0,w,.014,w*.68);m.material=cache.shadow??=new T.MeshBasicMaterial({color:0x14284a,transparent:true,opacity:.21});return m}
let seed=893
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
const navy=0x233555,white=0xfff7dc,teal=0x35f9fb,gold=0xffa421
const land=group(scene),things=group(scene),plan=group(scene),critters=group(scene),ores=[],fx=[],clouds=[]
let data=p.island3??={level:0,mined:[],decor:[],best:[]},L=levels[data.level],mode=data.won?'home':'walk',rect=data.plot,selected=0
function tree(o,x,z,s=1){
 const g=group(o,x,0,z);g.scale.setScalar(s);shade(g,.94);box(g,0x995b4b,0,.56,0,.34,1.1,.34)
 for(let i=0;i<3;i++)mesh(g,cone,[0x107768,0x16ae77,0x7cd85c][i],0,1.13+.59*i,0,1-i*.19,1.52,1-i*.19)
}
function boulder(o,x,z,s){mesh(o,crystal,0x717ca1,x,.18,z,s,s*.95,s*.82);mesh(o,crystal,0xb3bbce,x+s*.5,.08,z+.21,s*.64,s*.7,s*.52)}
function island(o,r){
 for(let x=-r;x<=r;x++){
 let edge=Math.round(Math.sqrt((r+.45)**2-x*x)*.83),h=1.7+rnd()*2.6
 box(o,0x635782,x,-h/2-.33,0,1.01,h,edge*2+.8)
 box(o,0xa87567,x,-.68,0,1.01,.84,edge*2+.95)
 box(o,L.color,x,-.19,0,1.01,.38,edge*2+1)
 for(let z=-edge;z<=edge;z++){
 if(rnd()<.42)box(o,[[0x75d987,0x56c481],[0xffcc65,0xffae4b],[0xaa8aeb,0xc698ee]][data.level][Math.floor(rnd()*2)],x,.002,z,.99,.008,.99)
 if(r<9||Math.abs(x)<=4&&Math.abs(z)<=4)continue
 if(Math.hypot(x,z)>7.6&&rnd()<.23) tree(o,x,z,.55+rnd()*.63)
 else if(rnd()<.095)boulder(o,x,z,.32+rnd()*.46)
 else if(rnd()<.48){
 for(let j=-1;j<=1;j++)box(o,j===0&&rnd()<.43?0xfff283:0x2c996b,x+j*.12,.095,z,.064,.16+rnd()*.21,.075).rotation.z=-j*.35
 }
 }
 }
}
island(land,10)
for(let i=0;i<18;i++){
 let g=group(scene,rnd()*56-28,-4-rnd()*5,rnd()*36-22);clouds.push(g)
 for(let j=-2;j<=2;j++)ball(g,0xffffff,j*1.3,0,0,1.6,1.55-Math.abs(j)*.48,1.55)
}
for(let [x,z] of [[-12,-9],[9,-14],[15,3],[-15,5]]){
 let g=group(scene,x,-2,z);island(g,2);tree(g,0,0);tree(g,1,1,.64)
}
function astronaut(){
 const g=group(scene);shade(g,.65)
 let body=group(g),legs=[]
 for(let i of [-1,1]){
 let leg=group(g,.19*i,.41,0);legs.push(leg);box(leg,white,0,-.13,0,.29,.39,.32);box(leg,navy,0,-.28,.04,.33,.2,.43)
 ball(body,gold,.445*i,.77,0,.17,.26,.18);ball(body,white,.46*i,.59,.04,.16)
 }
 box(body,navy,0,.8,-.31,.76,.81,.38);box(body,gold,0,.8,0,.74,.75,.56);box(body,white,0,.88,.29,.54,.29,.07);box(body,navy,0,.88,.34,.33,.14,.04)
 ball(body,white,0,1.54,0,.68,.64,.62);ball(body,navy,0,1.52,.29,.61,.47,.45)
 for(let i of [-1,1]){ball(body,teal,i*.18,1.53,.718,.048,.108,.04);ball(body,0xff7626,i*.63,1.51,0,.113,.24,.21)}
 ball(body,0x7495bb,-.24,1.78,.601,.134,.04,.04)
 box(body,navy,.48,2,0,.04,.55,.04);ball(body,gold,.48,2.29,0,.102)
 let arm=group(body,-.54,.64,.1);box(arm,0x975041,0,.22,0,.085,.94,.085);box(arm,0x395079,0,.68,0,.16,.19,.81);box(arm,teal,0,.68,.42,.15,.15,.14);arm.rotation.x=.51
 return {g,body,legs,arm}
}
const hero=astronaut();hero.g.position.set(...(data.pos||[0,0,2]));hero.g.rotation.y=.34
function beast(parent,x,z,c){
 let g=group(parent,x,0,z);shade(g,.56);ball(g,c,0,.47,0,.54,.45,.49)
 for(let j of [-1,1]){ball(g,navy,.18*j,.53,.456,.055,.08,.05);mesh(g,cone,c,.31*j,.89,0,.15,.45,.15);ball(g,white,.26*j,.16,.25,.14)}
 ball(g,0xffd46a,0,.42,.49,.11,.07,.08);return g
}
const buddy=beast(scene,-1.25,2.5,0xff8692)
function vein(x,z,i){
 let g=group(scene,x,0,z);shade(g,1)
 for(let j=-1;j<=1;j++){
 let h=j===0?1.32:.81,m=mesh(g,crystal,j===0?0x10e2ff:0x3685fb,j*.45,h*.58,0,.52,h,.48);m.rotation.z=-j*.4
 mesh(g,crystal,0x98ffff,j*.47,h*.66,.24,.19,h*.54,.22).rotation.z=-j*.4
 }
 for(let k=0;k<6;k++)mesh(g,crystal,0x536496,.74*Math.cos(k),.14,.67*Math.sin(k),.43,.42,.4)
 g.visible=!data.mined.includes(i);ores.push(g)
}
;[[-3,1],[2,-2],[4,3],[-4,-4],[0,6],[6,0],[-6,3],[1,-6]].forEach(([x,z],i)=>vein(x,z,i))
// Batch static terrain by material for mobile GPUs.
function batch(root){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),sets=new Map()
 root.traverse(m=>{
 if(!m.isMesh)return
 let a=sets.get(m.material)
 if(!a){a={p:[],n:[]};sets.set(m.material,a)}
 const mat=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),normal=new T.Matrix3().getNormalMatrix(mat)
 const {position,normal:n}=m.geometry.attributes,idx=m.geometry.index,v=new T.Vector3()
 for(let j=0;j<(idx?.count??position.count);j++){
 const k=idx?idx.getX(j):j
 v.fromBufferAttribute(position,k).applyMatrix4(mat);a.p.push(v.x,v.y,v.z)
 v.fromBufferAttribute(n,k).applyNormalMatrix(normal);a.n.push(v.x,v.y,v.z)
 }
 })
 root.clear()
 sets.forEach(({p,n},mat)=>{let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));root.add(new T.Mesh(geo,mat))})
}
batch(land)
const marker=mesh(scene,disk,0xffec70,0,.041,0,.24,.015,.24);marker.visible=false
let target=null,mine=null,swing=0,keys={},zoom=false,drag=null,ctx,muted=false,until=0,clock=0
const distance=g=>hero.g.position.distanceTo(g.position)
const nearest=()=>ores.filter(o=>o.visible).sort((a,b)=>distance(a)-distance(b))[0]
const deposits=[7,3,9,5,8,6,10,4]
const puzzle=data.level===2&&(!data.mined.length||!!data.route)
const stock=()=>puzzle?data.mined.reduce((sum,i)=>sum+deposits[i],0):data.mined.length*L.rate
const sites=[[],[[-3,-1],[2,1]],[[-2,-2],[3,2]]][data.level]
const hazards=[[],[[-1,-2],[0,3]],[[-3,0],[1,-3],[-3,3]]][data.level]
const fits=([a,b])=>{let [x,z,w,h]=rect;return a>=x&&a<x+w&&b>=z&&b<z+h}
function beginRoute(){
 let next=data.route.find(i=>!data.mined.includes(i))
 if(next==null)return
 let g=ores[next]
 walk(g.position.x,g.position.z,g)
}
function survey(){
 if(data.route)return beginRoute()
 let picks=[]
 popup('矿脉扫描 · 只够开采 3 次','选 3 处矿脉，合起来正好 24 颗。',['出发采矿',()=>{
 if(picks.length!==3)return hint('先选满 3 处矿脉')
 let total=picks.reduce((n,i)=>n+deposits[i],0)
 if(total!==24)return popup('重新配矿',picks.map(i=>deposits[i]).join(' + ')+' = '+total+' 颗，'+(total>24?'多了 ':'还差 ')+Math.abs(total-24)+' 颗。',['再选一次',survey])
 data.route=picks;storeProgress();beginRoute()
 }],['返回'])
 let panel=document.createElement('div');panel.id='oreMap';$('detail').append(panel)
 const go=$('options').firstChild;go.disabled=true
 deposits.forEach((v,i)=>{
 let b=document.createElement('button');b.textContent=v+' 颗';panel.append(b)
 b.onclick=()=>{
 if(picks.includes(i))picks=picks.filter(j=>j!==i)
 else if(picks.length<3)picks.push(i)
 b.classList.toggle('hot',picks.includes(i));go.disabled=picks.length!==3
 Array.from(panel.children).forEach((el,j)=>el.disabled=!go.disabled&&!picks.includes(j))
 sound(300+v*35)
 }
 })
}
const enough=()=>stock()>=L.limit
function sound(hz,d=.13){
 if(muted||!window.AudioContext)return
 ctx??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 const osc=ctx.createOscillator(),vol=ctx.createGain()
 osc.frequency.value=hz;osc.type='triangle';osc.connect(vol);vol.connect(ctx.destination)
 vol.gain.setValueAtTime(.16,ctx.currentTime);vol.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d)
 osc.start();osc.stop(ctx.currentTime+d)
}
function burst(x,z,c,n=16){
 for(let i=0;i<n;i++){
 let m=mesh(scene,crystal,c,x,.7,z,.12,.19,.12)
 fx.push({m,v:new T.Vector3(Math.random()*5-2.5,2+Math.random()*4,Math.random()*5-2.5)})
 }
}
function hint(s,ms=2100){$('note').textContent=s;until=performance.now()+ms}
function storeProgress(){data.draft=mode==='build'?rect:null;data.building=mode==='build';data.pos=hero.g.position.toArray();save();if(!saved)hint('浏览器未允许存档')}
function stop(){mine=target=null;marker.visible=false;swing=0;keys={}}
function walk(x,z,ore=null){
 if(ore&&mine===ore)return
 stop()
 const k=Math.max(1,Math.hypot(x/9.9,z/8.05))
 target=new T.Vector3(x/k,0,z/k);mine=ore;marker.visible=!mine;marker.position.set(target.x,.04,target.z)
}
function collect(){
 let i=ores.indexOf(mine),{x,z}=mine.position
 mine.visible=false;data.mined.push(i);stop();burst(x,z,teal);sound(930)
 storeProgress();ui();hint('水晶 +'+(puzzle?deposits[i]:L.rate)+'　'+(enough()?'材料够了，开始建造！':'再采 '+((puzzle?3:4)-data.mined.length)+' 处矿脉'))
 if(puzzle&&!enough())beginRoute()
}
const grid=group(scene)
for(let i=-4;i<=4;i++){box(grid,0xf7ffde,i,.039,0,.028,.02,8);box(grid,0xf7ffde,0,.039,i,8,.02,.028)}
for(let [x,z] of sites){
 let g=group(grid,x+.5,.12,z+.5)
 box(g,navy,0,0,0,.86,.08,.86)
 mesh(g,crystal,0xffcb00,0,.38,0,.4,.54,.4)
}
for(let [x,z] of hazards){
 let g=group(grid,x+.5,.12,z+.5)
 box(g,0xee2514,0,0,0,.96,.08,.96)
 for(let angle of [-.78,.78])box(g,white,0,.06,0,.14,.05,1).rotation.y=angle
}
function stats(){let [x,z,w,h]=rect;return {x,z,w,h,cost:2*(w+h),area:w*h}}
function draw(){
 plan.clear()
 if(!rect)return
 const {x,z,w,h,cost}=stats(),c=cost>L.limit?0xff4a53:0xffcf49
 for(let a=0;a<w;a++)for(let b=0;b<h;b++)box(plan,(a+b)%2?0x7ce3bd:0x6dd6b4,x+a+.5,.048,z+b+.5,.96,.038,.96)
 function wall(a,b,side){
 const o=group(plan,a,.06,b);o.rotation.y=side?Math.PI/2:0
 box(o,0x885136,0,.24,0,.99,.29,.104);box(o,c,0,.412,0,1,.09,.135)
 box(o,0xffedb0,-.44,.29,0,.12,.58,.15)
 }
 for(let a=0;a<w;a++){wall(x+a+.5,z);wall(x+a+.5,z+h)}
 for(let b=0;b<h;b++){wall(x,z+b+.5,true);wall(x+w,z+b+.5,true)}
}
function actions(...items){
 $('bar').replaceChildren(...items.map(([label,fn,hot])=>{
 let b=document.createElement('button');b.textContent=label;b.onclick=fn;if(hot)b.className='hot';return b
 }))
}
function popup(title,text,...items){
 stop();$('heading').textContent=title;$('detail').textContent=text
 $('options').replaceChildren(...items.map(([label,fn],i)=>{
 let b=document.createElement('button');b.textContent=label;if(i===0)b.className='hot'
 b.onclick=()=>{$('modal').close();fn?.()};return b
 }))
 if(!$('modal').open)$('modal').showModal()
}
function build(){
 if(!enough()){hint('还差 '+(L.limit-stock())+' 颗水晶，点蓝色矿脉开采');return}
 stop();mode='build';hero.g.position.set(0,0,4.85);rect=null;draw();until=0;ui();storeProgress();sound(620)
}
function preview(a,b){
 rect=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0])+1,Math.abs(a[1]-b[1])+1]
 draw();ui()
}
function finish(){
 if(!rect)return hint('先在白色方格里拖出一个长方形')
 let {x,z,w,h,cost,area}=stats()
 if(cost>L.limit||area<L.area){
 sound(165)
 return popup('再试一种围法',`围墙用量  (${w} + ${h}) × 2 = ${cost} 段\n营地大小  ${w} × ${h} = ${area} 格\n\n`+(cost>L.limit?'超出 '+(cost-L.limit)+' 段。试着把长边缩短。':cost+2<=L.limit?'还差 '+(L.area-area)+' 格。试着加宽一排。':'把长边缩短一格，短边加长一格，再看看。'),['重新规划'])
 }
 if(!sites.every(fits)||hazards.some(fits)){
  sound(155)
  return popup('营地选址不安全',(!sites.every(fits)?'两颗金色信标都要在墙内。':'红色熔岩格必须留在墙外。')+'\n试试改变起点或调换长和宽。',['重新规划'])
 }
 mode='home';data.won=true;data.plot=rect;data.best[data.level]=Math.max(area,data.best[data.level]||0);storeProgress();populate();ui()
 burst(x+w/2,z+h/2,gold,40);[523,660,784,1047].forEach((f,i)=>setTimeout(()=>sound(f,.36),i*130))
 popup(area===(data.level===1?24:(L.limit/4)**2)?'★★★  最大营地！':'★★  营地建成！',`围墙  (${w} + ${h}) × 2 = ${cost} 段\n地面  ${w} × ${h} = ${area} 格\n`+(data.level===1?'两座信标都安全了！':area<(L.limit/4)**2?'同样的围墙还能围出更大空间！':'用有限的材料围出了最大的正方形！')+'\n现在可以自由布置你的营地。',['布置营地'],['下一步',journey])
}
function populate(){
 critters.clear()
 let {x,z,w,h}=stats()
 for(let i=0;i<3;i++)beast(critters,x+w*(i+1)/4,z+h/2,[0xffad4b,0x7a87ed,0xff7697][i]).scale.setScalar(.77)
}
function restart(level){
 p.island3={level,mined:[],decor:[],best:data.best};save();location.reload()
}
function journey(){
 popup('星兽群岛',levels.map((l,i)=>l.name+'　'+(data.best[i]?'已围出 '+data.best[i]+' 格':'等待探索')).join('\n')+'\n\n出发将重建当前营地，保留最佳成绩。',[data.level===2?'再玩第一岛':'前往下一岛',()=>restart((data.level+1)%3)],['留在这里'])
}
function decorate(x,z,k){
 let g=group(things,x+.5,.09,z+.5)
 if(k===0)tree(g,0,0,.63)
 if(k===1){
 box(g,white,0,.43,0,.88,.86,.88);mesh(g,new T.ConeGeometry(.86,.61,4),0xf05d45,0,1.13,0,1,1,1).rotation.y=Math.PI/4
 box(g,navy,0,.31,.45,.33,.61,.03);box(g,teal,.45,.52,0,.02,.32,.36)
 }
 if(k===2){box(g,navy,0,.52,0,.12,1,.12);ball(g,0xffe352,0,1.09,0,.27)}
}
function place(x,z){
 if(Math.hypot(x+.5,z+.5)>7.5)return hint('选岛上的空地')
 if(critters.children.some(o=>Math.hypot(x+.5-o.position.x,z+.5-o.position.z)<.65))return hint('这里有小星兽，换个空位吧')
 const i=data.decor.findIndex(v=>v[0]===x&&v[1]===z)
 if(i>=0){data.decor.splice(i,1);things.remove(things.children[i])}
 else{if(data.decor.length>=32)return hint('已放满 32 件，点已有建筑可回收');decorate(x,z,selected);data.decor.push([x,z,selected])}
 storeProgress();sound(530);burst(x+.5,z+.5,gold,6)
}
function ui(){
 const building=mode==='build',home=mode==='home'
 grid.visible=building
 ores.forEach((o,i)=>o.visible=mode==='walk'&&!data.mined.includes(i))
 $('stock').textContent=home?stock()-stats().cost:stock()
 $('title').textContent='浮空岛  0'+(data.level+1)+'   /   '+L.name
 $('goal').textContent=home?'星兽营地 · 自由建造':building?'最多 '+L.limit+' 段墙，围出至少 '+L.area+' 格':enough()?'准备建造星兽营地':'开采蓝水晶  '+stock()+' / '+L.limit
 $('info').textContent=home?'已安置 3 只星兽 · 最佳 '+data.best[data.level]+' 格':building?(rect?stats().w+' × '+stats().h+' 格　·　围墙 '+stats().cost+' / '+L.limit+' 段':'一颗水晶制造一段围墙'):'每处矿脉 +'+L.rate+'　·　已采 '+data.mined.length+' 处'
 if(puzzle&&mode==='walk'&&!enough())$('info').textContent='只采 3 处 · 正好 24 颗'
 if(building)actions(['重画',()=>{rect=null;draw();ui();storeProgress()}],['建成营地',finish,true],['提示',help])
 else if(home)actions(...['松树','小屋','路灯','走动'].map((t,i)=>[t,()=>{selected=i;ui()},i===selected]),['远航',journey])
 else actions([puzzle&&!enough()?'选择矿脉':'⛏  采矿',()=>{if(puzzle&&!enough())return survey();if(enough()){hint('这座岛的围墙材料已备齐');return}let g=nearest();if(g)walk(g.position.x,g.position.z,g)},!enough()],['▦  建造',build,enough()])
}
function help(){
 popup('浮空岛 · 星兽营地',mode==='walk'&&puzzle?'选 3 处矿脉，产量相加正好 24 颗。先选两处，再想还差多少。':mode==='walk'?'点地面移动，点蓝水晶自动开采。\n键盘也可以用 WASD 移动，空格采矿。\n每处有 '+L.rate+' 颗，需要 '+L.limit+' 颗。\n想想要采几处？':mode==='build'?(sites.length?'围住两颗金色信标，避开红色熔岩。\n':'')+'按住一格拖到另一格，围出长方形。\n周长 =（长 + 宽）× 2\n面积 = 长 × 宽\n围墙不够时，试试让长和宽更接近。':'选建筑再点地面放置，点一次可回收。\n选择走动就能逛逛你的营地。\n重玩会清空本岛建筑，保留最佳成绩。',['继续'],['重玩本岛',()=>popup('重建营地？','当前岛屿的采矿和建筑进度会清空。',['取消'],['重建',()=>restart(data.level)])])
}
$('help').onclick=help
$('audio').onclick=()=>{muted=!muted;$('audio').textContent=muted?'×':'♫';sound(640);hint(muted?'已关闭音效':'已开启音效')}
$('zoom').onclick=()=>{zoom=!zoom;$('zoom').textContent=zoom?'⊖':'⊕'}
const ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),0)
function hit(e){
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 return ray.ray.intersectPlane(ground,new T.Vector3())
}
const cell=v=>[v.x,v.z].map(t=>Math.max(-4,Math.min(3,Math.floor(t))))
function tap(e){
 let v=hit(e)
 if(mode==='home'&&selected!==3)return place(Math.floor(v.x),Math.floor(v.z))
 if(mode==='walk'){
 let found=ores.find(o=>o.visible&&ray.ray.distanceToPoint(o.position.clone().setY(.75))<.99)
 if(found&&enough())return hint('材料已备齐，点建造规划营地')
 if(found&&puzzle)return survey()
 if(found)return walk(found.position.x,found.position.z,found)
 }
 walk(v.x,v.z)
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return
 if(mode!=='build')return tap(e)
 let v=hit(e);if(Math.max(Math.abs(v.x),Math.abs(v.z))>4.25)return
 canvas.setPointerCapture(e.pointerId);drag=cell(v);preview(drag,drag)
}
canvas.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 let v=cell(hit(e))
 if(rect&&rect[2]===Math.abs(drag[0]-v[0])+1&&rect[3]===Math.abs(drag[1]-v[1])+1&&rect[0]===Math.min(drag[0],v[0])&&rect[1]===Math.min(drag[1],v[1]))return
 preview(drag,v)
}
canvas.onpointerup=canvas.onpointercancel=()=>{if(drag)storeProgress();drag=null}
onkeydown=e=>{
 if($('modal').open||mode==='build')return
 if(e.code==='Space'&&mode==='walk'){e.preventDefault();if(!e.repeat)$('bar').firstChild.click();return}
 keys[e.key.toLowerCase()]=true
}
onkeyup=e=>delete keys[e.key.toLowerCase()]
onblur=()=>{keys={};drag=null}
let width,height
function camera(){
 let a=innerWidth/innerHeight,b=mode==='build',home=mode==='home'
 if(width!==innerWidth||height!==innerHeight){width=innerWidth;height=innerHeight;renderer.setSize(width,height,false)}
 let span=b?Math.max(11/a,innerHeight<520?15:12):zoom?Math.max(20/a,19):home?Math.max(13/a,15):Math.max(9.6/a,innerHeight<520?13:15.2)
 cam.left=-span*a/2;cam.right=-cam.left;cam.top=span/2;cam.bottom=-cam.top
 let center=b||zoom||home&&selected!==3?new T.Vector3():hero.g.position.clone().multiplyScalar(.84)
 if(b)center.z+=.2
 cam.position.copy(center).add(new T.Vector3(b?0:8,b?32:21,b?13:24));cam.lookAt(center);cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function update(dt){
 const pos=hero.g.position
 let dx=+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dz=+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
 if(dx||dz)walk(pos.x+dx+dz/3,pos.z+dz-dx/3)
 let moving=false
 if(target){
 let dif=target.clone().sub(pos),d=dif.length()
 hero.g.rotation.y=Math.atan2(dif.x,dif.z)
 if(d>(mine?1.28:.045)){moving=true;pos.addScaledVector(dif.normalize(),Math.min(dt*5.4,d))}
 else if(mine){
 let last=swing;swing+=dt
 if(Math.floor(swing*4)>Math.floor(last*4)){sound(300+swing*230,.09);burst(mine.position.x,mine.position.z,teal,4)}
 if(swing>.8)collect()
 }else stop()
 }
 hero.arm.rotation.x=swing?.85-Math.cos(swing*25)*.98:.51
 hero.body.position.y=Math.sin(clock*(moving?18:3))*(moving?.07:.025)
 hero.legs.forEach((leg,i)=>leg.rotation.x=moving?Math.sin(clock*16+i*Math.PI)*.8:0)
 buddy.position.lerp(pos.clone().add(new T.Vector3(-1.23,0,.48)),Math.min(dt*4,1))
 buddy.position.y=.14+Math.sin(clock*4)*.115
 critters.children.forEach((g,i)=>{g.position.y=.12+Math.sin(clock*3+i)*.12;g.rotation.y=Math.sin(clock+i)*.48})
 for(let i=fx.length-1;i>=0;i--){
 let {m,v}=fx[i];m.position.addScaledVector(v,dt);v.y-=dt*13;m.rotation.y+=dt*7
 if(m.position.y<0){scene.remove(m);fx.splice(i,1)}
 }
 for(let g of clouds){g.position.x+=dt*.26;if(g.position.x>32)g.position.x=-32}
}
let prev=performance.now()
function render(now){
 requestAnimationFrame(render)
 let dt=Math.min(.06,(now-prev)/1000);prev=now
 if(!stale&&!$('modal').open){clock+=dt;update(dt)}
 camera()
 const o=mine||nearest(),tag=$('tag')
 tag.hidden=puzzle||!o||enough()||mode!=='walk'
 if(!tag.hidden){
 let pt=o.position.clone().setY(2.12+Math.sin(clock*3)*.1).project(cam)
 if(Math.abs(pt.x)>.79||pt.y>.61)tag.hidden=true
 tag.style.left=(pt.x+1)*50+'%';tag.style.top=(1-pt.y)*50+'%'
 tag.textContent=swing?'开采中…':'蓝水晶  +'+L.rate
 }
 if(now>until){
 let s=mode==='build'?(sites.length?'拖出地基 · 围住两颗金晶，避开红色 ×':'按住格子拖出地基 · 松手预览'):mode==='home'?(selected===3?'点地面走动':'点空地放置 · 点建筑回收'):enough()?'水晶已集齐 · 点建造规划营地':mine?'正在开采蓝水晶…':puzzle?'点选择矿脉，规划采集路线':'点地面走动 · 点蓝水晶自动采矿'
 if($('note').textContent!==s)$('note').textContent=s
 }
 renderer.render(scene,cam)
}
if(data.building&&!data.won){mode="build";rect=data.draft;draw()}
if(data.won){draw();populate();data.decor.forEach(v=>decorate(...v))}
ui();requestAnimationFrame(render)
})()
