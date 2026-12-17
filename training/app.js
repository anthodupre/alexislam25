// Coach gym maison : 20 semaines, 100 % visuel. React 18 + htm, sans build.
// Sauvegarde : localStorage, clé 'coach-gym-v1' (sur cet appareil). Code DEV : BURGER (Paramètres > DEV).
{
const {useState,useEffect,useRef}=React;
const html=htm.bind(React.createElement);

// ---------- Poses ----------
const P=s=>Object.fromEntries(s.trim().split(/\s+/).map(t=>{const [k,v]=t.split(":");const [x,y]=v.split(",").map(Number);return [k,[x,y]]}));
const M=(a,b)=>({...P(a),...P(b)});
const LEG="p:100,108 k:102,146 f:100,184";
const STAG="p:98,108 k:94,146 f:90,184 k2:108,146 f2:114,184";
const FRONT="h:100,38 s:112,58 s2:88,58 p:108,110 p2:92,110 k:112,148 f:116,184 k2:88,148 f2:84,184";

// ---------- Exercises ----------
// t: bar | cable | lm | bw ; eq: drawing of the machine
const EX={
squat:{n:"Squat à la Smith",s:3,r:[8,10],rest:120,t:"bar",ar:"s",
 poses:[P("h:102,40 s:98,58 e:86,70 w:96,58 p:96,108 k:100,146 f:102,184"),P("h:108,76 s:98,92 e:84,104 w:96,92 p:70,126 k:110,134 f:102,184")],
 eq:{rail:98,disc:["s",-2,-3]},set:[["smith"],["safety"]],
 pos:"Barre sur le haut du dos, pieds largeur des épaules, un peu devant la barre.",
 st:["Débloque la barre.","Descends, fesses vers l'arrière, cuisses parallèles au sol.","Pousse dans tout le pied pour remonter."],tip:"Talons collés au sol. Butées de sécurité juste sous ta position basse."},
floor:{n:"Développé au sol à la Smith",s:3,r:[8,10],rest:120,t:"bar",ar:"w",up:1,
 poses:[P("h:38,174 s:56,176 e:62,152 w:62,126 p:104,176 k:128,152 f:146,184"),P("h:38,174 s:56,176 e:50,180 w:62,156 p:104,176 k:128,152 f:146,184")],
 eq:{rail:62,disc:["w",0,0]},set:[["smith"],["floor"]],
 pos:"Couché au sol sous la barre, barre au-dessus du bas de la poitrine.",
 st:["Débloque la barre, bras tendus.","Descends jusqu'à ce que les coudes touchent le sol.","Pause 1 s, puis pousse."],tip:"Avec un banc : même chose couché sur le banc."},
lat:{n:"Tirage vertical, à genoux",s:3,r:[10,12],rest:90,t:"cable",ar:"w",up:1,
 poses:[P("h:100,66 s:98,84 e:104,58 w:108,34 p:94,134 k:98,180 f:64,184"),P("h:100,66 s:98,84 e:88,110 w:100,88 p:94,134 k:98,180 f:64,184")],
 eq:{cable:[112,8],col:150,beam:1,handle:"d"},set:[["pulley","haut"],["handle","d",2]],
 pos:"Poulies en haut, une poignée par main, à genoux face à la machine.",
 st:["Épaules basses.","Tire les coudes vers les hanches.","Remonte lentement."],tip:"Le dos ne se penche pas vers l'arrière."},
row:{n:"Rowing à un bras",s:3,r:[10,12],rest:90,t:"cable",side:1,ar:"w",up:1,
 poses:[M("h:104,44 s:98,62 e:122,80 w:146,96",STAG.replace("p:98,108","p:88,110").replace("k:94,146 f:90,184","k:84,146 f:80,184")),M("h:104,44 s:98,62 e:76,86 w:98,100",STAG.replace("p:98,108","p:88,110").replace("k:94,146 f:90,184","k:84,146 f:80,184"))],
 eq:{cable:[178,104],col:182,handle:"d"},set:[["pulley","mi"],["handle","d",1]],
 pos:"Poulie à la hauteur du ventre, un pied devant, une poignée.",
 st:["Dos droit.","Tire la poignée vers la hanche.","Retour lent. Puis l'autre bras."],tip:"Le torse ne tourne pas."},
pallof:{n:"Pallof press (abdos)",s:2,r:[10,10],rest:60,t:"cable",side:1,ar:"w",
 poses:[P("h:100,40 s:100,58 e:96,86 w:114,78 p:100,108 k:92,146 f:88,184 k2:110,146 f2:114,184"),P("h:100,40 s:100,58 e:124,68 w:150,76 p:100,108 k:92,146 f:88,184 k2:110,146 f2:114,184")],
 eq:{cable:[18,76],col:14,handle:"d"},set:[["pulley","poitrine"],["handle","d",1]],hold:2,
 pos:"De côté à la machine, poignée à deux mains contre la poitrine.",
 st:["Serre les abdos.","Pousse droit devant.","Tiens 2 s sans tourner."],tip:"Le but : ne pas bouger."},
curl:{n:"Curl biceps",s:2,r:[12,15],rest:60,t:"cable",ar:"w",up:1,
 poses:[M("h:100,40 s:100,58 e:100,86 w:104,112",LEG),M("h:100,40 s:100,58 e:100,86 w:116,64",LEG)],
 eq:{cable:[150,180],col:154,handle:"d"},set:[["pulley","bas"],["handle","d",1]],
 pos:"Poulie en bas, debout face à la machine.",st:["Coudes collés au corps.","Monte la main à l'épaule.","Redescends lentement."],tip:"Ne balance pas le dos."},
hammer:{n:"Curl marteau à la corde",s:3,r:[10,12],rest:60,t:"cable",ar:"w",up:1,
 poses:[M("h:100,40 s:100,58 e:100,86 w:104,112",LEG),M("h:100,40 s:100,58 e:100,86 w:116,64",LEG)],
 eq:{cable:[150,180],col:154,handle:"corde"},set:[["pulley","bas"],["handle","corde"]],
 pos:"Poulie en bas, corde, pouces vers le haut.",st:["Coudes collés au corps.","Monte les mains aux épaules.","Redescends lentement."],tip:"Pouces vers le haut tout le long."},
rdl:{n:"Soulevé de terre roumain",s:3,r:[8,10],rest:120,t:"bar",ar:"w",
 poses:[P("h:104,40 s:104,58 e:105,85 w:106,112 p:100,108 k:102,146 f:100,184"),P("h:124,86 s:106,94 e:106,120 w:106,146 p:74,102 k:96,144 f:100,184")],
 eq:{rail:106,disc:["w",0,0]},set:[["smith"],["safety"]],
 pos:"Barre à mi-cuisse, pieds largeur des hanches.",st:["Genoux un peu pliés.","Fesses vers l'arrière, barre le long des cuisses.","Pousse les hanches pour remonter."],tip:"Dos droit tout le long."},
lmp:{n:"Développé landmine, à genoux",s:3,r:[8,10],rest:90,t:"lm",side:1,ar:"w",up:1,
 poses:[P("h:98,64 s:96,82 e:88,104 w:104,84 p:92,132 k:86,180 f:58,184 k2:124,136 f2:126,184"),P("h:98,64 s:96,82 e:112,64 w:128,44 p:92,132 k:86,180 f:58,184 k2:124,136 f2:126,184")],
 eq:{mine:[14,182]},set:[["landmine"],["knee"]],
 pos:"Un genou au sol, bout de la barre à l'épaule.",st:["Serre les abdos.","Pousse vers le haut et l'avant.","Redescends. Puis l'autre côté."],tip:"Note seulement les disques ajoutés."},
neg:{n:"Traction négative",s:3,r:[3,5],rest:120,t:"bw",ar:"h",slow:1,
 poses:[P("h:100,20 s:98,42 e:84,52 w:98,30 p:98,94 k:100,132 f:98,168"),P("h:100,62 s:100,82 e:100,56 w:100,30 p:100,132 k:101,168 f:100,184")],
 eq:{bar:[64,136,30]},set:[["pullbar"],["step"]],
 pos:"Monte en haut de la barre (saute ou escabeau), menton au-dessus.",st:["Serre le dos.","Descends en 3 à 5 secondes.","Pose les pieds, recommence."],tip:"À 3 × 5 propres, essaie une vraie traction."},
pull:{n:"Traction",s:3,r:[3,8],rest:120,t:"bw",ar:"h",rev:1,up:1,
 poses:[P("h:100,20 s:98,42 e:84,52 w:98,30 p:98,94 k:100,132 f:98,168"),P("h:100,62 s:100,82 e:100,56 w:100,30 p:100,132 k:101,168 f:100,174")],
 eq:{bar:[64,136,30]},set:[["pullbar"],["grip"]],
 pos:"Suspendu à la barre, mains un peu plus larges que les épaules.",st:["Tire jusqu'au menton au-dessus.","Redescends lentement.","Pas capable ? Fais des négatives."],tip:"Pas d'élan avec les jambes."},
glute:{n:"Pont fessier",s:3,r:[10,12],rest:90,t:"bar",ar:"p",
 poses:[P("h:36,174 s:56,176 e:76,178 w:98,168 p:104,176 k:128,148 f:144,184"),P("h:36,174 s:56,174 e:74,164 w:98,144 p:104,150 k:130,142 f:146,184")],
 eq:{rail:104,disc:["p",0,-12]},set:[["smith"],["towel"]],
 pos:"Dos au sol, barre sur les hanches avec une serviette.",st:["Pousse dans les talons.","Monte les hanches, serre les fesses.","Redescends lentement."],tip:"Avec un banc : hip thrust."},
fly:{n:"Écarté aux câbles",s:2,r:[12,15],rest:60,t:"cable",ar:"w",up:1,front:1,
 poses:[P(FRONT+" e:136,64 w:160,60 e2:64,64 w2:40,60"),P(FRONT+" e:124,82 w:106,96 e2:76,82 w2:94,96")],
 eq:{cable:[190,58],col:194,cable2:[10,58],col2:6,handle:"d"},set:[["pulley","epaule"],["handle","d",2]],
 pos:"Les deux poulies à la hauteur des épaules, une poignée par main.",st:["Coudes un peu pliés.","Ramène les mains devant la poitrine.","Ouvre lentement."],tip:"Même angle de coude tout le long."},
tri:{n:"Extension triceps",s:2,r:[12,15],rest:60,t:"cable",ar:"w",up:1,
 poses:[M("h:100,40 s:100,58 e:102,86 w:124,78",LEG),M("h:100,40 s:100,58 e:102,86 w:108,112",LEG)],
 eq:{cable:[140,8],col:150,beam:1,handle:"corde"},set:[["pulley","haut"],["handle","corde"]],
 pos:"Poulie en haut, corde, coudes collés au corps.",st:["Pousse vers le bas.","Bras tendus, serre.","Remonte à la poitrine."],tip:"Les coudes ne bougent pas."},
latraise:{n:"Élévation latérale",s:3,r:[12,15],rest:60,t:"cable",side:1,ar:"w",up:1,front:1,
 poses:[P(FRONT+" e:116,84 w:116,110 e2:84,84 w2:84,110"),P(FRONT+" e:138,62 w:164,60 e2:84,84 w2:84,110")],
 eq:{cable:[176,182],col:182,handle:"d"},set:[["pulley","bas"],["handle","d",1]],
 pos:"Poulie en bas, à côté de toi, une poignée.",st:["Bras presque tendu.","Monte la main sur le côté jusqu'à l'épaule.","Redescends lentement."],tip:"Pas plus haut que l'épaule."},
facepull:{n:"Face pull",s:3,r:[12,15],rest:60,t:"cable",ar:"w",up:1,
 poses:[M("h:100,40 s:100,58 e:124,56 w:150,52",STAG),M("h:100,40 s:100,58 e:80,52 w:104,40",STAG)],
 eq:{cable:[178,44],col:182,handle:"corde"},set:[["pulley","haut"],["handle","corde"]],
 pos:"Poulie à la hauteur du visage, corde, un pied devant.",st:["Bras tendus.","Tire la corde vers le visage, coudes hauts.","Retour lent."],tip:"Écarte les mains en fin de mouvement."},
lunge:{n:"Fente arrière à la Smith",s:3,r:[8,10],rest:90,t:"bar",side:1,ar:"s",
 poses:[P("h:102,40 s:98,58 e:86,70 w:96,58 p:96,108 k:102,146 f:102,184 k2:98,146 f2:96,184"),P("h:100,74 s:98,92 e:86,104 w:96,92 p:96,138 k:124,142 f:124,184 k2:80,176 f2:52,182")],
 eq:{rail:98,disc:["s",-2,-3]},set:[["smith"],["safety"]],
 pos:"Barre sur le dos, pieds collés.",st:["Un grand pas vers l'arrière.","Descends le genou arrière près du sol.","Remonte. Toutes les reps, puis l'autre jambe."],tip:"Le genou avant reste au-dessus du pied."},
crunch:{n:"Crunch à la poulie",s:3,r:[12,15],rest:60,t:"cable",ar:"s",
 poses:[P("h:100,66 s:98,84 e:110,72 w:104,62 p:94,134 k:98,180 f:64,184"),P("h:126,132 s:116,120 e:128,112 w:122,124 p:94,134 k:98,180 f:64,184")],
 eq:{cable:[112,8],col:150,beam:1,handle:"corde"},set:[["pulley","haut"],["handle","corde"]],
 pos:"À genoux, corde derrière la tête.",st:["Enroule le dos vers le sol.","Serre les abdos 1 s.","Remonte lentement."],tip:"Les hanches ne bougent pas."},
smithrow:{n:"Rowing penché à la Smith",s:3,r:[8,10],rest:90,t:"bar",ar:"w",up:1,
 poses:[P("h:124,84 s:108,92 e:108,120 w:108,146 p:74,100 k:96,144 f:100,184"),P("h:124,84 s:108,92 e:88,108 w:108,120 p:74,100 k:96,144 f:100,184")],
 eq:{rail:108,disc:["w",0,0]},set:[["smith"],["hinge"]],
 pos:"Penché, dos droit, barre aux genoux.",st:["Tire la barre vers le nombril.","Serre le dos.","Redescends lentement."],tip:"Le dos reste plat."},
ohp:{n:"Développé militaire à la Smith",s:3,r:[8,10],rest:120,t:"bar",ar:"w",up:1,
 poses:[M("h:94,40 s:100,58 e:92,74 w:104,58",LEG),M("h:94,40 s:100,58 e:102,32 w:104,8",LEG)],
 eq:{rail:104,disc:["w",0,0]},set:[["smith"],["stand"]],
 pos:"Debout, barre devant les épaules.",st:["Serre les fesses et les abdos.","Pousse la barre au-dessus de la tête.","Redescends aux épaules."],tip:"Le dos ne se cambre pas."},
ohtri:{n:"Extension triceps au-dessus de la tête",s:3,r:[10,12],rest:60,t:"cable",ar:"w",up:1,
 poses:[P("h:108,44 s:102,62 e:116,40 w:98,36 p:94,108 k:104,146 f:112,184 k2:86,146 f2:80,184"),P("h:108,44 s:102,62 e:118,40 w:144,32 p:94,108 k:104,146 f:112,184 k2:86,146 f2:80,184")],
 eq:{cable:[16,30],col:10,beam:1,handle:"corde"},set:[["pulley","haut"],["handle","corde"]],
 pos:"Dos à la poulie haute, corde derrière la tête, un pied devant.",st:["Coudes près de la tête.","Tends les bras vers l'avant.","Reviens lentement."],tip:"Seuls les avant-bras bougent."}
};
// warm-up and cool-down
const WARM=[
 {n:"Marche sur place",v:"2:00",sec:120,ms:520,poses:[P("h:100,40 s:100,58 e:92,84 w:98,106 e2:110,82 w2:124,96 p:100,108 k:122,122 f:118,158 k2:100,146 f2:100,184"),P("h:100,40 s:100,58 e:110,82 w:124,96 e2:92,84 w2:98,106 p:100,108 k:100,146 f:100,184 k2:122,122 f2:118,158")]},
 {n:"Bras",v:"×10",ms:420,front:1,poses:[P(FRONT+" e:114,32 w:118,6 e2:86,32 w2:82,6"),P(FRONT+" e:138,58 w:164,58 e2:62,58 w2:36,58"),P(FRONT+" e:118,84 w:122,110 e2:82,84 w2:78,110"),P(FRONT+" e:138,58 w:164,58 e2:62,58 w2:36,58")]},
 {n:"Jambe",v:"×10",side:1,ms:640,eq:{rail:132},poses:[P("h:100,40 s:100,58 e:116,70 w:130,62 p:100,108 k:126,134 f:148,160 k2:100,146 f2:100,184"),P("h:100,40 s:100,58 e:116,70 w:130,62 p:100,108 k:80,140 f:62,170 k2:100,146 f2:100,184")]},
 {n:"Squat",v:"×10",ms:950,poses:[P("h:102,40 s:100,58 e:124,62 w:150,64 p:98,108 k:100,146 f:102,184"),P("h:110,76 s:100,92 e:124,94 w:150,94 p:72,126 k:110,134 f:102,184")]}
];
const COOL=[
 {n:"Cuisse",v:"0:30",sec:30,side:1,ms:2200,eq:{rail:132},poses:[P("h:100,40 s:100,58 e:92,86 w:86,112 e2:116,70 w2:130,62 p:100,108 k:100,148 f:84,114 k2:102,146 f2:100,184"),P("h:101,41 s:100,59 e:92,86 w:86,112 e2:116,70 w2:130,62 p:100,108 k:100,148 f:84,114 k2:102,146 f2:100,184")]},
 {n:"Pecs",v:"0:30",sec:30,side:1,ms:2200,eq:{rail:62},poses:[P("h:104,40 s:100,58 e:80,56 w:64,36 p:100,108 k:110,146 f:114,184 k2:92,146 f2:86,184"),P("h:112,42 s:106,60 e:82,56 w:64,36 p:104,108 k:110,146 f:114,184 k2:92,146 f2:86,184")]},
 {n:"Arrière des cuisses",v:"0:30",sec:30,side:1,ms:2200,poses:[P("h:104,40 s:102,58 e:110,84 w:116,106 p:96,108 k:116,146 f:134,182 k2:94,146 f2:92,184"),P("h:126,70 s:114,80 e:120,104 w:124,126 p:92,106 k:116,146 f:134,182 k2:94,146 f2:92,184")]},
 {n:"Dos",v:"0:30",sec:30,ms:2400,poses:[P("h:122,164 s:106,158 e:128,176 w:154,182 p:70,158 k:96,182 f:46,184"),P("h:122,158 s:106,152 e:128,176 w:154,182 p:70,158 k:96,182 f:46,184")]}
];

// ---------- Program: 20 weeks ----------
const SESS={A:["squat","floor","lat","row","pallof","curl"],B:["rdl","lmp","neg","glute","fly","tri"],
 A2:["squat","floor","lat","row","latraise","curl","pallof"],B2:["rdl","lmp","neg","glute","facepull","fly","tri"],
 HA:["floor","lat","lmp","row","latraise","tri"],BAS:["squat","rdl","lunge","glute","crunch","pallof"],
 HB:["pull","smithrow","fly","facepull","curl","ohtri"],HC:["ohp","latraise","facepull","hammer","tri"]};
const SNAME={A:"Corps complet A",B:"Corps complet B",A2:"Corps complet A+",B2:"Corps complet B+",HA:"Haut 1 · pousser",BAS:"Bas du corps + abdos",HB:"Haut 2 · tirer",HC:"Épaules + bras"};
const UPPER=new Set(["HA","HB","HC"]);
const PHASES=[{w:[1,6],n:"Phase 1 · Les bases",d:"3 jours, corps complet. On apprend les mouvements."},{w:[7,12],n:"Phase 2 · On monte",d:"3 jours, corps complet, plus d'épaules et de dos."},{w:[13,20],n:"Phase 3 · Haut du corps",d:"4 jours : 3 séances pour le haut, 1 pour le bas."}];
const LIGHT=new Set([6,12,16]);
const phaseOf=w=>PHASES.findIndex(p=>w>=p.w[0]&&w<=p.w[1]);
const perWeek=w=>w<=12?3:4;
function where(done){
 if(done<36){const w=Math.floor(done/3)+1,pos=done%3;return {w,pos}}
 const d=done-36,w=13+Math.floor(d/4);
 if(w>20){return {w:17+Math.floor(d/4)%4,pos:d%4,after:1}}
 return {w,pos:d%4};
}
function sessOf(w,pos){
 if(w<=12){const a=((w-1)%2+pos)%2===0;return w<=6?(a?"A":"B"):(a?"A2":"B2")}
 return ["HA","BAS","HB","HC"][pos];
}
const weekSessions=w=>[0,1,2,3].slice(0,perWeek(w)).map(p=>sessOf(w,p));
function setsFor(id,w,key,idx){
 const s=EX[id].s;
 if(w<=2||LIGHT.has(w))return Math.min(2,s);
 if(w>=17&&UPPER.has(key)&&idx<2)return s+1;
 return s;
}
const STEP={bar:5,lm:5,cable:1,bw:0};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const KEY="coach-gym-v1";
const blank=()=>({done:0,log:[],last:{},test:false,savedAt:0,cur:null});
const BIG=new Set(["squat","rdl","glute"]);
const ISO=new Set(["lat","row","pallof","curl","hammer","fly","tri","latraise","facepull","crunch","ohtri"]);
const stepOf=(id,n)=>BIG.has(id)&&(n||0)<12?10:STEP[EX[id].t];
const lighter=(id,w)=>EX[id].t==="cable"?Math.max(1,w-1):Math.floor(w*0.9/5)*5;
const START={squat:20,rdl:40,glute:40,floor:20,smithrow:20,lat:3,row:2,pallof:2,curl:1,hammer:1,fly:1,tri:2,latraise:1,facepull:2,crunch:3,ohtri:1};
function suggest(st,id){
 const e=EX[id],l=st.last[id];
 if(e.t==="bw")return {w:0,dir:l&&l.reps.every(x=>x>=e.r[1])?1:0};
 if(!l)return {w:START[id]||0,first:1,dir:0};
 const f=(l.feels||[]).filter(Boolean),lastF=f[f.length-1],hard=f.filter(x=>x==="dur").length;
 const top=l.reps.length&&l.reps.every(x=>x>=e.r[1]),st1=stepOf(id,l.n);
 let dir=0;
 if(hard*2>=f.length&&f.length)dir=-1;
 else if(lastF==="facile")dir=(l.n||1)<3?2:1;
 else if(top&&lastF!=="dur"&&(!ISO.has(id)||(l.streak||0)>=2))dir=1;
 return {w:Math.max(0,l.w+dir*st1),dir,prev:l};
}
const PLATES=[45,35,25,10,5,2.5];
function split(lb){let r=lb,o=[];for(const q of PLATES){while(r>=q-1e-9){o.push(q);r-=q}}return o}
const loadTxt=(t,w)=>t==="cable"?"Cran "+w:t==="lm"?(w?w+" lb de disques":"Barre seule"):(w?(w/2)+" lb de chaque côté":"Barre seule");
function Load({t,w,small}){
 if(t==="cable"){const n=Math.max(12,w),c=Math.min(Math.max(w,1),n);return html`<svg viewBox=${"0 0 200 "+(10+Math.max(12,w)*11.5)} className="fig" style=${small?{maxWidth:"150px",margin:"0 auto"}:{}} role="img" aria-label=${"Cran "+w}>
  <rect x="96" y="2" width="8" height="146" fill="var(--eq)"/>
  ${Array.from({length:n},(_,i)=>html`<g key=${i}><rect x="58" y=${6+i*11.5} width="84" height="9" rx="2" fill=${i<c?"var(--acc)":"var(--eq)"} opacity=${i<c?1:.5}/><text x="40" y=${14+i*11.5} textAnchor="end" fontSize="11" fill="var(--soft)">${i+1}</text></g>`)}
  <rect x="142" y=${7+(c-1)*11.5} width="40" height="7" rx="3" fill="var(--ink)"/><circle cx="186" cy=${10.5+(c-1)*11.5} r="7" fill="var(--ink)"/>
 </svg>`}
 const one=t==="lm",side=split(one?w:w/2),H={45:62,35:56,25:48,10:36,5:28,2.5:22},W={45:11,35:10,25:9,10:7,5:6,2.5:5};
 const draw=(dir,x0)=>{let x=x0,o=[];side.forEach((q,i)=>{const wd=W[q]+1;const xx=dir>0?x:x-wd;o.push(html`<g key=${dir+"-"+i}><rect x=${xx} y=${50-H[q]/2} width=${wd} height=${H[q]} rx="2" fill="#2b2b2b" stroke="#777" strokeWidth="1"/></g>`);x+=dir*(wd+1)});return o};
 const labels=[...new Set(side)].map(q=>side.filter(z=>z===q).length+"×"+q).join(" + ");
 return html`<svg viewBox="0 0 200 100" className="fig" style=${small?{maxWidth:"200px",margin:"0 auto"}:{}} role="img" aria-label=${loadTxt(t,w)}>
  ${one?html`<rect x="6" y="40" width="14" height="20" fill="var(--eq)"/><line x1="18" y1="50" x2="150" y2="50" stroke="#9a9a9a" strokeWidth="6"/><line x1="150" y1="50" x2="196" y2="50" stroke="#bbb" strokeWidth="9"/><rect x="146" y="40" width="5" height="20" fill="#bbb"/>${draw(1,153)}`
  :html`<line x1="44" y1="50" x2="156" y2="50" stroke="#9a9a9a" strokeWidth="6"/><line x1="4" y1="50" x2="44" y2="50" stroke="#bbb" strokeWidth="9"/><line x1="156" y1="50" x2="196" y2="50" stroke="#bbb" strokeWidth="9"/><rect x="42" y="40" width="5" height="20" fill="#bbb"/><rect x="153" y="40" width="5" height="20" fill="#bbb"/>${draw(-1,41)}${draw(1,159)}`}
  ${side.length?html`<text x="100" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--ink)">${(one?"":"Chaque côté : ")+labels+" lb"}</text>`:html`<text x="100" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--ink)">0 disque</text>`}
 </svg>`;
}
const FACE={facile:["#1d9a55","M30 58 Q50 78 70 58","Facile","+4"],ok:["#d99a00","M32 62 H68","Correct","+2"],dur:["#d33b2f","M30 70 Q50 52 70 70","Trop dur","0"]};
const Face=({k,size})=>{const [c,m]=FACE[k];return html`<svg viewBox="0 0 100 100" width=${size||64} height=${size||64} aria-hidden="true"><circle cx="50" cy="50" r="46" fill=${c}/><circle cx="35" cy="40" r="7" fill="#fff"/><circle cx="65" cy="40" r="7" fill="#fff"/><path d=${m} stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round"/></svg>`};
const Dir=({d})=>html`<div className=${"badge "+(d>0?"up":d<0?"dn":"eq")} aria-label=${d>0?"Plus lourd":d<0?"Plus léger":"Même charge"}>${d>0?"↑":d<0?"↓":"="}</div>`;

