// 第三章「明日簽約處」：新敵人、新首領、會塌的浮台、上升氣流、關卡與流程
'use strict';
Object.assign(FT,{ball:{hp:30,w:20,cy:17,fh:20,cw:18,ch:28,top:44},seal:{hp:46,w:20,cy:24,fh:28,cw:17,ch:42,top:62},snow:{hp:760,w:64,cy:62,fh:62,cw:52,ch:104,top:142,B:1,n:'百年利息「利滾利」'}});
function sprites3(){
  const eyes=(x,m,s,Y)=>{for(const[X,d]of[[-9*s,1],[11*s,-1]]){if(m==='hurt'){x.strokeStyle='#5a1230';x.lineWidth=2.4*s**.6;const r=4.4*s;x.stroke(poly2([[X-r*d,Y-r],[X+r*.7*d,Y],[X-r*d,Y+r]],0));continue}x.fillStyle='#fff';x.strokeStyle=LINE;x.lineWidth=1.5*s**.5;const e=ell(X,Y,5*s,6*s);x.fill(e);x.stroke(e);x.fillStyle='#c02a5c';x.fill(ell(X+1.2*s,Y+.6*s,2.6*s,3.6*s));x.fillStyle='#fff';x.fill(ell(X-.2*s,Y-1.6*s,1.1*s,1.4*s));if(m==='mad'){x.strokeStyle=LINE;x.lineWidth=2.8*s**.6;x.stroke(poly2([[X-5.5*s*d,Y-8.4*s],[X+4.5*s*d,Y-5*s]],0))}}
    x.fillStyle='rgba(255,110,140,.5)';x.fill(ell(-17*s,Y+7*s,3.4*s,2*s));x.fill(ell(19*s,Y+7*s,3*s,2*s));x.strokeStyle=LINE;x.lineWidth=1.8*s**.6;if(m==='hurt')x.stroke(ell(1*s,Y+9*s,2.2*s,2.8*s));else{const p=curve([[-5*s,Y+7*s,1],[1*s,Y+8.4*s],[7*s,Y+7*s,1],[1*s,Y+13*s]]);x.fillStyle='#8a2744';x.fill(p);x.stroke(p);x.fillStyle='#fff';x.fill(poly([[-2.5*s,Y+8*s],[.5*s,Y+8.4*s],[-1*s,Y+11*s]]))}};
  // 帳單揉成的球：球身會滾，臉不轉
  const wad=(x,R,seed)=>{srand(seed);const P=[],n=18;for(let i=0;i<n;i++){const a=i/n*TAU,r=R*(i%2?.975:1.025);P.push([Math.cos(a)*r,Math.sin(a)*r])}shape(x,curve(P),['#fffdf4','#ecd0c4'],{y:[-R,R],lw:2+R*.012,line:'#6a3a54',inner:x=>{for(let i=0;i<R*.34+6;i++){const a=sr()*TAU,q=Math.sqrt(sr())*R*.9,X=Math.cos(a)*q,Y=Math.sin(a)*q,w=9+R*.12,h=7+R*.08;x.save();x.translate(X,Y);x.rotate(sr()*6);x.fillStyle=sr()<.3?'#ffe0e4':sr()<.5?'#fff6dc':'#ffffff';x.strokeStyle='rgba(150,80,110,.45)';x.lineWidth=1.1;const p=poly([[-w,-h],[w,-h*.8],[w*.9,h],[-w*.95,h*.9]]);x.fill(p);x.stroke(p);x.fillStyle=sr()<.4?'rgba(229,68,94,.8)':'rgba(120,80,120,.4)';for(let k=0;k<3;k++)x.fillRect(-w*.7,-h*.55+k*h*.5,w*(1.4-k*.3),1.6);x.restore()}}})};
  SP.ball=part(50,50,25,25,x=>wad(x,20,5));SP.snow=part(150,150,75,75,x=>wad(x,66,9));
  for(const m of['ok','mad','hurt']){SP['bf_'+m]=part(56,40,28,20,x=>eyes(x,m,.86,-3));SP['sf_'+m]=part(150,110,75,55,x=>{eyes(x,m,2.5,-10);})}SP.sf_tag=part(80,34,40,17,x=>{{{x.rotate(.06);shape(x,rr(-34,-9,68,18,4),['#ff7a90','#d8304e'],{y:[-9,9],lw:2.2});x.fillStyle='#fff';x.font='800 13px Cute';x.textAlign='center';x.fillText('最終催告',0,4.6)}}});
  // 印章兵
  for(const m of['ok','mad','hurt'])SP['seal'+m]=part(64,84,32,76,x=>{shape(x,curve([[-10,-26],[-15,-46],[-13,-62],[0,-70],[13,-62],[15,-46],[10,-26]]),['#f0c070','#a86040'],{y:[-70,-26],sh:'rgba(90,20,30,.4)',sd:[4,-4],hi:'rgba(255,250,210,.7)',hd:[3,4],lw:2.2});shape(x,rr(-21,-29,42,20,6),['#7a8cf0','#3e48a8'],{y:[-29,-9],sh:'rgba(14,10,80,.4)',sd:[4,-3],lw:2.2});shape(x,rr(-18,-10,36,10,2),['#ff9a9a','#d8404e'],{y:[-10,0],lw:1.9});x.save();x.translate(0,-48);eyes(x,m,.62,0);x.restore()});
}
// ---------- 行動 ----------
const DB=()=>debt();
Object.assign(AI,{
 // 利息球：滾向你，越滾越大（體力也變多）；打退就往回滾
 ball(f,dt,d){const b=FT.ball.hp*(G.hpk||1);f.z=(f.el?1.3:1)*clamp(.78+.36*f.hp/b,.8,1.75);f.r=(f.r||0)+f.vx*dt/(20*f.z);const was=f.vx;
  if(f.st===0){f.vx*=.9;if(f.tt<=0&&Math.abs(d)<330){f.st=1;f.tt=.45;f.dir=Math.sign(d)||1;AU.sfx('warn')}}
  else if(f.st===1){f.vx=0;f.r-=f.dir*dt*9;if(f.tt<=0){f.st=2;f.tt=2.1;f.vx=f.dir*70;AU.sfx('paper')}}
  else if(f.st===2){if(f.hurt<=0)f.vx+=clamp(f.dir*195-f.vx,-420*dt,420*dt);if(f.max<b*2.6){const q=b*.34*dt;f.hp+=q;f.max=Math.max(f.max,f.hp)}if(Math.random()<.2)fx('glow',f.x-f.dir*12,f.y-3,{vy:-30,l:.3,z:.3,a:.5});if(f.tt<=0){f.st=0;f.tt=rnd(1.1,.5)}}
  ground(f,dt);if(f.st===2&&Math.abs(was)>60&&f.vx===0)f.dir*=-1},
 // 印章兵：跳到你頭上蓋章
 seal(f,dt,d){f.sq=Math.max(0,(f.sq||0)-dt);
  if(f.st===0){f.dir=Math.sign(d)||1;f.vx=0;ground(f,dt);if(f.tt<=0&&Math.abs(d)<300){f.st=1;f.tt=.42;f.sq=.25;AU.sfx('warn')}}
  else if(f.st===1){f.vx=0;if(f.tt<=0){f.st=2;f.vy=-470;f.on=false;f.vx=clamp(d/.98,-260,260);AU.sfx('jump',.8,1.6)}}
  else if(f.st===2){if(f.vy>0)f.vx*=.9;if(ground(f,dt,f.vy>0?1500:900)){f.vx=0;f.sq=.3;shake(.5);AU.sfx('stamp');ring(f.x,f.y,'#ff9a9a',52,.3,6);for(let i=0;i<6;i++)fx('glow',f.x+rnd(24,-24),f.y-3,{vx:rnd(90,-90),l:.35,z:.4,a:.5});if(Math.abs(P.x-f.x)<44&&P.y>f.y-34&&P.on)hurt(1,f.x);if(f.el)for(const s of[-1,1])G.shots.push({k:'wave',foe:1,x:f.x+s*26,y:f.y-12,vx:s*210,vy:0,l:1.1,r:14});f.st=3;f.tt=1.15}}
  else if(f.tt<=0){f.st=0;f.tt=rnd(.8,.3)}else ground(f,dt)},
 // 首領「利滾利」：你欠得越多，它滾得越快；一次還清會讓它頭暈
 snow(f,dt,d){const A=G.arn,half=f.hp<f.max*.5,k=1+.05*DB();f.sq=Math.max(0,(f.sq||0)-dt);f.z=1+.03*DB();f.r=(f.r||0)+(f.vx||0)*dt/66;const L=A[0]+66,R=A[1]-66;
  if(f.st===0){f.dir=Math.sign(d)||1;f.vx=f.dir*26;f.x=clamp(f.x+f.vx*dt,L,R);if(f.tt<=0){f.n=(f.n||0)+1;const m=f.n%4;f.vx=0;if(m===1||m===3){f.st=1;f.tt=.75;f.c=half?2:1;AU.sfx('roar',1.15,.7)}else if(m===2){f.st=6;f.tt=.4;f.c=half?3:2}else{f.st=7;f.tt=.4;f.sq=.3}}}
  else if(f.st===1){f.dir=f.tt>.25?Math.sign(d)||1:f.dir;f.r-=f.dir*dt*11;if(Math.random()<.4)fx('glow',f.x-f.dir*30,f.y-4,{vx:-f.dir*120,vy:-30,l:.4,z:.6,a:.6});if(f.tt<=0){f.st=5;f.vx=f.dir*(half?410:350)*k;AU.sfx('dash')}}
  else if(f.st===5){f.x+=f.vx*dt;if(Math.random()<.5)fx('glow',f.x-f.dir*40,f.y-5,{vy:-50,l:.4,z:.7,a:.6});if(f.x<L||f.x>R){f.x=clamp(f.x,L,R);shake(1.2);AU.sfx('big');ring(f.x,-60,'#ffd9e0',120,.35,9);if(f.c-->0){f.dir*=-1;f.vx=f.dir*Math.abs(f.vx)*.92;f.sq=.2}else dizzy(f,half?1.9:2.5)}}
  else if(f.st===7){f.sq=.2;if(f.tt<=0){f.st=4;f.vy=-650;f.vx=clamp(d/1.15,-330,330);AU.sfx('jump',.6,2)}}
  else if(f.st===4){f.vy+=1130*dt;f.x=clamp(f.x+f.vx*dt,L,R);f.y+=f.vy*dt;if(f.y>=0&&f.vy>0){f.y=0;f.vx=0;f.sq=.35;shake(1.3);AU.sfx('big');ring(f.x,0,'#ffd9e0',130,.35,10);for(const s of[-1,1])G.shots.push({k:'wave',foe:1,x:f.x+s*54,y:-12,vx:s*235,vy:0,l:1.7,r:16});f.st=0;f.tt=half?.7:1.1}}
  else if(f.st===6){f.dir=Math.sign(d)||1;if(f.tt<=0){f.sq=.2;AU.sfx('paper');if(f.c===1&&G.foes.filter(q=>q.t==='ball'&&!q.dead).length<(half?2:1)){const q=mk('ball',clamp(f.x+f.dir*50,A[0]+40,A[1]-40),-90);q.on=false;q.vx=f.dir*120;q.vy=-160;q.hp=q.max=Math.round(q.hp*.6);q.st=0;q.tt=.9;G.foes.push(q)}else for(let i=-1;i<=1;i++)shootAt(f,'page',f.x+f.dir*46,f.y-70,200,{da:i*.26,r:12});f.tt=.6;if(--f.c<=0){f.st=0;f.tt=.8}}}
  else if(f.tt<=0){f.st=0;f.tt=.4}}});
