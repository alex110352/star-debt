// 角色：三頭身紙娃娃骨架。頭的原點在臉中央，身體原點在髖部。
'use strict';
const SK=['#fff0e2','#ffdcc6'],SKS='rgba(236,140,128,.42)',GOLD=['#ffe9a3','#f2b84b'],GOLDS='rgba(190,96,50,.45)';
// ---------- 臉 ----------
function eye(x,X,Y,w,h,ir,{lid=0,small=0,star,far}={}){const L='#3b1a3d';x.save();const W=ell(X,Y,w/2,h/2);x.save();x.clip(W);if(lid){const r=new Path2D();r.rect(X-w,Y-h/2+h*lid,w*2,h*2);x.clip(r)}x.fillStyle='#fff';x.fill(W);x.fillStyle='rgba(150,120,190,.35)';x.fillRect(X-w,Y-h,w*2,h*.72);
  const k=small?.58:1,iw=w*.43*k,ih=h*.47*k,iy=Y+(small?0:h*.03),ix=X+(far?.2:.5);x.fillStyle=grad(x,ir,iy-ih,iy+ih);x.fill(ell(ix,iy,iw,ih));x.fillStyle='rgba(40,10,50,.55)';x.fill(ell(ix,iy-ih*.12,iw*.5,ih*.52));x.fillStyle='rgba(255,255,255,.38)';x.fill(ell(ix,iy+ih*.62,iw*.62,ih*.26));
  if(star){x.fillStyle='#fffbe0';x.fill(starP(ix,iy+ih*.05,iw*.62,.45))}x.fillStyle='#fff';x.fill(ell(ix-iw*.34,iy-ih*.42,iw*.42,ih*.3,-.4));x.fill(ell(ix+iw*.42,iy+ih*.36,iw*.2,ih*.14));x.restore();
  const ty=Y-h/2+h*lid;x.strokeStyle=L;x.lineCap='round';x.lineWidth=2.7;if(lid){x.stroke(curve([[X-w*.56,ty+1.6],[X,ty-.4],[X+w*.56,ty+1]],true))}else x.stroke(curve([[X-w*.55,Y-h*.16],[X-w*.36,Y-h*.43],[X+w*.05,Y-h*.54],[X+w*.42,Y-h*.38],[X+w*.55,Y-h*.14]],true));
  x.lineWidth=1.7;const s=far?1:-1;x.stroke(curve([[X+s*w*.5,ty+h*.2-(lid?1.5:0)],[X+s*(w*.5+3),ty+h*.08-(lid?1.5:0)]],true));x.lineWidth=.9;x.globalAlpha=.28;x.stroke(curve([[X-w*.28,Y+h*.5],[X+w*.05,Y+h*.54],[X+w*.32,Y+h*.47]],true));x.restore()}
const arcEye=(x,X,Y,w,up)=>{x.strokeStyle='#3b1a3d';x.lineWidth=2.6;x.stroke(curve([[X-w*.5,Y+(up?2.5:-1.5)],[X,Y+(up?-3:3)],[X+w*.5,Y+(up?2.5:-1.5)]],true))};
const crossEye=(x,X,Y,w,s)=>{x.strokeStyle='#3b1a3d';x.lineWidth=2.5;x.stroke(poly([[X-s*w*.42,Y-4],[X+s*w*.36,Y],[X-s*w*.42,Y+4],[X+s*w*.36,Y]]))};
const EX=['normal','joy','fun','angry','surprised','sad','sleep','hurt','blink'];
function faces(o){const F={};const E=[[-4,5,12,16.5],[17.5,5,9.6,15.5]];F.skin=part(70,70,34,36,x=>{
  const f=curve([[-25,-6],[-24.5,7],[-18,18],[-6,24.5],[5,27],[16,22.5],[24,12.5],[26.5,1],[25.5,-12],[14,-28],[-14,-28]]);shape(x,f,SK,{y:[-20,26],sh:SKS,sd:[2.6,-3.4],lw:2});
  x.save();x.clip(f);x.fillStyle='rgba(214,110,110,.28)';x.fill(curve([[-28,-30],[-27,-4],[-14,-5],[-4,-9],[8,-5],[20,-9],[30,-4],[30,-30]]));x.restore();});
 for(const e of EX)for(const m of[0,1])F[e+m]=part(70,70,34,36,x=>{
  x.fillStyle='rgba(255,110,120,.36)';x.fill(ell(-12.5,14.5,5.2,3));x.fill(ell(21.5,14,3.4,2.7));x.strokeStyle='rgba(235,90,105,.6)';x.lineWidth=.9;for(const q of[-14.5,-12,-9.5])x.stroke(poly([[q,13.6],[q-1,15.8]]));
  const ir=o.iris,n=o.iris2||ir;if(e==='joy')E.forEach(q=>arcEye(x,q[0],q[1]+1,q[2],1));else if(e==='blink'||e==='sleep')E.forEach(q=>arcEye(x,q[0],q[1]+3,q[2],0));else if(e==='hurt')E.forEach((q,i)=>crossEye(x,q[0],q[1]+1,q[2],i?-1:1));
  else E.forEach((q,i)=>eye(x,...q,i?n:ir,{far:i,lid:e==='fun'?.32:e==='angry'?.16:e==='sad'?.12:o.lid||0,small:e==='surprised',star:o.star&&i}));
  const by=-8.5,B=(a,b)=>{x.strokeStyle=o.brow;x.lineWidth=2.1;x.stroke(curve(a,true));x.stroke(curve(b,true))};if(e==='angry')B([[-10,by-1],[-3,by+2.2],[1.5,by+4]],[[12.5,by+4],[17,by+2],[22,by-1]]);else if(e==='sad')B([[-10,by+2],[-4,by-1],[1,by-3]],[[13,by-3],[17,by-1],[22,by+2]]);else if(e==='surprised')B([[-10,by-3],[-4,by-6],[2,by-4]],[[13,by-4],[18,by-6],[22,by-3]]);else if(e==='fun')B([[-10,by+1],[-4,by-.5],[2,by+1]],[[13,by-3],[18,by-5.5],[22,by-3.5]]);else B([[-10,by],[-4,by-2.5],[2,by-1.2]],[[13,by-1.2],[18,by-2.5],[22,by]]);
  x.strokeStyle=LINE;x.lineWidth=1.6;const mx=8,my=17.2,O=(P,tongue=1)=>{const p=curve(P);x.fillStyle='#8a2744';x.fill(p);x.save();x.clip(p);if(tongue){x.fillStyle='#ff8a90';x.fill(ell(mx+.5,my+5.6,4,2.8))}x.restore();x.stroke(p)};
  if(m){if(e==='sad'||e==='hurt')O([[mx-4,my+4,1],[mx,my-.5],[mx+4,my+4,1],[mx,my+5]],0);else if(e==='surprised')O([[mx,my-2],[mx+3,my+1.5],[mx,my+5.5],[mx-3,my+1.5]],0);else O([[mx-5,my-.8,1],[mx,my+.2],[mx+5,my-.8,1],[mx+3,my+4.6],[mx-3,my+4.6]])}
  else if(e==='surprised')x.stroke(ell(mx,my+1.5,1.9,2.4));else if(e==='sad'||e==='hurt')x.stroke(curve([[mx-3.6,my+2.4],[mx-1.6,my+.4],[mx+1,my+1.8],[mx+3.6,my+.4]],true));else if(e==='angry')x.stroke(curve([[mx-3.4,my+2],[mx,my+.2],[mx+3.4,my+1.8]],true));else if(e==='joy')O([[mx-4.6,my-.6,1],[mx,my+.4],[mx+4.6,my-.6,1],[mx,my+4.4]]);else x.stroke(curve([[mx-3.8,my],[mx,my+2],[mx+3.8,my-.2]],true));
  if(o.fang&&e!=='sad'&&e!=='surprised'){x.fillStyle='#fff';x.lineWidth=.8;const p=poly([[mx+1.6,my+.9],[mx+4.2,my+.4],[mx+3.2,my+3.4]]);x.fill(p);x.stroke(p)}
  if(e==='sad'||e==='surprised'){x.fillStyle='rgba(140,205,255,.9)';x.lineWidth=.9;const d=curve([[-20,-3,1],[-17,3],[-20,6],[-23,3]]);x.fill(d);x.stroke(d)}
 });return F}