// ---------- Sound ----------
let ac=null;
function unlockAudio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume?.()}catch(e){}}
function beep(){try{if(ac)[0,.25,.5].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.2;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.15)})}catch(e){}try{navigator.vibrate?.([200,100,200])}catch(e){}}

// ---------- Animation clock ----------
const RM=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}})();
const subs=new Set();let raf=0;
function tick(t){subs.forEach(f=>f(t));raf=subs.size?requestAnimationFrame(tick):0}
function useClock(on){const [t,setT]=useState(0);useEffect(()=>{if(!on||RM)return;subs.add(setT);if(!raf)raf=requestAnimationFrame(tick);return()=>{subs.delete(setT)}},[on]);return t}
const ease=x=>{x=Math.max(0,Math.min(1,(x-.12)/.76));return x*x*(3-2*x)};
function poseAt(poses,t,ms){
 const n=poses.length;if(n<2)return poses[0];
 let a,b,x;
 if(n===2){const u=(t%(2*ms))/ms;if(u<1){a=0;b=1;x=u}else{a=1;b=0;x=u-1}}
 else{const i=Math.floor(t/ms)%n;a=i;b=(i+1)%n;x=(t%ms)/ms}
 x=ease(x);const A=poses[a],B=poses[b],o={};
 for(const k in A){const q=B[k]||A[k];o[k]=[A[k][0]+(q[0]-A[k][0])*x,A[k][1]+(q[1]-A[k][1])*x]}
 return o;
}