function dizzy(f,t){f.vx=0;f.vy=0;f.y=Math.min(f.y,0);if(f.y<0)f.y=0;f.sq=.35;f.st=3;f.tt=t;num(f.x,f.y-150,'頭暈……','#ffe27a',1.3);for(let i=0;i<2;i++)G.stars.push({x:f.x,y:f.y-90,vx:rnd(160,-160),vy:-300,fly:1,t:0})}
function drawFoe3(x,f){if(f.t==='ball'||f.t==='snow'){const s=f.t==='snow',cy=s?-66:-19,m=f.hurt>0&&!s||f.dead||f.st===3?'hurt':f.st?'mad':'ok';x.translate(f.st===1?Math.sin(G.t*60)*1.5:0,cy);x.save();x.rotate((f.r||0)*(f.dir<0?-1:1));put(x,SP[f.t]);x.restore();if(s&&f.st===3)x.rotate(Math.sin(G.t*5)*.1);put(x,SP[(s?'sf_':'bf_')+m],s?6:3,s?4:1);if(s&&m!=='hurt'){x.translate(6,-44);x.scale(f.dir<0?-1:1,1);put(x,SP.sf_tag)}return true}
  if(f.t==='seal'){if(f.st===2)x.rotate(clamp(f.vy/2600,-.16,.12));put(x,SP['seal'+(f.hurt>0||f.dead?'hurt':f.st&&f.st!==3?'mad':'ok')]);return true}}