// 髮絲光澤帶
const gloss=(x,Y,c,w=30)=>{x.fillStyle=c;const P=[];for(let i=0;i<=12;i++){const u=i/12*2-1;P.push([u*w,Y+u*u*9-(i%2?3.4:0)])}for(let i=12;i>=0;i--){const u=i/12*2-1;P.push([u*w,Y+u*u*9+4.4+(i%2?2.6:0)])}x.fill(curve(P))};
const CH={};
// ---------- 萊恩：睡過頭的勇者 ----------
CH.hero=()=>{const H=['#fff0b8','#eebf6c'],HS='rgba(196,112,60,.45)',NV=['#4a6fd8','#2f3f9e'],NS='rgba(28,22,96,.45)';const hair={lw:2.1,line:'#7a3f2a',y:[-40,14]};
 return{faces:faces({iris:['#1d3f9c','#3f8bf0','#a7ecff'],brow:'#a8642c'}),
 back:part(96,84,48,46,x=>shape(x,curve([[-33,-8],[-37,6],[-34,17],[-38,24,1],[-27,22],[-20,24],[-14,16],[10,16],[20,8],[30,-6],[24,-32],[-10,-40],[-28,-28]]),['#dca055','#b06e3c'],hair)),
 front:part(104,96,52,58,x=>{const p=curve([[-32,14,1],[-27,6],[-25,-3],[-20,5,1],[-14,-5],[-7,-10],[-4,1,1],[4,-7],[8,-11],[13,0,1],[18,-6],[21,-10],[25,9,1],[30,2],[32,-12],[30,-27],[20,-37],[6,-42],[-10,-41],[-25,-34],[-34,-21],[-37,-8],[-42,-2,1],[-36,2],[-37,12,1]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>{gloss(x,-29,'rgba(255,252,220,.75)');}});for(const l of[[[-20,-30],[-17,-16],[-14,-8]],[[2,-34],[3,-20],[0,-8]],[[17,-32],[17,-18],[15,-8]]])ink(x,l,1,'rgba(150,80,40,.5)');shape(x,curve([[-3,-40],[-7,-49],[-18,-51,1],[-9,-56],[-1,-51],[2,-41]]),H,{...hair,y:[-60,-38]});
   // 睡覺眼罩推到頭上
   x.save();x.translate(4,-33);x.rotate(-.1);x.strokeStyle=LINE;x.lineWidth=4.6;x.stroke(curve([[-37,6],[-20,1],[0,-1],[18,1],[27,5]],true));x.strokeStyle='#7b62d6';x.lineWidth=2.4;x.stroke(curve([[-37,6],[-20,1],[0,-1],[18,1],[27,5]],true));shape(x,curve([[-15,-6],[-2,-8.5],[3,-6],[8,-8.5],[21,-5],[22,4],[13,8],[4,4],[-7,8],[-16,3]]),['#a48bf2','#6f56cc'],{y:[-8,8],sh:'rgba(50,20,110,.35)',sd:[0,-3],lw:1.9});x.strokeStyle='#fff6c8';x.lineWidth=1.7;x.stroke(curve([[-10,-1],[-5,2],[0,-1]],true));x.stroke(curve([[7,-1],[12,2],[17,-1]],true));x.restore()}),
 torso:part(50,50,25,34,x=>{shape(x,curve([[-11,-25],[11,-25],[13,-12],[16,5,1],[6,8],[-6,8],[-16,5,1],[-13,-12]]),NV,{y:[-25,8],sh:NS,sd:[2,-3]});x.fillStyle='#fff7ea';x.strokeStyle=LINE;x.lineWidth=1.5;let p=curve([[-8,-26,1],[3,-15,1],[11,-26,1],[3,-23]]);x.fill(p);x.stroke(p);shape(x,poly([[1,-19],[6,-19],[7,-8],[3.5,-4],[0,-8]]),['#ffd66b','#f09a3c'],{y:[-19,-4],lw:1.4});shape(x,rr(-14,-5,28,5.4,2),['#9a5a36','#6e3a2a'],{y:[-5,0],lw:1.5});shape(x,starP(4,-2.2,4.4,.55),GOLD,{y:[-6,2],lw:1.3});x.strokeStyle='#f5c765';x.lineWidth=1.7;x.stroke(curve([[-14.4,4],[-6,6.6],[6,6.6],[14.4,4]],true))}),
 weapon:part(24,66,12,54,x=>{shape(x,poly([[-3.6,-5],[-4,-42],[0,-50],[4,-42],[3.6,-5]]),['#ffffff','#a9d4ff'],{y:[-50,0],sh:'rgba(80,110,220,.45)',sd:[3.6,0],lw:1.9});x.strokeStyle='rgba(120,160,230,.8)';x.lineWidth=1;x.stroke(poly([[0,-8],[0,-42]]));shape(x,curve([[-9,-6,1],[0,-3.5],[9,-6,1],[7,-1],[0,1],[-7,-1]]),GOLD,{y:[-6,2],sh:GOLDS,sd:[0,-2],lw:1.7});shape(x,rr(-2,0,4,8,1.6),['#7a5ad0','#4e3796'],{y:[0,8],lw:1.6});shape(x,starP(0,-3,3.4,.5),['#bff4ff','#5fb8ff'],{lw:1.1,y:[-6,0]})}),
 
 limb:{au:['#4560c8',9.6,NS],al:['#a8643c',9.4,'rgba(70,20,30,.4)'],cuff:'#f5c765',hand:'#c27c4a',lu:['#37458a',10.6,'rgba(12,12,60,.4)'],ll:['#9c5a36',10.4,'rgba(60,16,26,.4)'],lc:'#e9b45a',foot:['#a96238','#7a3f28']},
 cape:{c:['#6a4fc8','#3a2a8c'],trim:'#f5c765',ax:-5,ay:-22,w0:6,w:14,len:44,star:1}}};
