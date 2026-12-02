// Idioma | frase (puedes agregar, quitar o cambiar las que quieras)
const L=`Turco|Seni seviyorum
Inglés|I love you
Español|Te quiero
Francés|Je t'aime
Italiano|Ti amo
Alemán|Ich liebe dich
Portugués|Eu te amo
Neerlandés|Ik hou van je
Ruso|Ya tebya lyublyu
Polaco|Kocham cie
Sueco|Jag älskar dig
Noruego|Jeg elsker deg
Danés|Jeg elsker dig
Finés|Minä rakastan sinua
Islandés|Ég elska þig
Griego|S'agapo
Rumano|Te iubesc
Húngaro|Szeretlek
Checo|Miluji te
Eslovaco|Lubim ta
Búlgaro|Obicham te
Serbio|Volim te
Esloveno|Ljubim te
Ucraniano|Ya tebe kokhayu
Albanés|Te dua
Letón|Es tevi milu
Lituano|Asz tave myliu
Estonio|Ma armastan sind
Catalán|T'estimo
Gallego|Querote
Euskera|Maite zaitut
Irlandés|Ta gra agam duit
Galés|Dwi'n dy garu di
Maltés|Inhobbok
Luxemburgués|Ech hunn dech gär
Afrikáans|Ek het jou lief
Latín|Amo te
Esperanto|Mi amas vin
Macedonio|Te sakam
Yidis|Ikh hob dikh lib
Árabe|Ana uhibbuka
Hebreo|Ani ohev otach
Persa|Dustat daram
Urdu|Mujhe tumse mohabbat hai
Hindi|Main tumse pyar karta hoon
Bengalí|Ami tomake bhalobashi
Tamil|Naan unnai kaadhalikkiren
Telugu|Nenu ninnu premistunnanu
Canarés|Naanu ninna preetisuttene
Malayalam|Njan ninne snehikkunnu
Punyabí|Main tainu pyar karda haan
Guyarati|Hu tane prem karu chu
Maratí|Mi tuzyavar prem karto
Nepalí|Ma timilai maya garchu
Cingalés|Mama oyata adarei
Chino mandarín|Wo ai ni
Cantonés|Ngo oi nei
Japonés|Aishiteru
Coreano|Saranghae
Vietnamita|Anh yeu em
Tailandés|Chan rak khun
Birmano|Chit pa de
Jemer|Khnhom sralanh oun
Lao|Khoy hak chao
Indonesio|Aku cinta kamu
Malayo|Saya cinta padamu
Filipino|Mahal kita
Javanés|Aku tresna sliramu
Mongol|Bi chamd khairtai
Kazajo|Men seni jaksy koremin
Uzbeko|Men seni sevaman
Azerí|Men seni sevirem
Georgiano|Me shen mikvarkhar
Armenio|Yes qez sirum em
Pastún|Za de sara meena kawam
Kurdo|Ez te hez dikim
Tayiko|Man turo dust medoram
Suajili|Nakupenda
Zulú|Ngiyakuthanda
Xhosa|Ndiyakuthanda
Amhárico|Afekirishalehu
Hausa|Ina son ka
Yoruba|Mo nife re
Igbo|Enwere m gi n'anya
Shona|Ndinokuda
Somalí|Waan ku jeclahay
Malgache|Tiako ianao
Wolof|Dama la begg
Lingala|Nalingi yo
Hawaiano|Aloha au ia oe
Maorí|Aroha ahau ki a koe
Samoano|Ou te alofa ia te oe
Tahitiano|Ua here vau ia oe
Quechua|Munayki
Guaraní|Rohayhu
Náhuatl|Nimitztlazohtla
Maya|Tin yaabiltech
Criollo haitiano|Mwen renmen w
Tok Pisin|Mi laikim yu
Bielorruso|Ya tsyabe kakhayu
Frisón|Ik hald fan dy`.split("\n").map(s=>s.split("|"));