// ---------- 會塌的浮台與上升氣流 ----------
function crumble(q,dt){if(q.y0===undefined)return;if(q.gone>0){q.gone-=dt;q.fv+=900*dt;q.fall+=q.fv*dt;q.y=9999;if(q.gone<=0){q.y=q.y0;q.ct=0;q.fall=0;ring(q.x+q.w/2,q.y,'#ffe27a',46,.3,5)}return}q.y=q.y0;if(P.sup===q&&P.on&&G.mode==='play'){if(!q.ct)AU.sfx('paper',.8,.7);q.ct=(q.ct||0)+dt}else if(q.ct>0&&q.ct<.35)q.ct=0;else if(q.ct>0)q.ct+=dt;if(q.ct>.85){q.gone=2.6;q.fall=0;q.fv=60;AU.sfx('rock',1.2,.6);P.sup===q&&(P.on=false)}}
function winds(dt){for(const w of LV.wind||[]){const inx=P.x>w.x&&P.x<w.x+w.w;if(Math.random()<.35)fx('glow',w.x+rnd(w.w),w.y0-rnd(60),{vy:-rnd(420,260),l:.8,z:rnd(.5,.2),a:.5});if(inx&&P.y>w.top&&P.dash<=0&&P.kb<=0){P.vy=Math.max(-330,P.vy-3000*dt);P.jumps=0;if(P.on){P.on=false;P.y-=2}}}}
function drawWind(x){for(const w of LV.wind||[]){const h=w.y0-w.top+40,g=x.createLinearGradient(0,w.y0,0,w.y0-h);g.addColorStop(0,'rgba(255,250,215,.42)');g.addColorStop(1,'rgba(255,250,215,0)');x.fillStyle=g;x.fillRect(w.x,w.y0-h,w.w,h);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.6;for(let i=0;i<5;i++){const u=(G.t*.9+i*.37)%1,X_=w.x+w.w*((i*.23+.1)%1),Y_=w.y0-u*h;x.globalAlpha=Math.sin(u*Math.PI)*.9;x.beginPath();x.moveTo(X_,Y_);x.quadraticCurveTo(X_+7*Math.sin(G.t*4+i),Y_-16,X_,Y_-34);x.stroke()}x.globalAlpha=1}}
// ---------- 關卡 ----------
const cr=(x,y,w=82)=>({cr:1,x0:x,x1:x,y0:y,y1:y,x,y,w,T:9});
LEVELS.push({start:150,end:6200,
 ground:[[-300,700,0,0],[700,820,0,-50],[820,1230,-50,-50],[1660,2080,-50,-50],[2080,2180,-50,0],[2180,2560,0,0],[2850,3250,-150,-150],[3650,4110,-90,-90],[4540,5000,-90,-90],[5000,5140,-90,0],[5140,7000,0,0]],
 plats:[{x:960,y:-126,w:84},{x:1080,y:-184,w:84},{x:1800,y:-128,w:88},{x:2980,y:-226,w:90},{x:4640,y:-168,w:84},{x:5470,y:-80,w:84},{x:5900,y:-80,w:84}],
 dyn:[cr(1270,-76),cr(1392,-108),cr(1514,-76),cr(3290,-170),cr(3412,-196),cr(3530,-140)],
 wind:[{x:2584,w:240,y0:260,top:-240}],
 bridge:{x0:4110,x1:4540,y:-90},
 stars:[...row(300,-34,5),...row(860,-86,5),...row(976,-152,3),...row(1096,-210,3),...row(1290,-110,3),...row(1410,-142,3),...row(1532,-110,3),...row(1720,-86,5),...row(1816,-154,3),...row(2220,-34,6),...row(2640,-120,2,90),...row(2640,-200,2,90),...row(2640,-270,2,90),...row(2900,-186,5),...row(2996,-254,3),...row(3310,-206,3),...row(3430,-230,3),...arc(4130,-150,8,380,50),...row(4656,-196,3),...row(4800,-126,5)],
 hearts:[[2732,-300],[4682,-226]],shards:[[1122,-252],[2704,-338],[3452,-276]],
 foes:[['ball',900],['ball',1130],['crane',1100,-250],['seal',1780],['ball',1960],['ball',2280],['seal',2440],['ball',2960],['seal',3120],['lamp',3180,-250],['ball',4660],['seal',4760],['ball',4880],['crane',4700,-280],['guard',4950]],
 gates:[{t:'thorn',x:2020},{t:'rock',x:4600,y:-90},{t:'bell',x:4325,y:-262}],
 cps:[1680,2200,2870,3670,4560,5150],
 ev:[{x:760,s:'c3b'},{x:3780,s:'c3c'},{x:5190,s:'c3d'},{x:5520,s:'c3e'}],
 tips:[{x:330,t:'欠 1 顆星，大招威力 +20%。欠 4 顆以上再一次還清，會把周圍炸飛'},{x:1180,t:'逾期的浮台踩了會塌，別停下來'},{x:1690,t:'印章兵會跳到你頭上，看到牠起跳就閃開'},{x:2420,t:'跳進上升的風裡，讓它把你托上去'}],
 deco:[{t:'pillar',x:40,b:1,h:130},{t:'lamp',x:180,b:1},{t:'sign',x:260,s:'請抽號'},{t:'shelf',x:400,b:1,h:120},{t:'clock',x:540,b:1},{t:'pillar',x:650,b:1,h:90},{t:'lamp',x:850,b:1},{t:'shelf',x:1010,b:1,h:100},{t:'tree',x:1150,b:1,c:1},{t:'clock',x:1720,b:1},{t:'lamp',x:1880,b:1},{t:'tree',x:1970,b:1,c:0},{t:'pillar',x:2230,b:1,h:100},{t:'books',x:2330},{t:'lamp',x:2480,b:1},{t:'sign',x:2530,s:'往樓上'},{t:'clock',x:2910,b:1},{t:'shelf',x:3060,b:1,h:120},{t:'tree',x:3190,b:1,c:2},{t:'lamp',x:3700,b:1},{t:'shelf',x:3830,b:1,h:130,w:90},{t:'books',x:3910},{t:'clock',x:4030,b:1},{t:'pillar',x:4580,b:1,h:80},{t:'lamp',x:4740,b:1},{t:'tree',x:4860,b:1,c:1},{t:'clock',x:5210,b:1},{t:'sign',x:5310,s:'簽約處'},{t:'pillar',x:5410,b:1,h:130},{t:'tree',x:5600,b:1,c:2,s:1.3},{t:'clock',x:5760,b:1},{t:'pillar',x:5890,b:1,h:110},{t:'lamp',x:6010,b:1},{t:'pillar',x:6130,b:1,h:150},{t:'tree',x:6260,b:1,c:0,s:1.3}]});