// ---------- Drawing ----------
const L=(a,b,c,w,o)=>a&&b?html`<line x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} stroke=${c} strokeWidth=${w} strokeLinecap="round" opacity=${o??1}/>`:null;
function Body({p,front,ghost}){
 const ink=ghost?"var(--soft)":"var(--ink)",back=front?ink:"var(--mute)",op=ghost?.22:1;
 const mid=p.s2?[(p.s[0]+p.s2[0])/2,(p.s[1]+p.s2[1])/2]:p.s;
 const hip=p.p2?[(p.p[0]+p.p2[0])/2,(p.p[1]+p.p2[1])/2]:p.p;
 return html`<g opacity=${op}>
  ${L(p.p2||p.p,p.k2,back,8)}${L(p.k2,p.f2,back,8)}
  ${L(p.s2||p.s,p.e2,back,7)}${L(p.e2,p.w2,back,7)}
  ${L(mid,hip,ink,11)}${p.s2&&L(p.s,p.s2,ink,9)}${p.p2&&L(p.p,p.p2,ink,9)}
  ${L(p.h,mid,ink,6)}
  ${L(p.p,p.k,ink,9)}${L(p.k,p.f,ink,9)}
  ${L(p.s,p.e,ink,8)}${L(p.e,p.w,ink,8)}
  <circle cx=${p.h[0]} cy=${p.h[1]} r="11" fill=${ink}/>
 </g>`;
}
function Arrow({a,b,rev}){
 if(rev)[a,b]=[b,a];
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(len<8)return null;
 const ux=dx/len,uy=dy/len,nx=-uy*18,ny=ux*18;
 const s=[a[0]+ux*len*.18+nx,a[1]+uy*len*.18+ny],e=[a[0]+ux*len*.82+nx,a[1]+uy*len*.82+ny];
 const h1=[e[0]-ux*12-uy*8,e[1]-uy*12+ux*8],h2=[e[0]-ux*12+uy*8,e[1]-uy*12-ux*8];
 return html`<g><line x1=${s[0]} y1=${s[1]} x2=${e[0]-ux*6} y2=${e[1]-uy*6} stroke="var(--acc)" strokeWidth="6" strokeLinecap="round"/><polygon points=${`${e[0]},${e[1]} ${h1[0]},${h1[1]} ${h2[0]},${h2[1]}`} fill="var(--acc)"/></g>`;
}
function Equip({eq,p,back}){
 if(!eq)return null;const g="var(--eq)",out=[];
 if(back){
  if(eq.rail!=null)out.push(html`<g key="r"><line x1=${eq.rail} y1="6" x2=${eq.rail} y2="186" stroke=${g} strokeWidth="5"/><line x1=${eq.rail-8} y1="6" x2=${eq.rail+8} y2="6" stroke=${g} strokeWidth="5"/></g>`);
  if(eq.col!=null)out.push(html`<rect key="c" x=${eq.col-5} y="4" width="10" height="182" rx="3" fill=${g}/>`);
  if(eq.col2!=null)out.push(html`<rect key="c2" x=${eq.col2-5} y="4" width="10" height="182" rx="3" fill=${g}/>`);
  if(eq.beam)out.push(html`<line key="b" x1=${eq.cable[0]} y1=${eq.cable[1]} x2=${eq.col} y2=${eq.cable[1]} stroke=${g} strokeWidth="6"/>`);
  if(eq.bar)out.push(html`<g key="pb"><line x1=${eq.bar[0]} y1=${eq.bar[2]} x2=${eq.bar[0]} y2="186" stroke=${g} strokeWidth="5"/><line x1=${eq.bar[1]} y1=${eq.bar[2]} x2=${eq.bar[1]} y2="186" stroke=${g} strokeWidth="5"/><line x1=${eq.bar[0]-6} y1=${eq.bar[2]} x2=${eq.bar[1]+6} y2=${eq.bar[2]} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round"/></g>`);
  return out;
 }
 if(eq.cable){for(const [c,hand] of [[eq.cable,p.w],[eq.cable2,p.w2]]){if(!c||!hand)continue;
  out.push(html`<g key=${"cb"+c[0]}><line x1=${c[0]} y1=${c[1]} x2=${hand[0]} y2=${hand[1]} stroke="var(--soft)" strokeWidth="2.5"/><circle cx=${c[0]} cy=${c[1]} r="7" fill="var(--card)" stroke=${g} strokeWidth="4"/>
   ${eq.handle==="corde"?html`<path d=${`M${hand[0]-7} ${hand[1]+8} L${hand[0]} ${hand[1]-3} L${hand[0]+7} ${hand[1]+8}`} stroke="var(--acc)" strokeWidth="4" fill="none" strokeLinecap="round"/>`:html`<circle cx=${hand[0]} cy=${hand[1]} r="7" fill="none" stroke="var(--acc)" strokeWidth="3.5"/>`}</g>`)}}
 if(eq.disc){const j=p[eq.disc[0]];if(j)out.push(html`<g key="d"><circle cx=${j[0]+eq.disc[1]} cy=${j[1]+eq.disc[2]} r="17" fill="#2b2b2b" stroke="#6a6a6a" strokeWidth="2"/><circle cx=${j[0]+eq.disc[1]} cy=${j[1]+eq.disc[2]} r="4" fill="#9a9a9a"/></g>`)}
 if(eq.mine){const pv=eq.mine,h=p.w,dx=h[0]-pv[0],dy=h[1]-pv[1],l=Math.hypot(dx,dy),end=[h[0]+dx/l*16,h[1]+dy/l*16];
  out.push(html`<g key="m"><rect x=${pv[0]-8} y=${pv[1]-6} width="16" height="10" fill=${g}/><line x1=${pv[0]} y1=${pv[1]} x2=${end[0]} y2=${end[1]} stroke="#9a9a9a" strokeWidth="6" strokeLinecap="round"/><circle cx=${pv[0]+dx/l*(l-30)} cy=${pv[1]+dy/l*(l-30)} r="14" fill="#2b2b2b" stroke="#6a6a6a" strokeWidth="2"/></g>`)}
 return out;
}
function Fig({ex,still,label}){
 const t=useClock(!still),ms=ex.ms||1700;
 const p=still?ex.poses[0]:poseAt(ex.poses,t,ms);
 const key=ex.ar;
 return html`<svg className="fig" viewBox="0 0 200 196" role="img" aria-label=${label||ex.n}>
  <line x1="0" y1="187" x2="200" y2="187" stroke="var(--line)" strokeWidth="4"/>
  <${Equip} eq=${ex.eq} p=${p} back=${1}/>
  ${!still&&ex.poses.length===2&&html`<${Body} p=${ex.poses[1]} front=${ex.front} ghost=${1}/>`}
  <${Body} p=${p} front=${ex.front}/>
  <${Equip} eq=${ex.eq} p=${p}/>
  ${!still&&key&&html`<${Arrow} a=${ex.poses[0][key]} b=${ex.poses[1][key]} rev=${ex.rev}/>`}
 </svg>`;
}

