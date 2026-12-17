// Jointed, procedural arena. A single frame loop lives only while this canvas is on screen.
let burst=null
function impact(hit,damage,shielded){
 burst={time:performance.now(),hit,damage,shielded}
 if(audio?.state==='running'){
 const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime
 osc.type='triangle';osc.frequency.setValueAtTime(hit?840:205,t)
 osc.frequency.exponentialRampToValueAtTime(hit?169:55,t+.26)
 vol.gain.setValueAtTime(.12,t);vol.gain.exponentialRampToValueAtTime(.001,t+.29)
 osc.connect(vol).connect(audio.destination);osc.start();osc.stop(t+.3)
 }
}
function scene(){
 const canvas=$('scene'),g=canvas.getContext('2d'),rank=p.stage,form=level(),kind=p.d,gear=p.gear
 burst=null
 function shape(points,paint,edge='#0b1735',width=4){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()
  g.fillStyle=paint;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
 }
 function oval(x,y,w,h,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()
 }
 function grad(a,b,y1,y2){const l=g.createLinearGradient(0,y1,0,y2);l.addColorStop(0,a);l.addColorStop(1,b);return l}
 function limb(x,y,rot,color,len){
  g.save();g.translate(x,y);g.rotate(rot)
  shape([[-19,0],[14,-9],[22,19],[10,len-13],[33,len-10],[38,len],[-17,len],[-22,36]],color)
  oval(0,5,14,14,'#14264a');oval(0,5,7,7,'#63f4ff')
  shape([[14,len-12],[32,len-10],[41,len],[19,len]],'#fff5e0')
  g.restore()
 }
 function dino(time,move,z){
  const wing=kind===2,tri=kind===1,glow=p.combo>=3
  const tint=glow?'#ffb622':['#ed4039','#327bdf','#f0a22c'][kind],metal=grad('#fff','#80a8c6',-28,46)
  const armor=grad(glow?'#fff496':['#ff9565','#7debff','#fff67c'][kind],tint,-74,13)
  const hover=wing?Math.sin(time*4)*11-28:0
  g.save();g.translate(184+move,219+hover+Math.sin(time*3)*3)
  const s=.84+form*.045;g.scale(s,s);g.rotate(z)
  g.save();g.translate(-40,2);g.rotate(.1*Math.sin(time*3))
  shape([[0,-33],[-44,-4],[-124,-32],[-62,17],[0,26]],armor)
  g.restore()
  limb(-26,20,.19,metal,wing?50:76)
  limb(43,14,-.23,metal,tri?86:40)
  shape([[-84,-5],[-50,-55],[25,-52],[71,-27],[56,22],[-4,47],[-62,23]],armor)
  shape([[-62,-5],[-6,13],[53,-2],[43,20],[0,39]],metal)
  if(gear===0||wing||form>=4){
   g.save();g.translate(-16,-32);g.rotate((wing?.35:.08)*Math.cos(time*6))
   shape([[0,8],[-108,-78],[-83,-25],[-89,-14],[-22,22]],metal)
   shape([[-6,4],[-76,-48],[-53,-9]],tint)
   shape([[-45,-13],[-98,-23],[-73,6],[-51,6]],'#60efff')
   g.restore()
  }
  limb(-36,18,.05*Math.cos(time*3),armor,wing?51:84)
  limb(29,10,-.17,armor,tri?89:42)
  g.save();g.translate(52,-46);g.rotate(Math.sin(time*3)*.04)
  if(tri)shape([[14,22],[-49,-6],[-66,-62],[-44,-50],[-38,-86],[-19,-65],[8,-90],[36,-51]],armor)
  else shape([[2,0],[-20,-60],[-49,-83],[13,-66],[29,-35]],'#ffd753')
  shape([[-24,-34],[10,-58],[68,-52],[98,-27],[103,0],[51,13],[12,4],[-19,9]],armor)
  shape([[8,-31],[47,-29],[18,-10],[7,-13]],'#44fbff')
  const snout=wing?146:101
  shape([[28,5],[snout,-11],[snout-13,17],[48,25],[15,14]],wing?'#ffda54':'#102038')
  if(!wing)for(let x=44;x<95;x+=16)shape([[x,5],[x+9,14],[x+13,4]],'white',null)
  shape([[20,14],[snout-12,17],[snout-25,28],[26,28]],metal)
  if(tri||form>=3)shape([[36,-40],[76,-87],[64,-39]],'#fff6d0')
  if(tri)shape([[78,-22],[112,-55],[98,-13]],'#fff6d0')
  g.restore()
  if(gear===2)shape([[37,18],[129,26],[42,53]],metal)
  if(gear===1&&p.shield){g.strokeStyle='#63ecff';g.lineWidth=5;g.beginPath();g.arc(45,0,135,-1,1);g.stroke()}
  oval(-5,-6,23,23,'#132041');oval(-5,-6,15,15,glow?'#fff575':'#36efff');oval(-9,-10,7,6,'white')
  g.restore()
 }
 function enemy(t,move,z){
  const color=['#58d6c9','#ff8a49','#d070ff','#ff477a'][rank],steel=grad(color,'#493192',-58,45)
  g.save();g.translate(663+move,214+Math.sin(t*3.5)*6);g.rotate(z)
  const scale=.78+rank*.09;g.scale(scale,scale)
  for(let i=-1;i<=1;i+=2){
   g.save();g.scale(i,1)
   limb(41,34,-.12,steel,67)
   shape([[22,-32],[74,-103],[83,-45],[117,-70],[100,14],[46,15]],steel)
   g.restore()
  }
  shape([[-85,-43],[0,-65],[85,-43],[53,47],[0,72],[-57,50]],steel)
  shape([[-42,-7],[0,-22],[42,-7],[0,45]],'#231942')
  shape([[-17,-3],[0,-12],[17,-3],[0,26]],'#fff492')
  for(const i of [-1,1]){
   g.save();g.scale(i,1);g.translate(82,-20);g.rotate(-.3+Math.sin(t*3)*.14)
   shape([[-36,4],[-24,-34],[26,-42],[51,0],[36,61],[-17,78]],steel)
   shape([[-31,47],[32,37],[47,75],[6,103],[-36,87]],'#433572')
   g.restore()
  }
  if(rank===3)shape([[-56,-79],[-72,-136],[-25,-107],[0,-153],[21,-108],[62,-142],[50,-76]],'#ffd651')
  shape([[-61,-76],[-23,-102],[42,-95],[62,-65],[37,-19],[-34,-21]],steel)
  shape([[-48,-70],[0,-58],[45,-70],[30,-36],[-30,-36]],'#121c40')
  for(const i of [-1,1])oval(i*22,-53,11,6,'#ffef61')
  g.restore()
 }
 // 每个单元在同一片天空绘制不同的远景。落日和粒子在前景碰撞区之外。
 function horizon(t){
  const theme=units.indexOf(unit),night='#122047',light='#93f8ff',warm='#ffd983'
  const base=theme===0||theme===6
  function beam(x,y,x2,y2,c,w){
   g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.stroke()
  }
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function tower(x,y){
   box(x-13,y,26,304-y,night);box(x-8,y+5,16,8,light)
   for(let i=y+25;i<295;i+=15)box(x-8,i,16,4,'#456794')
  }
  function tree(x,y,s,fruit=false){
   g.save();g.translate(x,y);g.scale(s,s);box(-6,-88,12,93,'#482e52')
   for(let j=-1;j<=1;j++){
    oval(j*22,-80-(j===0?26:0),32,37,'#14647a')
    oval(j*22,-94-(j===0?26:0),27,24,'#30bb99')
    if(fruit)oval(j*23,-99+Math.sin(j*5)*23,9,9,'#ff6551')
   }
   g.restore()
  }
  g.save()
  // Upper and lower terms: port, village, reserve, greenhouse, rainbow, clock,
  // globe, amphitheatre, library, orchard, recycling workshop, market.
  if(base){
   for(const i of [-1,1]){
    tower(420+i*98,164);tower(420+i*70,199)
    beam(420+i*98,164,420+i*70,119,light,3)
   }
   g.save();g.translate(420,146+Math.sin(t)*5);g.rotate(-.23)
   oval(0,0,60,60,theme===6?'#4bc7f2':'#ffbd6a')
   if(theme===6){
    g.beginPath();g.arc(0,0,59,0,Math.PI*2);g.clip()
    for(let j=0;j<8;j++)oval((t*10+49*j)%162-81,Math.sin(j*9)*37,16,22,'#7ef7ae')
   }else{
    oval(-8,-16,46,35,'#ffe89e');oval(0,0,95,6,'#fff5cead')
   }
   g.restore()
  }else if(theme===1){
   for(let i=-2;i<=2;i++){
    const x=420+i*56,y=172+Math.abs(i)*23
    box(x-25,y,50,304-y,'#374785')
    shape([[x-35,y],[x,y-38],[x+35,y]],'#e56b7f',night,2)
    for(let j=0;j<3;j++)box(x-10,y+10+j*31,20,17,warm)
   }
  }else if(theme===2){
   for(let j=0;j<10;j++)tree(42+j*88,293,1+Math.sin(j)*.4)
   for(let j=0;j<4;j++){
    const x=280+(t*21+j*63)%280,y=112+Math.sin(j*4)*32
    for(let i of [-1,1])beam(x,y,x+i*11,y-Math.cos(4*t+j)*7,warm,3)
   }
  }else if(theme===3){
   for(let r of [127,78,28]){
    g.beginPath();g.ellipse(420,287,r,160,0,Math.PI,2*Math.PI);g.fillStyle='#8cffe331';g.fill();g.strokeStyle='#90fceb';g.lineWidth=4;g.stroke()
   }
   tree(420,300,1.1);tree(336,305,.7);tree(507,305,.6)
  }else if(theme===4){
   for(let i=0;i<6;i++){
    g.beginPath();g.arc(420,289,185-12*i,Math.PI,Math.PI*2)
    g.strokeStyle=['#ff6d8f','#ffa248','#fdf77b','#57eaba','#61d1ff','#bc8dff'][i];g.lineWidth=12;g.stroke()
   }
  }else if(theme===5){
   tower(420,135);oval(420,160,72,72,night);oval(420,160,65,65,warm);oval(420,160,59,59,'#253467')
   for(let i=0;i<12;i++)oval(420+51*Math.sin(i*Math.PI/6),160+51*Math.cos(i*Math.PI/6),3,3,warm)
   beam(420,160,398,143,light,7);beam(420,160,420+42*Math.sin(t*.5),160-42*Math.cos(t*.5),warm,4)
  }else if(theme===7){
   for(let i=-1;i<=1;i+=2)shape([[420+i*78,297],[420+i*135,297],[420+i*Math.sin(t)*114-42,80],[420+i*Math.sin(t)*114+42,80]],'#ffe7a33c',null)
   for(let i=0;i<5;i++){
    const x=330+45*i,y=242-((t*22+i*63)%140)
    oval(x,y,10,7,warm);beam(x+8,y,x+8,y-29,warm,5);beam(x+8,y-29,x+20,y-25,warm,6)
   }
  }else if(theme===8){
   for(let j=0;j<11;j++){
    let x=282+j*26,y=121+Math.cos(j*5)*29+36
    box(x,y,24,300-y,['#568ec0','#5b4597','#448b9d'][j%3])
    box(x+3,y+9,18,5,warm);box(x+3,y+19,18,3,light)
   }
  }else if(theme===9){
   for(let i=0;i<7;i++)tree(113+i*102,303,1.5+Math.cos(i)*.43,true)
  }else if(theme===10){
   for(let i=0;i<3;i++){
    g.save();g.translate(363+60*i,178+(i%2)*67);g.rotate(t*(i===1?-.3:.3))
    for(let j=0;j<10;j++){g.rotate(Math.PI/5);box(-8,27,16,20,light)}
    oval(0,0,36,36,light);oval(0,0,24,24,night);oval(0,0,8,8,warm);g.restore()
   }
  }else{
   for(let i=-1;i<=1;i++){
    const x=420+i*102,y=i===0?148:175
    box(x-46,y,92,155,night);box(x-40,y+41,80,49,'#455a86')
    for(let j=0;j<6;j++){const l=x-48+j*16;box(l,y,16,29,j%2?warm:'#e44a72')}
    oval(x,y-21+Math.sin(i+t)*6,15,17,warm)
    box(x-3,y-30+Math.sin(i+t)*6,6,18,'#dd8645')
   }
  }
  g.restore()
 }
 const hue=(units.indexOf(unit)*47+rank*22+214)%360
 const sky=grad('hsl('+hue+' 68% 18%)','hsl('+((hue+335)%360)+' 62% 57%)',0,316)
 let lastFrame=0
 function frame(ms){
 if(!canvas.isConnected)return
 requestAnimationFrame(frame)
 if(document.hidden||ms-lastFrame<30)return
 lastFrame=ms
 const t=ms/1000,u=burst?(ms-burst.time)/1000:2,hit=burst?.hit
 const rush=Math.sin(Math.PI*Math.min(1,u/.48)),back=Math.sin(Math.PI*Math.min(1,Math.max(0,u-.27)/.42))
 g.fillStyle=sky;g.fillRect(0,0,840,380)
 for(let i=0;i<84;i++)oval((i*113+ms*.004)%840,i*29%280,1.5,1.5,'#ffffff9e')
 for(let i=0;i<16;i++){let x=i*65-50;shape([[x-83,319],[x,152+i*47%121],[x+130,319]],i%2?'#274272':'#26355f',null)}
 horizon(t)
 g.fillStyle='#15254a';g.fillRect(0,303,840,80)
 for(let i=0;i<9;i++)shape([[i*105,303],[i*105+2,303],[i*140-138,380],[i*140-140,380]],'#335179',null)
 for(let x of [187,659]){oval(x,319,157,31,'#50cef6');oval(x,316,152,29,'#24375b');oval(x,316,109,16,'#101838')}
 dino(t,hit?rush*65:-back*35,hit?rush*.09:-back*.16)
 enemy(t,hit?back*33:-rush*50,hit?back*.2:-rush*.12)
 if(u>.28&&u<.9){
 let dt=u-.28;for(let i=0;i<32;i++){const v=110+37*(i%5);oval((hit?616:240)+Math.cos(i*4)*v*dt,200+Math.sin(i*4)*v*dt+110*dt*dt,5-6*dt,5-6*dt,i%2?'#fff4ae':hit?'#6dfaff':'#ff83c8')}
 }
 }
 requestAnimationFrame(frame)
}