// ---------- 流程 ----------
Object.assign(DO,{
 async lordIn(){const h=G.act.hero,x=h.x+204;G.cam.to=[h.x+88,h.y-50,1.5];const l=pose('lord',x+70,-1,'run');l.ex='sad';AU.sfx('step',1,3);await tween(.9,u=>{l.x=x+70-70*u;l.y=T.top(x)});l.pose='idle';for(const k of['hero','mage','archer'])G.act[k].ex='surprised';await wait(.3)},
 async rival3(){const h=G.act.hero,x=h.x-150;const r=pose('rival',x,1,'fall');AU.sfx('swing');await tween(.5,u=>r.y=-240*(1-u)**1.7);dustAt(x,0);AU.sfx('land',.8,2);r.pose='idle';await wait(.2)},
 async sign(){const h=G.act.hero;h.pose='cast';h.ex='joy';G.cam.to=[h.x+30,h.y-46,1.8];AU.sfx('ok');for(let i=0;i<12;i++)after(i*.05,()=>fx('star',h.x+34+i*3,h.y-44+Math.sin(i)*8,{vy:-40,l:.8,z:.6,vr:4}));await wait(.9);AU.sfx('stamp');shake(.4);h.pose=null;h.pose='idle';await wait(.3)},
 async star3(){const h=G.act.hero;G.con=[[0,92],[-48,48],[-60,16],[-40,-6],[-14,0],[0,22],[14,0],[40,-6],[60,16],[48,48],[0,92]];G.cam.to=[h.x+30,h.y-150,1];await wait(.5);AU.sfx('star');G.flash=.7;for(let i=0;i<34;i++)after(i*.05,()=>fx('star',h.x+rnd(230,-190),h.y-rnd(60),{vy:-rnd(440,260),l:1.6,z:rnd(1.2,.6),vr:4}));const l0=BG.lit;await tween(2.4,u=>{G.conA=u;BG.lit=lerp(l0,1,u)});AU.sfx('win');for(const k of['hero','mage','archer','lord'])G.act[k].ex='joy';await wait(1)}});
