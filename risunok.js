/* Кисть «Рядом»: рисует собак и вещи гуашью и цветным карандашом, прямо в телефоне.
   Художнику: сложение и цвета пород в porody.js, здесь только манера. */
window.KIST=(()=>{
const TAU=Math.PI*2,cl=(a,b,x)=>Math.max(a,Math.min(b,x)),mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const rnd=s=>{let a=typeof s==='number'?s>>>0:[...String(s)].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]},mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=c=>{const[r,g,b]=hex(c);return(r*.3+g*.59+b*.11)/255},dark=(c,t=.25)=>mix(c,'#2A2140',t),lite=(c,t=.25)=>mix(c,'#FFF3D6',t);
// ---------- зерно бумаги и сухая кисть ----------
let G=null;const grain=()=>{if(G)return G;const r=rnd(7),S=256,L=mk(S,S),D=mk(S,S),E=mk(S,S);
 for(const[c,col,n]of[[L,'255,248,225',2600],[D,'50,34,60',2600]]){const x=c.getContext('2d');for(let i=0;i<n;i++){const a=r()*S,b=r()*S,q=.5+r()*r()*2.6;x.fillStyle=`rgba(${col},${.06+r()*.3})`;for(const dx of[0,-S,S]){x.beginPath();x.ellipse(a+dx,b,q*1.7,q*.6,-.5,0,TAU);x.fill()}}}
 const x=E.getContext('2d');for(let i=0;i<5200;i++){x.fillStyle=`rgba(0,0,0,${.35+r()*.65})`;x.beginPath();x.ellipse(r()*S,r()*S,.4+r()*1.5,.3+r()*.8,r()*3,0,TAU);x.fill()}
 return G={L,D,E}};
const pat=(x,k,s)=>{const p=x.createPattern(grain()[k],'repeat');if(p.setTransform&&window.DOMMatrix)p.setTransform(new DOMMatrix().scale(s));return p};
// замкнутая и открытая плавная линия по точкам
const spl=(P,open)=>{const p=new Path2D(),n=P.length,g=i=>open?P[cl(0,n-1,i)]:P[(i+n)%n];p.moveTo(...P[0]);for(let i=0;i<(open?n-1:n);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=(P.k??1)/6;p.bezierCurveTo(b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k,c[0]-(d[0]-b[0])*k,c[1]-(d[1]-b[1])*k,c[0],c[1])}if(!open)p.closePath();return p};
const walk=(P,step,open)=>{const o=[],n=P.length,g=i=>open?P[cl(0,n-1,i)]:P[(i+n)%n];for(let i=0;i<(open?n-1:n);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),m=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let j=0;j<m;j++){const t=j/m,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3);o.push([f(0),f(1)])}}return o};
const ell=(x,y,a,b,r=0,n=12)=>Array.from({length:n},(_,i)=>{const t=i/n*TAU,c=Math.cos(t)*a,s=Math.sin(t)*b;return[x+c*Math.cos(r)-s*Math.sin(r),y+c*Math.sin(r)+s*Math.cos(r)]});
// линия переменной толщины: [[x,y,r],...]
const limb=Q=>{const W=walk(Q.map(q=>[q[0],q[1]]),3,true),R=walk(Q.map((q,i)=>[i*30,q[2]]),3,true),a=[],b=[],n=W.length;for(let i=0;i<n;i+=2){const p=W[Math.max(0,i-1)],q=W[Math.min(n-1,i+1)],t=Math.atan2(q[1]-p[1],q[0]-p[0]),r=R[Math.min(R.length-1,Math.round(i/(n-1)*(R.length-1)))][1];a.push([W[i][0]+Math.sin(t)*r,W[i][1]-Math.cos(t)*r]);b.unshift([W[i][0]-Math.sin(t)*r,W[i][1]+Math.cos(t)*r])}const e=Q[Q.length-1],p=Q[Q.length-2],t=Math.atan2(e[1]-p[1],e[0]-p[0]);return[...a,[e[0]+Math.cos(t)*e[2]*.8,e[1]+Math.sin(t)*e[2]*.8],...b]};
class Page{ // лист: ед. рисунка × s = точки экрана
 constructor(w,h,s,ox,oy,seed){this.s=s;this.c=mk(w*s,h*s);this.x=this.c.getContext('2d');this.x.setTransform(s,0,0,s,ox*s,oy*s);this.b=[-ox,-oy,w,h];this.r=rnd(seed);this.w=[w,h,ox,oy]}
 sub(){const[w,h,ox,oy]=this.w,p=new Page(w,h,this.s,ox,oy,1);p.r=this.r;return p}
 add(p,a=1,op='source-over'){const x=this.x;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.globalCompositeOperation=op;x.drawImage(p.c,0,0);x.restore()}
 atop(f,a=1){const x=this.x;x.save();x.globalCompositeOperation='source-atop';x.globalAlpha=a;f(x);x.restore()}
 all(style,a){this.atop(x=>{x.fillStyle=style;x.fillRect(...this.b)},a)}
 grain(a=.55,k=.42){this.all(pat(this.x,'L',k),a);this.all(pat(this.x,'D',k*1.1),a*.75)}
 // край, как от сухой кисти
 rough(path,w=1.6){const x=this.x;x.save();x.globalCompositeOperation='destination-out';x.strokeStyle=pat(x,'E',.36);x.lineWidth=w;x.stroke(path);x.restore()}
 shape(P,col,o={}){const p=P instanceof Path2D?P:spl(P,false),x=this.x;x.fillStyle=col;x.fill(p,o.rule||'nonzero');return p}
 line(P,col,w=1.4,a=1){const x=this.x;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke(P instanceof Path2D?P:spl(P,true));x.restore()}
 // карандашный штрих: сходит на нет
 pen(P,col,w=1.6,a=1){const W=walk(P,2.2,true),n=W.length,x=this.x;x.save();x.strokeStyle=col;x.lineCap='round';for(let i=1;i<n;i++){const t=i/n;x.globalAlpha=a*(.55+.45*this.r());x.lineWidth=w*(.35+.65*Math.sin(Math.PI*Math.min(1,t*1.02)));x.beginPath();x.moveTo(...W[i-1]);x.lineTo(...W[i]);x.stroke()}x.restore()}
}
// ---------- шерсть ----------
const LONG={double:3.4,long:8,feather:3,shaggy:8.5,silk:7,mane:9,puffy:8,wire:3.6,curls:4,curly:3.6,waves:3,cord:10,lion:3};
const tuft=(pg,P,col,len,o={})=>{const W=walk(P,o.step||2.6),n=W.length,x=pg.x,r=pg.r;x.save();x.lineCap='round';
 for(let i=0;i<n;i++){const a=W[(i+n-1)%n],b=W[(i+1)%n],q=W[i];let t=Math.atan2(b[1]-a[1],b[0]-a[0]);const nx=Math.sin(t),ny=-Math.cos(t);if(o.if&&!o.if(q[0],q[1],nx,ny))continue;const l=len*(.55+r()*.7),g=o.fall??.55,dx=nx*(1-g)+(o.dx??-.35)*g,dy=ny*(1-g)+(o.dy??.75)*g,h=Math.hypot(dx,dy)||1;
  x.strokeStyle=r()<.5?col:mix(col,r()<.5?'#FFF3D6':'#2A2140',.1);x.lineWidth=(o.w||1.7)*(.7+r()*.7);x.beginPath();x.moveTo(q[0]-nx*2,q[1]-ny*2);x.quadraticCurveTo(q[0]+nx*l*.5,q[1]+ny*l*.5,q[0]+dx/h*l,q[1]+dy/h*l);x.stroke()}x.restore()};
const puffs=(pg,P,col,R,o={})=>{const W=walk(P,R*1.05),x=pg.x,r=pg.r;x.fillStyle=col;for(const q of W){if(o.if&&!o.if(...q))continue;x.beginPath();x.arc(q[0]+(r()-.5)*R*.6,q[1]+(r()-.5)*R*.6,R*(.8+r()*.45),0,TAU);x.fill()}};
// штрихи внутри силуэта; ang(x,y) — куда лежит шерсть
const strokes=(pg,box,n,len,ang,cols,w=1.1,a=.5)=>{const r=pg.r;pg.atop(x=>{x.lineCap='round';for(let i=0;i<n;i++){const px=box[0]+r()*box[2],py=box[1]+r()*box[3],t=ang(px,py)+(r()-.5)*.5,l=len*(.5+r());x.globalAlpha=a*(.35+r()*.65);x.strokeStyle=cols[r()*cols.length|0];x.lineWidth=w*(.5+r()*.8);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(t+.25)*l*.5,py+Math.sin(t+.25)*l*.5,px+Math.cos(t)*l,py+Math.sin(t)*l);x.stroke()}})};
const swirls=(pg,box,n,R,cols,a=.55)=>{const r=pg.r;pg.atop(x=>{x.lineCap='round';for(let i=0;i<n;i++){const px=box[0]+r()*box[2],py=box[1]+r()*box[3],q=R*(.6+r()*.7),s=r()*TAU;x.globalAlpha=a*(.4+r()*.6);x.strokeStyle=cols[r()*cols.length|0];x.lineWidth=.7+r()*.8;x.beginPath();for(let k=0;k<=12;k++){const t=s+k*.42,d=q*(1-k/15);x[k?'lineTo':'moveTo'](px+Math.cos(t)*d,py+Math.sin(t)*d)}x.stroke()}})};
const blob=(pg,x,y,a,b,col,o={})=>{const r=pg.r,P=ell(x,y,a,b,o.rot||0,9).map(([u,v])=>[u+(r()-.5)*a*.35,v+(r()-.5)*b*.35]);pg.atop(c=>{c.fillStyle=col;c.fill(spl(P))},o.a??1);if(o.fur)pg.atop(()=>{const x0=pg.x;tuftIn(pg,P,col,o.fur)});return P};
const tuftIn=(pg,P,col,len)=>{const W=walk(P,2.2),n=W.length,x=pg.x,r=pg.r;x.lineCap='round';x.strokeStyle=col;for(let i=0;i<n;i++){const a=W[(i+n-1)%n],b=W[(i+1)%n],q=W[i],t=Math.atan2(b[1]-a[1],b[0]-a[0]),l=len*(.4+r()*.8);x.lineWidth=.8+r();x.beginPath();x.moveTo(...q);x.lineTo(q[0]+Math.sin(t)*l+(r()-.6)*l*.5,q[1]-Math.cos(t)*l+(r()-.3)*l*.5);x.stroke()}};
return{TAU,cl,mk,rnd,mix,lum,dark,lite,grain,pat,spl,walk,ell,limb,Page,LONG,tuft,puffs,strokes,swirls,blob,tuftIn}})();