// ---------- 緋夜：催收官，拿著巨大的筆 ----------
CH.mage=()=>{const H=['#f2486a','#b81f52'],HS='rgba(96,8,60,.45)',PU=['#6d42b0','#43256f'],PS='rgba(30,8,60,.45)',hair={lw:2.1,line:'#5b1236',y:[-34,24]};
 return{faces:faces({iris:['#6a1f86','#d0408e','#ffb0c0'],brow:'#8c1f45',fang:1,lid:.1}),
 back:part(96,96,48,44,x=>shape(x,curve([[-30,-14],[-34,10],[-37,34,1],[-27,30],[-22,38,1],[-14,27],[8,24],[22,30,1],[27,12],[27,-12],[10,-34],[-16,-34]]),['#c22a58','#7d1444'],{...hair})),
 front:part(100,108,50,66,x=>{const p=curve([[-31,24,1],[-25,18],[-23,6],[-20,-4],[-13,1,1],[-9,-5],[-2,1.5,1],[4,-5],[10,1,1],[15,-5],[20,2,1],[22,8],[24,19,1],[30,8],[31,-10],[24,-30],[0,-38],[-24,-30],[-33,-8],[-35,12]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>gloss(x,-17,'rgba(255,190,200,.75)')});ink(x,[[-28,-6],[-29,8],[-28,19]],1,'rgba(110,10,50,.5)');ink(x,[[2,-20],[1,-10],[-1,-3]],1,'rgba(110,10,50,.4)');
   // 魔女帽
   x.save();x.rotate(-.06);shape(x,curve([[-19,-24],[-15,-38],[-21,-53],[-33,-60,1],[-16,-64],[2,-56],[13,-40],[20,-24]]).constructor?curve([[-21,-22],[-15,-36],[-20,-45],[-32,-46,1],[-18,-57],[2,-52],[14,-38],[22,-22]]):0,PU,{y:[-56,-20],sh:PS,sd:[3,-4],lw:2.1});
   shape(x,curve([[-46,-17],[-24,-25],[2,-27],[28,-25],[47,-20],[30,-13],[2,-16],[-26,-11]]),PU,{y:[-27,-11],sh:PS,sd:[0,-4],lw:2.1});x.strokeStyle='#f5c765';x.lineWidth=1.8;x.stroke(curve([[-43,-16.5],[-25,-13],[2,-18],[29,-15],[44,-19]],true));
   shape(x,curve([[-21,-25],[2,-30],[22,-25],[21,-31],[2,-36],[-18,-31]]),['#f2486a','#b81f52'],{y:[-36,-25],lw:1.6});shape(x,starP(12,-30,7,.52,.15),GOLD,{y:[-37,-23],sh:GOLDS,sd:[1,-2],lw:1.6});x.restore()}),
 torso:part(60,54,30,32,x=>{shape(x,curve([[-8,-16],[9,-16],[12,-4],[22,12,1],[12,14],[6,11.5],[0,15],[-7,11.5],[-14,14],[-22,11,1],[-11,-4]]),PU,{y:[-16,14],sh:PS,sd:[2,-4]});x.strokeStyle='#f5c765';x.lineWidth=1.8;x.stroke(curve([[-20,9.6],[-14,11.6],[-7,9],[0,12.4],[6,9],[12,11.6],[20,9.8]],true));shape(x,curve([[-8,-26],[9,-26],[11,-17],[1,-14],[-10,-17]]),SK,{y:[-26,-14],lw:1.6});shape(x,curve([[-12,-19],[1,-15.4],[13,-19],[12,-13],[1,-10],[-11,-13]]),['#fff3f6','#f3c7dc'],{y:[-19,-10],lw:1.5});shape(x,rr(-6,-27,13,4,2),['#5a2c8a','#3c1c60'],{y:[-27,-23],lw:1.3});shape(x,starP(2,-24,3.1,.5),GOLD,{y:[-27,-21],lw:1});shape(x,rr(-10,-5.5,21,4.4,2),['#f2486a','#b81f52'],{y:[-5,0],lw:1.4})}),
 // 鋼筆法杖
 weapon:part(30,92,15,62,x=>{shape(x,rr(-2.6,-34,5.2,60,2.4),['#6a4a9c','#2f1c54'],{y:[-34,26],sh:'rgba(20,6,50,.4)',sd:[2,0],lw:1.8});for(const q of[-30,-4,20])shape(x,rr(-3.6,q,7.2,4,1.6),GOLD,{y:[q,q+4],lw:1.3});shape(x,curve([[-7,-34],[7,-34],[6,-46],[0,-59,1],[-6,-46]]),GOLD,{y:[-59,-34],sh:GOLDS,sd:[3,-2],lw:1.8});x.strokeStyle=LINE;x.lineWidth=1.3;x.stroke(poly([[0,-57],[0,-45]]));x.fillStyle='#ff5a86';x.fill(ell(0,-43,2.6,2.8));x.stroke(ell(0,-43,2.6,2.8))}),
 
 limb:{au:['#ffe4d2',7,SKS],al:['#5f389c',8,PS],flare:7.5,cuff:'#f5c765',hand:'#ffe9da',lu:['#472861',8.6,'rgba(16,4,40,.45)'],ll:['#3f2358',8.2,'rgba(16,4,40,.45)'],foot:['#8a3064','#521a42']},
 cape:{c:['#d8325f','#7d1444'],line:'#5b1236',ax:-9,ay:-44,w0:12,w:9,len:50,hair:1}}};
// ---------- 露米：星之精靈 ----------
CH.archer=()=>{const H=['#f1fbff','#a9cdf0'],HS='rgba(96,110,200,.42)',GR=['#4fca92','#218a72'],GS='rgba(6,60,80,.42)',hair={lw:2.1,line:'#4d4a86',y:[-36,20]};
 return{faces:faces({iris:['#8a6a10','#eec53a','#fff3a0'],iris2:['#1e5cae','#46b4f4','#c8f8ff'],brow:'#7f93c4',star:1}),
 back:part(104,84,56,44,x=>{shape(x,curve([[-24,2],[-34,-3],[-51,-13,1],[-42,3],[-27,12]]),SK,{y:[-10,12],lw:1.9});x.fillStyle='rgba(240,130,130,.5)';x.fill(curve([[-28,4],[-36,0],[-45,-7,1],[-38,4]]));shape(x,curve([[-30,-10],[-33,8],[-30,20,1],[-20,14],[8,16],[24,12],[28,-8],[14,-34],[-14,-34]]),['#94b4e2','#6f86c4'],hair)}),
 front:part(100,92,50,54,x=>{const p=curve([[-32,17,1],[-26,8],[-22,-3],[-18,4,1],[-11,-6],[-6,2,1],[2,-8],[7,1,1],[13,-7],[18,3,1],[22,-4],[26,12,1],[31,-4],[29,-24],[14,-38],[-8,-39],[-26,-29],[-34,-10],[-36,6]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>gloss(x,-23,'rgba(255,255,255,.95)')});for(const l of[[[-18,-24],[-17,-12],[-15,-3]],[[8,-26],[8,-14],[6,-5]]])ink(x,l,1,'rgba(80,90,170,.4)');
   // 頭上的葉子和星星髮飾
   shape(x,curve([[-6,-37],[-13,-52,1],[-1,-47],[2,-38]]),['#7be0a4','#2f9a78'],{y:[-52,-36],lw:1.7});shape(x,curve([[2,-38],[7,-54,1],[13,-45],[9,-37]]),['#7be0a4','#2f9a78'],{y:[-54,-36],lw:1.7});shape(x,starP(-21,-20,7.4,.52,-.2),GOLD,{y:[-27,-13],sh:GOLDS,sd:[1,-2],lw:1.6})}),
 torso:part(56,50,28,32,x=>{shape(x,curve([[-9,-22],[10,-22],[12,-6],[19,9,1],[8,7],[2,12,1],[-5,7],[-18,9,1],[-11,-6]]),GR,{y:[-22,10],sh:GS,sd:[2,-4]});x.strokeStyle='#fff0a8';x.lineWidth=1.6;x.stroke(curve([[-15.6,6.4],[-5,4.8],[2,9,1],[8,4.8],[16.6,6.4]],true));shape(x,curve([[-13,-25],[1,-28],[14,-25],[15,-15],[2,-12],[-14,-15]]),['#fdfcf0','#d5eadc'],{y:[-28,-12],sh:'rgba(80,140,150,.35)',sd:[1,-3],lw:1.8});shape(x,starP(3,-19,4.6,.5),['#ffe98a','#f6b93e'],{y:[-24,-14],lw:1.3});shape(x,rr(-10,-6,21,4.2,2),['#a9693c','#7c4630'],{y:[-6,-2],lw:1.4})}),
 weapon:part(34,80,10,40,x=>{const a=curve([[-3,-36,1],[8,-22],[11,0],[8,22],[-3,36,1],[3,20],[5.4,0],[3,-20]]);shape(x,a,GOLD,{y:[-36,36],sh:GOLDS,sd:[-2,0],lw:1.8});shape(x,rr(4,-6,8,12,3),['#4fca92','#218a72'],{y:[-6,6],lw:1.5});shape(x,starP(-2,-35,4.6,.5),['#fffbe0','#ffd95c'],{y:[-40,-30],lw:1.3})}),
 
 limb:{au:['#ffe6d6',7.2,SKS],al:['#3fae84',8.6,GS],hand:'#ffe9da',lu:['#ffe2d0',8.6,SKS],ll:['#349674',9.6,GS],lc:'#fff0a8',foot:['#3fae84','#1f7466']},
 cape:{c:['#3fae84','#1b6a66'],trim:'#fff0a8',ax:-4,ay:-21,w0:6,w:10,len:30}}};