async function start3(){reset(LEVELS[2],'dawn');G.mode='talk';G.party=['hero','mage','archer'];G.seen={};BG.lit=.12;$('#hud').hidden=true;AU.music('talk');const x=LV.start+90;pose('hero',x,1);pose('mage',x+72,-1);pose('archer',x+136,-1);pose('chibi',x-52,1);G.cam.x=x+30;G.cam.y=-60;look('chibi',1.6);await fade(0,.5);await talk('c3a');P.x=x;P.y=0;G.mode='play';AU.music('field');$('#hud').hidden=false;hud()}
async function boss3(x){pose('hero',x,1);pose('mage',x-66,1);pose('archer',x-128,1);pose('chibi',x-180,1);G.arn=[5380,6100];const f=mk('snow',5900,-460);f.st=9;f.on=true;G.foes=[f];G.cam.to=[5730,-92,1];await wait(.5);await tween(.6,u=>{f.y=-460*(1-u*u);f.r=u*5});f.y=0;f.sq=.4;shake(1.5);AU.sfx('big');AU.sfx('roar');ring(f.x,0,'#ffd9e0',150,.4,10);await wait(.6);await talk('c3e');f.st=0;f.tt=1;bossBar('snow');G.boss=true;G.won=false;G.onWin=ending3;AU.music('boss');back2play(x);toast('欠越多，它滾越快。一次還清 4 顆以上，它會頭暈',4200)}
async function ending3(){await sceneCut();const x=5640;pose('hero',x,1);pose('mage',x+72,-1);pose('archer',x+136,-1);pose('chibi',x-52,1);pose('lord',x+204,-1);G.cam.x=x;G.cam.y=-60;BG.lit=.3;look('chibi',1.7);AU.music('gentle');await fade(0);await talk('c3end');await wait(.3);const first=SV.ch<3;SV.ch=3;SV.dust+=100;save();const r=await card('第三章　完',[`撿回星星 ${G.got} 顆，星星碎片 ${G.shard}/3，得到星塵 100`,first?'還款方式：一個晚上，還一顆星。':'是誰，不想讓星星全部還完？'],['去夜間催收','回標題']);await fade(1);if(r)title();else night()}