// ---------- Pictograms ----------
const I={
 pulley:lv=>{const y={haut:8,epaule:22,poitrine:24,mi:34,bas:54}[lv];return html`<svg viewBox="0 0 44 64"><rect x="17" y="2" width="10" height="60" rx="3" fill="var(--eq)"/><circle cx="22" cy=${y} r="7" fill="var(--acc)"/><path d=${`M34 ${y} l7 -6 v12z`} fill="var(--acc)"/></svg>`},
 handle:(k,n)=>k==="corde"?html`<svg viewBox="0 0 44 44"><circle cx="22" cy="7" r="4" fill="var(--eq)"/><path d="M22 10 L10 36 M22 10 L34 36" stroke="var(--acc)" strokeWidth="5" strokeLinecap="round"/><circle cx="10" cy="38" r="4" fill="var(--ink)"/><circle cx="34" cy="38" r="4" fill="var(--ink)"/></svg>`
  :html`<svg viewBox="0 0 44 44">${(n===2?[12,32]:[22]).map(x=>html`<g key=${x}><path d=${`M${x-8} 12 Q${x} 2 ${x+8} 12`} stroke="var(--eq)" strokeWidth="3" fill="none"/><rect x=${x-9} y="12" width="18" height="22" rx="9" fill="none" stroke="var(--acc)" strokeWidth="4"/></g>`)}</svg>`,
 smith:()=>html`<svg viewBox="0 0 44 44"><line x1="8" y1="2" x2="8" y2="42" stroke="var(--eq)" strokeWidth="4"/><line x1="36" y1="2" x2="36" y2="42" stroke="var(--eq)" strokeWidth="4"/><line x1="2" y1="20" x2="42" y2="20" stroke="var(--ink)" strokeWidth="4"/><path d="M8 20 v-8 h5" stroke="var(--acc)" strokeWidth="3" fill="none"/><path d="M36 20 v-8 h-5" stroke="var(--acc)" strokeWidth="3" fill="none"/></svg>`,
 safety:()=>html`<svg viewBox="0 0 44 44"><line x1="8" y1="2" x2="8" y2="42" stroke="var(--eq)" strokeWidth="4"/><line x1="36" y1="2" x2="36" y2="42" stroke="var(--eq)" strokeWidth="4"/><rect x="2" y="28" width="40" height="6" rx="2" fill="var(--acc)"/><path d="M22 6 v14 m-6 -6 l6 6 6 -6" stroke="var(--ink)" strokeWidth="3" fill="none"/></svg>`,
 floor:()=>html`<svg viewBox="0 0 44 44"><circle cx="8" cy="28" r="5" fill="var(--ink)"/><line x1="12" y1="30" x2="32" y2="30" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round"/><path d="M32 30 l6 -8 l4 12" stroke="var(--ink)" strokeWidth="4" fill="none"/><line x1="2" y1="38" x2="42" y2="38" stroke="var(--eq)" strokeWidth="3"/></svg>`,
 landmine:()=>html`<svg viewBox="0 0 44 44"><rect x="2" y="34" width="10" height="7" fill="var(--eq)"/><line x1="7" y1="37" x2="38" y2="8" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round"/><circle cx="32" cy="14" r="7" fill="#2b2b2b"/></svg>`,
 knee:()=>html`<svg viewBox="0 0 44 44"><circle cx="22" cy="6" r="5" fill="var(--ink)"/><path d="M22 11 v14 l-8 14 h-10 M22 25 l10 2 v12" stroke="var(--ink)" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="14" cy="39" r="4" fill="var(--acc)"/></svg>`,
 pullbar:()=>html`<svg viewBox="0 0 44 44"><line x1="4" y1="6" x2="40" y2="6" stroke="var(--ink)" strokeWidth="4"/><line x1="4" y1="6" x2="4" y2="42" stroke="var(--eq)" strokeWidth="3"/><line x1="40" y1="6" x2="40" y2="42" stroke="var(--eq)" strokeWidth="3"/><path d="M14 8 l6 10 h4 l6 -10" stroke="var(--acc)" strokeWidth="3" fill="none"/></svg>`,
 step:()=>html`<svg viewBox="0 0 44 44"><path d="M6 40 h14 v-10 h-14z M20 40 h16 v-22 h-16" fill="var(--eq)"/><path d="M30 4 v10 m-5 -5 l5 -5 5 5" stroke="var(--acc)" strokeWidth="3" fill="none"/></svg>`,
 grip:()=>html`<svg viewBox="0 0 44 44"><line x1="2" y1="10" x2="42" y2="10" stroke="var(--ink)" strokeWidth="4"/><rect x="6" y="8" width="8" height="14" rx="3" fill="var(--acc)"/><rect x="30" y="8" width="8" height="14" rx="3" fill="var(--acc)"/><path d="M14 32 h16 m-4 -4 l4 4 -4 4 M18 28 l-4 4 4 4" stroke="var(--ink)" strokeWidth="2.5" fill="none"/></svg>`,
 towel:()=>html`<svg viewBox="0 0 44 44"><rect x="6" y="14" width="32" height="14" rx="4" fill="var(--acc)"/><line x1="6" y1="21" x2="38" y2="21" stroke="#fff" strokeWidth="2" strokeDasharray="4 3"/></svg>`,
 hinge:()=>html`<svg viewBox="0 0 44 44"><circle cx="34" cy="12" r="5" fill="var(--ink)"/><path d="M30 15 L10 20 L14 40" stroke="var(--ink)" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M10 6 l20 4" stroke="var(--acc)" strokeWidth="3" strokeDasharray="3 3"/></svg>`,
 stand:()=>html`<svg viewBox="0 0 44 44"><circle cx="22" cy="6" r="5" fill="var(--ink)"/><path d="M22 11 v16 l-6 14 M22 27 l6 14" stroke="var(--ink)" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M12 8 v18 M32 8 v18" stroke="var(--acc)" strokeWidth="3"/></svg>`,
 sets:()=>html`<svg viewBox="0 0 44 44"><rect x="4" y="6" width="36" height="8" rx="4" fill="var(--acc)"/><rect x="4" y="18" width="36" height="8" rx="4" fill="var(--acc)" opacity=".7"/><rect x="4" y="30" width="36" height="8" rx="4" fill="var(--acc)" opacity=".4"/></svg>`,
 reps:()=>html`<svg viewBox="0 0 44 44"><path d="M10 22 a12 12 0 1 1 4 9" stroke="var(--acc)" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M6 26 l8 6 2 -9" fill="var(--acc)"/></svg>`,
 rest:()=>html`<svg viewBox="0 0 44 44"><path d="M10 4 h24 M10 40 h24 M12 4 c0 12 20 12 20 18 c0 6 -20 6 -20 18" stroke="var(--ink)" strokeWidth="3" fill="none"/><path d="M14 38 c2 -6 14 -6 16 0z" fill="var(--acc)"/></svg>`,
 side:()=>html`<svg viewBox="0 0 44 44"><path d="M4 22 h36 M12 14 l-8 8 8 8 M32 14 l8 8 -8 8" stroke="var(--acc)" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>`,
 slow:()=>html`<svg viewBox="0 0 44 44"><circle cx="22" cy="24" r="16" fill="none" stroke="var(--ink)" strokeWidth="3"/><line x1="22" y1="24" x2="22" y2="12" stroke="var(--acc)" strokeWidth="3"/><line x1="22" y1="24" x2="31" y2="28" stroke="var(--acc)" strokeWidth="3"/><rect x="18" y="2" width="8" height="5" fill="var(--ink)"/></svg>`,
 plate:()=>html`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="#2b2b2b" stroke="#6a6a6a" strokeWidth="2"/><circle cx="22" cy="22" r="5" fill="#9a9a9a"/></svg>`,
 stack:()=>html`<svg viewBox="0 0 44 44">${[6,14,22,30].map((y,i)=>html`<rect key=${y} x="8" y=${y} width="28" height="6" rx="2" fill=${i===1?"var(--acc)":"var(--eq)"}/>`)}<rect x="20" y="2" width="4" height="40" fill="var(--ink)"/></svg>`,
 body:()=>html`<svg viewBox="0 0 44 44"><circle cx="22" cy="7" r="5" fill="var(--ink)"/><path d="M22 12 v16 l-6 13 M22 28 l6 13 M12 18 h20" stroke="var(--ink)" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>`,
 home:()=>html`<svg viewBox="0 0 26 26"><path d="M3 12 L13 3 L23 12 V23 H16 V16 H10 V23 H3 Z" fill="currentColor"/></svg>`,
 chart:()=>html`<svg viewBox="0 0 26 26"><rect x="3" y="14" width="5" height="9" fill="currentColor"/><rect x="10.5" y="8" width="5" height="15" fill="currentColor"/><rect x="18" y="3" width="5" height="20" fill="currentColor"/></svg>`,
 gear:()=>html`<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="4" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M13 2v4M13 20v4M2 13h4M20 13h4M5 5l3 3M18 18l3 3M5 21l3-3M18 8l3-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>`
};
const chip=(icon,v,l,key)=>html`<div className="chip" key=${key||l}>${icon}<div className="v">${v}</div><div className="l">${l}</div></div>`;
const setupChip=([k,a,b],i)=>chip(k==="pulley"?I.pulley(a):k==="handle"?I.handle(a,b):I[k](),"",{pulley:{haut:"Poulie en haut",epaule:"Poulie aux épaules",poitrine:"Poulie à la poitrine",mi:"Poulie au ventre",bas:"Poulie en bas"}[a]||"",handle:a==="corde"?"Corde":b===2?"2 poignées":"1 poignée",smith:"Smith",safety:"Butées",floor:"Au sol",landmine:"Landmine",knee:"Un genou",pullbar:"Barre",step:"Escabeau",grip:"Prise large",towel:"Serviette",hinge:"Penché",stand:"Debout"}[k],"s"+i);
const fmt=s=>s>=60?Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):s+" s";