// ---------- 栗栗：記帳小精靈 ----------
CH.chibi=()=>{const H=['#c98248','#87472c'],HS='rgba(76,20,30,.42)',hair={lw:2.1,line:'#4f2322',y:[-34,18]};
 return{faces:faces({iris:['#3c6a24','#7cc04a','#e2ffa0'],brow:'#7a4028'}),
 back:part(90,80,45,42,x=>shape(x,curve([[-29,-10],[-33,8],[-26,20],[-10,18],[10,18],[24,16],[28,-6],[14,-33],[-14,-33]]),['#8f4d2d','#5e2c22'],hair)),
 front:part(96,92,48,58,x=>{const p=curve([[-31,17,1],[-25,9],[-23,-3],[-15,2],[-6,-3],[2,1],[10,-4],[17,1],[21,-4],[25,14,1],[31,2],[29,-20],[14,-35],[-10,-36],[-28,-24],[-35,-2]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>gloss(x,-15,'rgba(255,214,150,.6)')});
   // 栗子帽
   shape(x,curve([[-33,-13],[-28,-32],[-10,-44],[4,-52,1],[14,-43],[28,-31],[31,-15],[16,-21],[0,-23],[-18,-20]]),['#8c4a34','#5a2530'],{y:[-52,-13],sh:'rgba(40,6,30,.45)',sd:[2,-5],hi:'rgba(255,190,140,.5)',hd:[4,5],lw:2.1});shape(x,curve([[-33,-13],[-18,-20],[0,-23],[16,-21],[31,-15],[31,-10],[16,-15],[0,-17],[-18,-14],[-33,-7]]),['#ffe3b0','#e6b070'],{y:[-23,-7],lw:1.7})}),
 torso:part(50,46,25,30,x=>{shape(x,curve([[-8,-20],[9,-20],[17,6,1],[8,9],[-7,9],[-16,6,1]]),['#fff6e0','#f2d6a8'],{y:[-20,9],sh:'rgba(190,110,80,.35)',sd:[2,-4]});shape(x,curve([[-6,-12],[9,-12],[12,5],[2,7.5],[-9,5]]),['#8fc466','#57964a'],{y:[-12,7],lw:1.5});shape(x,curve([[-7,-21],[1,-17,1],[10,-21],[7,-14],[1,-17,1],[-4,-14]]),['#ff8a6a','#e0524e'],{y:[-21,-14],lw:1.4})}),
 weapon:part(30,30,15,15,x=>{shape(x,rr(-11,-9,22,18,2.6),['#5e8fe0','#3a56b4'],{y:[-9,9],sh:'rgba(20,20,90,.4)',sd:[2,-2],lw:1.8});shape(x,rr(-8,-7,17,14,1.6),['#fffbee','#f0dfb8'],{y:[-7,7],lw:1.2});x.strokeStyle='#b88a68';x.lineWidth=1.1;for(const q of[-3,0,3])x.stroke(poly([[-5,q],[5,q]]));shape(x,starP(8,-8,4,.5),GOLD,{y:[-12,-4],lw:1.2})}),
 
 limb:{au:['#fbeccb',8.4,'rgba(190,110,80,.35)'],al:['#f5dfb4',8,'rgba(190,110,80,.35)'],hand:'#ffe9da',lu:['#ffe2d0',7.6,SKS],ll:['#ffdcc6',7.4,SKS],foot:['#8c4a34','#5a2530']},
 cape:null,wings:1}};
// ---------- 魔王：失眠一百年，穿著睡衣 ----------
CH.lord=()=>{const H=['#f4ecff','#a48cdc'],HS='rgba(90,40,150,.36)',hair={lw:2.1,line:'#4a2f78',y:[-38,20]};
 return{faces:faces({iris:['#a01440','#f0486a','#ffc0b0'],brow:'#6a4a9c',lid:.2,fang:1}),
 back:part(96,88,48,46,x=>shape(x,curve([[-30,-10],[-36,6],[-42,20,1],[-30,18],[-26,28,1],[-12,18],[10,18],[24,24,1],[29,-6],[14,-36],[-14,-36]]),['#b8a0e4','#7a5cb8'],hair)),
 front:part(108,100,54,66,x=>{
   for(const s of[-1,1])shape(x,curve(s<0?[[-24,-26,1],[-34,-38],[-34,-54,1],[-24,-46],[-13,-34,1]]:[[12,-34,1],[22,-46],[32,-55,1],[33,-40],[25,-26,1]]),['#7a4a9c','#3a1c58'],{y:[-54,-26],lw:1.9,hi:'rgba(230,180,255,.5)',hd:[2,3]});
   const p=curve([[-33,20,1],[-27,9],[-24,-3],[-17,5,1],[-10,-3],[-4,5,1],[2,-4],[10,3,1],[15,-3],[21,1],[25,14,1],[31,0],[30,-20],[16,-37],[4,-39],[8,-48,1],[-4,-40],[-24,-32],[-35,-10],[-42,-6,1],[-36,4]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>gloss(x,-20,'rgba(255,255,255,.85)')});
   x.save();x.translate(13,-39);x.rotate(.3);shape(x,poly([[-11,4],[-13,-9],[-6,-3],[0,-13],[6,-3],[13,-9],[11,4]]),GOLD,{y:[-13,4],sh:GOLDS,sd:[2,-2],lw:1.8});x.fillStyle='#ff5a80';x.fill(ell(0,0,2.2,2.4));x.restore()}),
 torso:part(52,48,26,31,x=>{shape(x,curve([[-9,-21],[10,-21],[18,7,1],[8,9],[-7,9],[-17,7,1]]),['#8fa0f4','#5058b8'],{y:[-21,9],sh:'rgba(30,14,110,.4)',sd:[2,-4],inner:x=>{x.fillStyle='#ffe9a0';for(const[a,b,r]of[[-9,-8,2.6],[8,-13,2.4],[10,2,2.8],[-4,4,2.4]])x.fill(starP(a,b,r,.5))}});shape(x,curve([[-9,-22],[1,-17,1],[11,-22],[8,-14],[1,-17,1],[-5,-14]]),['#fff','#d8dcff'],{y:[-22,-14],lw:1.4});for(const q of[-10,-3])x.fillStyle='#fff',x.fill(ell(1.5,q,1.5,1.5))}),
 weapon:part(46,36,23,18,x=>{shape(x,curve([[-19,-12,1],[0,-10],[19,-12,1],[17,0],[19,12,1],[0,10],[-19,12,1],[-17,0]]),['#fffdf6','#dccff4'],{y:[-12,12],sh:'rgba(110,80,180,.35)',sd:[2,-3],lw:1.9,line:'#5a3c8c'});x.fillStyle='#c0a4ec';x.fill(starP(0,0,5,.5))}),
 limb:{au:['#7c8cec',8.6,'rgba(30,14,110,.35)'],al:['#6e7ce0',8.4,'rgba(30,14,110,.35)'],cuff:'#fff',hand:'#ffe9da',lu:['#7c8cec',8.4,'rgba(30,14,110,.35)'],ll:['#6e7ce0',8.4,'rgba(30,14,110,.35)'],foot:['#ff9ab4','#d8587c']},
 cape:{c:['#d8486c','#7a1840'],trim:'#ffe9a8',line:'#4a1230',ax:-4,ay:-21,w0:7,w:13,len:36}}};
