const schools=[
 ['小学','一 二 三 四 五 六','英语 数学 语文 科学 道德与法治'],
 ['初中','七 八 九','英语 数学 语文 物理 化学 生物学 历史 地理 道德与法治'],
 ['高中','高一 高二 高三','英语 数学 语文 物理 化学 生物学 历史 地理 思想政治'],
 ['大学','大一 大二 大三 大四','大学英语 高等数学 计算机 经济学 专业课程 职业技能']
]
// 每单元独立词表、场景、台词与可接受的回答。关卡规则共用。
const units=[{
 id:'pep3a01',title:'Unit 1 · Making friends',theme:'交朋友',
 groups:[
 ['初次见面',[['name','🏷️','名字'],['nice','🌟','友好的'],['friend','🤝','朋友']]],
 ['观察伙伴',[['eye','👁️','眼睛'],['ear','👂','耳朵'],['mouth','👄','嘴巴']]],
 ['挥手问好',[['hand','✋','手'],['arm','💪','胳膊'],['smile','😊','微笑']]],
 ['一起行动',[['can','💪','能、可以'],['listen','🎧','听、倾听'],['help','🛟','帮助']]],
 ['分享玩具',[['toy','🧸','玩具'],['share','🎁','分享'],['and','➕','和、与']]],
 ['告别伙伴',[['say','💬','说'],['good','👍','好的'],['goodbye','👋','再见']]]
 ],
 // 每条为目标句、中文任务、可选的对话上句、等义答案。
 scenes:[
 ['星港初见','用英语介绍自己，接通新伙伴的通讯。',[
 ['Hello! I am Sam.','你好！我是萨姆。',null,["Hi, I am Sam."]],
 ['My name is Sam.','我叫萨姆。'],
 ['Nice to meet you!','很高兴认识你！']]],
 ['机甲校准','说出口令，让伙伴校准动作。',[
 ['Wave your hand.','挥一挥手。'],
 ['Point to your ear.','指一指耳朵。'],
 ['Point to your mouth.','指一指嘴巴。']]],
 ['营救小队','队友遇到困难了，说出我们能做的事。',[
 ['We can listen.','我们可以倾听。'],
 ['We can help.','我们可以帮忙。'],
 ['We can share a toy.','我们可以分享一个玩具。']]],
 ['友谊核心','听伙伴说话，再用完整的英语回应。',[
 ['My name is Sam.','扮演萨姆，告诉对方你的名字。','What is your name?',['I am Sam.']],
 ['Nice to meet you too!','说“我也很高兴认识你”。','Nice to meet you!'],
 ['We can share.','回答“我们可以分享”。','What can we do?']]]
 ]
}]
// 用紧凑的词组和任务格式编写课程。句子行依次为目标、情景提示和可选提问。
function addUnit(id,title,theme,lexicon,missions){
 const groups=lexicon.trim().split('\n').map(row=>{
  const [label,...pairs]=row.trim().split(/\s+/)
  return [label,pairs.map(pair=>{const [en,cn]=pair.split(':');return [en.replaceAll('_',' '),'',cn]})]
 })
 const scenes=missions.trim().split('\n').map(row=>{
  const [label,brief,...items]=row.trim().split('|')
  return [label,brief,items.map(line=>line.split('~'))]
 })
 units.push({id:'pep3'+id,title:'Unit '+Number(id.slice(-1))+' · '+title,theme,groups,scenes})
}
addUnit('a02','Different families','不同的家庭',`
家人来电 mum:妈妈 dad:爸爸 family:家庭
长辈相册 grandma:奶奶或姥姥 grandpa:爷爷或姥爷 grandfather:祖父或外祖父 grandmother:祖母或外祖母
身份确认 mother:母亲 father:父亲 me:我
同辈伙伴 sister:姐妹 brother:兄弟 cousin:堂亲或表亲
家族合影 uncle:叔伯或舅舅 aunt:姑姑或姨妈 baby:婴儿
家庭规模 have:有 big:大的 small:小的 some:一些`,`
相册解锁|向飞船介绍家里的成员。|This is my mum.~这是我妈妈。|This is my dad.~这是我爸爸。|This is me.~这是我。
亲人来访|迎接来太空站做客的亲人。|Hello, Grandma!~向奶奶问好。|Hi, Grandpa!~向爷爷打招呼。|This is my cousin.~这是我的表亲。
小队合照|介绍照片里的小伙伴。|I have a sister.~我有一个妹妹。|I have a baby brother.~我有一个小弟弟。|We have a big family.~我们是一个大家庭。
家庭信标|听问题，辨认家庭成员。|She is my mother.~她是我母亲。~Who is she?|He is my uncle.~他是我叔叔。~Who is he?|Yes, I do.~回答有。~Do you have a brother?`)
addUnit('a03','Amazing animals','奇妙的动物',`
宠物来访 pet:宠物 cat:猫 dog:狗
水陆空伙伴 fish:鱼 bird:鸟 rabbit:兔子
动物园通行 like:喜欢 go:去 zoo:动物园 Miss:老师或女士
竹林侦察 fox:狐狸 panda:熊猫 red_panda:小熊猫 cute:可爱的
密林足迹 monkey:猴子 tiger:老虎 lion:狮子 elephant:大象
草原观测 animal:动物 giraffe:长颈鹿 tall:高的 fast:快的`,`
宠物舱|说出你的宠物。|I like cats.~我喜欢猫。|I have a dog.~我有一只狗。|My pet is a rabbit.~我的宠物是一只兔子。
竹林营救|帮助侦察机找到小熊猫。|Look at the panda!~看那只熊猫！|It is a red panda.~它是一只小熊猫。|It is cute.~它很可爱。
草原追踪|描述不同动物的特征。|The giraffe is tall.~长颈鹿很高。|The tiger is fast.~老虎跑得快。|The elephant is big.~大象很大。
动物电台|回应饲养员的提问。|I like birds.~我喜欢鸟。~What animals do you like?|It is a fox.~它是狐狸。~What is it?|Yes, I do.~肯定回答。~Do you like monkeys?`)
addUnit('a04','Plants around us','身边的植物',`
采摘行动 apple:苹果 banana:香蕉 orange:橙子 grape:葡萄
绿色基地 farm:农场 school:学校 garden:花园
生长要素 air:空气 water:水 sun:太阳
植物图鉴 flower:花 grass:草 tree:树 plant:植物
养护任务 need:需要 give:给 new:新的 us:我们 them:它们`,`
果园降落|告诉伙伴你喜欢什么水果。|I like apples.~我喜欢苹果。|I like bananas too.~我也喜欢香蕉。|Look at the grapes!~看那些葡萄！
校园花园|扫描花园里的新生命。|This is our school garden.~这是我们的学校花园。|I see a new tree.~我看见一棵新树。|The flowers are nice.~花儿很好看。
温室补给|给温室提供生长所需的资源。|Plants need air.~植物需要空气。|Plants need water.~植物需要水。|We can water them.~我们能给它们浇水。
森林守护|完成种植员的通讯任务。|I like oranges.~我喜欢橙子。~What fruit do you like?|They need water.~它们需要水。~What do plants need?|Yes, I can.~我能。~Can you plant a tree?`)
addUnit('a05','The colourful world','多彩的世界',`
三原色 red:红色 yellow:黄色 blue:蓝色
调色工厂 orange:橙色 green:绿色 purple:紫色
颜料罐 pink:粉色 brown:棕色 black:黑色 white:白色
彩绘任务 colour:颜色 draw:画 make:制成
海边朋友 bear:熊 duck:鸭子 sea:大海`,`
彩虹入口|找回消失的三种颜色。|I see red.~我看见红色。|The sun is yellow.~太阳是黄色的。|The sea is blue.~大海是蓝色的。
调色实验|用颜料合成新的颜色。|Red and yellow make orange.~红黄调出橙色。|Blue and yellow make green.~蓝黄调出绿色。|Red and blue make purple.~红蓝调出紫色。
动物画室|给画里的动物上色。|I can draw a bear.~我能画一只熊。|The bear is brown.~熊是棕色的。|The duck is white.~鸭子是白色的。
棱镜修复|按颜色问答点亮棱镜。|It is pink.~它是粉色的。~What colour is it?|I like green.~我喜欢绿色。~What colour do you like?|It is black and white.~它是黑白相间的。~What colour is the panda?`)
addUnit('a06','Useful numbers','有用的数字',`
倒数发射 one:一 two:二 three:三
仓库清点 four:四 five:五 six:六
坐标解锁 seven:七 eight:八 nine:九 ten:十
时间信标 old:年纪大的 year:年 o'clock:整点
生日派对 cut:切 eat:吃 cake:蛋糕`,`
数字起飞|数出发射台上的物品。|I see two birds.~我看见两只鸟。|I have three apples.~我有三个苹果。|I see four ducks.~我看见四只鸭子。
星际时钟|报出整数时间。|It is five o'clock.~五点整。|It is six o'clock.~六点整。|It is seven o'clock.~七点整。
生日聚会|给寿星送上祝福。|Happy birthday!~生日快乐！|I am nine years old.~我九岁了。|We can cut the cake.~我们可以切蛋糕了。
数字密码|听问题报出数字。|I am eight years old.~我八岁了。~How old are you?|I see ten cats.~我看见十只猫。~How many cats do you see?|I have one cake.~我有一个蛋糕。~How many cakes do you have?`)
addUnit('b01','Meeting new people','认识新朋友',`
新生报到 teacher:老师 student:学生 classmate:同班同学
访客登记 where:在哪里 from:来自 about:关于或大约 today:今天
排队礼仪 after:在后面 who:谁 neighbour:邻居
校园伙伴 girl:女孩 boy:男孩 he:他 she:她
介绍来宾 woman:成年女子 man:成年男子 Mr:先生
交流频道 English:英语 very:非常 China:中国
远方来客 UK:英国 Canada:加拿大 USA:美国`,`
新生接驳|向同学打招呼。|I am a new student.~我是一名新生。|This is my teacher.~这是我的老师。|She is my classmate.~她是我的同班同学。
国际航站|介绍朋友来自哪里。|I am from China.~我来自中国。|He is from Canada.~他来自加拿大。|Where are you from?~你来自哪里？
礼貌通道|引导客人进入学校。|Good morning!~早上好！|After you, please.~请您先走。|Thank you very much!~非常感谢！
迎新舞台|根据提示介绍身边的人。|I am from China.~回答来自中国。~Where are you from?|She is my teacher.~她是我的老师。~Who is she?|He is my neighbour.~他是我的邻居。~Who is he?`)
addUnit('b02','Expressing yourself','表达自己',`
外形扫描 long:长的 short:短的 tail:尾巴
模型拼装 has:有（第三人称单数） body:身体 leg:腿 face:脸
观察动作 fat:胖的 thin:瘦的 slow:慢的 right:正确的
礼物工坊 gift:礼物 picture:图画 card:贺卡
心意传达 love:爱 her:她或她的 much:许多
表演舞台 sing:唱歌 dance:跳舞 song:歌曲
节目编排 talk:说话 all:全部 so:这么 or:或者`,`
尾巴探测|根据外形找到走失的动物。|It has a long tail.~它有一条长尾巴。|It has short legs.~它的腿短。|It has a small face.~它有一张小脸。
礼物工坊|制作送给朋友的礼物。|I can draw a picture.~我会画画。|This card is for her.~这张贺卡是给她的。|I love this gift.~我喜欢这份礼物。
才艺放送|与朋友一起登台。|I can sing a song.~我能唱一首歌。|We can dance.~我们会跳舞。|We are all friends.~我们都是朋友。
心意传声|听问题，介绍本领和礼物。|I can dance.~我会跳舞。~What can you do?|Yes, I can.~肯定回答。~Can you sing?|It is a card.~它是一张贺卡。~What is your gift?`)
addUnit('b03','Learning better','学会学习',`
文具仓库 pen:钢笔 pencil:铅笔 ruler:直尺
整理书包 eraser:橡皮 book:书 bag:包
材料检索 paper:纸 these:这些 find:找到
感官实验 see:看见 hear:听见 touch:触摸
味觉嗅觉 smell:闻 taste:尝 nose:鼻子 tongue:舌头
学习空间 class:课或班级 in_class:在课堂上 learn:学习 computer:电脑`,`
文具补给|收好学习工具。|I have a pencil.~我有一支铅笔。|Here is my ruler.~这是我的尺子。|I need an eraser.~我需要一块橡皮。
失物招领|帮助找回学习用品。|These are my books.~这些是我的书。|My pen is in my bag.~钢笔在我的包里。|I can find the paper.~我能找到纸。
感官雷达|告诉雷达身体各部位的功能。|I see with my eyes.~我用眼睛看。|I hear with my ears.~我用耳朵听。|I smell with my nose.~我用鼻子闻。
课堂通讯|回答课堂问题。|I need a ruler.~我需要一把尺子。~What do you need?|I can see a computer.~我能看见一台电脑。~What can you see?|I taste with my tongue.~我用舌头尝。~How do you taste?`)
addUnit('b04','Healthy food','健康饮食',`
早餐准备 bread:面包 egg:鸡蛋 milk:牛奶
开饭时间 breakfast:早餐 time:时间 juice:果汁
主食餐台 noodle:面条 rice:米饭 meat:肉
餐盘搭配 vegetable:蔬菜 plate:盘子 soup:汤
缤纷果园 fruit:水果 colourful:多彩的 healthy:健康的
甜点橱窗 candy:糖果 yummy:美味的`,`
早餐列车|为航程准备早餐。|It is time for breakfast.~该吃早饭了。|I like bread and milk.~我喜欢面包和牛奶。|I have an egg.~我有一个鸡蛋。
午餐配送|告诉厨房你想吃什么。|I like rice.~我喜欢米饭。|I want some soup.~我想要一些汤。|Can I have some noodles?~可以给我一些面条吗？
彩色餐盘|描述你的餐盘。|My plate is colourful.~我的餐盘五颜六色。|I like vegetables.~我喜欢蔬菜。|The fruit is yummy.~水果真好吃。
餐厅对话|听服务员的提问并点餐。|I like eggs.~我喜欢鸡蛋。~What do you like?|Milk, please.~请给我牛奶。~Milk or juice?|Yes, please.~想要，谢谢。~Would you like some rice?`)
addUnit('b05','Old toys','旧玩具',`
旧物仓库 ball:球 doll:玩偶 car:小汽车
发现宝藏 boat:小船 cool:酷的 cap:帽子
收纳工具 shelf:架子 box:盒子 map:地图
方位指令 in:在里面 on:在上面 under:在下面
整理基地 at:在某处 home:家 keep:保留 still:仍然 put:放`,`
玩具寻宝|清点旧玩具。|I have an old boat.~我有一条旧玩具船。|This is my doll.~这是我的玩偶。|My car is cool.~我的小汽车很酷。
定位信号|报告玩具的位置。|The ball is in the box.~球在盒子里。|The doll is on the shelf.~玩偶在架子上。|The cap is under the map.~帽子在地图下面。
旧物新生|让旧盒子再派用场。|I still use this box.~我还在用这个盒子。|I can keep my toys here.~我可以把玩具放在这儿。|Put the car in the box.~把小汽车放进盒子里。
仓库调度|回答仓库管理员的问题。|It is on the shelf.~在架子上。~Where is the boat?|It is in the box.~在盒子里。~Where is the ball?|Yes, I do.~回答有。~Do you have an old toy?`)
addUnit('b06','Numbers in life','生活中的数字',`
货架编号 eleven:十一 twelve:十二 thirteen:十三
仓库编号 fourteen:十四 fifteen:十五 sixteen:十六
列车编号 seventeen:十七 eighteen:十八 nineteen:十九
小小商店 twenty:二十 pay:付钱 back:回去或退回 piggy_bank:存钱罐`,`
轨道计数|清点仓库里的玩具。|I see eleven cars.~我看见十一辆车。|We have twelve balls.~我们有十二个球。|I see thirteen dolls.~我看见十三个玩偶。
集市寻价|听清商品价格。|It is fourteen yuan.~十四元。|The boat is fifteen yuan.~小船十五元。|The bag is sixteen yuan.~书包十六元。
零钱计划|计算购物前后的钱数。|I have twenty yuan.~我有二十元。|I pay seventeen yuan.~我付十七元。|I get three yuan back.~我拿回三元零钱。
星际结账|听问题，报出数量和价格。|I have eighteen books.~我有十八本书。~How many books do you have?|It is nineteen yuan.~十九元。~How much is the toy?|I have twenty yuan.~我有二十元。~How much money do you have?`)

units.forEach((u,i)=>{
 u.scoreId=i===0?'english':'english-'+u.id
 u.term=i<6?'上册':'下册'
 u.number=i%6+1
 u.label=u.term+' · '+u.title
 u.words=u.groups.flatMap(g=>g[1])
 u.icon=Array.from('🤝🏠🐼🌱🌈🎂🌏🎁📚🍎🧸🚀')[i]
})
const unit=units.find(u=>u.id===location.hash.slice(1))||units[0],words=unit.words
const lessons=[{id:'math',gameId:'island-3-math',stage:0,grade:2,subject:'数学',title:'浮空岛 · 星兽营地',href:'island.html',label:'3D 建造试玩'}, {id:'english',gameId:'dino-3-en',stage:0,grade:2,subject:'英语',title:'机甲恐龙 · 觉醒',
 edition:'人教 PEP 三年级起点',term:'上下册',unit:'12 个单元',skill:'144 个句子任务',
 items:units,href:'battle.html',label:'实时跟读'}]