// ---------- Storage (localStorage, sur cet appareil) ----------
function loadLocal(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&typeof s==="object"?{...blank(),...s}:null}catch(e){return null}}
function saveLocal(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}

function App(){
 const [st,setSt]=useState(()=>loadLocal()||blank());
 const [tab,setTab]=useState(st.cur?"go":"home");
 const [toast,setToast]=useState("");
 const stRef=useRef(st);stRef.current=st;
 const flash=m=>{setToast(m);setTimeout(()=>setToast(""),2200)};
 const upd=f=>setSt(s=>{const n={...f(s),savedAt:Date.now()};saveLocal(n);return n});
 const save=manual=>{const ok=saveLocal(stRef.current);if(manual)flash(ok?"Sauvegardé ✓":"Sauvegarde impossible (navigation privée ?)")};
 const start=(key,w)=>{unlockAudio();upd(s=>({...s,cur:{key,week:w,step:0,date:today(),warm:[],cool:[],
  ex:Object.fromEntries(SESS[key].map((id,i)=>{const sg=suggest(s,id),n=setsFor(id,w,key,i),lt=LIGHT.has(w)&&EX[id].t!=="bw"&&!sg.first;return[id,{w:lt?lighter(id,sg.w):sg.w,base:lt?sg.w:null,dir:lt?-1:sg.dir,reps:Array(n).fill(EX[id].r[1]),ok:Array(n).fill(false),feel:Array(n).fill(null)}]}))}}));setTab("go")};
 const going=tab==="go"&&st.cur&&SESS[st.cur.key];
 const body=going?html`<${Workout} st=${st} upd=${upd} onEnd=${()=>{setTab("home");setTimeout(()=>save(true),0)}}/>`
  :tab==="log"?html`<${Log} st=${st}/>`
  :tab==="set"?html`<${Settings} st=${st} upd=${upd} save=${()=>save(true)} flash=${flash}/>`
  :html`<${Home} st=${st} start=${start} resume=${()=>setTab("go")}/>`;
 return html`${body}
  ${!going&&html`<nav className="tabs">${[["home","Accueil",I.home],["log","Journal",I.chart],["set","Paramètres",I.gear]].map(([k,l,ic])=>html`<button key=${k} className=${tab===k?"on":""} onClick=${()=>setTab(k)} aria-label=${l}>${ic()}<span>${l}</span></button>`)}</nav>`}
  ${toast&&html`<div className="toast" role="status">${toast}</div>`}`;
}