// ---------- 維爾：夜鴉騎士 ----------
CH.rival=()=>{const H=['#5d6494','#2a2c54'],HS='rgba(10,8,40,.5)',AR=['#565c86','#2a2c50'],AS='rgba(8,6,34,.5)',hair={lw:2.1,line:'#171434',y:[-40,18]};
 return{faces:faces({iris:['#4a1a7a','#a45cf0','#ecc8ff'],brow:'#2c2a52',lid:.14}),
 back:part(96,88,48,46,x=>shape(x,curve([[-31,-10],[-36,8],[-39,26,1],[-27,22],[-20,30,1],[-12,18],[10,18],[24,20],[29,-8],[14,-37],[-14,-37]]),['#343862','#191a3a'],hair)),
 front:part(104,96,52,58,x=>{const p=curve([[-33,20,1],[-27,8],[-24,-3],[-19,7,1],[-12,-4],[-7,8,1],[-1,-5],[6,6],[13,15,1],[14,2],[18,-6],[22,2],[25,13,1],[31,-2],[34,-16,1],[28,-28],[20,-38],[24,-47,1],[10,-42],[-4,-49,1],[-10,-41],[-26,-34],[-34,-18],[-40,-12,1],[-37,2]]);shape(x,p,H,{...hair,sh:HS,sd:[2,-6],inner:x=>gloss(x,-25,'rgba(190,200,255,.6)')});for(const l of[[[-18,-30],[-16,-14],[-13,-4]],[[4,-34],[5,-18],[2,-5]],[[16,-30],[16,-16],[14,-4]]])ink(x,l,1,'rgba(12,8,44,.6)');
   for(const[a,b]of[[-24,-28],[-30,-22]])shape(x,curve([[a,b,1],[a-9,b-16],[a-17,b-22,1],[a-15,b-8],[a-6,b+4]]),['#4a3a7a','#221a44'],{y:[b-22,b+4],lw:1.7,line:'#171434'})}),
 torso:part(56,50,28,34,x=>{shape(x,curve([[-11,-25],[11,-25],[14,-12],[17,8,1],[9,5],[4,11,1],[-3,6],[-9,11,1],[-17,7,1],[-13,-12]]),AR,{y:[-25,10],sh:AS,sd:[2,-3],hi:'rgba(190,200,255,.4)',hd:[3,3]});shape(x,curve([[-9,-24],[9,-24],[7,-10],[0,-5,1],[-8,-10]]),['#7a80b4','#444a7c'],{y:[-24,-5],lw:1.6});shape(x,poly([[1,-21],[5,-16],[1,-10],[-3,-16]]),['#e0b0ff','#8a3ce0'],{y:[-21,-10],lw:1.3});shape(x,rr(-14,-4,28,5,2),['#6a3a8a','#3c1c58'],{y:[-4,1],lw:1.5});shape(x,curve([[-13,-27],[0,-24],[13,-27],[14,-20],[0,-17],[-14,-20]]),['#8a4ac0','#4a2080'],{y:[-27,-17],lw:1.6})}),
 weapon:part(28,72,14,60,x=>{shape(x,poly([[-4.4,-5],[-5,-46],[2,-57],[4.6,-40],[4,-5]]),['#d8b8ff','#4a3a8c'],{y:[-56,0],sh:'rgba(20,6,70,.5)',sd:[3.6,0],lw:1.9});x.strokeStyle='rgba(240,210,255,.9)';x.lineWidth=1.2;x.stroke(poly([[-1,-8],[-1,-44]]));shape(x,curve([[-12,-9,1],[-5,-3],[0,-5],[5,-3],[12,-9,1],[8,0],[0,2],[-8,0]]),['#6a6f9c','#2e3158'],{y:[-9,2],lw:1.7});shape(x,rr(-2,0,4,9,1.6),['#4a2080','#2a1050'],{y:[0,9],lw:1.6})}),
 limb:{au:['#5a608e',10.4,AS],al:['#464b78',9.8,AS],cuff:'#a878e8',hand:'#3a3e68',lu:['#33365e',10.6,AS],ll:['#4a4f7e',10.8,AS],lc:'#a878e8',foot:['#565c86','#262848']},
 cape:{c:['#3a2a66','#15102e'],line:'#0e0a24',ax:-5,ay:-23,w0:9,w:19,len:50,hair:1,feather:1}}};
// ---------- 骨架 ----------
// 手腳是有肘、膝關節的軟管，每格重畫；腳踩地用反向運算，所以身體上下時膝蓋會自己彎。
// 角度：手臂 0 = 垂下，正值往前舉。腳：相對臀部正下方地面的位置 [x, y, 腳掌角度]。
const HL=29,HS_=.8,TX=1.05,TY=1.16;
const REST={rot:0,lean:0,y:0,pl:1,head:0,yaw:0,tw:0,F:.2,Fe:.5,B:-.2,Be:.5,w:.3,fx:7,fy:0,fa:0,bx:-6,by:0,ba:0,sx:1,sy:1,pull:0};
// 關鍵格內插：KF(u,[時間,值],…)，每段先快後慢
const KF=(u,...k)=>{if(u<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(u<=k[i][0]){const t=(u-k[i-1][0])/(k[i][0]-k[i-1][0]);return lerp(k[i-1][1],k[i][1],1-(1-t)**2.4)}return k[k.length-1][1]};
// 跑步：腳著地往後推，離地後腳跟先勾起再往前跨
const gait=ph=>{const u=((ph/TAU)%1+1)%1,S=.4;if(u<S){const v=u/S;return[lerp(16,-15,v),0,v>.7?(v-.7)*1.8:-.18*(1-v)]}const v=(u-S)/(1-S),e=v*v*(3-2*v);return[lerp(-15,16,e),-15*Math.sin(Math.PI*v**.75),1.15*Math.sin(Math.PI*v**.7)*(1-v*.5)-.18*v]};
const ik=(ax,ay,bx,by,l,s)=>{let dx=bx-ax,dy=by-ay,d=hyp(dx,dy)||.01;const m=l*2-.05;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}const h=Math.sqrt(Math.max(0,l*l-d*d/4));return[[ax+dx/2+dy/d*h*s,ay+dy/2-dx/d*h*s],[bx,by]]};
function tube(x,A,J,B,u,l,o={}){const C=[lerp(J[0],2*J[0]-(A[0]+B[0])/2,.55),lerp(J[1],2*J[1]-(A[1]+B[1])/2,.55)],m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],a=m(A,C),b=m(C,B),M=m(a,b);
  const seg=(p,c,q,w,col,ox=0,oy=0)=>{x.lineWidth=w;x.strokeStyle=col;x.beginPath();x.moveTo(p[0]+ox,p[1]+oy);x.quadraticCurveTo(c[0]+ox,c[1]+oy,q[0]+ox,q[1]+oy);x.stroke()};
  x.lineCap='round';seg(A,a,M,u[1]+3.6,LINE);if(!o.flare)seg(M,b,B,l[1]+3.6,LINE);seg(A,a,M,u[1],u[0]);seg(A,a,M,u[1]*.4,u[2],-u[1]*.27,.6);seg(A,a,M,u[1]*.2,'rgba(255,250,232,.34)',u[1]*.2,-.4);
  if(o.flare){const dx=B[0]-M[0],dy=B[1]-M[1],d=hyp(dx,dy)||1,nx=-dy/d,ny=dx/d,w=l[1]/2,f=o.flare,E_=[B[0]+dx/d*3,B[1]+dy/d*3],p=curve([[M[0]+nx*w,M[1]+ny*w],[B[0]+nx*f,B[1]+ny*f,1],[E_[0],E_[1]],[B[0]-nx*f,B[1]-ny*f,1],[M[0]-nx*w,M[1]-ny*w]]);x.fillStyle=l[0];x.fill(p);x.save();x.clip(p);seg([B[0]+nx*f,B[1]+ny*f],E_,[B[0]-nx*f,B[1]-ny*f],4.6,o.cuff);x.restore();x.strokeStyle=LINE;x.lineWidth=1.9;x.stroke(p)}
  else{seg(M,b,B,l[1],l[0]);seg(M,b,B,l[1]*.4,l[2],-l[1]*.27,.6);seg(M,b,B,l[1]*.2,'rgba(255,250,232,.34)',l[1]*.2,-.4);if(o.cuff){const dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1,w=l[1]/2-.2;x.lineCap='butt';x.strokeStyle=o.cuff;x.lineWidth=2.2;x.beginPath();x.moveTo(M[0]-dy/d*w,M[1]+dx/d*w);x.lineTo(M[0]+dy/d*w,M[1]-dx/d*w);x.stroke();x.lineCap='round'}}
  if(o.dim){seg(A,a,M,u[1]+3.4,'rgba(38,12,84,.3)');if(!o.flare)seg(M,b,B,l[1]+3.4,'rgba(38,12,84,.3)')}}
