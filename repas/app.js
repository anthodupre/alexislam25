// Meal prep : choix des repas par jour + liste d'épicerie. Données dans ../assets/recettes-data.js.
// Sauvegarde : localStorage, clé 'repas-semaine-v2'. Code DEV : BURGER.
{
const {I,CAT,R,SL}=window.REPAS;
const T={cal:1800,p:170};
const DN=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const OLD=[['dA','poke','yaki','s1','no'],['dB','sal','bav','s2','no'],['dC','bul','sau','s3','no'],['dA','wrap','pb','s1','no'],['dB','poke','gam','s3','no'],['dC','sal','tac','s2','no'],['dA','bul','sau','s4','no']];
const DEF=Array.from({length:7},()=>['no','no','no','no','no']);
const K='repas-semaine-v2';
const $=i=>document.getElementById(i);
let S={c:null,sel:{},skip:{},g:{},d:null,t:'r',dev:false,o:{}};
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
const store=()=>{try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
const fmt=n=>Math.round(n).toLocaleString('fr-CA');
const tot=d=>S.c[d].reduce((a,k)=>{a.c+=R[k].cal;a.p+=R[k].p;return a},{c:0,p:0});
const has=d=>S.c[d].some(k=>k!=='no');
// Étiquette « aussi Mar · Jeu » : le même plat est déjà prévu ces jours-là (ingrédients partagés).
const also=(k,d)=>{const ds=DN.filter((_,x)=>x!==d&&S.c[x].includes(k)).map(n=>n.slice(0,3));return ds.length?'<span class="also">aussi '+ds.join(' · ')+'</span>':''};
const inShop=(d,j)=>!!S.sel[d]&&S.c[d][j]!=='no'&&!S.skip[d+'-'+j];
const SH=['Déj','Dîner','Souper','Collation','Extra'];
let tt;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1600)}
const changed=()=>store();
function render(){$('tR').setAttribute('aria-selected',S.t==='r');$('tG').setAttribute('aria-selected',S.t==='g');$('godTag').hidden=!S.dev;
 DN.forEach((_,i)=>{if(S.sel[i]&&!has(i))delete S.sel[i]});
 // Les 3 étapes en haut : 1 choisir, 2 cocher les jours, 3 épicerie.
 {const nd=DN.some((_,i)=>S.sel[i]),st=S.t==='g'?(nd?3:2):1,any=S.c.some((_,i)=>has(i));
 document.querySelectorAll('#steps li').forEach(li=>{const n=+li.dataset.s;li.className=n===st?'cur':((n===1&&any)||(n===2&&nd))?'ok':''})}
 S.t==='g'?renderG():renderDay()}