function Home({st,start,resume}){
 const loc=where(st.done),w=loc.w,key=sessOf(w,loc.pos),ph=PHASES[phaseOf(w)];
 const [tw,setTw]=useState(w);
 const cur=st.cur&&SESS[st.cur.key];
 return html`
 <div className="row"><h1 className="sp">Coach gym maison</h1>${st.test&&html`<span style=${{background:"var(--acc)",color:"#fff",borderRadius:"99px",padding:"3px 10px",fontWeight:600,fontSize:"13px"}}>Mode test</span>`}</div>
 <div className="hero">
  <div className="mute">${ph.n} · Semaine ${w} sur 20${LIGHT.has(w)?" · semaine légère":""}${loc.after?" · programme fini, on continue":""}</div>
  <div className="row" style=${{marginTop:"6px"}}><h2 className="sp">${SNAME[key]}</h2>
   <div className="dots" aria-label=${loc.pos+" séances sur "+perWeek(w)+" cette semaine"}>${Array.from({length:perWeek(w)},(_,i)=>html`<span key=${i} className=${"dot"+(i<loc.pos?" on":"")}></span>`)}</div></div>
  <div className="thumbs">${SESS[key].map(id=>html`<div key=${id}><${Fig} ex=${EX[id]} still=${1}/></div>`)}</div>
  <div className="weeks" aria-label=${"Semaine "+w+" sur 20"}>${Array.from({length:20},(_,i)=>html`<span key=${i} className=${"wk"+(i+1<=w?" on":"")+(i===6||i===12?" ph":"")}></span>`)}</div>
  <div style=${{marginTop:"14px"}}>${cur?html`<button className="pri wide" style=${{minHeight:"64px",fontSize:"22px"}} onClick=${resume}>▶ Reprendre</button>`
   :html`<button className="pri wide" style=${{minHeight:"64px",fontSize:"22px"}} onClick=${()=>start(key,w)}>▶ Commencer</button>`}</div>
 </div>
 ${st.test&&!cur&&html`<div className="card"><h3>Mode test</h3>
  <label className="mute" htmlFor="tw">Semaine</label>
  <select id="tw" value=${tw} onChange=${e=>setTw(+e.target.value)}>${Array.from({length:20},(_,i)=>html`<option key=${i} value=${i+1}>Semaine ${i+1}</option>`)}</select>
  <div className="grid2" style=${{marginTop:"10px"}}>${weekSessions(tw).map(k=>html`<button key=${k} onClick=${()=>start(k,tw)}>${SNAME[k]}</button>`)}</div></div>`}
 <div className="card"><h3>Le plan jusqu'en mai</h3>
  ${PHASES.map((p,i)=>html`<div key=${i} className="row" style=${{padding:"8px 0",borderTop:i?"1px solid var(--line)":"0"}}><div className="big" style=${{fontSize:"26px",width:"70px",color:phaseOf(w)===i?"var(--acc)":"inherit"}}>S${p.w[0]}-${p.w[1]}</div><div className="sp"><b>${p.n}</b><div className="mute">${p.d}</div></div></div>`)}
  <p className="mute">Semaines 6, 12 et 16 : plus légères pour récupérer. Semaines 17 à 20 : une série de plus sur les gros exercices du haut.</p></div>
 <div className="card"><h3>Hors du gym</h3><p>7 000 pas par jour les 2 premières semaines, puis 10 000. Marche rapide 25-30 min, 2 fois par semaine, les jours sans muscu.</p></div>`;
}

function MoveCard({m,done,toggle}){
 const [left,setLeft]=useState(null);
 useEffect(()=>{if(left==null)return;if(left<=0){beep();setLeft(null);if(!done)toggle();return}const t=setTimeout(()=>setLeft(l=>l==null?null:l-1),1000);return()=>clearTimeout(t)},[left]);
 return html`<div className=${"move"+(done?" done":"")} role="button" tabIndex="0" aria-pressed=${!!done} aria-label=${m.n}
  onClick=${()=>{unlockAudio();if(m.sec&&!done&&left==null)setLeft(m.sec);else{setLeft(null);toggle()}}}>
  <${Fig} ex=${m} label=${m.n}/>
  <div className="row" style=${{justifyContent:"center",gap:"4px"}}>${m.side&&html`<span style=${{width:"24px",height:"24px",display:"inline-block"}}>${I.side()}</span>`}<span className="v" style=${{color:done?"var(--ok)":left!=null?"var(--acc)":"inherit"}}>${done?"✓":left!=null?fmt(left).replace(" s",""):m.v}</span></div>
  <div className="l">${m.n}${m.side?" · 2 côtés":""}</div></div>`;
}

