// 繪圖工具：全部角色和背景都用程式畫成貼圖，再用骨架擺動
'use strict';
const LINE='#4b2549',TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,rnd=(a=1,b=0)=>b+Math.random()*(a-b),hyp=Math.hypot;
let _s=1;const srand=s=>{_s=s},sr=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};
const ART=4; // 每單位幾個像素
function part(w,h,ox,oy,fn,k=ART){const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const x=c.getContext('2d');x.scale(k,k);x.translate(ox,oy);x.lineJoin=x.lineCap='round';fn(x);return{c,ox,oy,w,h}}
const put=(x,p,X=0,Y=0)=>x.drawImage(p.c,X-p.ox,Y-p.oy,p.w,p.h);
// 平滑封閉曲線；第三個值為 1 的點是尖角
function curve(P,open){const p=new Path2D(),n=P.length,g=i=>open?P[clamp(i,0,n-1)]:P[(i+n)%n];p.moveTo(P[0][0],P[0][1]);for(let i=0;i<(open?n-1:n);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=6;const q1=b[2]?[b[0]+(c[0]-b[0])/3,b[1]+(c[1]-b[1])/3]:[b[0]+(c[0]-a[0])/k,b[1]+(c[1]-a[1])/k],q2=c[2]?[c[0]-(c[0]-b[0])/3,c[1]-(c[1]-b[1])/3]:[c[0]-(d[0]-b[0])/k,c[1]-(d[1]-b[1])/k];p.bezierCurveTo(q1[0],q1[1],q2[0],q2[1],c[0],c[1])}if(!open)p.closePath();return p}
const ell=(X,Y,a,b,r=0)=>{const p=new Path2D();p.ellipse(X,Y,a,b,r,0,TAU);return p};
const poly=P=>{const p=new Path2D();P.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const rr=(X,Y,w,h,r)=>{const p=new Path2D();p.roundRect(X,Y,w,h,r);return p};
function starP(X,Y,R,q=.5,rot=0,n=5){const P=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2+rot,r=i%2?R*q:R;P.push([X+Math.cos(a)*r,Y+Math.sin(a)*r])}return poly(P)}
function grad(x,c,y0,y1,x0=0,x1=0){if(typeof c==='string')return c;const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>Array.isArray(k)?g.addColorStop(k[0],k[1]):g.addColorStop(i/(c.length-1),k));return g}
// 上色：漸層＋賽璐璐陰影＋亮邊＋描邊
function shape(x,p,fill,{y=[-20,20],sh,sd=[-4,-5],hi,hd=[3,4],lw=2.1,line=LINE,inner}={}){x.fillStyle=grad(x,fill,y[0],y[1]);x.fill(p);if(sh||hi||inner){x.save();x.clip(p);const cres=(d,c)=>{const q=new Path2D();q.rect(-400,-400,800,800);q.addPath(p,new DOMMatrix([1,0,0,1,d[0],d[1]]));x.fillStyle=c;x.fill(q,'evenodd')};if(sh)cres(sd,sh);if(hi)cres(hd,hi);inner?.(x);x.restore()}if(lw){x.strokeStyle=line;x.lineWidth=lw;x.stroke(p)}}
const ink=(x,P,w=1.2,c=LINE,open=true)=>{x.strokeStyle=c;x.lineWidth=w;x.stroke(curve(P,open))};