/* ---------- собака сбоку, смотрит вправо. Земля y=0, вверх минус ---------- */
window.SOBAKA=(()=>{
const K=window.KIST,{TAU,mix,dark,lite,lum,ell,limb,spl,Page,LONG,tuft,puffs,strokes,swirls,blob,tuftIn,walk}=K,INK='#33283A';
const get=id=>typeof id==='object'&&id?id:window.PORODY[id]||window.PORODY.dvor;
const fluffy=c=>['long','mane','puffy','shaggy','silk'].includes(c),curl=c=>['curly','curls','waves'].includes(c);
// куда какой цвет: по приметам рисунка шерсти
const paintMarks=(pg,b,g)=>{const[c0,c1,c2,c3]=b.c,m=b.mark,{L,W,D,C,R,T,el,fl}=g,f=fl,F={fur:f};
 const B=(x,y,a,q,c,o)=>blob(pg,x,y,a,q,c,{...F,...o}),far=L/2;
 const chest=(c,k=1)=>B(far-2,W+D*.62,13*k,D*.42*k,c),socks=(c,h=.5,b2=1)=>{for(const l of g.legs)B(l.px+1,-el*h*.4,l.w*1.9,el*h*.62,c,{fur:f*.5})},belly=(c,k=1)=>B(L*.04,W+D+3,L*.44,D*.26*k,c),
 blaze=c=>{B(T[0]-R*.25,T[1]+R*.16,R*.62,R*.42*(b.md||1),c,{fur:f*.3});B(C[0]+R*.72,C[1]-R*.5,R*.2,R*.46,c,{rot:-.5,fur:0})},collar=c=>B(L*.38,W+4,12,D*.5,c,{rot:.45}),tip=c=>g.tail&&g.tailTip&&0;
 const muz=(c,k=1)=>{B((C[0]+T[0])/2+R*.42*k,T[1]+R*.06,R*(.42+.5*(b.mz||.6))*k,R*.55*(b.md||1),c,{fur:0,a:1});},
 brow=c=>B(C[0]+R*.5,C[1]-R*.44,R*.17,R*.13,c,{fur:0}),cheek=c=>B(C[0]+R*.16,C[1]+R*.5,R*.55,R*.42,c,{fur:f*.4}),
 saddle=c=>{B(-L*.06,W+D*.16,L*.47,D*.46,c,{fur:Math.max(2.5,f)});B(L*.3,W-D*.05,L*.16,D*.36,c,{rot:-.6,fur:Math.max(2.5,f)})};
 switch(m){
 case'bib':chest(c1);socks(c1,.75);blaze(c1);if(b.coat!=='smooth'&&b.id!=='corgi')collar(c1);if(b.id==='corgi')belly(c1);break;
 case'tri':chest(c1,1.1);{const t=c2||c1;socks(t,1.3);socks(c1,.55);cheek(t);blaze(c1);brow(t)}break;
 case'tan':socks(c1,.95);chest(c1,.62);muz(c1,.85);cheek(c1);brow(c1);break;
 case'saddle':saddle(c1);B(C[0]-R*.25,C[1]-R*.6,R*.8,R*.4,mix(c0,c1,.75),{a:.7});if(b.id==='gsd'||b.id==='gsdl')muz(c1,.95);break;
 case'hound':saddle(c1);chest(c2,1.05);socks(c2,1);blaze(c2);belly(c2);break;
 case'houndp':B(-L*.1,W+D*.22,L*.36,D*.42,c2);B(C[0]-R*.1,C[1]-R*.2,R*1.05,R*.8,c1);blaze(c0);B(-L*.44,W+D*.4,L*.12,D*.3,c1);break;
 case'mask':muz(c1);if(!fluffy(b.coat))B(C[0]+R*.4,C[1]-R*.1,R*.26,R*.2,c1,{a:.55,fur:0});if(b.coat==='double'||fluffy(b.coat))B(-L*.05,W+D*.02,L*.46,D*.26,c1,{a:.4,fur:f+3});break;
 case'feat':chest(c1);belly(c1,1.2);B(-L*.46,W+D*.75,8,D*.5,c1,{a:.8});cheek(c1);break;
 case'ura':cheek(c1);muz(c1,.92);chest(c1);belly(c1);socks(c1,.9);brow(c1);break;
 case'husky':B(C[0]+R*.5,C[1]+R*.42,R*.85,R*.62,c1,{fur:3});muz(c1);B(C[0]+R*.5,C[1]-R*.5,R*.26,R*.18,c1,{fur:0});chest(c1,1.3);belly(c1,1.35);socks(c1,1.7);break;
 case'head':case'part':case'pat':case'blot':{const hx=C[0]-R*.12,hy=C[1]-R*.22;if(m!=='blot'){B(hx,hy,R*1.02,R*.9,c1);if(m!=='head')blaze(c0);else blaze(c0)}
  if(m==='head')B(-L*.4,W+D*.12,L*.16,D*.3,c1);if(m==='part'||m==='pat'){B(-L*.16,W+D*.25,L*.27,D*.46,c1);B(-L*.48,W+D*.2,L*.12,D*.34,c1)}
  if(m==='blot')for(let i=0;i<13;i++)B((pg.r()-.5)*L*1.05,W+pg.r()*D*1.05,4+pg.r()*9,3+pg.r()*7,c1,{fur:0});break}
 case'bern':B(-L*.1,W+D*.2,L*.42,D*.5,c1);B(C[0]-R*.12,C[1]-R*.15,R*1.0,R*.85,c1);blaze(c0);muz(c0,.7);break;
 case'boxer':muz(c1,.98);chest(c2,1);socks(c2,.8);B(C[0]+R*.78,C[1]-R*.45,R*.13,R*.4,c2,{rot:-.4,fur:0});break;
 case'half':B(-L*.28,W+D*.4,L*.36,D*.85,c0);B(L*.36,W+D*.2,L*.26,D*.9,c1);B(C[0],C[1],R*1.9,R*1.5,c1);for(const l of g.legs.slice(-1))B(l.px,-el*.5,9,el*.7,c1);break;
 case'eye':B(C[0]+R*.2,C[1]-R*.2,R*.5,R*.5,c1);break;
 case'crest':B(C[0]-R*.1,C[1]-R*.7,R*.9,R*.5,c1,{fur:7});break;
 case'schn':muz(c1,1);brow(c1);chest(c1,.8);socks(c1,1.3);break;
 case'yorkie':B(C[0]+R*.3,C[1],R*1.3,R*1.2,c1,{fur:4});chest(c1,1.3);socks(c1,1.2);break;
 case'heel':B(C[0],C[1]-R*.2,R*.8,R*.6,c1);cheek(c2);socks(c2,1.2);chest(c2,.7);for(let i=0;i<260;i++)B((pg.r()-.5)*L*1.1,W+pg.r()*D,.9,.9,c1,{fur:0,a:.6});break;
 case'merle':for(let i=0;i<30;i++)B((pg.r()-.5)*L*1.05,W+pg.r()*D*.9,2+pg.r()*7,2+pg.r()*5,c1,{fur:1.5,a:.85});B(C[0]-R*.3,C[1]-R*.3,R*.4,R*.4,c1,{a:.8});if(c2){chest(c2,1.15);socks(c2,.8);blaze(c2);collar(c2)}if(c3){cheek(c3);socks(c3,1.2);socks(c2,.6)}break;
 case'spots':case'belt':case'tick':{const small=m!=='spots',n=m==='spots'?46:240;if(m!=='spots')B(C[0]-R*.1,C[1]-R*.1,R*1.1,R*.95,c1,{a:m==='belt'?.35:1});if(m==='tick'){B(-L*.18,W+D*.2,L*.2,D*.36,c1);if(b.md)muz(mix(c0,c1,.4),.7)}
  for(let i=0;i<n;i++){const s=small?.6+pg.r()*1.5:1.8+pg.r()*2.4;B((pg.r()-.5)*L*1.2+(pg.r()<.25?L*.5:0),W-D*.6+pg.r()*(D*1.6+el),s,s,c1,{fur:0,a:small?.75:1})}break}
 case'brind':pg.atop(x=>{x.lineCap='round';for(let i=0;i<46;i++){const px=-L*.55+i/46*L*1.25,y=W-4+pg.r()*D*.3;x.globalAlpha=.4+pg.r()*.4;x.strokeStyle=c1;x.lineWidth=1.3+pg.r()*1.6;x.beginPath();x.moveTo(px,y-pg.r()*8);x.quadraticCurveTo(px-5,y+D*.4,px-1+pg.r()*4,y+D*(.6+pg.r()*.4));x.stroke()}});muz(c1,.8);break;
 case'grey':pg.atop(x=>{x.lineCap='round';for(let i=0;i<420;i++){const px=(pg.r()-.5)*L*1.2,y=W+pg.r()*D*.7;x.globalAlpha=.35;x.strokeStyle=c1;x.lineWidth=1;x.beginPath();x.moveTo(px,y);x.lineTo(px-5,y+3);x.stroke()}});muz(c1,.7);break}};
const side=(id,o={})=>{const b=get(id),px=o.px||300,pup=o.pup||0; // px: высота листа
 let{leg,dep,len,tuck,neck,nt,hs,mz,md,bulk}=b;if(pup){hs*=1+.42*pup;leg*=1-.22*pup;mz*=1-.42*pup;len*=1-.12*pup;tuck*=.3;nt*=1.05;neck*=1-.25*pup}
 const coat=b.coat,fl=coat==='hairless'?0:(LONG[coat]||0)*(pup?.75:1),el=50*leg,D=44*dep,L=92*len,W=-(el+D),R=20*hs*1.12,far=L/2;
 const nl=(20+13*neck)*(b.dome?.9:1),C=[far+7*neck+(nt>1.3?3:0),W-nl*.88-R*.18],ml=R*(.2+1.24*mz),T=[C[0]+R*.62+ml*.94,C[1]+R*.36+ml*.13],slope=b.slope?9:0;
 const top=Math.min(C[1]-R*2.3-fl,W-40),bw=L+R*3+ml+96,h=-top+22,ox=L/2+62,s=px/h;
 const pg=new Page(bw,h,s,ox,-top,b.id+(o.seed||'')),base=b.c[0],r=pg.r,g={L,W,D,C,R,T,el,fl:Math.max(1.5,fl*.7),legs:[]};
 const shade=c=>lum(c)<.3?mix(c,'#1B1424',.45):mix(c,'#5B3F63',.27),deep=shade(base),hi=lum(base)<.3?mix(base,'#A9A6C6',.34):lite(base,.5);
 // тень на траве
 if(!o.noShadow){const x=pg.x;x.fillStyle='rgba(38,70,48,.26)';for(let i=0;i<3;i++){x.beginPath();x.ellipse(4,1,L*(.6-i*.06),7-i*1.5,0,0,TAU);x.fill()}}
 const lw=(5.1*bulk+1.3)*(pup?1.12:1);
 const front=(x,far2)=>{const e=W+D*.86,k=far2?.94:1;g.legs.push({px:x,w:lw});return limb([[x-3,e-8,lw*1.75*k],[x-2,e+4,lw*1.3*k],[x-1,-el*.42,lw*k],[x,-8,lw*.86*k],[x+3.5,-lw*.72,lw*.92*k]])};
 const hind=(x,far2)=>{const e=W+D*.55,k=far2?.94:1,q=Math.min(1.15,Math.max(.45,leg));g.legs.push({px:x-2,w:lw});return limb([[x+7,e,lw*2.5*k*(.75+.25*dep)],[x+8,e+D*.34,lw*2.05*k],[x+3,-el*.62,lw*1.25*k],[x-6*q-slope*.3,-el*.36,lw*.86*k],[x-3*q,-9*q-2,lw*.82*k],[x+2,-lw*.7,lw*.92*k]])};
 const part=(P,col,w=1.5)=>{const q=pg.sub(),p=q.shape(P,col);q.rough(p,w);return[q,p]};
 // ---- хвост
 const tl=pg.sub(),tb=[-far+3,W+D*.16+slope],tc=base;let tp=null;const t=b.tail,tw=lw*.72+(coat==='smooth'||!fl?0:1.2);
 const TP={stub:[[0,0],[-5,-5]],dock:[[0,0],[-9,-6],[-14,-12]],sabre:[[0,0],[-13,8],[-19,25],[-20,40*Math.min(1,leg+.1)]],otter:[[0,0],[-15,3],[-28,10],[-38,20]],up:[[0,0],[-7,-12],[-9,-26],[-5,-37]],str:[[0,0],[-14,-3],[-28,-4],[-40,-8]],whip:[[0,0],[-11,12],[-15,30],[-23,41]],curl:[[1,2],[-9,-9],[-7,-24],[6,-26],[10,-15],[3,-10]],sickle:[[0,0],[-14,-7],[-20,-24],[-10,-37],[0,-36]],over:[[2,2],[-9,-9],[-4,-24],[12,-25],[25,-15]],plume:[[0,0],[-15,6],[-26,20],[-36,25]],plumed:[[0,0],[-9,14],[-13,34],[-24,44]],ring:[[0,0],[-9,14],[-14,30],[-24,33],[-26,24]],pom:[[0,0],[-6,-14],[-8,-24]]}[t]||[[0,0],[-10,8]];
 const q=TP.map(([x,y],i)=>[tb[0]+x,Math.min(-3,tb[1]+y),Math.max(1.6,tw*(1.25-i/TP.length*(fl>2?.45:.8))*(fl>5&&t!=='pom'?1+.75*Math.sin(Math.PI*(i+.6)/TP.length):1))]);
 if(t!=='stub'||fl<5){const P=limb(q);if(fl>2.5&&t!=='pom'&&coat!=='wire'){const big={plume:1.75,over:1.7,sickle:1.3,curl:1.25,plumed:1.1,ring:.8}[t]||1;tuft(tl,P,tc,fl*1.5*big*(coat==='smooth'?0:1),{dx:-.6,dy:.5,fall:.5,w:2,step:1.6})}tl.shape(P,tc);if(t==='pom')puffs(tl,ell(q[2][0],q[2][1]-3,5,5),tc,4.5);tp=P}
 if(['bib','husky','ura','hound','houndp','tri'].includes(b.mark)&&t!=='stub'){const e=q[q.length-1],w1=b.mark==='tri'?b.c[1]:b.mark==='hound'?b.c[2]:b.mark==='houndp'?b.c[0]:b.c[1];blob(tl,e[0],e[1],9+fl,8+fl*.6,w1,{fur:g.fl})}
 if(b.mark==='saddle'||b.mark==='hound')tl.atop(x=>{const z=x.createLinearGradient(q[0][0],q[0][1],q[2][0],q[2][1]);z.addColorStop(.3,b.c[1]);z.addColorStop(1,b.c[1]+'00');x.fillStyle=z;x.fillRect(...tl.b)});if(b.mark==='feat')blob(tl,q[q.length-1][0],q[q.length-1][1]+4,16,9,b.c[1],{fur:4});
 // ---- дальние лапы
 const fz=pg.sub(),f1=front(L*.3+8,1),h1=hind(-L*.36+9,1);for(const P of[f1,h1]){if(fl>3)tuft(fz,P,base,fl*.55,{step:3,fall:.8});fz.shape(P,base)}
 // ---- тело
 const bd=pg.sub(),bk=slope,body=[[-far+3,W+D*.34+bk],[-far+11,W+6+bk],[-L*.2,W+2.5+bk*.5],[L*.05,W+3],[L*.28,W-1],[far-3,W+D*.16],[far+4,W+D*.46],[far-5,W+D*.86],[L*.24,W+D+1],[0,W+D-1-tuck*7],[-L*.26,W+D-4-tuck*15],[-far+9,W+D*.86],[-far+1,W+D*.62]];
 const nk=limb([[L*.3,W+D*.62,10*nt],[L*.31,W+D*.4,14.5*nt+D*.06],[L*.41,W+4,13*nt],[C[0]-R*.28,C[1]+R*.42,Math.min(R*.86,10.5*nt)]]);
 const skull=ell(C[0],C[1],R*1.02,R*(b.dome?1.02:.93)),mu=(()=>{const st=b.egg?-.32:.12,a=C[0]+R*.35,bx=T[0]-ml*.94,H=R*.5*md,droop=md>1.25?R*(md-1.1)*.7:0;return[[a,C[1]-R*(.55-st)],[bx+ml*.35,T[1]-H*.86-R*(.1-st*.6)],[T[0]-R*.12,T[1]-H*.72],[T[0]+R*.06,T[1]-H*.2],[T[0]-R*.02,T[1]+H*.62+droop*.4],[bx+ml*.45,T[1]+H*.86+droop],[a-R*.1,C[1]+R*.88]]})();
 const n1=front(L*.3,0),n2=hind(-L*.36,0),neckLong=['double','long','mane','puffy'].includes(coat);
 const order=[[n2,.5],[n1,.45],[body,1],[nk,1.1],[mu,.25],[skull,coat==='shaggy'||coat==='silk'?.7:.35]];
 for(const[P,k]of order){const[u]=part(P,base);if(fl){const v=pg.sub();
   if(coat==='curly'||coat==='curls')puffs(v,P,base,(P===mu?2.4:4.2)*(coat==='curls'?.95:1.1),{});
   else if(coat==='wire')tuft(v,P,base,fl*k*1.1,{step:2.2,w:1.4});
   else if(coat==='lion'){if(P===nk||P===skull)tuft(v,P,base,9*k,{step:1.6,w:2})}
   else tuft(v,P,base,fl*k*(P===body&&coat==='feather'?.6:1),{step:1.7,w:2,if:coat==='feather'&&P===skull?()=>false:null});
   bd.add(v)}bd.add(u)}
 if(neckLong){const v=pg.sub(),P=ell(L*.38,W+D*.18,17*nt,D*.52,.35);tuft(v,P,base,fl*(coat==='mane'?1.9:1.15),{step:1.5,w:2.2,fall:.6});v.shape(P,base);bd.add(v)}
 // очёсы, юбка
 if(['feather','long','mane','silk','shaggy'].includes(coat)){const v=pg.sub(),x=v.x,k={feather:.85,long:.9,mane:1,silk:1.35,shaggy:1.15}[coat];x.lineCap='round';for(let i=0;i<190;i++){const u=r(),X=-L*.44+u*L*.95,y=W+D*(.74+.12*r()),d=Math.min(-y-1.5,(10+13*r())*k*(coat==='silk'?1.9:1));x.strokeStyle=r()<.55?base:mix(base,r()<.6?hi:deep,.28);x.lineWidth=1.5+r()*1.4;x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X-3,y+d*.6,X-5-r()*3,y+d);x.stroke()}
  for(const[a,y0,dd]of[[-L*.36-2,W+D*.8,el*.55],[L*.3-6,W+D*.92,el*.62]])for(let i=0;i<46;i++){const y=y0+r()*dd;x.strokeStyle=r()<.6?base:mix(base,hi,.3);x.lineWidth=1.3+r();x.beginPath();x.moveTo(a+r()*5,y);x.quadraticCurveTo(a-6,y+3,a-7-r()*6*k,Math.min(-2,y+8+r()*4));x.stroke()}bd.add(v)}
 if(coat==='cord'||(coat==='silk'&&leg<.7)){const v=pg.sub(),x=v.x;x.lineCap='round';for(let i=0;i<(coat==='cord'?210:260);i++){const u=r(),X=-far-3+u*(L+14),y=W+D*(.05+.75*r()),e=coat==='cord'?Math.min(-3,y+18+r()*26):Math.min(-2-r()*3,y+20+r()*30);x.strokeStyle=mix(base,r()<.5?hi:deep,.12+r()*.3);x.lineWidth=coat==='cord'?3+r()*1.4:1.3+r()*1.3;x.beginPath();x.moveTo(X,y);x.bezierCurveTo(X-2,y+8,X+(r()-.5)*5,e-8,X-2+(r()-.5)*4,e);x.stroke()}bd.add(v)}
 // приметы шерсти
 paintMarks(bd,b,g);
 // объём: свет сверху, прохладная тень снизу
 const vol=(q,a=1)=>q.atop(x=>{let z=x.createLinearGradient(0,C[1]-R,0,W+D+8);z.addColorStop(0,`rgba(255,244,205,${lum(base)<.34?.1:.3})`);z.addColorStop(.35,'rgba(255,244,205,0)');z.addColorStop(.62,'rgba(72,48,96,0)');z.addColorStop(1,'rgba(72,48,96,.27)');x.globalAlpha=a;x.fillStyle=z;x.fillRect(...q.b)});
 vol(bd);bd.atop(x=>{for(const[a,y,A,c]of[[C[0]-R*.1,C[1]-R*.55,R*1.1,`rgba(255,246,214,${lum(base)<.34?.13:.4})`],[C[0]-R*.55,C[1]+R*.95,R*.9,'rgba(66,44,88,.3)'],[-L*.3,W+D*.35,D*.6,`rgba(255,246,214,${lum(base)<.34?.08:.2})`]]){const z=x.createRadialGradient(a,y,0,a,y,A);z.addColorStop(0,c);z.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));x.fillStyle=z;x.fillRect(...bd.b)}});
 const ang=(x,y)=>y>W+D*1.02?1.62:x>C[0]-R?2.6-(y-C[1])/R*.7:x>L*.2?2.25:2.95-(y-W)/D*.95,box=[-far-10,C[1]-R*1.2,L+R*3+ml,-C[1]+R*1.2],light=r=>r,cs=[hi,hi,deep,mix(base,'#F0A060',.35)];
 if(curl(coat))swirls(bd,box,coat==='waves'?200:430,coat==='waves'?3.4:3.9,[hi,deep,hi,deep],.62);else if(coat!=='bare'&&coat!=='hairless')strokes(bd,box,fl>5?900:fl?760:520,fl>5?10:fl?7:4.6,ang,cs,fl>5?1.3:.95,lum(base)>.85?.36:.42);
 bd.grain(.5);const cd=lum(base)<.32?mix(base,'#0F0B18',.6):mix(base,'#6A3A3E',.5);
 // карандаш: лопатка, бедро, живот, складки
 if(!fluffy(coat)&&coat!=='cord'){bd.atop(()=>{bd.pen([[L*.18,W+D*.3],[L*.16,W+D*.62],[L*.24,W+D*.9],[L*.23,W+D+el*.2]],cd,1.5,.5);bd.pen([[-L*.16,W+D*.42],[-L*.12,W+D*.68],[-L*.2,W+D*.95],[-L*.24,-el*.62]],cd,1.6,.55);bd.pen([[C[0]-R*.75,C[1]+R*.55],[C[0]-R*.35,C[1]+R*1.02],[C[0]+R*.25,C[1]+R*.95]],cd,1.4,.55)})}
 else bd.atop(()=>{bd.pen([[C[0]-R*.8,C[1]+R*.5],[C[0]-R*.3,C[1]+R*1.02],[C[0]+R*.3,C[1]+R*.92]],cd,1.6,.5)});
 for(const l of g.legs.slice(-2))for(const d of[-1.5,2.2])bd.pen([[l.px+3.5+d,-4.6],[l.px+4+d,-1.2]],cd,1.1,.7);
 if(b.wrk)bd.atop(()=>{for(let i=0;i<b.wrk*2+1;i++){const y=C[1]-R*(.62-i*.13);bd.pen([[C[0]+R*.15,y],[C[0]+R*.5,y-R*.1],[C[0]+R*.78,y+R*.05]],cd,1.3,.6)}if(b.wrk>1)for(let i=0;i<9;i++){const X=-L*.42+i*L*.11;bd.pen([[X,W+5],[X-5,W+D*.3],[X+2,W+D*.6]],cd,1.6,.5)}bd.pen([[C[0]-R*.6,C[1]+R*1.3],[C[0]-R*.1,C[1]+R*1.6],[C[0]+R*.4,C[1]+R*1.2]],cd,1.5,.5)});
 if(b.ridge)bd.atop(()=>{for(let i=0;i<24;i++)bd.pen([[-L*.35+i*L*.026,W+3],[-L*.35+i*L*.026+5,W+7]],deep,1.4,.8)});
 // дальние части темнее
 paintMarks(fz,b,{...g,legs:g.legs.slice(0,2)});fz.all(lum(base)>.7?'rgba(96,72,110,.32)':'rgba(40,24,58,.4)',1);fz.grain(.5);strokes(tl,[-far-60,W-50,80,120],140,fl>3?10:5,()=>2.2,cs,1.1,.45);tl.grain(.5);
 // ---- уши
 const eTone=(()=>{const m=b.mark;if(['ears','head','part','pat','mask','tick','belt'].includes(m))return b.c[1];if(['houndp','merle'].includes(m))return b.c[1];if(m==='bern')return b.c[1];if(m==='yorkie'||m==='half')return b.c[1];if(m==='spots')return b.c[1];if(m==='crest')return b.c[1];if(m==='hound')return b.c[0];if(m==='schn'||m==='blot')return b.c[0];return b.c[0]})(),
 EAR={prick:[[-.5,-.3],[-.42,-1],[-.2,-1.72],[.08,-1.25],[.24,-.68]],crop:[[-.42,-.4],[-.38,-1.1],[-.3,-1.95],[-.06,-1.3],[.12,-.7]],bat:[[-.56,-.3],[-.76,-1.05],[-.5,-1.74],[-.1,-1.56],[.2,-.72]],tiny:[[-.42,-.55],[-.3,-1],[-.12,-1.36],[.1,-1.12],[.2,-.75]],wing:[[-.4,-.35],[-.9,-1.05],[-.85,-1.75],[-.3,-1.6],[.12,-.75]],semi:[[-.5,-.35],[-.5,-1],[-.28,-1.35],[.18,-1.18],[.34,-.88],[.08,-.72]],
 button:[[-.52,-.62],[-.36,-1],[.06,-1.06],[.36,-.62],[.3,-.26],[-.06,-.42]],rose:[[-.02,-.8],[-.32,-1.12],[-.8,-1.08],[-.72,-.78],[-.4,-.5]],tiny2:[[-.34,-.72],[-.3,-.98],[0,-.98],[.14,-.62],[-.08,-.46]],drop:[[-.48,-.78],[-.05,-.82],[.1,-.3],[-.02,.36],[-.36,.52],[-.68,.12],[-.66,-.42]],long:[[-.44,-.68],[-.02,-.64],[.1,0],[.06,.82],[-.3,1.12],[-.68,.8],[-.66,0]],xlong:[[-.42,-.56],[0,-.5],[.14,.3],[.16,1.3],[-.24,1.75],[-.66,1.3],[-.62,.2]],longs:[[-.44,-.72],[-.06,-.66],[.04,0],[.02,.95],[-.3,1.35],[-.62,.95],[-.64,0]],puff:[[-.44,-.7],[-.04,-.7],[.16,-.1],[.12,.62],[-.3,.86],[-.74,.6],[-.74,-.1]]};
 const up=['prick','crop','bat','tiny','wing','semi'].includes(b.ear),ear=(dx,dy,back)=>{const e=pg.sub(),P=(EAR[b.ear]||EAR.drop).map(([x,y])=>[C[0]+(x+dx)*R,C[1]+(y*(pup&&up?.82:1)+dy)*R]);if(b.ear==='prick'||b.ear==='crop')P.k=.62;const el2=['longs','wing'].includes(b.ear)||['silk','feather','shaggy','long','cord'].includes(coat)&&!up?Math.max(6,fl*1.1):up?Math.min(2.5,fl*.4):fl*.5;
  if(b.ear==='puff'||curl(coat)&&!up)puffs(e,P,eTone,3.6);else if(el2>1)tuft(e,P,eTone,el2,{step:1.7,w:1.8,fall:up?.35:.8,dx:up?-.5:-.1});const p=e.shape(P,eTone);e.rough(p,1.1);
  if(up&&!back&&b.ear!=='semi')e.atop(x=>{const m=P.reduce((a,v)=>[a[0]+v[0]/P.length,a[1]+v[1]/P.length],[0,0]);x.fillStyle=mix(lum(eTone)<.3?'#8A6470':'#E9A894',eTone,.25);x.globalAlpha=.85;const I=P.map(v=>[m[0]+(v[0]-m[0])*.56+R*.07,m[1]+(v[1]-m[1])*.6+R*.05]);I.k=P.k;x.fill(spl(I))});
  const box=[C[0]-R*1.3,C[1]-R*2,R*2,R*4];if(curl(coat))swirls(e,box,46,3.4,[lite(eTone,.4),shade(eTone)],.6);else strokes(e,box,130,up?4.5:7,()=>up?-1.9:1.7,[lite(eTone,.45),shade(eTone)],1,.42);if(!up)e.atop(x=>{x.fillStyle='rgba(58,34,70,.16)';x.fillRect(...e.b)});e.grain(.5);if(!up&&!back){const E=lum(eTone)<.32?mix(eTone,'#0F0B18',.6):mix(eTone,'#5A2F3C',.45),n=P.length;e.pen(P.slice(Math.floor(n*.25),n-1),E,1.4,.55)}if(b.ear==='semi'&&!back)e.pen([P[2],[P[2][0]+R*.2,P[2][1]+R*.22],P[4]],shade(eTone),1.3,.7);if(back)e.all('rgba(40,24,58,.34)',1);return e};
 // ---- голова: глаз, нос, рот
 const fc=pg.sub(),mk0=b.mark,lit=lum(mk0==='mask'||mk0==='boxer'||mk0==='tan'&&0?b.c[1]:base)<.34,ec=[C[0]+R*.44,C[1]-R*.12],er=R*(b.mz<.35?.165:.145)*(pup?1.2:1),nose=b.id==='vizsla'||lum(base)<.45&&base==='#6D432D'?'#5A3A33':'#2B232C',H=R*.5*md;
 const x=fc.x;if(coat==='shaggy'&&!o.seeEye&&b.id!=='brt'){}
 x.fillStyle=lit?'rgba(255,240,214,.22)':'rgba(70,40,50,.2)';x.beginPath();x.ellipse(ec[0],ec[1],er*1.75,er*1.6,0,0,TAU);x.fill();
 if(o.closed)fc.pen([[ec[0]-er*1.2,ec[1]],[ec[0],ec[1]+er*.8],[ec[0]+er*1.2,ec[1]-er*.1]],lit?'#F0DEC8':INK,1.7);
 else{const ic={blue:'#79BFE8',amber:'#D99A3A'}[b.eye]||(lum(base)<.45?'#7A4A2E':'#4A3029');x.fillStyle=INK;x.beginPath();x.ellipse(ec[0],ec[1],er*1.16,er*1.2,0,0,TAU);x.fill();x.fillStyle=ic;x.beginPath();x.arc(ec[0],ec[1],er*.96,0,TAU);x.fill();x.fillStyle='#1E1622';x.beginPath();x.arc(ec[0]+er*.08,ec[1],er*(b.eye?.5:.7),0,TAU);x.fill();x.fillStyle='#FFFDF4';x.beginPath();x.arc(ec[0]+er*.32,ec[1]-er*.4,er*.33,0,TAU);x.arc(ec[0]-er*.3,ec[1]+er*.38,er*.14,0,TAU);x.fill();fc.pen([[ec[0]-er*1.3,ec[1]-er*.5],[ec[0],ec[1]-er*1.45],[ec[0]+er*1.3,ec[1]-er*.6]],lit?'#8F7F86':dark(base,.5),1.2,.8)}
 const ml2=lit||['mask','boxer'].includes(mk0)?'#B9A4A0':mix(INK,base,.12),N=[T[0]-R*.04,T[1]-H*.42];
 const my=T[1]+H*.42+(md>1.25?R*.14:0);fc.pen([[T[0]-R*.02,T[1]-H*.1],[T[0]-R*.1,my],[T[0]-ml*.35-R*.15,my+R*.13],[C[0]+R*.3,C[1]+R*.62],[C[0]+R*.18,C[1]+R*.44]],ml2,1.5,.85);
 if(o.tongue??(b.id.length%2)){const q=fc.sub?0:0;const tx=T[0]-ml*.32-R*.05;fc.shape([[tx-R*.13,my+R*.06],[tx+R*.14,my+R*.02],[tx+R*.13,my+R*.36],[tx-R*.02,my+R*.44],[tx-R*.15,my+R*.32]],'#E98A86');fc.pen([[tx,my+R*.08],[tx,my+R*.32]],'#C25F66',1,.8)}
 x.fillStyle=nose;const nz=[[-.24,-.2],[.02,-.27],[.2,-.12],[.14,.1],[-.06,.18],[-.2,.02]].map(([a,c])=>[N[0]+a*R,N[1]+c*R]);x.fill(spl(nz));x.fillStyle='rgba(255,250,240,.6)';x.beginPath();x.ellipse(N[0]+R*.02,N[1]-R*.13,R*.09,R*.045,-.15,0,TAU);x.fill();
 for(let i=0;i<4;i++){x.fillStyle=mix(base,INK,.6);x.globalAlpha=.55;x.beginPath();x.arc(T[0]-R*(.34+.13*(i%2)+i*.04),T[1]+R*(.02+.1*(i>>1)),R*.026,0,TAU);x.fill()}x.globalAlpha=1;
 x.globalAlpha=.3;x.fillStyle='#F08A78';x.beginPath();x.ellipse(C[0]+R*.1,C[1]+R*.36,R*.24,R*.15,0,0,TAU);if(!lit&&!fluffy(coat))x.fill();x.globalAlpha=1;
 // борода, усы, чёлка
 const beard=coat==='wire'||coat==='shaggy'||coat==='cord'||coat==='silk'||coat==='curls',bc=b.mark==='schn'||b.mark==='yorkie'?b.c[1]:b.mark==='saddle'?b.c[0]:base,hair=(X,Y,w,h2,n,l,dx,dy,c)=>{x.lineCap='round';for(let i=0;i<n;i++){const a=X+(r()-.5)*w,y=Y+(r()-.5)*h2,k=l*(.6+r()*.7);x.strokeStyle=mix(c,r()<.5?lite(c,.6):shade(c),.12+r()*.36);x.lineWidth=1.1+r()*1.1;x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+dx*k*.2,y+dy*k*.6,a+dx*k,y+dy*k);x.stroke()}};
 if(beard){const k=coat==='silk'?1.25:coat==='curls'?.6:1;hair(T[0]-ml*.42,T[1]+H*.45,ml*.9+R*.2,R*.32,46,R*.62*k,-.25,1,bc);hair(T[0]-ml*.35,T[1]-H*.05,ml*.7,R*.2,20,R*.5*k,-.45,.8,bc)}
 if(coat==='wire'||coat==='curls')hair(C[0]+R*.62,C[1]-R*.42,R*.42,R*.12,22,R*.36,.75,.45,b.mark==='schn'?b.c[1]:bc);
 if((coat==='shaggy'&&b.id!=='brt')||coat==='cord')hair(C[0]+R*.35,C[1]-R*.75,R*1.1,R*.4,70,R*.85,.35,.95,b.mark==='half'?b.c[1]:bc);
 if(coat==='silk'){hair(C[0]+R*.1,C[1]-R*.78,R*1.1,R*.3,46,R*.95,-.35,.9,b.mark==='pat'||b.mark==='head'?b.c[1]:bc);if(b.sz<.5)blob(fc,0,0,0,0,INK)}
 if(b.ear==='puff'||b.id==='poodle'||coat==='curly'){const v=pg.sub();puffs(v,ell(C[0]-R*.12,C[1]-R*.72,R*.62,R*.42),b.mark==='head'?b.c[1]:base,R*.24);v.shape(ell(C[0]-R*.12,C[1]-R*.72,R*.66,R*.46),b.mark==='head'?b.c[1]:base);swirls(v,[C[0]-R*1.1,C[1]-R*1.5,R*2,R*1.4],60,3.6,[hi,deep],.65);v.grain(.45);fc.add(v)}
 if(coat==='hairless'){hair(C[0]-R*.3,C[1]-R*.9,R*1.1,R*.4,120,R*1.3,-.65,.75,b.c[1]);for(const l of g.legs)hair(l.px,-9,lw*2.4,8,34,8,-.2,.8,b.c[1]);hair(q[3]?q[3][0]:q[1][0],q[1][1]-10,8,26,46,13,-.7,.6,b.c[1])}
 // ошейник
 const cn=pg.sub(),cc=o.collar||['#D8573F','#2F8C86','#E0A33A','#5A78B8'][[...b.id].reduce((a,c)=>a+c.charCodeAt(0),0)%4],a1=[C[0]-R*.95-(nt-1)*7,C[1]+R*.62],a2=[C[0]+R*.12+(nt-1)*4,C[1]+R*1.36+(nt-1)*4];
 if(coat!=='mane'&&coat!=='puffy'&&coat!=='cord'){cn.line([a1,[(a1[0]+a2[0])/2-1,(a1[1]+a2[1])/2+4.5],a2],cc,4.6);cn.grain(.5);cn.pen([a1,[(a1[0]+a2[0])/2-1,(a1[1]+a2[1])/2+6],a2],dark(cc,.45),1,.6);const z=cn.x;z.fillStyle='#E9B949';z.beginPath();z.arc(a2[0]-3,a2[1]+4.5,3.4,0,TAU);z.fill();z.fillStyle='rgba(255,250,225,.8)';z.beginPath();z.arc(a2[0]-4,a2[1]+3.5,1.1,0,TAU);z.fill();cn.atop(()=>{},1)}
 const only=o.part;if(only==='tail'){const e=new Page(bw,h,s,ox,-top,1);e.add(tl);e.pv=[tb[0]+ox,tb[1]-top];e.g={h,bw,ox,top:-top,W,L};return e}
 const over=['curl','over'].includes(t);if(!over&&only!=='body')pg.add(tl);pg.add(fz);if(up)pg.add(ear(.42,.05,1));pg.add(bd);if(over&&only!=='body')pg.add(tl);pg.add(cn);pg.add(fc);pg.add(ear(0,0,0));
 pg.g={h,bw,ox,top:-top,W,L};pg.pv=[tb[0]+ox,tb[1]-top];return pg};