function Workout({st,upd,onEnd}){
 const c=st.cur,ids=SESS[c.key],total=ids.length+3,step=Math.min(c.step,ids.length+2);
 const [rest,setRest]=useState(null),[quit,setQuit]=useState(false),[ask,setAsk]=useState(null);
 useEffect(()=>{if(!rest)return;if(rest.left<=0){beep();setRest(null);return}const t=setTimeout(()=>setRest(r=>r&&{...r,left:r.left-1}),1000);return()=>clearTimeout(t)},[rest]);
 useEffect(()=>{window.scrollTo(0,0)},[step]);
 const go=d=>upd(s=>({...s,cur:{...s.cur,step:Math.max(0,Math.min(total-1,s.cur.step+d))}}));
 const setEx=(id,f)=>upd(s=>({...s,cur:{...s.cur,ex:{...s.cur.ex,[id]:f(s.cur.ex[id])}}}));
 const tog=(k,i)=>upd(s=>{const a=[...(s.cur[k]||[])];a[i]=!a[i];return {...s,cur:{...s.cur,[k]:a}}});
 const finish=()=>upd(s=>{
  const last={...s.last},entry={date:s.cur.date,week:s.cur.week,key:s.cur.key,ex:{}};
  for(const id of SESS[s.cur.key]){const x=s.cur.ex[id];if(!x)continue;const reps=x.reps.filter((_,i)=>x.ok[i]);if(reps.length){last[id]={w:x.base!=null?x.base:x.w,reps,streak:(()=>{const pv=s.last[id],e=EX[id],tp=reps.every(r=>r>=e.r[1])&&!(x.feel||[]).includes("dur");return !tp?0:(pv&&pv.w===(x.base!=null?x.base:x.w)?(pv.streak||0)+1:1)})(),feels:(x.feel||[]).filter((_,i)=>x.ok[i]),n:((s.last[id]||{}).n||0)+1,date:s.cur.date};entry.ex[id]={w:x.w,reps}}}
  return {...s,last,log:[entry,...s.log].slice(0,200),done:s.test?s.done:s.done+1,cur:null};
 });
 const pct=Math.round(step/(total-1)*100);
 let content;
 if(step===0)content=html`<div className="row"><h2 className="sp">Échauffement</h2><span className="mute">≈ 8 min</span></div>
  <p className="mute">Touche une carte quand c'est fait. Les cartes avec un temps lancent le chrono.</p>
  <div className="grid2">${WARM.map((m,i)=>html`<${MoveCard} key=${i} m=${m} done=${(c.warm||[])[i]} toggle=${()=>tog("warm",i)}/>`)}</div>`;
 else if(step===total-2)content=html`<div className="row"><h2 className="sp">Retour au calme</h2><span className="mute">≈ 4 min</span></div>
  <p className="mute">Touche une carte pour lancer 30 secondes. Fais les deux côtés quand tu vois ⇄.</p>
  <div className="grid2">${COOL.map((m,i)=>html`<${MoveCard} key=${i} m=${m} done=${(c.cool||[])[i]} toggle=${()=>tog("cool",i)}/>`)}</div>`;
 else if(step===total-1){const nb=ids.reduce((a,id)=>a+c.ex[id].ok.filter(Boolean).length,0),all=ids.reduce((a,id)=>a+c.ex[id].ok.length,0);
  content=html`<svg className="trophy" viewBox="0 0 100 100" role="img" aria-label="Séance finie"><path d="M28 14 h44 v22 a22 22 0 0 1 -44 0z" fill="var(--acc)"/><path d="M28 20 h-12 a12 12 0 0 0 14 18 M72 20 h12 a12 12 0 0 1 -14 18" stroke="var(--acc)" strokeWidth="5" fill="none"/><rect x="44" y="58" width="12" height="16" fill="var(--acc)"/><rect x="30" y="74" width="40" height="10" rx="3" fill="var(--ink)"/></svg>
  <h2 style=${{textAlign:"center"}}>${SNAME[c.key]} terminée</h2>
  <div className="big" style=${{textAlign:"center",fontSize:"56px",color:"var(--ok)"}}>${nb} / ${all}</div>
  <p className="mute" style=${{textAlign:"center"}}>séries faites</p>
  <div className="card">${ids.map(id=>{const x=c.ex[id];return html`<div key=${id} className="row" style=${{padding:"4px 0"}}><div style=${{width:"56px"}}><${Fig} ex=${EX[id]} still=${1}/></div><span className="sp">${EX[id].n}</span><b>${EX[id].t==="bw"?"":x.w+" · "}${x.reps.filter((_,i)=>x.ok[i]).join("/")||"—"}</b></div>`})}</div>`}
 else{const id=ids[step-1],e=EX[id],x=c.ex[id],sg=suggest(st,id),repTxt=(e.r[0]===e.r[1]?e.r[0]:e.r[0]+"-"+e.r[1]);
  content=html`<div className="row"><span className="big" style=${{fontSize:"22px",color:"var(--acc)"}}>${step} / ${ids.length}</span><h2 className="sp" style=${{fontSize:"26px"}}>${e.n}</h2></div>
  <div className="stage"><${Fig} ex=${e}/></div>
  <div className="chips">${e.set.map(setupChip)}${e.t==="bw"&&e.slow?chip(I.slow(),"3-5 s","Descente lente","sl"):""}${e.side?chip(I.side(),"×2","Chaque côté","sd"):""}</div>
  <div className="chips" style=${{marginTop:"8px"}}>${chip(I.sets(),x.reps.length,"Séries","se")}${chip(I.reps(),"×"+repTxt,"Reps","re")}${chip(I.rest(),fmt(e.rest),"Repos","rs")}${e.hold?chip(I.slow(),e.hold+" s","Tiens","ho"):""}</div>
  <div className="card">
   ${e.t!=="bw"?html`<div className="row"><h3 className="sp">Mets ça</h3><${Dir} d=${x.dir||0}/></div>
    <${Load} t=${e.t} w=${x.w}/>
    <p className="big" style=${{textAlign:"center",fontSize:"26px",margin:"2px 0 6px"}}>${loadTxt(e.t,x.w)}</p>
    <p className="mute" style=${{textAlign:"center",margin:0}}>${x.base!=null?"Semaine légère : 10 % plus léger pour récupérer. Ça remonte la semaine prochaine.":sg.first?"Première fois : on part léger. L'app monte toute seule si c'est facile.":x.dir>0?"C'était facile la dernière fois, donc on monte.":x.dir<0?"C'était dur la dernière fois, donc on baisse.":"Même charge que la dernière fois."}</p>
    <details style=${{marginTop:"6px"}}><summary className="mute">Changer la charge moi-même</summary>
    <div className="wt"><div aria-hidden="true">${e.t==="cable"?I.stack():I.plate()}</div>
    <div className="stepper"><button aria-label="Moins lourd" onClick=${()=>setEx(id,x=>({...x,w:Math.max(0,x.w-STEP[e.t])}))}>−</button>
     <span className="val">${x.w}</span>
     <button aria-label="Plus lourd" onClick=${()=>setEx(id,x=>({...x,w:x.w+STEP[e.t]}))}>+</button></div><span className="mute">${e.t==="cable"?"cran":"lb total"}</span></div></details>`
   :html`<div className="wt"><div>${I.body()}</div><div className="mute">Pas de poids : ton corps seulement.</div><${Dir} d=${sg.dir||0}/></div>`}
   ${x.reps.map((r,i)=>html`<div key=${i} className="set"><span className="num" style=${x.ok[i]?{background:"var(--ok)",color:"#fff",borderColor:"var(--ok)"}:{}}>${i+1}</span>
    <div className="stepper"><button aria-label="Une rep de moins" onClick=${()=>setEx(id,x=>{const reps=[...x.reps];reps[i]=Math.max(0,reps[i]-1);return{...x,reps}})}>−</button><span className="val">${r}</span><button aria-label="Une rep de plus" onClick=${()=>setEx(id,x=>{const reps=[...x.reps];reps[i]=reps[i]+1;return{...x,reps}})}>+</button></div>
    <button className=${"check"+(x.ok[i]?" done":"")} aria-label=${"Série "+(i+1)+(x.ok[i]?" faite":" à faire")} onClick=${()=>{unlockAudio();if(x.ok[i])setEx(id,x=>{const ok=[...x.ok];ok[i]=false;return{...x,ok}});else setAsk({id,i})}}>${x.ok[i]&&x.feel&&x.feel[i]?html`<${Face} k=${x.feel[i]} size=${34}/>`:"✓"}</button></div>`)}
  </div>
  <details className="card"><summary>Lire les détails</summary><p><b>Position :</b> ${e.pos}</p><ol>${e.st.map((s,i)=>html`<li key=${i}>${s}</li>`)}</ol><p className="tips">${e.tip}</p><p className="mute">Arrête chaque série quand il te reste 2 ou 3 reps. La règle : haut des reps à toutes les séries = plus lourd la prochaine fois.</p></details>`}
 const R=rest&&(2*Math.PI*80),fr=rest?rest.left/rest.total:0;
 return html`
  <div className="row"><span className="sp mute">${SNAME[c.key]} · S${c.week}${st.test?" · test":""}</span>
   ${quit?html`<button onClick=${()=>setQuit(false)}>Non</button><button className="pri" onClick=${()=>upd(s=>({...s,cur:null}))}>Abandonner</button>`:html`<button onClick=${()=>setQuit(true)} aria-label="Quitter la séance">✕</button>`}</div>
  <div className="bar" style=${{margin:"10px 0 12px"}}><i style=${{width:pct+"%"}}></i></div>
  ${content}
  <div className="foot"><div className="in">
   <button onClick=${()=>go(-1)} disabled=${step===0} aria-label="Retour">←</button>
   ${step===total-1?html`<button className="pri" onClick=${()=>{finish();onEnd()}} aria-label="Enregistrer la séance" style=${{fontSize:"20px"}}>✓ Enregistrer</button>`
    :html`<button className="pri" onClick=${()=>{unlockAudio();go(1)}} aria-label="Suivant">→</button>`}
  </div></div>
  ${ask&&(()=>{const e=EX[ask.id],x=c.ex[ask.id],lastSet=ask.i===x.reps.length-1;
   const pick=k=>{const cal=!st.last[ask.id],stp=stepOf(ask.id,(st.last[ask.id]||{}).n);let d=0;
    if(e.t!=="bw"&&!lastSet){if(k==="facile")d=cal?2:1;else if(k==="dur")d=-1}
    setEx(ask.id,x=>{const ok=[...x.ok],feel=[...(x.feel||[])];ok[ask.i]=true;feel[ask.i]=k;return{...x,ok,feel,w:Math.max(0,x.w+d*stp)}});
    const sec=st.test?5:e.rest;setAsk(null);setRest({left:sec,total:sec,last:lastSet,d,t:e.t,w:Math.max(0,x.w+d*stp)})};
   return html`<div className="overlay" role="dialog" aria-label="C'était comment ?"><div className="sheet">
    <h2>C'était comment ?</h2><p className="mute">Combien de reps tu aurais pu faire de plus ?</p>
    <div className="feel">${["facile","ok","dur"].map(k=>html`<button key=${k} onClick=${()=>pick(k)}><${Face} k=${k}/><b>${FACE[k][2]}</b><span className="d">${FACE[k][3]}</span></button>`)}</div>
    <button className="wide" style=${{marginTop:"10px"}} onClick=${()=>setAsk(null)}>Annuler</button></div></div>`})()}
  ${rest&&html`<div className="overlay" role="dialog" aria-label="Repos"><div className="sheet">
   <svg viewBox="0 0 200 200" style=${{width:"220px",height:"220px"}} aria-live="polite">
    <circle cx="100" cy="100" r="80" fill="none" stroke="var(--line)" strokeWidth="16"/>
    <circle cx="100" cy="100" r="80" fill="none" stroke="var(--acc)" strokeWidth="16" strokeLinecap="round" strokeDasharray=${R} strokeDashoffset=${R*(1-fr)} transform="rotate(-90 100 100)"/>
    <text x="100" y="98" textAnchor="middle" dominantBaseline="middle" fontFamily="Barlow Condensed" fontWeight="700" fontSize="58" fill="var(--ink)">${Math.floor(rest.left/60)}:${String(rest.left%60).padStart(2,"0")}</text>
    <text x="100" y="138" textAnchor="middle" fontSize="15" fill="var(--soft)">${rest.last?"Après : →":"Repos"}</text>
   </svg>
   ${!rest.last&&rest.t&&rest.t!=="bw"&&html`<div className="row" style=${{justifyContent:"center",margin:"4px 0 10px"}}><${Dir} d=${rest.d}/><b style=${{fontSize:"18px"}}>${rest.d?"Prochaine série : ":""}${loadTxt(rest.t,rest.w)}</b></div>${rest.d!==0&&html`<${Load} t=${rest.t} w=${rest.w} small=${1}/>`}`}
   <div className="row"><button className="sp" onClick=${()=>setRest(r=>({...r,left:Math.max(1,r.left-15)}))} aria-label="Moins 15 secondes">−15</button><button className="sp" onClick=${()=>setRest(r=>({...r,left:r.left+15,total:r.total+15}))} aria-label="Plus 15 secondes">+15</button><button className="sp pri" onClick=${()=>setRest(null)} aria-label="Passer le repos">⏭</button></div>
  </div></div>`}`;
}

