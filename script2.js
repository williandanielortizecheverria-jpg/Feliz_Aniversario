// Ramo de orquídeas hecho con letras: crece, echa botones y florece.
// Toca el ramo para verlo florecer otra vez.
const sky=document.getElementById("sky"),sc=sky.getContext("2d");
const art=document.getElementById("art"),ac=art.getContext("2d");
const off=document.createElement("canvas"),o=off.getContext("2d",{willReadFrequently:true});
const COLS=100,SW=400,SH=520,T=10;
let W,H,ROWS,cw,ch,dpr,stars,t0=performance.now(),done=false,last=0;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=v=>v*v*(3-2*v);
const bz=(s,u)=>{const a=(1-u)**2,b=2*(1-u)*u,c=u*u;return[a*s[0]+b*s[2]+c*s[4],a*s[1]+b*s[3]+c*s[5]]};

// Tallos (curva: inicio, control, punta) y colores de las orquídeas [pétalo, labelo]
const stems=[[200,505,115,330,150,95],[200,505,215,300,212,45],[200,505,295,340,268,105]];
const pals=[["#ff8cc0","#c2185b"],["#fff4fa","#e0408f"],["#c45ce0","#ffd23f"],["#ffe36b","#d6336c"],["#b8a4ff","#ffd1f0"]];
const flowers=[],tips=[];
stems.forEach((s,si)=>{
  [.45,.6,.74,.87].forEach((u,k)=>{const[x,y]=bz(s,u);flowers.push({x:x+(k%2?14:-14),y,u,r:42-k*5.5,pal:pals[(si*2+k)%5],rot:k%2?.35:-.35});});
  [.95,1].forEach(u=>{const[x,y]=bz(s,u);tips.push({x,y,u,rot:.3});});
});
flowers.sort((a,b)=>a.u-b.u).forEach((f,i)=>f.i=i);
const leaves=[[45,455],[355,455],[100,385],[300,395]];

const ell=(x,y,rx,ry,a,c)=>{o.beginPath();o.ellipse(x,y,rx,ry,a,0,7);o.fillStyle=c;o.fill();};
const line=(x,y)=>{o.beginPath();o.moveTo(0,0);o.lineTo(x,y);o.strokeStyle="rgba(150,30,95,.4)";o.lineWidth=1.6;o.stroke();};

function leaf([tx,ty],g){
  tx=200+(tx-200)*g;ty=505+(ty-505)*g;
  const dx=tx-200,dy=ty-505,n=Math.hypot(dx,dy)||1,mx=200+dx/2,my=505+dy/2-20,w=26*g;
  o.beginPath();o.moveTo(200,505);
  o.quadraticCurveTo(mx-dy/n*w,my+dx/n*w,tx,ty);
  o.quadraticCurveTo(mx+dy/n*w,my-dx/n*w,200,505);
  o.fillStyle="#2f9e48";o.fill();
  o.beginPath();o.moveTo(200,505);o.quadraticCurveTo(mx,my,tx,ty);o.strokeStyle="#8ee6a0";o.lineWidth=2;o.stroke();
}
function bud(f){
  o.save();o.translate(f.x,f.y);o.rotate(f.rot);
  ell(0,0,6,10,0,"#f0a6cd");ell(0,5,5,6,0,"#58b368");
  o.restore();
}
function orchid(f,k){
  const[s,lip]=f.pal,r=f.r*(.3+.7*ease(k));
  o.save();o.translate(f.x,f.y);o.rotate(f.rot);
  // 3 sépalos (arriba y abajo a los lados)
  for(const a of[-1.57,.9,2.24]){
    ell(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.55,r*.25,a,s);line(Math.cos(a)*r*1.05,Math.sin(a)*r*1.05);
  }
  // 2 pétalos grandes y redondos
  for(const sx of[-1,1]){ell(sx*r*.5,-r*.08,r*.62,r*.55,sx*.25,s);line(sx*r*1.05,-r*.15);}
  // labelo (centro) y columna
  ell(0,r*.32,r*.17,r*.3,0,lip);
  ell(0,-r*.02,r*.09,r*.09,0,"#fff6c8");
  o.restore();
}
function scene(t){
  o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,COLS,ROWS);
  o.setTransform(COLS/SW,0,0,ROWS/SH,0,0);
  o.lineCap="round";
  const g=ease(clamp(t/3));
  leaves.forEach(l=>leaf(l,g));
  stems.forEach(s=>{
    o.beginPath();
    for(let i=0;i<=30;i++){const[x,y]=bz(s,i/30*g);i?o.lineTo(x,y):o.moveTo(x,y);}
    o.strokeStyle="#3fae5a";o.lineWidth=5;o.stroke();
  });
  tips.forEach(b=>{if(g>=b.u)bud(b);});
  flowers.forEach(f=>{
    if(g<f.u)return;
    const k=clamp((t-3.5-f.i*.4)/1.6);
    k<=0?bud(f):orchid(f,k);
  });
}
// Convierte la imagen pequeña en letras de colores
function ascii(){
  const d=o.getImageData(0,0,COLS,ROWS).data,R="+*oxX#%@";
  ac.setTransform(dpr,0,0,dpr,0,0);ac.clearRect(0,0,W,H);
  ac.font=`bold ${ch*.95}px monospace`;ac.textAlign="center";ac.textBaseline="middle";
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    const i=(y*COLS+x)*4;if(d[i+3]<50)continue;
    const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/256;
    ac.fillStyle=`rgb(${d[i]},${d[i+1]},${d[i+2]})`;
    ac.fillText(R[Math.floor(l*R.length)],(x+.5)*cw,(y+.5)*ch);
  }
}
function build(){
  dpr=Math.min(devicePixelRatio||1,2);
  W=Math.floor(Math.min(innerWidth*.96,460,innerHeight*.56/1.3));H=Math.floor(W*1.3);
  art.width=W*dpr;art.height=H*dpr;art.style.width=W+"px";art.style.height=H+"px";
  cw=W/COLS;ROWS=Math.round(H/(cw*1.4));ch=H/ROWS;off.width=COLS;off.height=ROWS;
  sky.width=innerWidth*dpr;sky.height=innerHeight*dpr;
  stars=Array.from({length:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.4,p:Math.random()*6}));
  done=false;
}
function frame(now){
  const t=(now-t0)/1000;
  sc.setTransform(dpr,0,0,dpr,0,0);sc.clearRect(0,0,innerWidth,innerHeight);sc.fillStyle="#fff";
  for(const s of stars){sc.globalAlpha=.15+.5*Math.abs(Math.sin(t*.8+s.p));sc.fillRect(s.x,s.y,s.r,s.r);}
  if(!done&&now-last>33){last=now;scene(Math.min(t,T));ascii();if(t>=T)done=true;}
  requestAnimationFrame(frame);
}
if(matchMedia("(prefers-reduced-motion:reduce)").matches)t0-=T*1000;
art.onclick=()=>{t0=performance.now();done=false;};   // toca el ramo para verlo florecer otra vez
build();addEventListener("resize",build);
requestAnimationFrame(frame);