// 把貼圖 y0 以下的部分往旁邊彎（頭髮、裙襬）
function bend(x,p,y0,dx,n=4){const b=p.h-p.oy,A=ART;if(Math.abs(dx)<.15){put(x,p);return}const f=t=>dx*t**1.5;for(let i=n-1;i>=0;i--){const t0=i/n,t1=(i+1)/n,a=lerp(y0,b,t0),c=lerp(y0,b,t1),k=(f(t1)-f(t0))/(c-a),h=c-a+(i<n-1?.5:0);x.save();x.transform(1,0,k,1,f(t0)-k*a,0);x.drawImage(p.c,0,(a+p.oy)*A,p.w*A,Math.min(h*A,p.c.height-(a+p.oy)*A),-p.ox,a,p.w,Math.min(h,b-a));x.restore()}x.drawImage(p.c,0,0,p.w*A,(y0+p.oy+.5)*A,-p.ox,-p.oy,p.w,y0+p.oy+.5)}
// 立體感：在畫好的貼圖上疊一層球面明暗（光從右上方來）
function vol(p,cx,cy,r,lt=.34,dk=.4,c='46,14,92'){const x=p.c.getContext('2d');x.save();x.globalCompositeOperation='source-atop';const g=x.createRadialGradient(cx+r*.36,cy-r*.42,0,cx+r*.2,cy-r*.2,r*1.42);g.addColorStop(0,`rgba(255,250,232,${lt})`);g.addColorStop(.42,'rgba(255,250,232,0)');g.addColorStop(.55,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},${dk})`);x.fillStyle=g;x.fillRect(-p.ox,-p.oy,p.w,p.h);x.restore();return p}
// 把正面畫的身體像圓柱一樣往右轉：中線和衣服細節往右移，輪廓不變
function turn(p,q){const w=p.c.width,h=p.c.height,a=p.c.getContext('2d').getImageData(0,0,w,h),o=new ImageData(w,h),S=a.data,D=o.data;for(let y=0;y<h;y++){let l=-1,r_=-1;for(let i=0;i<w;i++)if(S[(y*w+i)*4+3]>8){if(l<0)l=i;r_=i}if(l<0)continue;const m=(l+r_)/2,R=(r_-l)/2||1;for(let i=l;i<=r_;i++){const d=(i-m)/R,u=(1-Math.sqrt(Math.max(0,1+4*q*(q-d))))/(2*q),X=clamp(m+u*R,l,r_),e=Math.floor(X),f=X-e,A=(y*w+e)*4,B=(y*w+Math.min(r_,e+1))*4,C=(y*w+i)*4;for(let k=0;k<4;k++)D[C+k]=S[A+k]*(1-f)+S[B+k]*f}}
  return part(p.w,p.h,p.ox,p.oy,x=>x.canvas.getContext('2d').putImageData(o,0,0))}
function dress(d){vol(d.back,0,-6,42,.1,.5);vol(d.front,2,-14,40,.2,.42);vol(d.faces.skin,3,2,30,.3,.3,'206,70,96');
  // 身體轉成跟臉同一個方向，共四種角度，扭腰時會換
  d.tors=[.18,.28,.37,.45].map(q=>{const p=vol(turn(d.torso,q),3,-9,23,.26,.42),x=p.c.getContext('2d');x.save();x.globalCompositeOperation='source-atop';x.fillStyle=grad(x,['rgba(96,24,96,.36)','rgba(96,24,96,0)'],-25,-13);x.fillRect(-30,-34,60,24);x.restore();return p});
  const ft=k=>part(30,20,12,9,x=>shape(x,curve([[-5.4,-6],[5,-6],[6.6,-1],[12,1.4],[12.4,5,1],[-6,5,1]]),d.limb.foot,{y:[-6,5],sh:'rgba(50,10,30,.35)',sd:[1,-2.4],hi:'rgba(255,240,220,.35)',hd:[-1.5,2.6],lw:1.9}));d.foot=ft();d.footF=vol(ft(),2,0,12,0,.5);const x=d.footF.c.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle='rgba(38,12,84,.3)';x.fillRect(-12,-9,30,20);return d}
class Puppet{
  constructor(id){this.id=id;const d=this.d=CH[id]._||(CH[id]._=dress(CH[id]()));
    this.p={...REST};this.ex='normal';this.talk=0;this.t=rnd(9);this.bl=rnd(3,1);this.dir=1;this.x=0;this.y=0;this.cl=[];this.k=id==='chibi'?.68:id==='lord'?.7:.8;this.noW=false;this.ph=0;this.age=0;this.ld=1;this.ly=rnd(3);this.gz=0;
    this.s={sw:[0,0],lift:[0,0],hd:[0,0],yaw:[0,0],sq:[0,0]}}
  // a: 動作名稱，u: 動作進度 0–1
  aim(a,u=0){const t=this.t,P={...REST},s=Math.sin,m=this.id==='mage',b=this.id==='archer',W=(h,g,c)=>m?g:b?c:h;if(a!==this.act)this.age=0;
    if(a==='idle'){const q=s(t*2.5);P.y=1.2+q*.8;P.sy=1+q*.012;P.lean=W(.05,-.03,.02)+s(t*1.25)*.015;P.head=s(t*1.25-.6)*.05;P.F=W(.35,.75,.3)+q*.04;P.Fe=W(.55,1.15,.7);P.B=W(-.62,-1.02,-.7)-q*.05;P.Be=W(.8,2,1);if(this.id==='lord'){P.B=.35;P.Be=1.25}P.w=W(1.85,.06,.3)+q*.03;P.fx=W(9,6,6);P.bx=W(-8,-4,-5);P.tw=q*.15;P.yaw=this.gz}
    else if(a==='run'){const c=this.ph,f=gait(c),g=gait(c+Math.PI);[P.fx,P.fy,P.fa]=f;[P.bx,P.by,P.ba]=g;P.y=-2.6+2.8*Math.cos(2*c-2.4);P.lean=.2+s(2*c)*.03;P.tw=-Math.cos(c);P.head=s(2*c-1)*.05;P.F=W(.62,.7,.6)-Math.cos(c)*W(.34,.22,.4);P.Fe=W(.8,.95,.9);P.w=W(1.95,.5,.5)-Math.cos(c)*.14;P.B=Math.cos(c)*1.12-.28;P.Be=1.35+Math.cos(c)*.25;P.yaw=.25}
    else if(a==='jump'){P.pl=0;P.y=-1;P.lean=.1;P.fx=9;P.fy=-13;P.fa=.25;P.bx=-9;P.by=-2;P.ba=.95;P.F=W(1.7,1.8,1.6);P.Fe=W(.45,.4,.5);P.B=-1.35;P.Be=.5;P.head=-.14;P.w=W(.75,.25,.3);P.sy=1.05;P.sx=.96}
    else if(a==='fall'){const q=s(t*16);P.pl=0;P.lean=-.04;P.fx=8;P.fy=-6+q;P.fa=-.15;P.bx=-7;P.by=-9-q;P.ba=.5;P.F=W(1.2,2.1,1.6)+q*.08;P.Fe=.5;P.B=-1.7+q*.12;P.Be=.35;P.head=.12;P.w=W(.5,.2,.3)}
    else if(a==='sleep'){P.pl=0;P.rot=-1.5;P.y=18+s(t*1.7)*.5;P.F=.55;P.Fe=1.7;P.B=-.1;P.Be=.3;P.fx=4;P.fy=-6;P.bx=-2;P.head=.12;P.w=3;P.sy=1+s(t*1.7)*.02}
    else if(a==='hurt'){P.pl=0;P.lean=-.45;P.F=1.9;P.Fe=.4;P.B=-1.7;P.Be=.5;P.fx=14;P.fy=-6;P.fa=-.5;P.bx=5;P.by=-1;P.head=.35;P.w=.9;P.yaw=-.5}
    else if(a==='cheer'){const c=t*7,h=Math.abs(s(c)),q=Math.sign(s(c));P.pl=h<.25?1:0;P.y=h<.25?2:-h*13;P.F=2.3+s(t*14)*.15;P.Fe=.15;P.B=-2.35-s(t*14)*.15;P.Be=-.1;P.w=W(.2,.15,.2);P.fx=6;P.bx=-6;P.fy=q>0?-7*h:0;P.by=q<0?-9*h:0;P.fa=P.ba=.6*h;P.head=-.1+q*.05;P.lean=q*.05}
    else if(a==='s1'){P.F=KF(u,[0,2.3],[.1,2.5],[.42,.85],[1,.6]);P.Fe=KF(u,[0,.9],[.4,.05],[1,.3]);P.w=KF(u,[0,-1.2],[.1,-1.5],[.42,2.5],[1,2.7]);P.lean=KF(u,[0,-.18],[.1,-.24],[.42,.36],[1,.3]);P.tw=KF(u,[0,-1],[.4,1]);P.y=KF(u,[0,0],[.4,5]);P.fx=KF(u,[0,8],[.35,19]);P.bx=-13;P.ba=.5;P.B=KF(u,[0,.7],[.4,-1.45]);P.Be=.6;P.head=.06;P.yaw=.4}
    else if(a==='s2'){P.F=KF(u,[0,.3],[.1,.1],[.42,2.1],[1,2.35]);P.Fe=KF(u,[0,.2],[.4,.1],[1,.4]);P.w=KF(u,[0,2.7],[.1,3],[.42,.3],[1,.05]);P.lean=KF(u,[0,.34],[.42,-.14],[1,-.08]);P.tw=KF(u,[0,1],[.4,-1]);P.y=KF(u,[0,6],[.42,-1]);P.fx=13;P.bx=KF(u,[0,-15],[.5,-9]);P.ba=.6;P.B=KF(u,[0,-.6],[.4,-1.4]);P.Be=.9;P.head=-.08;P.yaw=.4}
    else if(a==='s3'){P.pl=0;P.rot=KF(u,[0,-.3],[.08,-.4],[.8,TAU+.2],[1,TAU])%TAU;P.F=KF(u,[0,2.6],[.5,1.6],[1,.7]);P.Fe=.15;P.w=KF(u,[0,.6],[.5,1.8],[1,2.4]);P.y=-s(u*Math.PI)*15;const q=s(Math.min(1,u*1.15)*Math.PI);P.fx=lerp(14,7,q);P.fy=-15*q;P.bx=lerp(-12,-1,q);P.by=-18*q;P.B=1.2;P.Be=1;P.lean=.2;P.yaw=.4}
    else if(a==='dash'){P.pl=0;P.y=3;P.lean=.72;P.F=2.05;P.Fe=.02;P.w=1.45;P.B=-1.5;P.Be=.1;P.fx=9;P.fy=-6;P.bx=-23;P.by=-5;P.ba=1.1;P.sx=1.1;P.sy=.94;P.yaw=.5}
    else if(a==='cast'){P.F=KF(u,[0,2.7],[.2,1.45],[1,1.35]);P.Fe=KF(u,[0,.4],[.2,.05],[1,.25]);P.w=KF(u,[0,-.6],[.22,1.45],[1,1.2]);P.B=KF(u,[0,.6],[.25,-1.2]);P.Be=.8;P.lean=KF(u,[0,-.16],[.22,.2],[1,.1]);P.tw=KF(u,[0,-1],[.22,1]);P.fx=13;P.bx=-9;P.ba=.3;P.y=2.5;P.yaw=.35}
    else if(a==='raise'){P.F=KF(u,[0,1.2],[.3,2.4]);P.Fe=.12;P.w=.1;P.B=-1.15;P.Be=.7;P.y=-3;P.lean=-.1;P.head=-.16;P.fx=5;P.bx=-5;P.fa=P.ba=.35}
    else if(a==='bow'){P.F=1.5;P.Fe=.06;P.w=.02;P.pull=KF(u,[0,.75],[.22,1],[.23,0]);P.B=1.4;P.Be=1.6;P.lean=u<.24?-.1:.03;P.fx=11;P.bx=-10;P.y=2.5;P.tw=-.6;P.yaw=.4}
    else if(a==='roll'){P.pl=0;P.rot=(TAU*Math.min(1,u*1.05))%TAU;P.y=9;P.F=1.2;P.Fe=1.9;P.B=1;P.Be=1.9;P.fx=9;P.fy=-15;P.bx=3;P.by=-14;P.fa=.6;P.ba=.6;P.head=.5;P.w=W(-2.4,-1.6,-1.2)}
    else if(a==='tired'){const q=s(t*7);P.y=6+q*1.2;P.lean=.42+q*.03;P.head=.35+q*.05;P.F=.7;P.Fe=.1;P.w=2.9;P.B=.35;P.Be=.5;P.fx=12;P.bx=-10}
    else if(a==='fly'){const q=s(t*4);P.pl=0;P.y=q*3-4;P.fx=3+q;P.fy=-4;P.fa=.6;P.bx=-3+s(t*4-1)*2;P.by=-7;P.ba=.85;P.F=.75+q*.05;P.Fe=1.15;P.B=.62+s(t*9)*.05;P.Be=1.2;P.lean=.1+q*.02;P.w=.1;P.yaw=this.gz;P.head=s(t*2)*.05}
    this.goal=P;this.act=a}
  spring(n,to,k,c,dt){const q=this.s[n];q[1]+=((to-q[0])*k-q[1]*c)*dt;q[0]+=q[1]*dt;return q[0]}
  update(dt){this.t+=dt;this.age+=dt;this.bl-=dt;if(this.bl<-.12)this.bl=rnd(4,1.4);if(this.talk>0)this.talk-=dt;if((this.ly-=dt)<0){this.ly=rnd(3.4,1.2);this.gz=rnd()<.45?0:rnd(.6,-.2)}
    const g=this.goal||REST,snap=/^s\d|dash|hurt|bow|cast|roll/.test(this.act)||this.act==='run'&&this.age>.1,f=1-Math.exp(-dt*(snap?75:19));for(const k in g){let d=g[k]-this.p[k];if(k==='rot')d=Math.atan2(Math.sin(d),Math.cos(d));this.p[k]+=d*f}if(this.act==='s3'||this.act==='roll')this.p.rot=g.rot;if(this.act==='bow')this.p.pull=g.pull;
    // 慣性：頭髮、裙襬、頭部、壓扁拉長都用彈簧追上身體
    const h=Math.min(dt,.033);if(h>0){let vx=this.lx===undefined?0:(this.x-this.lx)/h,vy=this.lx===undefined?0:(this.y-this.lyy)/h;if(Math.abs(vx)>1400||Math.abs(vy)>1400)vx=vy=0;this.lx=this.x;this.lyy=this.y;this.ph+=Math.abs(vx)*h/66*TAU;const air=/jump|fall/.test(this.act);if(this.wa&&!air)this.s.sq[1]-=3.4;if(!this.wa&&air&&vy<0)this.s.sq[1]+=2.6;this.wa=air;
      if(this.dir!==this.ld){this.ld=this.dir;this.s.yaw[0]=-1.7;this.s.sw[0]*=-1;this.s.sw[1]+=70;this.s.hd[1]-=2.4}
      this.spring('sw',clamp(-vx*this.dir*.034,-8,8)+Math.sin(this.t*2.1)*.9+(this.act==='run'?Math.sin(this.ph*2)*1.6:0),170,13,h);this.spring('lift',clamp(-vy*.02,-7,7),160,14,h);this.spring('hd',g.head-g.lean*.6,260,17,h);this.spring('yaw',g.yaw,130,17,h);this.spring('sq',0,420,17,h)}
    const C=this.d.cape;if(C){const c=this.cl,k=this.k,L=C.len*k/5,D=this.dir,le=this.p.lean+(this.p.rot||0),ax=this.x+D*k*(C.ax*Math.cos(le)-C.ay*Math.sin(le)),ay=this.y+k*(-HL+this.p.y+C.ay*Math.cos(le)+C.ax*Math.sin(le));if(!c.length||hyp(c[0].x-ax,c[0].y-ay)>90){c.length=0;for(let i=0;i<6;i++)c.push({x:ax-i*2*D,y:ay+i*L,px:ax-i*2*D,py:ay+i*L})}
      c[0].x=ax;c[0].y=ay;for(let i=1;i<6;i++){const q=c[i],vx=(q.x-q.px)*.9,vy=(q.y-q.py)*.9;q.px=q.x;q.py=q.y;q.x+=vx+(-D*46+Math.sin(this.t*5+i)*34)*h*h*i*3.2;q.y+=vy+760*h*h}
      for(let n=0;n<4;n++)for(let i=1;i<6;i++){const a=c[i-1],b=c[i],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy)||1,e=(d-L)/d;if(i===1){b.x-=dx*e;b.y-=dy*e}else{a.x+=dx*e*.5;a.y+=dy*e*.5;b.x-=dx*e*.5;b.y-=dy*e*.5}}for(let i=1;i<6;i++){const lim=this.x-(4+i*1.4)*k*D;if((c[i].x-lim)*D>0)c[i].x=lim;if(this.gy!==undefined&&c[i].y>this.gy-1)c[i].y=this.gy-1}}}
  drawCape(x){const C=this.d.cape,c=this.cl,k=this.k;if(!C||!c.length)return;const L=[],R=[];for(let i=0;i<6;i++){const a=c[Math.max(0,i-1)],b=c[Math.min(5,i+1)];let nx=-(b.y-a.y),ny=b.x-a.x;const d=hyp(nx,ny)||1,w=lerp(C.w0,C.w,i/5)*k*(1+.12*Math.sin(this.t*6+i))*(C.hair&&i===5?.55:1);nx*=w/d;ny*=w/d;L.push([c[i].x+nx,c[i].y+ny]);R.push([c[i].x-nx,c[i].y-ny])}L[5].push(1);R[5].push(1);const tip=C.hair?[[lerp(L[5][0],R[5][0],.3)+(c[5].x-c[4].x)*.9,lerp(L[5][1],R[5][1],.3)+(c[5].y-c[4].y)*.9,1],[c[5].x,c[5].y,1],[lerp(L[5][0],R[5][0],.8)+(c[5].x-c[4].x)*.6,lerp(L[5][1],R[5][1],.8)+(c[5].y-c[4].y)*.6,1]]:[];const p=curve([...L,...tip,...R.reverse()]);x.fillStyle=grad(x,C.c,c[0].y,c[0].y+C.len*k);x.fill(p);
    if(C.hair){x.strokeStyle=C.feather?'rgba(140,110,230,.4)':'rgba(90,12,54,.55)';x.lineWidth=1.1*k;for(const o of[-.4,.3])x.stroke(curve(c.map((q,i)=>[q.x+(L[i][0]-q.x)*o,q.y+(L[i][1]-q.y)*o]),true))}
    if(C.star){x.save();x.clip(p);x.fillStyle='rgba(255,240,170,.85)';for(let i=1;i<6;i++)x.fill(starP(c[i].x+(i%2?3:-4)*k,c[i].y,2.2*k,.45,i));x.restore()}if(C.trim){x.strokeStyle=C.trim;x.lineWidth=4*k;x.stroke(curve([[L[5][0],L[5][1]],[c[5].x,c[5].y+1],[R[0][0],R[0][1]]],true))}x.strokeStyle=C.line||LINE;x.lineWidth=2.1*k;x.stroke(p)}
  // 畫在世界座標：腳底在 (x, y)
  draw(x,o={}){const d=this.d,p=this.p,S=this.s,s=this.k*(o.s||1),sq=clamp(S.sq[0],-.22,.2),b=d.limb;if(o.cape!==false)this.drawCape(x);x.save();x.translate(this.x,this.y);x.scale(this.dir*s*p.sx*(1-sq*.7),s*p.sy*(1+sq));x.translate(0,-HL+p.y);x.rotate(p.rot);
    const cl=Math.cos(p.lean),sl=Math.sin(p.lean),R=(X,Y)=>[X*cl-Y*sl,X*sl+Y*cl],sw=S.sw[0],lift=S.lift[0];
    const leg=(hx,fx,fy,fa,dim)=>{const[J,A]=ik(hx,-1,fx,HL-5+fy-p.y*p.pl,12.6,1);tube(x,[hx,-1],J,A,b.lu,b.ll,{cuff:b.lc,dim});x.save();x.translate(A[0],A[1]);x.rotate(fa);put(x,dim?d.footF:d.foot);x.restore()};
    // 遠側（右）的手拿武器，畫在身體後面；近側（左）的手從肩膀出來，畫在身體前面
    const reach=(X,a,e,Y=0)=>{const A=R(X,-20*TY+Y);a-=p.lean*.5;const z=1+.4*clamp((Math.abs(a)-1.5)/.9);const J=[A[0]+Math.sin(a)*11*z,A[1]+Math.cos(a)*11*z];return[A,J,[J[0]+Math.sin(a+e)*10.6*z,J[1]+Math.cos(a+e)*10.6*z]]};
    const hand=(H,E,dim)=>{const a=Math.atan2(H[1]-E[1],H[0]-E[0]),hx=H[0]+Math.cos(a)*1.4,hy=H[1]+Math.sin(a)*1.4;x.strokeStyle=LINE;x.lineWidth=1.8;const q=ell(hx,hy,4.9,4.4,a),th=ell(hx+Math.cos(a-1.25)*3.6,hy+Math.sin(a-1.25)*3.6,2.5,1.8,a-.5);x.fillStyle=b.hand;x.fill(q);x.stroke(q);x.fill(th);x.stroke(th);x.fill(ell(hx,hy,3.9,3.4,a));x.fillStyle='rgba(255,250,232,.4)';x.fill(ell(hx+1.2,hy-1.5,1.9,1.2,a));if(dim){x.fillStyle='rgba(130,40,90,.2)';x.fill(q)}};
    const Fa=reach(8+p.tw*2.4,p.F,p.Fe),sr_=()=>{x.translate(Fa[2][0],Fa[2][1]);x.rotate(p.w)};let nock=null;if(this.id==='archer'){const q=-2-p.pull*17,c=Math.cos(p.w),n=Math.sin(p.w);nock=[q,[Fa[2][0]-6+q*c,Fa[2][1]+q*n]]}
    const far=()=>{if(!this.noW){x.save();sr_();if(nock){x.translate(-6,0);x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.moveTo(-3,-34);x.lineTo(nock[0],0);x.lineTo(-3,34);x.stroke();if(p.pull>.3&&SP.arrow){x.save();x.translate(nock[0]+17,0);x.scale(.9,.9);put(x,SP.arrow);x.restore()}}put(x,d.weapon);x.restore()}tube(x,...Fa,b.au,b.al,{cuff:b.cuff,flare:b.flare,dim:1});hand(Fa[2],Fa[1],1)};
    if(d.wings){const f=Math.sin(this.t*30)*.35;for(const i of[-1,1]){x.save();x.translate(...R(-7,-18));x.rotate(-.5+i*.34+f*i-sw*.02);x.globalAlpha=.8;x.fillStyle='#dff6ff';x.strokeStyle='#7aa6d8';x.lineWidth=1.3;const q=ell(-15,0,15,7);x.fill(q);x.stroke(q);x.restore()}}
    const N=R(1,-24.5*TY),head=fn=>{x.save();x.translate(N[0],N[1]);x.rotate(S.hd[0]+p.lean*.5);x.translate(0,-17.5);x.scale(HS_,HS_);fn();x.restore()};
    const yaw=clamp(S.yaw[0],-1.7,.8);
    const Na=reach(-10.5-p.tw*2.2,p.B,p.Be,1.5),pull=p.pull>.05&&nock;if(pull){const[J,H]=ik(Na[0][0],Na[0][1],nock[1][0],nock[1][1],12,1);Na[1]=J;Na[2]=H}
    const near=()=>{tube(x,...Na,b.au,b.al,{cuff:b.cuff,flare:b.flare});hand(Na[2],Na[1])};
    far();leg(4.4+p.tw,p.fx,p.fy,p.fa,1);
    head(()=>{x.translate(-yaw*2.4,0);bend(x,d.back,2,sw*1.5-lift*.2)});
    leg(-4.4-p.tw,p.bx,p.by,p.ba);
    x.save();x.rotate(p.lean);x.scale(TX*(1-Math.abs(p.tw)*.05),TY);bend(x,d.tors[clamp(Math.round((.2+p.tw*.1+yaw*.12)*10-1+.5),0,3)],-1,sw*.62+p.tw*1.2,3);x.restore();
    // 近側手臂落在身體上的影子
    x.save();x.rotate(p.lean);x.beginPath();x.rect(-12,-26,22,30);x.clip();x.rotate(-p.lean);x.globalAlpha=.26;x.strokeStyle='#280a54';x.lineWidth=11;x.beginPath();x.moveTo(Na[0][0]+3.5,Na[0][1]+2);x.lineTo(Na[1][0]+3.5,Na[1][1]+2);x.lineTo(Na[2][0]+3.5,Na[2][1]+2);x.stroke();x.restore();
    const over=pull||Math.abs(p.B)>1.75;if(!over)near();
    let e=this.ex;if(this.bl<0&&/normal|fun|angry|sad/.test(e))e='blink';
    head(()=>{put(x,d.faces.skin);put(x,d.faces[e+(this.talk>0&&Math.sin(this.t*26)>-.2?1:0)],yaw*3.4,-S.hd[0]*3);x.translate(yaw*1.2,0);bend(x,d.front,-6,sw*.8,4)});
    if(over)near();x.restore()}
}