/* ---------- голова спереди: поле 0..100 по ширине, голова около 22..78 на 18..85, как у костюмов ---------- */
const front=(id,o={})=>{const b0=get(id),px=o.px||240,alien=o.recolor,b=alien?{...b0,c:[alien[0],alien[2],alien[2],alien[1]],mark:'bib',eye:null}:b0,s=px/120,pg=new Page(120,120,s,10,16,b.id+'f'),r=pg.r,base=b.c[0],[c0,c1,c2,c3]=b.c,coat=b.coat,fl=(LONG[coat]||0)*.9,m=b.mark;
 const shade=c=>lum(c)<.3?mix(c,'#1B1424',.45):mix(c,'#5B3F63',.27),deep=shade(base),hi=lum(base)<.3?mix(base,'#A9A6C6',.34):lite(base,.5),w=26*(b.md>1.25?1.12:b.type==='sight'||b.hs<.85?.82:1)*(b.dome?1.04:1)*(coat==='curly'?.94:1),mw=(b.mz<.35?17:b.mz>1.05?10.5:13.5)*Math.min(1.25,b.md*.55+.5),my=b.mz<.35?63:66,cy=49,F=fl;
 const eT=['ears','head','part','pat','mask','tick','belt','houndp','merle','bern','yorkie','half','spots','crest'].includes(m)?c1:c0;
 const add=(P,col,k=1,rf=1.4)=>{const u=pg.sub();if(F){if(coat==='curly'||coat==='curls')puffs(u,P,col,4*k);else if(!['smooth','hairless','lion'].includes(coat))tuft(u,P,col,F*k,{step:1.8,w:1.9,fall:.45,dx:0,dy:.8,if:coat==='feather'?()=>false:null})}const p=u.shape(P,col);u.rough(p,rf);return u};
 // уши: правое в долях, левое зеркально
 const E={prick:[[23,33],[25,14],[23,-7],[12,6],[4,20]],crop:[[21,32],[22,8],[18,-13],[9,3],[4,20]],bat:[[22,34],[32,14],[29,-9],[15,-2],[5,20]],tiny:[[20,24],[21,9],[18,3],[9,11],[8,19]],wing:[[21,34],[39,20],[38,-2],[22,-1],[7,18]],semi:[[22,32],[26,14],[24,1],[13,6],[5,20]],button:[[7,20],[18,10],[31,14],[29,34],[24,38],[15,28]],rose:[[8,21],[20,12],[36,14],[33,22],[24,32]],tiny2:[[14,20],[22,15],[29,20],[26,31],[20,29]],drop:[[10,20],[24,15],[36,28],[37,50],[29,60],[23,46],[20,32]],long:[[11,21],[25,18],[38,36],[41,66],[33,80],[25,66],[23,42]],xlong:[[12,23],[26,22],[41,44],[45,78],[35,94],[26,78],[23,46]],longs:[[11,20],[25,18],[37,36],[39,70],[31,90],[24,70],[22,42]],puff:[[12,20],[27,16],[38,32],[39,56],[30,66],[22,52],[20,34]]}[b.ear]||[[10,20],[24,15],[36,28],[37,50],[29,60],[23,46]],up=['prick','crop','bat','tiny','wing','semi'].includes(b.ear),eb=pg.sub(),
 ears=g=>{for(const d of[1,-1]){const P=E.map(([x,y])=>[50+d*(x*w/26),y]);if(b.ear==='prick'||b.ear==='crop')P.k=.6;const u=pg.sub(),l=['longs','wing'].includes(b.ear)?7:F*(up?.45:.9)+(['feather','silk'].includes(coat)&&!up?5:0);if(b.ear==='puff'||curl(coat)&&!up)puffs(u,P,eT,4);else if(l>1)tuft(u,P,eT,l,{step:1.7,w:1.9,fall:up?.3:.75,dx:up?d*.5:0,dy:.9});u.rough(u.shape(P,eT),1.3);
  if(up&&b.ear!=='semi')u.atop(x=>{const M=P.reduce((a,v)=>[a[0]+v[0]/P.length,a[1]+v[1]/P.length],[0,0]),I=P.map(v=>[M[0]+(v[0]-M[0])*.58,M[1]+(v[1]-M[1])*.62+1]);I.k=P.k;x.fillStyle=mix(lum(eT)<.3?'#8A6470':'#E9A894',eT,.22);x.fill(spl(I))});
  if(b.ear==='semi')u.atop(x=>{x.fillStyle=mix(eT,'#2A1A3A',.2);x.fill(spl([[50+d*25*w/26,0],[50+d*13*w/26,5],[50+d*22*w/26,14]]))});
  if(curl(coat)&&!up)swirls(u,[0,0,100,100],160,4,[lite(eT,.4),shade(eT)],.6);else strokes(u,[0,-14,100,110],260,up?5:8,()=>up?-1.57:1.57,[lite(eT,.45),shade(eT)],1.1,.42);if(!up)u.all('rgba(58,34,70,.12)',1);u.grain(.5);g.add(u)}};
 // грудь
 if(!o.noBody){const P=[[22,113],[25,92],[38,83],[62,83],[75,92],[78,113],[50,122]],u=add(P,base,1.2);if(['bib','tri','husky','ura','houndp','hound','merle','boxer','feat','schn','yorkie'].includes(m))blob(u,50,104,13,20,m==='hound'||m==='boxer'||m==='merle'?c2||c1:m==='houndp'?c0:c1,{fur:F||2});if(m==='tan')for(const d of[-1,1])blob(u,50+d*10,102,7,6,c1,{fur:1});strokes(u,[15,80,70,40],160,F>4?9:5,()=>1.57,[hi,deep],1.1,.45);u.atop(x=>{const z=x.createLinearGradient(0,82,0,98);z.addColorStop(0,'rgba(60,40,84,.5)');z.addColorStop(1,'rgba(60,40,84,0)');x.fillStyle=z;x.fillRect(0,78,100,40)});u.grain(.5);
  const cc=['#D8573F','#2F8C86','#E0A33A','#5A78B8'][[...b.id].reduce((a,c)=>a+c.charCodeAt(0),0)%4],n=pg.sub();n.line([[29,90],[50,99],[71,90]],cc,5.4);n.grain(.5);n.x.fillStyle='#E9B949';n.x.beginPath();n.x.arc(50,102,4.4,0,TAU);n.x.fill();n.x.fillStyle='rgba(255,250,225,.8)';n.x.beginPath();n.x.arc(48.700,100.500,1.4,0,TAU);n.x.fill();pg.add(u);if(coat!=='cord')pg.add(n)}
 if(up||b.ear==='rose')ears(pg);
 const hd=[[50,17],[50+w*.72,22],[50+w*1.04,42],[50+w*.92,62],[50+mw*1.15,80],[50,86],[50-mw*1.15,80],[50-w*.92,62],[50-w*1.04,42],[50-w*.72,22]],h=add(hd,base,b.coat==='mane'?1.5:1);
 const B=(x,y,a,q,c,O)=>blob(h,x,y,a,q,c,{fur:Math.max(1.4,F*.4),...O}),muz=(c,k=1)=>B(50,my+3,mw*1.22*k,15*k,c),blaze=(c,k=1)=>{h.atop(x=>{x.fillStyle=c;x.fill(spl([[50,12],[50+3.6*k,30],[50+5*k,47],[50+mw*1.15,60],[50+mw*1.1,78],[50,90],[50-mw*1.1,78],[50-mw*1.15,60],[50-5*k,47],[50-3.6*k,30]]))})},brow=c=>{for(const d of[-1,1])B(50+d*12,35,4,2.8,c,{fur:0})},cheek=c=>{for(const d of[-1,1])B(50+d*w*.74,66,9,9,c)},side2=c=>{for(const d of[-1,1])B(50+d*w*.68,38,w*.62,22,c)};
 ({bib(){blaze(c1,.9)},tri(){const t=c2||c1;cheek(t);blaze(c1);brow(t)},tan(){muz(c1);cheek(c1);brow(c1)},saddle(){B(50,22,w*.8,9,mix(c0,c1,.8),{a:.75});if(b.id==='gsd'||b.id==='gsdl')muz(c1,1)},hound(){blaze(c2)},houndp(){side2(c1);blaze(c0,1.2)},mask(){muz(c1,1.12);if(!F)for(const d of[-1,1])B(50+d*13,47,7,6,c1,{a:.55,fur:0})},feat(){cheek(c1);muz(c1,.8)},ura(){cheek(c1);muz(c1,1.05);brow(c1)},husky(){cheek(c1);for(const d of[-1,1])B(50+d*13,50,12,13,c1);muz(c1,1.15);for(const d of[-1,1])B(50+d*11,33,5,4,c1)},head(){side2(c1);blaze(c0,1.2)},part(){side2(c1);blaze(c0,1.3)},pat(){B(50+w*.62,38,w*.66,23,c1);if(b.id.length%2)B(50-w*.66,36,w*.6,20,c1);blaze(c0,1.2)},blot(){for(let i=0;i<7;i++)B(26+r()*48,22+r()*56,3+r()*4,3+r()*4,c1,{fur:0})},bern(){side2(c1);blaze(c0,1.5)},boxer(){muz(c1,1.12);blaze(c2,.55);muz(c1,.95)},half(){},eye(){B(50+13,44,11,12,c1)},crest(){},schn(){muz(c1,1.2);brow(c1);cheek(c1)},yorkie(){muz(c1,1.6);cheek(c1);B(50,48,w,24,c1)},heel(){side2(c1);cheek(c2)},merle(){for(let i=0;i<12;i++)B(24+r()*52,20+r()*40,3+r()*4,3+r()*4,c1);if(c2)blaze(c2);if(c3)cheek(c3)},spots(){for(let i=0;i<15;i++)B(24+r()*52,20+r()*62,1.6+r()*2,1.6+r()*2,c1,{fur:0})},belt(){for(let i=0;i<110;i++)B(24+r()*52,20+r()*62,.9,.9,c1,{fur:0,a:.7})},tick(){side2(c1);muz(mix(c0,c1,.4));blaze(mix(c0,c1,.2),.6)},brind(){for(let i=0;i<14;i++){const x=26+i*3.6;h.atop(()=>h.pen([[x,22+r()*6],[x+(x-50)*.12,42],[x+(x-50)*.1,58]],c1,2,.55))}muz(c1)},grey(){muz(c1,.9)}}[m]||(()=>{}))();
 h.atop(x=>{const L=lum(base)<.34?.14:.4;for(const[a,y,A,c]of[[40,30,30,`rgba(255,246,214,${L})`],[50,92,30,'rgba(66,44,88,.3)'],[76,64,24,'rgba(66,44,88,.18)']]){const z=x.createRadialGradient(a,y,0,a,y,A);z.addColorStop(0,c);z.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));x.fillStyle=z;x.fillRect(0,-10,110,130)}});
 const an=(x,y)=>Math.atan2(y-58,(x-50)*1.2),cs=[hi,hi,deep,mix(base,'#F0A060',.35)];if(curl(coat))swirls(h,[18,10,64,80],170,4.2,[hi,deep],.6);else if(!['bare','hairless'].includes(coat))strokes(h,[18,10,64,80],F>4?420:260,F>4?9:5,an,cs,1.1,lum(base)>.85?.34:.42);h.grain(.5);
 const cd=lum(base)<.32?mix(base,'#0F0B18',.6):mix(base,'#6A3A3E',.5);if(b.wrk)h.atop(()=>{for(let i=0;i<b.wrk*2;i++)h.pen([[39-i,30+i*5],[50,33+i*5],[61+i,30+i*5]],cd,1.6,.6);for(const d of[-1,1])h.pen([[50+d*20,56],[50+d*17,66],[50+d*19,76]],cd,1.4,.5)});if(!F||F<4)h.atop(()=>{for(const d of[-1,1])h.pen([[50+d*mw*.7,53],[50+d*mw*1.2,62],[50+d*mw*1.05,75]],cd,1.3,.4)});
 pg.add(h);
 const f=pg.sub(),x=f.x,lit=lum(['mask','boxer','tan'].includes(m)?mix(c0,c1,.5):m==='yorkie'?c1:base)<.36,ex=b.mz<.35?14:12.5,ic={blue:'#79BFE8',amber:'#D99A3A'}[b.eye]||'#4A3029',er=b.mz<.35?5.6:4.9;
 if(!o.noEyes)for(const d of[-1,1]){const X=50+d*ex,Y=47;x.fillStyle=lit?'rgba(255,240,214,.2)':'rgba(70,40,50,.18)';x.beginPath();x.ellipse(X,Y,er*1.55,er*1.45,0,0,TAU);x.fill();x.fillStyle=INK;x.beginPath();x.ellipse(X,Y,er*1.1,er*1.14,0,0,TAU);x.fill();x.fillStyle=ic;x.beginPath();x.arc(X,Y,er*.92,0,TAU);x.fill();x.fillStyle='#1E1622';x.beginPath();x.arc(X,Y,er*(b.eye?.46:.68),0,TAU);x.fill();x.fillStyle='#FFFDF4';x.beginPath();x.arc(X+1.6,Y-1.900,er*.32,0,TAU);x.arc(X-1.500,Y+1.900,er*.14,0,TAU);x.fill();f.pen([[X-er*1.2,Y-er*.5],[X,Y-er*1.35],[X+er*1.2,Y-er*.5]],lit?'#8F7F86':dark(base,.5),1.3,.8)}
 const mc=lum(['mask','boxer'].includes(m)?c1:['bib','tri','husky','ura','houndp','hound','head','part','pat','bern','tan','schn','yorkie'].includes(m)?(m==='hound'?c2:m==='houndp'||m==='head'||m==='part'||m==='pat'||m==='bern'?c0:c1):base)<.36?'#C9B4AE':INK,ny=my-6;
 f.pen([[50,ny+5],[50,ny+11]],mc,1.8,.9);f.pen([[50,ny+11],[45,ny+15],[50-mw*.8,ny+11.500]],mc,1.8,.9);f.pen([[50,ny+11],[55,ny+15],[50+mw*.8,ny+11.500]],mc,1.8,.9);
 if(b.id.length%2){f.shape([[46.500,ny+13.500],[53.500,ny+13.500],[53.200,ny+20],[50,ny+22.500],[46.800,ny+20]],'#E98A86');f.pen([[50,ny+14],[50,ny+19.500]],'#C25F66',1.1,.8)}
 x.fillStyle=base==='#6D432D'?'#5A3A33':'#2B232C';x.fill(spl([[42.500,ny-1.500],[46,ny-4.500],[54,ny-4.500],[57.500,ny-1.500],[54,ny+4],[50,ny+5.600],[46,ny+4]]));x.fillStyle='rgba(255,250,240,.6)';x.beginPath();x.ellipse(48.500,ny-2.300,3.200,1.300,-.1,0,TAU);x.fill();
 if(!lit&&F<5){x.globalAlpha=.3;x.fillStyle='#F08A78';for(const d of[-1,1]){x.beginPath();x.ellipse(50+d*w*.68,60,5,3.200,0,0,TAU);x.fill()}x.globalAlpha=1}
 const bc=m==='schn'||m==='yorkie'?c1:base,hair=(X,Y,A,q,n,l,sp,c)=>{x.lineCap='round';for(let i=0;i<n;i++){const u=(r()-.5)*2,a=X+u*A,y=Y+(r()-.5)*q,k=l*(.6+r()*.7);x.strokeStyle=mix(c,r()<.5?lite(c,.6):shade(c),.12+r()*.36);x.lineWidth=1.2+r()*1.2;x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+u*sp*.3,y+k*.6,a+u*sp,y+k);x.stroke()}};
 if(['wire','shaggy','cord','silk'].includes(coat)||coat==='curls'){const k=coat==='curls'?.6:1;hair(50,ny+13,mw,5,70,13*k,5,bc);for(const d of[-1,1])hair(50+d*8,ny+5,6,4,26,10*k,d*7,bc);x.fillStyle='#2B232C';x.beginPath();x.ellipse(50,ny,6.800,4.600,0,0,TAU);x.fill()}
 if(coat==='wire')for(const d of[-1,1])hair(50+d*12,37,5,3,20,8,d*3,m==='schn'?c1:bc);
 if((coat==='shaggy'&&b.id!=='brt')||coat==='cord')hair(50,24,22,10,150,22,8,m==='half'?c1:bc);
 if(coat==='silk'){hair(50,20,20,6,70,15,26,['pat','head'].includes(m)?c1:bc);if(b.sz<.45){x.fillStyle='#E0567A';for(const d of[-1,1]){x.beginPath();x.ellipse(50+d*5,17,5,3.200,d*.4,0,TAU);x.fill()}}}
 if(coat==='curly'||b.ear==='puff'){const v=pg.sub(),c=m==='head'?c1:base;puffs(v,ell(50,20,17,11),c,5);v.shape(ell(50,20,18,12),c);swirls(v,[25,0,50,34],70,4,[hi,deep],.65);v.grain(.45);f.add(v)}
 if(coat==='hairless'){hair(50,14,14,6,130,26,24,c1)}
 pg.add(f);if(!up&&b.ear!=='rose')ears(pg);return pg};