const recBox=r=>'<div class="rec"><h4>Pour 1 portion</h4><ul>'+r.i.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>Étapes</h4><ol>'+r.s.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>';
const bar=(l,v,max,cls,unit)=>'<div class="meter"><div class="mt"><span>'+l+'</span><span><b>'+fmt(v)+unit+'</b> / '+fmt(max)+unit+'</span></div><div class="track"><div class="fill '+cls+'" style="width:'+Math.min(100,v/max*100)+'%"></div></div></div>';
function renderDay(){
 const d=S.d,t=tot(d);
 let w='';
 if(t.c===0)w='Rien de choisi pour ce jour. Ajoute juste les repas que tu vas manger.';
 else if(t.c<1800)w='Avec tes choix : '+fmt(t.c)+' cal et '+fmt(t.p)+' g de protéines. Il te reste '+fmt(1800-t.c)+' cal pour te rendre à 1 800.';
 else if(t.c>1950)w='T’es à '+fmt(t.c)+' cal : un peu haut. Une collation plus légère te ramène près de 1 800.';
 $('heroArea').innerHTML='<div class="days" id="days">'+DN.map((n,i)=>'<button data-d="'+i+'" aria-current="'+(i===d)+'" class="'+(has(i)?'has':'')+'">'+n.slice(0,3)+'<small>'+(has(i)?fmt(tot(i).c):'vide')+'</small></button>').join('')+'</div>'+
 '<div class="hero"><div class="dname">'+DN[d]+'</div>'+bar('Calories du jour',t.c,T.cal,'','')+bar('Protéines du jour',t.p,T.p,'p',' g')+(w?'<div class="warn">'+w+'</div>':'')+'</div>';
 const cur=$('days').querySelector('[aria-current=true]');
 if(cur){const box=$('days');box.scrollLeft=cur.offsetLeft-(box.clientWidth-cur.offsetWidth)/2}
 $('main').innerHTML='<p class="tip">Ajoute seulement les repas que tu vas manger. Le point vert sous un jour veut dire qu’il a des repas.</p>'+
 SL.map(([lab,opts],j)=>{const k=S.c[d][j],r=R[k],id=d+'-'+j,open=!!S.o[id]&&k!=='no',pk=S.pk===id,L=lab.replace(' (optionnel)','');
  if(k==='no')return '<article class="meal'+(j===4?' extra':'')+'"><div class="mrow"><div class="mx"><div class="slot">'+L+'</div>'+(pk?'<div class="nums">Choisis un repas :</div>':'<button class="add" data-a="'+id+'">+ Ajouter '+(j===4?'un extra':(j===3?'une ':'un ')+L.toLowerCase())+'</button>')+'</div>'+(pk?'<button class="x" data-a="'+id+'" aria-label="Fermer">✕</button>':'')+'</div>'+
   (pk?'<div class="pick">'+opts.filter(o=>o!=='no').map(o=>'<button data-p="'+d+'|'+j+'|'+o+'"><b>'+R[o].n+'</b><span>'+R[o].cal+' cal · '+R[o].p+' g prot · '+R[o].tm+'</span>'+also(o,d)+'</button>').join('')+'</div>':'')+'</article>';
  return '<article class="meal'+(j===4?' extra':'')+'"><div class="mrow"><div class="mx"><div class="slot">'+L+'</div><h3>'+r.n+'</h3><div class="nums"><b>'+r.cal+'</b> cal · <b>'+r.p+' g</b> prot · '+r.tm+'</div>'+also(k,d)+'</div><button class="open" data-o="'+id+'" aria-expanded="'+open+'">'+(open?'Fermer':'Recette')+'</button><button class="x" data-p="'+d+'|'+j+'|no" aria-label="Enlever '+r.n+'">✕</button></div>'+
  (open?recBox(r):'')+'</article>'}).join('')+
 '<p class="foot">Chiffres approximatifs. Pèse-toi 1 fois par semaine, à jeun, pour voir si ça descend. Les recettes de ton menu sont aussi dans la page Recettes, en haut.</p>';
}
function shop(){
 const q={};S.c.forEach((day,d)=>day.forEach((k,j)=>{if(!inShop(d,j))return;for(const [it,n] of Object.entries(R[k].g))q[it]=(q[it]||0)+n}));
 return CAT.map((c,ci)=>[c,Object.keys(I).filter(k=>k in q&&I[k][2]===ci).map(k=>{const [nm,u,,f]=I[k];let n=q[k]*(f||1),s;
  if(u==='p')s=nm;else if(u==='g'||u==='ml'){n=Math.ceil(n/25)*25;s=nm+' : '+(n>=1000?(n/1000).toLocaleString('fr-CA',{maximumFractionDigits:2})+(u==='g'?' kg':' L'):n+' '+u)}
  else if(u==='u'){n=Math.ceil(n);s=nm+' : '+n+(k==='oeuf'&&n>12?' ('+Math.ceil(n/12)+' douzaines)':'')}else{n=Math.ceil(n);s=nm+' : '+n+' '+u.replace(/\(s\)/g,n>1?'s':'')}
  return [k,s]})]).filter(g=>g[1].length);
}
function renderG(){
 const L=shop(),all=L.flatMap(g=>g[1]),n=all.filter(x=>S.g[x[0]]).length,nm=S.c.reduce((a,day,d)=>a+day.filter((_,j)=>inShop(d,j)).length,0),nd=DN.filter((_,i)=>S.sel[i]).length,any=S.c.some((_,i)=>has(i));
 $('heroArea').innerHTML='<div class="hero"><div class="dname">Épicerie</div><p class="sub" style="margin:0 0 8px">'+(any?'Touche les jours pour lesquels tu achètes. Les jours sans repas sont grisés.':'Choisis d’abord tes repas dans l’onglet Repas.')+'</p><div class="days" style="padding-top:0">'+DN.map((x,i)=>'<button data-sd="'+i+'" aria-current="'+!!S.sel[i]+'"'+(has(i)?'':' disabled')+'>'+x.slice(0,3)+'<small>'+(!has(i)?'vide':S.sel[i]?'✓':'+')+'</small></button>').join('')+'</div>'+(nd?bar('Dans le panier',n,all.length||1,'p',''):'')+'</div>';
 if(!nd){$('main').innerHTML='<p class="tip">'+(any?'Touche les jours d’en haut, par exemple lundi, mardi et mercredi. Ta liste se calcule juste pour ces jours-là.':'Rien à acheter pour l’instant : ajoute des repas dans l’onglet Repas.')+'</p>';return}
 $('main').innerHTML='<p class="tip">'+nm+' repas, 1 personne. Les repas cochés ✓ sont dans la liste. Touche un repas pour l’enlever si tu manges ailleurs.</p>'+
 DN.map((x,d)=>S.sel[d]?'<div class="dayrow"><b>'+x+'</b><div class="tgs">'+S.c[d].map((k,j)=>k==='no'?'':'<button class="tg" data-k="'+d+'-'+j+'" aria-pressed="'+!S.skip[d+'-'+j]+'" aria-label="'+SH[j]+' : '+R[k].n+'">'+(S.skip[d+'-'+j]?'':'✓ ')+SH[j]+'</button>').join('')+'</div></div>':'').join('')+
 '<div class="gbar" style="margin-top:14px"><span></span><button class="pill" id="gClear">Tout décocher</button></div>'+
 (all.length?L.map(g=>'<section class="grp"><h2>'+g[0]+'</h2>'+g[1].map(([k,s])=>{const on=!!S.g[k];return '<label class="gi'+(on?' on':'')+'"><input type="checkbox" data-g="'+k+'"'+(on?' checked':'')+'><span>'+s+'</span></label>'}).join('')+'</section>').join(''):'<p class="tip">Aucun repas coché pour ces jours-là.</p>')+'<p class="foot">Sauvegarde automatique, et le bouton Sauvegarder en haut.</p>';
}
// Garde la position des sliders (choix de repas, jours) quand on ouvre une recette ou qu'on choisit un repas.
const keep=f=>{const y=scrollY,xs=[...document.querySelectorAll('.opts,#days')].map(e=>e.scrollLeft);f();changed();render();[...document.querySelectorAll('.opts,#days')].forEach((e,i)=>{if(xs[i]!=null)e.scrollLeft=xs[i]});scrollTo(0,y)};
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;const ds=t.dataset;
 if(ds.d!=null){S.d=+ds.d;S.pk=null;changed();render();scrollTo({top:0,behavior:'smooth'})}
 else if(ds.sd!=null)keep(()=>{const i=ds.sd;if(!has(i))return;if(S.sel[i])delete S.sel[i];else S.sel[i]=true})
 else if(ds.k)keep(()=>{if(S.skip[ds.k])delete S.skip[ds.k];else S.skip[ds.k]=true})
 else if(ds.a)keep(()=>{S.pk=S.pk===ds.a?null:ds.a})
 else if(ds.p)keep(()=>{const [d,j,o]=ds.p.split('|');S.c[d][j]=o;S.pk=null;if(o==='no')delete S.o[d+'-'+j]})
 else if(ds.o)keep(()=>{S.o[ds.o]=!S.o[ds.o]})
 else if(t.id==='gClear'){S.g={};changed();render()}
});
document.addEventListener('change',e=>{const x=e.target;if(x.dataset&&x.dataset.g)keep(()=>{if(x.checked)S.g[x.dataset.g]=true;else delete S.g[x.dataset.g]})});
$('tR').onclick=()=>{S.t='r';changed();render()};
$('tG').onclick=()=>{S.t='g';changed();render()};
$('saveBtn').onclick=()=>toast(store()?'Sauvegardé':'Sauvegarde impossible ici (navigation privée ?)');
$('setBtn').onclick=()=>{$('ov').hidden=false;$('devTools').hidden=!S.dev;$('devArea').hidden=true;$('devMsg').textContent=''};
$('closeOv').onclick=()=>{$('ov').hidden=true};
$('ov').onclick=e=>{if(e.target.id==='ov')$('ov').hidden=true};
$('resetWeek').onclick=()=>{S.c=DEF.map(x=>x.slice());S.sel={};S.skip={};S.g={};S.o={};changed();render();$('ov').hidden=true;toast('Nouvelle semaine : tout est vide')};
$('devBtn').onclick=()=>{if(S.dev){$('devTools').hidden=false;return}$('devArea').hidden=false;$('devCode').focus()};
const tryCode=()=>{if($('devCode').value.trim().toUpperCase()==='BURGER'){S.dev=true;changed();$('devArea').hidden=true;$('devTools').hidden=false;$('devCode').value='';render()}else $('devMsg').textContent='Code invalide.'};
$('devOk').onclick=tryCode;
$('devCode').onkeydown=e=>{if(e.key==='Enter')tryCode()};
$('allOn').onclick=()=>{DN.forEach((_,i)=>S.sel[i]=true);S.skip={};shop().forEach(g=>g[1].forEach(([k])=>S.g[k]=true));changed();render();toast('Tout coché')};
$('allRand').onclick=()=>{S.c=S.c.map(()=>SL.map(([,o],j)=>j===4?'no':o[1+Math.floor(Math.random()*(o.length-1))]));changed();render();toast('Semaine au hasard')};
$('allOff').onclick=()=>{S.c=DEF.map(x=>x.slice());S.sel={};S.skip={};S.g={};S.o={};changed();render();toast('Remis à zéro')};
$('devExit').onclick=()=>{S.dev=false;changed();$('devTools').hidden=true;render()};
addEventListener('keydown',e=>{if(e.key==='Escape')$('ov').hidden=true;if(S.t==='r'&&$('ov').hidden&&document.activeElement.tagName!=='INPUT'){if(e.key==='ArrowRight'){S.d=(S.d+1)%7;render()}if(e.key==='ArrowLeft'){S.d=(S.d+6)%7;render()}}});
(function start(){S=Object.assign(S,load());delete S.e;if(S.t!=='g')S.t='r';S.sel=S.sel||{};S.skip=S.skip||{};S.g=S.g||{};S.o=S.o||{};if(!Array.isArray(S.c)||S.c.length!==7||S.c.some(x=>!Array.isArray(x)||x.length!==5||x.some(k=>!R[k])))S.c=DEF.map(x=>x.slice());S.c=S.c.map((x,i)=>x.join()===OLD[i].join()?DEF[i].slice():x);if(S.d==null)S.d=(new Date().getDay()+6)%7;render()})();
}