function Log({st}){
 const ids=Object.keys(EX);
 return html`<h1>Journal</h1>
 <p className="mute">${st.done} séance${st.done>1?"s":""} faite${st.done>1?"s":""} · semaine ${where(st.done).w} sur 20.</p>
 <div className="card"><h3>Tes charges actuelles</h3>
  ${ids.map(id=>{const l=st.last[id];return html`<div key=${id} className="row" style=${{padding:"4px 0",borderTop:"1px solid var(--line)"}}><div style=${{width:"48px"}}><${Fig} ex=${EX[id]} still=${1}/></div><span className="sp" style=${{fontSize:"14px"}}>${EX[id].n}</span><b>${l?(EX[id].t==="bw"?"":l.w+(EX[id].t==="cable"?" cran · ":" lb · "))+l.reps.join("/"):"—"}</b></div>`})}</div>
 ${st.log.length?st.log.slice(0,20).map((e,k)=>html`<div className="card" key=${k}><div className="row"><b className="sp">${SNAME[e.key||e.letter]||e.letter} · S${e.week}</b><span className="mute">${e.date}</span></div>
   ${Object.entries(e.ex).map(([id,x])=>EX[id]&&html`<div key=${id} className="row mute"><span className="sp">${EX[id].n}</span><span>${EX[id].t==="bw"?"":x.w+" · "}${x.reps.join("/")}</span></div>`)}</div>`)
  :html`<div className="card"><p>Ta première séance va apparaître ici.</p></div>`}`;
}

function Settings({st,upd,save,flash}){
 const [dev,setDev]=useState(false),[code,setCode]=useState(""),[sure,setSure]=useState(false);
 return html`<h1>Paramètres</h1>
 <div className="card"><h3>Sauvegarde</h3><p className="mute">Tout est gardé sur cet appareil, dans ce navigateur. L'app sauvegarde aussi toute seule après chaque changement.</p><button className="pri wide" onClick=${save}>💾 Sauvegarder maintenant</button></div>
 <div className="card"><h3>Recommencer à zéro</h3><p className="mute">Efface tes séances et tes charges.</p>
  ${sure?html`<div className="row"><button className="sp" onClick=${()=>setSure(false)}>Annuler</button><button className="sp pri" onClick=${()=>{upd(s=>({...blank(),test:s.test}));setSure(false);flash("Tout est effacé")}}>Oui, tout effacer</button></div>`
  :html`<button className="wide" onClick=${()=>setSure(true)}>Tout effacer</button>`}</div>
 <div className="card"><div className="row"><h3 className="sp">DEV</h3><button onClick=${()=>setDev(!dev)}>${dev?"Fermer":"DEV"}</button></div>
  ${dev&&html`<div style=${{marginTop:"10px"}}>
   ${st.test?html`<p>Mode test actif : les 20 semaines et toutes les séances sont débloquées, le repos dure 5 secondes, et une séance test n'avance pas ton programme.</p>
    <div className="row"><button className="sp" onClick=${()=>upd(s=>({...s,done:s.done+1}))}>+1 séance faite</button><button className="sp" onClick=${()=>upd(s=>({...s,done:Math.max(0,s.done-1)}))}>−1 séance</button></div>
    <button className="wide" style=${{marginTop:"10px"}} onClick=${()=>{upd(s=>({...s,test:false}));flash("Mode test désactivé")}}>Désactiver le mode test</button>`
   :html`<label htmlFor="code" className="mute">Code</label>
    <form className="row" onSubmit=${ev=>{ev.preventDefault();if(code.trim().toUpperCase()==="BURGER"){upd(s=>({...s,test:true}));flash("Mode test activé");setCode("")}else flash("Code invalide")}}>
     <input id="code" className="sp" value=${code} onInput=${ev=>setCode(ev.target.value)} autoComplete="off" autoCapitalize="characters"/><button className="pri">OK</button></form>`}
  </div>`}
 </div>`;
}

ReactDOM.createRoot(document.getElementById("app")).render(html`<${App}/>`);
}