return{side,front,get,INK}})();

/* ---------- вещи, двор, статуэтки ---------- */
window.DVOR=(()=>{
const K=window.KIST,S=window.SOBAKA,{TAU,mix,dark,lite,lum,ell,limb,spl,Page,tuft,puffs,strokes,swirls,blob,walk,rnd}=K;
// Перевод плоского рисунка (svg) в гуашь: без чёрных контуров, с зерном и карандашом
const mat=t=>{let m=new DOMMatrix();for(const[,f,a]of(t||'').matchAll(/(\w+)\(([^)]*)\)/g)){const n=a.trim().split(/[\s,]+/).map(Number);if(f==='translate')m=m.translate(n[0],n[1]||0);if(f==='scale')m=m.scale(n[0],n[1]??n[0]);if(f==='rotate')m=n.length>1?m.translate(n[1],n[2]).rotate(n[0]).translate(-n[1],-n[2]):m.rotate(n[0])}return m};
const isInk=c=>{if(!c||c==='none')return false;return lum(c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c)<.16};
const six=c=>c==='none'||!c?c:c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c.slice(0,7);
const soft=c=>{const m=mix(c,'#8A7A62',.1);return lum(c)>.96?'#FBF5E8':m};
const svg=(pg,markup)=>{const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`,'image/svg+xml'),k0=1;
 const go=(e,m,st)=>{const g=n=>e.getAttribute(n);m=m.multiply(mat(g('transform')));st={...st};for(const n of['fill','stroke','stroke-width','opacity','fill-opacity','stroke-dasharray'])if(g(n)!=null)st[n]=n==='opacity'?(st.opacity??1)*g(n):g(n);
  if(e.children.length&&e.tagName!=='text'){for(const c of e.children)go(c,m,st);return}
  let p=new Path2D();const f=n=>+(g(n)||0);switch(e.tagName){case'path':p=new Path2D(g('d'));break;case'circle':p.arc(f('cx'),f('cy'),f('r'),0,TAU);break;case'ellipse':p.ellipse(f('cx'),f('cy'),f('rx'),f('ry'),0,0,TAU);break;case'rect':p.roundRect?p.roundRect(f('x'),f('y'),f('width'),f('height'),f('rx')):p.rect(f('x'),f('y'),f('width'),f('height'));break;default:return}
  const w=new Path2D();w.addPath(p,m);const sc=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c)),u=pg.sub(),x=u.x;let fill=six(st.fill??'#000000'),str=six(st.stroke),sw=+(st['stroke-width']||1)*sc;const op=(st.opacity??1)*(st['fill-opacity']??1);
  if(fill&&fill!=='none'){fill=soft(fill);x.fillStyle=fill;x.fill(w);if(sw<4&&str&&isInk(str)){x.strokeStyle=fill;x.lineWidth=sw*.55;x.lineJoin='round';x.stroke(w)}
   u.rough(w,1.1);const b=u.b;u.atop(q=>{const z=q.createLinearGradient(0,b[1],b[2]*.25,b[1]+b[3]);z.addColorStop(0,'rgba(255,244,205,.26)');z.addColorStop(.5,'rgba(255,244,205,0)');z.addColorStop(1,'rgba(72,48,96,.2)');q.fillStyle=z;q.fillRect(...b)});
   strokes(u,b,Math.min(420,b[2]*b[3]/34),6.5,()=>1.15,[lite(fill,.45),lum(fill)<.3?mix(fill,'#1B1424',.4):mix(fill,'#5B3F63',.28)],1,.34);u.grain(.5);u.atop(()=>u.line(w,dark(fill,lum(fill)>.8?.3:.42),1.25,.5))}
  if(str&&str!=='none'&&!(isInk(str)&&fill&&fill!=='none'&&sw<4)){x.save();x.strokeStyle=isInk(str)?'#5A4A4E':soft(str);x.lineWidth=isInk(str)?sw*.8:sw;x.lineCap='round';x.lineJoin='round';if(st['stroke-dasharray']){x.setLineDash(st['stroke-dasharray'].split(' ').map(v=>v*sc));x.lineCap='butt'}x.stroke(w);x.restore();if(sw>3)u.grain(.45)}
  pg.add(u,op)};
 for(const c of doc.documentElement.children)go(c,new DOMMatrix(),{});return pg};
const sheet=(vb,px,seed)=>new Page(vb[2],vb[3],px/vb[2],-vb[0],-vb[1],seed);
const cache={},url=(k,f,jpg)=>cache[k]??=(()=>{const c=f();return(c.c||c).toDataURL(jpg?'image/jpeg':'image/png',.9)})();
const wrap=(vb,href,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" aria-hidden="true"${extra}><image x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" href="${href}"/></svg>`;
// ---------- природа ----------
const oval=(pg,x,y,w,h,c)=>{const g=pg.sub(),t='#A8543A';const T=limb([[x-2,y,w*.075+2],[x,y-h*.3,w*.05+1.5],[x+1,y-h*.6,1.4]]);g.rough(g.shape(T,t),1);for(const d of[-1,1])g.line([[x,y-h*.28],[x+d*w*.16,y-h*.42],[x+d*w*.2,y-h*.58]],t,2.4);g.grain(.5);
 const l=pg.sub(),P=[[x-w*.08,y-h],[x+w*.32,y-h*.88],[x+w*.48,y-h*.58],[x+w*.36,y-h*.3],[x+w*.05,y-h*.24],[x-w*.34,y-h*.3],[x-w*.5,y-h*.56],[x-w*.36,y-h*.86]];l.rough(l.shape(P,c),2);l.atop(q=>{const z=q.createRadialGradient(x-w*.2,y-h*.8,2,x,y-h*.55,h*.5);z.addColorStop(0,'rgba(255,250,200,.5)');z.addColorStop(1,'rgba(30,86,84,.32)');q.fillStyle=z;q.fillRect(...l.b)});strokes(l,[x-w*.6,y-h,w*1.2,h*.8],160,7,()=>2.2,[lite(c,.5),mix(c,'#1F6A63',.5)],1.2,.4);l.grain(.6);l.atop(()=>{for(let i=0;i<4;i++){const a=x-w*.28+i*w*.17,b=y-h*(.44+.3*pg.r());l.pen([[a-w*.1,b+h*.12],[a-w*.05,b],[a+w*.08,b-h*.05],[a+w*.12,b+h*.05],[a+w*.03,b+h*.08]],lite(c,.7),1.5,.7)}});pg.add(g);pg.add(l);const g2=pg.sub();g2.line([[x,y-h*.2],[x+w*.02,y-h*.5]],t,2,.7);g2.line([[x,y-h*.34],[x-w*.12,y-h*.5]],t,1.5,.6);pg.add(g2)};
const fir=(pg,x,y,w,h,c)=>{const g=pg.sub();g.rough(g.shape(limb([[x,y,w*.06+1.4],[x,y-h*.9,1]]),'#94453A'),.9);g.grain(.5);pg.add(g);for(let i=0;i<4;i++){const u=pg.sub(),b=y-h*(.12+i*.2),t=y-h*(.52+i*.165),W=w*(.5-i*.1);const P=[[x,t],[x+W*.5,(b+t)/2+2],[x+W,b],[x+W*.5,b-2.500],[x,b+1.500],[x-W*.55,b-2.500],[x-W,b+1],[x-W*.5,(b+t)/2+2]];P.k=.35;u.rough(u.shape(P,mix(c,'#173F4A',.24-i*.08)),1.8);strokes(u,[x-W,t,W*2,b-t],70,7,(a)=>a<x?2.1:1,[lite(c,.4),mix(c,'#143642',.5)],1.2,.5);u.grain(.55);pg.add(u)}pg.line([[x,y-h*.1],[x,y-h*.8]],'#A8503F',1.300,.55)};
const bush=(pg,x,y,w,h,c)=>{const u=pg.sub(),P=[[x-w*.5,y-h*.1],[x-w*.42,y-h*.55],[x-w*.12,y-h*.95],[x+w*.2,y-h*.88],[x+w*.46,y-h*.5],[x+w*.5,y-h*.08],[x,y+1]];u.rough(u.shape(P,c),1.8);u.atop(q=>{const z=q.createLinearGradient(0,y-h,0,y);z.addColorStop(0,'rgba(255,250,200,.4)');z.addColorStop(1,'rgba(20,70,76,.36)');q.fillStyle=z;q.fillRect(...u.b)});strokes(u,[x-w/2,y-h,w,h],90,6,()=>2,[lite(c,.5),mix(c,'#1F6A63',.5)],1.1,.45);u.grain(.55);u.atop(()=>{for(const d of[-.2,.14])u.pen([[x+w*(d-.12),y-h*.3],[x+w*(d-.08),y-h*.62],[x+w*(d+.1),y-h*.66],[x+w*(d+.1),y-h*.46],[x+w*d,y-h*.44]],lite(c,.7),1.4,.75)});pg.add(u);for(const d of[-.12,0,.12])pg.pen([[x,y],[x+w*d,y-h*.2],[x+w*d*1.7,y-h*.36]],'#9A4D3E',1.500,.7)};
const grass=(pg,x,y,n,c)=>{for(let i=0;i<n;i++){const a=(pg.r()-.5)*7;pg.pen([[x+a*.4,y],[x+a*.7,y-4],[x+a,y-7-pg.r()*4]],c,1.300,.8)}};
const flower=(pg,x,y,c)=>{pg.pen([[x,y],[x+.6,y-5],[x,y-9]],'#4E8B57',1.200,.9);const g=pg.x;g.fillStyle=c;for(let i=0;i<5;i++){const a=i/5*TAU;g.beginPath();g.ellipse(x+Math.cos(a)*2.200,y-10+Math.sin(a)*2.200,1.900,1.400,a,0,TAU);g.fill()}g.fillStyle='#FFE08A';g.beginPath();g.arc(x,y-10,1.300,0,TAU);g.fill()};
const cloud=(pg,x,y,w,a)=>{const u=pg.sub();puffs(u,ell(x,y,w,w*.2),'#FFFDF6',w*.17);u.shape(ell(x,y,w,w*.24),'#FFFDF6');u.grain(.4);pg.add(u,a)};
const house=(pg,L,paint)=>{const wall=paint?paint[1]:'#C98B57',roof=paint?paint[2]:L>=5?'#3F87AE':'#BE5140',big=L>=9,x0=big?26:40,x1=big?152:136,top=big?140:164,g=236;
 const sh=pg.x;sh.fillStyle='rgba(38,70,48,.24)';sh.beginPath();sh.ellipse((x0+x1)/2+6,g+3,(x1-x0)*.62,8,0,0,TAU);sh.fill();
 const plank=(P,c,n,box,v)=>{const u=pg.sub();P.k=0;u.rough(u.shape(P,c),1.6);u.atop(q=>{const z=q.createLinearGradient(box[0],box[1],box[0]+box[2],box[1]+box[3]);z.addColorStop(0,'rgba(255,244,205,.36)');z.addColorStop(1,'rgba(72,44,96,.3)');q.fillStyle=z;q.fillRect(...u.b)});strokes(u,box,220,13,()=>v?1.57:0,[lite(c,.4),dark(c,.35)],1,.42);u.grain(.5);u.atop(()=>{for(let i=1;i<n;i++){const t=i/n;v?u.pen([[box[0]+box[2]*t,box[1]],[box[0]+box[2]*t+.8,box[1]+box[3]*.5],[box[0]+box[2]*t,box[1]+box[3]]],dark(c,.5),1.700,.6):u.pen([[box[0],box[1]+box[3]*t],[box[0]+box[2]*.5,box[1]+box[3]*t+1],[box[0]+box[2],box[1]+box[3]*t]],dark(c,.5),1.700,.6)}for(let i=0;i<3;i++){const X=box[0]+box[2]*(.15+pg.r()*.7),Y=box[1]+box[3]*(.15+pg.r()*.7);u.pen([[X-5,Y],[X,Y-2.500],[X+5,Y],[X,Y+2.500],[X-4,Y+.5]],dark(c,.4),1,.6)}});pg.add(u)};
 plank([[x0,g],[x0+1,top],[x1-1,top],[x1,g]],wall,6,[x0,top,x1-x0,g-top],0);
 if(big)for(const x of[x0-9,x1-15]){plank([[x,g],[x,top-18],[x+24,top-18],[x+24,g]],lite(wall,.25),3,[x,top-18,24,g-top+18],1);const u=pg.sub(),P=[[x-5,top-16],[x+12,top-52],[x+29,top-16]];P.k=.1;u.rough(u.shape(P,'#7A62B8'),1.5);strokes(u,[x-5,top-52,34,36],60,6,()=>1.9,['#B9A6E6','#4A3A80'],1.200,.5);u.grain(.5);pg.add(u);pg.line([[x+12,top-52],[x+12,top-62]],'#6B4A3A',1.600);const f=pg.sub();f.shape([[x+12,top-62],[x+23,top-59],[x+12,top-54]],'#E9B949');f.grain(.5);pg.add(f)}
 const door=pg.sub(),cx=(x0+x1)/2,D=[[cx-22,g],[cx-22.500,g-24],[cx-14,g-42],[cx,g-48],[cx+14,g-42],[cx+22.500,g-24],[cx+22,g]];D.k=.7;door.rough(door.shape(D,'#4B2E33'),1);door.atop(q=>{const z=q.createLinearGradient(0,g-48,0,g);z.addColorStop(0,'rgba(20,8,24,.6)');z.addColorStop(1,'rgba(150,90,60,.3)');q.fillStyle=z;q.fillRect(...door.b)});door.grain(.4);pg.add(door);pg.pen([...D.map(p=>[(p[0]-cx)*1.1+cx,p[1]-(p[1]<g?1.500:0)])],lite(wall,.55),3,.9);
 const rf=pg.sub(),A=[[x0-14,top+4],[cx,top-(big?48:58)],[x1+14,top+4],[x1+6,top+9],[x0-6,top+9]];A.k=.12;rf.rough(rf.shape(A,roof),1.8);rf.atop(q=>{const z=q.createLinearGradient(x0,0,x1,0);z.addColorStop(0,'rgba(255,244,205,.36)');z.addColorStop(1,'rgba(60,34,90,.34)');q.fillStyle=z;q.fillRect(...rf.b);for(let r=0;r<7;r++)for(let i=0;i<20;i++){const X=x0-16+i*9+(r%2)*4.500,Y=top+6-r*9;rf.pen([[X,Y-6],[X+1,Y],[X+4.500,Y+2.500],[X+8,Y],[X+9,Y-6]],pg.r()<.5?dark(roof,.45):lite(roof,.4),1.400,.55)}});rf.grain(.5);pg.add(rf);
 const bn=pg.sub();svg(bn,`<g transform="translate(${cx} ${top-13}) rotate(-6) scale(.95)"><path d="M-9-4H9A5 5 0 1 1 15 1A5 5 0 1 1 9 5H-9A5 5 0 1 1-15 1A5 5 0 1 1-9-4Z" fill="#FFF6E4"/></g>`);pg.add(bn)};
const yard=(L,night,paint,s,only)=>{const pg=new Page(360,330,s,0,0,'двор'+(night?1:0)),x=pg.x,N=(a,b)=>night?b:a,at=k=>only?only.includes(k):L>=k;
 // небо: размытая заливка и крап
 const z=x.createLinearGradient(0,0,0,220);N(['#F6F3E6','#CFE3F0','#A9CDE8'],['#1D2A52','#3B4E86','#7F86B4']).forEach((c,i)=>z.addColorStop(i/2,c));x.fillStyle=z;x.fillRect(0,0,360,330);for(let i=0;i<3400;i++){x.fillStyle=N(['rgba(255,255,255,.3)','rgba(120,170,215,.13)'],['rgba(150,170,230,.09)','rgba(16,20,50,.16)'])[i%2];x.beginPath();x.ellipse(pg.r()*360,pg.r()*215,.5+pg.r()*1.8,.4+pg.r()*1.1,pg.r()*3,0,TAU);x.fill()}
 if(night){const u=pg.sub();u.shape(ell(296,50,20,20),'#FFF0C2');u.grain(.5);u.x.globalCompositeOperation='destination-out';u.x.beginPath();u.x.arc(305,44,17,0,TAU);u.x.fill();u.x.globalCompositeOperation='source-over';pg.add(u);for(let i=0;i<34;i++){x.fillStyle=`rgba(255,244,205,${.4+pg.r()*.6})`;x.beginPath();x.arc(pg.r()*360,pg.r()*120,.6+pg.r()*1.200,0,TAU);x.fill()}}
 else{x.fillStyle='rgba(255,226,140,.35)';x.beginPath();x.arc(300,46,32,0,TAU);x.fill();const u=pg.sub();u.rough(u.shape(ell(300,46,20,20),'#F8CE68'),2);u.grain(.5);pg.add(u);cloud(pg,88,50,38,.9);cloud(pg,206,30,26,.8)}
 const back=N('#9CCBB4','#33547A'),hillC=N('#A6CF86','#33685F'),mid=N('#8CC078','#2A5B52'),near=N('#6FAE68','#214D47');
 const land=(P,c,box,n,len)=>{const u=pg.sub();u.rough(u.shape(P,c),2.200);strokes(u,box,n,len,(a,b)=>-1.9+.5*Math.sin(a*.05),[lite(c,N(.42,.16)),mix(c,'#1F5F5A',.42),mix(c,'#E4D66A',N(.3,.08))],1.400,.36);u.grain(.55);pg.add(u)};
 land([[-20,175],[40,146],[120,150],[210,136],[300,150],[380,132],[380,260],[-20,260]],back,[0,130,360,60],420,8);
 fir(pg,14,186,34,92,N('#5C9A80','#2B5E66'));fir(pg,196,176,28,70,N('#6BA88A','#31666C'));fir(pg,344,182,36,104,N('#5C9A80','#2B5E66'));fir(pg,222,180,22,50,N('#78B293','#38707A'));oval(pg,176,186,38,62,N('#B9D98C','#4B8577'));bush(pg,252,184,44,24,N('#8FC9A8','#3B7478'));bush(pg,280,186,36,18,N('#A5D59B','#437F78'));
 land([[-20,204],[60,182],[160,190],[260,180],[380,196],[380,345],[-20,345]],hillC,[0,178,360,90],820,8);
 if(at(4)){oval(pg,322,232,84,142,N('#9CCB7A','#3F7E6A'));for(const[a,b]of[[300,128],[336,112],[318,158],[348,146],[296,166],[330,186]]){const u=pg.sub();u.rough(u.shape(ell(a,b,5.200,5.200),'#D8503F'),.8);u.grain(.5);u.x.fillStyle='rgba(255,240,220,.7)';u.x.beginPath();u.x.arc(a-1.600,b-1.800,1.200,0,TAU);u.x.fill();pg.add(u)}}
 if(at(3)){const u=pg.sub();for(const y of[192,206]){u.line([[-5,y],[120,y+1.500],[240,y-1],[365,y+1]],'#D9C7A2',4.400)}for(let i=0;i<14;i++){const X=2+i*27+(pg.r()-.5)*2,h=170+pg.r()*4,P=[[X,215],[X,h+8],[X+8,h],[X+16,h+8],[X+16,215]];P.k=.12;u.rough(u.shape(P,i%3?'#F8EFDC':'#EFE3C8'),1.200)}strokes(u,[0,165,360,52],300,9,()=>1.57,['#FFFDF4','#B79F86'],1,.45);u.grain(.5);if(night)u.all('rgba(40,50,110,.34)',1);pg.add(u)}
 land([[-20,224],[80,212],[200,217],[380,210],[380,345],[-20,345]],mid,[0,208,360,60],560,8);land([[-20,266],[90,256],[210,262],[380,252],[380,345],[-20,345]],near,[0,254,360,80],760,9);
 {const u=pg.sub();u.shape([[92,238],[116,238],[150,262],[196,290],[230,335],[96,335],[120,290],[108,262]],N('#E3CD9C','#7F7B72'));strokes(u,[80,236,170,100],220,7,()=>.1,['#FFF3D6','#B08F63'],1.200,.4);u.grain(.6);u.x.globalCompositeOperation='destination-out';u.x.strokeStyle=K.pat(u.x,'E',.5);u.x.lineWidth=12;u.x.stroke(spl([[92,238],[116,238],[150,262],[196,290],[230,335],[96,335],[120,290],[108,262]]));pg.add(u,.8)}
 if(!only)house(pg,L,paint);
 if(at(5)){const a=[L>=9?140:92,L>=9?92:112],b=[318,112],q=t=>[(1-t)**2*a[0]+2*t*(1-t)*214+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*186+t*t*b[1]];pg.line([0,.2,.4,.6,.8,1].map(q),'#5B5560',1.300,.8);for(let i=0;i<8;i++){const[X,Y]=q(.08+i*.12),c=['#C8473F','#E9B042','#5E9CC4','#D9778A','#3F8F83'][i%5],u=pg.sub(),P=[[X-6.500,Y],[X+6.500,Y+1],[X+.5,Y+14]];P.k=0;if(night){x.fillStyle='rgba(255,226,150,.22)';x.beginPath();x.arc(X,Y+7,14,0,TAU);x.fill()}u.rough(u.shape(P,c),1);u.grain(.5);pg.add(u)}}
 if(at(8)){const u=pg.sub(),P=[[180,240],[236,190],[292,240]];P.k=.05;u.rough(u.shape(P,'#5E9CC4'),1.500);const Q=[[236,190],[292,240],[276,240],[228,197]];Q.k=0;u.shape(Q,'#E9B042');strokes(u,[180,190,112,50],200,8,()=>.7,['#DCEEF6','#2E5C86'],1.100,.45);u.grain(.5);pg.add(u);for(let i=0;i<5;i++)pg.pen([[190+i*9,234-i*8],[198+i*9,238-i*8]],'#FFF6E4',2,.8)}
 if(at(6)){const u=pg.sub();u.rough(u.shape(ell(298,284,56,19),'#F1E2C6'),1.800);u.shape(ell(298,281,47,13.500),N('#6FB7DC','#3E6FA6'));strokes(u,[250,266,96,30],110,12,()=>.05,['#D8F0FA','#3C86B8'],1.300,.5);u.grain(.5);pg.add(u);const d=pg.sub();d.shape([[306,270],[312,262],[320,265],[326,271],[320,277],[309,276]],'#F3C54C');d.shape([[325,268],[331,268],[326,271.500]],'#E07B3A');d.grain(.4);d.x.fillStyle=S.INK;d.x.beginPath();d.x.arc(320.500,267.500,1,0,TAU);d.x.fill();pg.add(d)}
 if(at(10)){const u=pg.sub();svg(u,'<g transform="translate(296 224) scale(.72)"><path d="M-26 22H26L30 34H-30Z" fill="#B9C4CB"/><path d="M-14 6H14A9 9 0 1 1 24 12A9 9 0 1 1 14 20H-14A9 9 0 1 1-24 12A9 9 0 1 1-14 6Z" fill="#E9B42F"/></g>');pg.add(u)}
 bush(pg,8,246,54,30,N('#7DBB7A','#2F6A5C'));if(!at(4))bush(pg,338,246,58,34,N('#8CC77E','#35725F'));
 for(let i=0;i<40;i++)grass(pg,pg.r()*360,246+pg.r()*82,3,N(i%2?'#4F9258':'#B6D98A',i%2?'#173F3C':'#4E8A6A'));for(const[a,b,c]of[[28,268,'#E27D8E'],[212,252,'#F2C355'],[346,316,'#E27D8E'],[262,318,'#FFF6E4'],[186,322,'#A992D8'],[14,300,'#F2C355'],[246,250,'#FFF6E4']])flower(pg,a,b,c);
 if(night)pg.x.fillStyle='rgba(30,40,100,.13)',pg.x.fillRect(0,0,360,330);return pg};
const night=(pg)=>{pg.all('rgba(34,42,104,.2)',1);return pg};
return{svg,sheet,url,wrap,yard,night,cache,oval,fir,bush,grass,flower,cloud}})();