const sky=document.getElementById("sky"),sc=sky.getContext("2d");
const cv=document.getElementById("heart"),c=cv.getContext("2d");
const cap=document.getElementById("cap");
let W,fs,dpr,cells,maxD,stars,final=false;

function build(){
  dpr=Math.min(devicePixelRatio||1,2);
  // Tamaño del corazón (cambia el .5 si lo quieres más grande o más chico)
  W=Math.floor(Math.min(innerWidth*.94,560,innerHeight*.5));
  cv.width=cv.height=W*dpr;cv.style.width=cv.style.height=W+"px";
  sky.width=innerWidth*dpr;sky.height=innerHeight*dpr;
  stars=Array.from({length:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.4,p:Math.random()*6}));
  fs=W/36;
  const cw=fs*.8,ch=fs*1.3,S=W/2.6,cy0=W/2+.12*S;
  const cols=Math.floor(W/cw),rows=Math.floor(W/ch);
  const ox=(W-cols*cw)/2,oy=(W-rows*ch)/2;
  // Qué celdas caen dentro de la curva del corazón
  const inside=(r,q)=>{
    const x=(ox+(q+.5)*cw-W/2)/S,y=(cy0-(oy+(r+.5)*ch))/S;
    return (x*x+y*y-1)**3-x*x*y**3<=0;
  };
  const D=[];
  for(let r=0;r<rows;r++){D[r]=[];for(let q=0;q<cols;q++)D[r][q]=inside(r,q)?99:0;}
  const d=(r,q)=>D[r]?.[q]??0;
  // Profundidad: 1 = borde del corazón, mayor = más al centro
  for(let k=0;k<40;k++)for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)
    if(D[r][q]>1)D[r][q]=Math.min(D[r][q],1+Math.min(d(r-1,q),d(r+1,q),d(r,q-1),d(r,q+1)));
  const stream=L.map(l=>l[1].toUpperCase()+" ♥ ").join("");
  cells=[];maxD=0;let i=0;
  for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)if(D[r][q]>0){
    cells.push({x:ox+(q+.5)*cw,y:oy+(r+.5)*ch,d:D[r][q],t:stream[i++%stream.length]});
    maxD=Math.max(maxD,D[r][q]);
  }
  final=false;
}

let t0=performance.now(),cur=-1;
function frame(now){
  const t=(now-t0)/1000;
  // Estrellas
  sc.setTransform(dpr,0,0,dpr,0,0);sc.clearRect(0,0,innerWidth,innerHeight);sc.fillStyle="#fff";
  for(const s of stars){sc.globalAlpha=.2+.5*Math.abs(Math.sin(t*.8+s.p));sc.fillRect(s.x,s.y,s.r,s.r);}
  // El corazón se llena de afuera hacia adentro (total = segundos que tarda)
  const total=12,reveal=t*(maxD+2)/total;
  if(!final){
    c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,W);
    c.font=`bold ${fs}px "Courier New",monospace`;c.textAlign="center";c.textBaseline="middle";
    for(const k of cells){
      if(k.t===" ")continue;
      const a=Math.min(1,(reveal-k.d+1)/1.5);
      if(a<=0)continue;
      c.globalAlpha=a;c.fillStyle=k.t==="♥"?"#ffe3e8":"#ff6b6b";c.fillText(k.t,k.x,k.y);
    }
    if(t>total+2)final=true;
  }
  // Cambia de idioma cada 1.6 segundos
  const n=Math.floor(t/1.6)%L.length;
  if(n!==cur){
    cur=n;
    cap.textContent=`${n+1} / ${L.length} • ${L[n][0].toUpperCase()} — ${L[n][1].replace(/^./,m=>m.toUpperCase())}`;
    cap.style.animation="none";void cap.offsetWidth;cap.style.animation="";
  }
  requestAnimationFrame(frame);
}
build();
addEventListener("resize",build);
requestAnimationFrame(frame);
