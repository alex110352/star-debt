// 介面：HTML 疊在畫布上
'use strict';
const $=q=>document.querySelector(q),el=(h,p=$('#ui'))=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstChild;p.append(e);return e};
const stage=$('#stage'),cv=$('#gl'),X=cv.getContext('2d');
let rot=false,W=736,PX=2,UK=1; // UK：可用高度不夠時，整個介面等比縮小
const View={w:844,h:390,k:1};
// 瀏海、圓角與 App 上方按鈕佔掉的範圍。內嵌網頁裡 env() 可能讀到 0，所以畫面真的鋪滿整個螢幕時補上預設值
const probe=document.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.append(probe);
function insets(w,h){const c=getComputedStyle(probe),q=['Top','Right','Bottom','Left'].map(k=>parseFloat(c['padding'+k])||0),sh=[Math.min(screen.width,screen.height),Math.max(screen.width,screen.height)],ios=/iPhone|iPod/.test(navigator.userAgent),fs=document.fullscreenElement||navigator.standalone;
  if(ios&&window.__app!==0||window.__app){if(h>w){if(h>=sh[1]-2&&!fs){q[0]=Math.max(q[0],112);q[2]=Math.max(q[2],30)}}else if(h>=sh[0]-2){if(!fs)q[0]=Math.max(q[0],74);q[1]=Math.max(q[1],50);q[3]=Math.max(q[3],50);q[2]=Math.max(q[2],14)}}
  let[t,r,b,l]=q;if(h>w)[t,r,b,l]=[r,b,l,t];UK=Math.max(.7,Math.min(1,Math.min(w,h)/384));[t,r,b,l]=[t,r,b,l].map(v=>v/UK);const u=$('#ui').style;u.width=u.height=100/UK+'%';u.transform=UK<1?`scale(${UK})`:'';const bar=h<=w&&t>=50;stage.classList.toggle('bar',bar);const S=stage.style;S.setProperty('--l',Math.max(14,l)+'px');S.setProperty('--r',Math.max(14,r)+'px');S.setProperty('--t',Math.max(10,t)+'px');S.setProperty('--b',Math.max(12,b)+'px')}
function layout(){const w=innerWidth,h=innerHeight;insets(w,h);rot=h>w;const a=rot?h:w,b=rot?w:h;View.w=a;View.h=b;View.k=b/VH;stage.style.width=a+'px';stage.style.height=b+'px';stage.style.transform=rot?`translateX(${w}px) rotate(90deg)`:'';stage.classList.toggle('rot',rot);PX=Math.min(devicePixelRatio||1,2);cv.width=Math.round(a*PX);cv.height=Math.round(b*PX);const n=Math.round(a/View.k);if(Math.abs(n-W)>2||!BG.sky){W=n;BG.init(W)}}
const pt=e=>rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
const wait=t=>new Promise(r=>G.jobs.push({t,r})),tween=(d,f)=>new Promise(r=>G.jobs.push({t:d,d,f,r}));
let taps=[];const onTap=()=>new Promise(r=>taps.push(r));const fireTap=()=>{const t=taps;taps=[];t.forEach(f=>f())};
const toast=(t,ms=2200)=>{document.querySelectorAll('.toast').forEach(e=>e.remove());const e=el('<div class="toast"></div>');e.textContent=t;setTimeout(()=>e.remove(),ms)};
function face(id,s=116){const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d'),d=CH[id]._;x.scale(s/92,s/92);x.translate(id==='archer'?48:46,id==='mage'?62:54);put(x,d.back);put(x,d.faces.skin);put(x,d.faces.joy0&&id==='chibi'?d.faces.joy0:d.faces.normal0);put(x,d.front);return c}
const Dlg={e:null,skip:false,wake:null,
 // 對話框與「跳過」鍵。跳過會略過整段：台詞、選項、過場動畫都快轉到底
 open(){if(!this.e){this.e=el('<div id="dlg" class="off"><button class="sk">跳過</button><div class="bx"><b></b><small></small><p></p><i></i></div></div>');this.skipped=new Promise(r=>this.wake=r)}return this.e},
 doSkip(){if(this.skip||!this.e)return;this.skip=true;AU.sfx('tap');AU.hush();this.e.classList.add('off');this.e.querySelector('.sk').hidden=true;this.wake();fireTap()},
 async say(id,ex,t,vk){if(this.skip)return;this.open().classList.remove('off');
  const q=s=>this.e.querySelector(s);q('b').textContent=NAME[id];q('b').style.background=TAGC[id];q('small').textContent=ROLE[id];const p=q('p');q('i').hidden=true;let n=0,go=false;const vd=AU.voice(vk),cd=vd?clamp(vd/t.length*.92,.03,.2):0,vt=G.t;onTap().then(()=>go=true);
  while(n<t.length&&!go){n++;p.textContent=t.slice(0,n);const a=G.act[id];if(a)a.talk=.14;if(n%2&&!vd)AU.sfx('talk');await wait(cd||(/[，。！？、…]/.test(t[n-1])?.09:.03))}if(vd&&G.act[id])G.act[id].talk=Math.max(0,vd-(G.t-vt));
  if(this.skip)return;p.textContent=t;q('i').hidden=false;if(!go||n<t.length||1){taps=[];if(window.__auto)setTimeout(fireTap,window.__auto);await onTap()}AU.hush();if(G.act[id])G.act[id].talk=0;AU.sfx('tap')},
 end(){this.e?.remove();this.e=null;this.skip=false},
 ask(L){if(this.skip)return Promise.resolve(L[0][1]);return new Promise(r=>{this.skipped?.then(()=>{if(e.isConnected){e.remove();r(L[0][1])}});const e=el('<div class="ask"></div>');L.forEach(([t,k])=>{const b=el('<button></button>',e);b.textContent=t;b.onclick=v=>{v.stopPropagation();AU.sfx('ok');e.remove();r(k)}});if(window.__auto)setTimeout(()=>e.firstChild.click(),window.__auto)})}};
const card=(t,ps,bs)=>new Promise(r=>{const e=el(`<div class="card"><div><h2>${t}</h2>${ps.map(p=>`<p>${p}</p>`).join('')}<div class="r"></div></div></div>`);bs.forEach((b,i)=>{const n=el(`<button class="btn ${i?'g':''}">${b}</button>`,e.querySelector('.r'));n.onclick=()=>{AU.sfx('tap');e.remove();r(i)}});if(window.__auto)setTimeout(()=>e.querySelector('button')?.click(),400)});
const fade=async(v,t=.35)=>{$('#fade').style.opacity=v;await wait(t)};
