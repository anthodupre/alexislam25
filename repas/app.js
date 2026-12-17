// Meal prep : choix des repas, jours d'achat, liste d'épicerie à cocher et frigo qui baisse chaque jour.
// Données dans ../assets/recettes-data.js. Sauvegarde : localStorage, clé 'repas-semaine-v2'. Code DEV : BURGER.
{
const {I,CAT,R,SL}=window.REPAS;
const T={cal:1800,p:170};
const DN=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const also=(k,d)=>{const ds=DN.filter((_,x)=>x!==d&&S.c[x].includes(k)).map(n=>n.slice(0,3));return ds.length?'<span class="also">'+(d<0?'':'aussi ')+ds.join(' · ')+'</span>':''};
const OLD=[['dA','poke','yaki','s1','no'],['dB','sal','bav','s2','no'],['dC','bul','sau','s3','no'],['dA','wrap','pb','s1','no'],['dB','poke','gam','s3','no'],['dC','sal','tac','s2','no'],['dA','bul','sau','s4','no']];
const DEF=Array.from({length:7},()=>['no','no','no','no','no']);
const K='repas-semaine-v2';
const $=i=>document.getElementById(i);
let S={c:null,sel:{},skip:{},g:{},d:null,t:'r',dev:false,o:{},st:{},auto:true,off:0};
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
const store=()=>{try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
const fmt=n=>Math.round(n).toLocaleString('fr-CA');
const tot=d=>S.c[d].reduce((a,k)=>{a.c+=R[k].cal;a.p+=R[k].p;return a},{c:0,p:0});
const has=d=>S.c[d].some(k=>k!=='no');
const inShop=(d,j)=>!!S.sel[d]&&S.c[d][j]!=='no'&&!S.skip[d+'-'+j];
const SH=['Déj','Dîner','Souper','Collation','Extra'];
let tt;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1600)}
const changed=()=>store();
function render(){$('tR').setAttribute('aria-selected',S.t==='r');$('tG').setAttribute('aria-selected',S.t==='g');$('godTag').hidden=!S.dev;autoSel();DN.forEach((_,i)=>{if(S.sel[i]&&!has(i))delete S.sel[i]});{const nd=DN.some((_,i)=>S.sel[i]),st=S.t==='g'?(nd?3:2):S.t==='r'?1:0,any=S.c.some((_,i)=>has(i));document.querySelectorAll('#steps li').forEach(li=>{const n=+li.dataset.s;li.className=n===st?'cur':((n===1&&any)||(n===2&&nd))?'ok':''})}banner();S.t==='r'?renderDay():S.t==='b'?renderB():renderG()}
function renderB(){const pick=new Set(S.c.flat().filter(k=>k!=='no'));
 $('heroArea').innerHTML='<div class="hero"><div class="dname">Recettes</div><p class="sub" style="margin:0 0 8px">'+(pick.size?'Les '+pick.size+' recettes de ton menu, pour 1 portion. Elles restent là jusqu’à « Nouvelle semaine ».':'Rien de choisi encore.')+'</p></div>';
 if(!pick.size){$('main').innerHTML='<p class="tip">Choisis tes repas dans l’onglet Repas : leurs recettes vont apparaître ici.</p>';return}
 const seen=new Set();$('main').innerHTML=SL.map(([lab,opts])=>{const ks=opts.filter(k=>k!=='no'&&pick.has(k)&&!seen.has(k));ks.forEach(k=>seen.add(k));if(!ks.length)return '';return '<h2 class="bk">'+lab.replace(' (optionnel)','')+'</h2>'+ks.map(k=>{const r=R[k],id='b-'+k,open=!!S.o[id];return '<article class="meal"><div class="mrow"><div class="mx"><h3>'+r.n+'</h3><div class="nums"><b>'+r.cal+'</b> cal · <b>'+r.p+' g</b> prot · '+r.tm+'</div>'+also(k,-1)+'</div><button class="open" data-o="'+id+'" aria-expanded="'+open+'">'+(open?'Fermer':'Voir la recette')+'</button></div>'+(open?'<div class="rec"><h4>Pour 1 portion</h4><ul>'+r.i.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>Étapes</h4><ol>'+r.s.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>':'')+'</article>'}).join('')}).join('')}
const bar=(l,v,max,cls,unit)=>'<div class="meter"><div class="mt"><span>'+l+'</span><span><b>'+fmt(v)+unit+'</b> / '+fmt(max)+unit+'</span></div><div class="track"><div class="fill '+cls+'" style="width:'+Math.min(100,v/max*100)+'%"></div></div></div>';
function renderDay(){
 const d=S.d,t=tot(d);
 let w='';
 if(t.c===0)w='Rien de choisi pour ce jour. Ajoute juste les repas que tu vas manger.';
 else if(t.c<1800)w='Avec tes choix : '+fmt(t.c)+' cal et '+fmt(t.p)+' g de protéines. Il te reste '+fmt(1800-t.c)+' cal pour te rendre à 1 800.';
 else if(t.c>1950)w='T’es à '+fmt(t.c)+' cal : un peu haut. Une collation plus légère te ramène près de 1 800.';
 $('heroArea').innerHTML='<div class="days" id="days">'+DN.map((n,i)=>'<button data-d="'+i+'" aria-current="'+(i===d)+'" class="'+(has(i)?'has':'')+'">'+n.slice(0,3)+'<small>'+(has(i)?fmt(tot(i).c):'vide')+'</small></button>').join('')+'</div>'+
 '<div class="hero"><div class="dname">'+DN[d]+'</div>'+bar('Calories du jour',t.c,T.cal,'','')+bar('Protéines du jour',t.p,T.p,'p',' g')+(w?'<div class="warn">'+w+'</div>':'')+'</div>';
 {const cur=$('days').querySelector('[aria-current=true]');if(cur){const box=$('days');box.scrollLeft=cur.offsetLeft-(box.clientWidth-cur.offsetWidth)/2}}
 $('main').innerHTML='<p class="tip">Ajoute seulement les repas que tu vas manger. Le point vert sous un jour veut dire qu’il a des repas.</p>'+
 SL.map(([lab,opts],j)=>{const k=S.c[d][j],r=R[k],id=d+'-'+j,open=!!S.o[id]&&k!=='no',pk=S.pk===id,L=lab.replace(' (optionnel)','');
  if(k==='no')return '<article class="meal'+(j===4?' extra':'')+'"><div class="mrow"><div class="mx"><div class="slot">'+L+'</div>'+(pk?'<div class="nums">Choisis un repas :</div>':'<button class="add" data-a="'+id+'">+ Ajouter '+(j===4?'un extra':(j===3?'une ':'un ')+L.toLowerCase())+'</button>')+'</div>'+(pk?'<button class="x" data-a="'+id+'" aria-label="Fermer">✕</button>':'')+'</div>'+
   (pk?'<div class="pick">'+opts.filter(o=>o!=='no').map(o=>'<button data-p="'+d+'|'+j+'|'+o+'"><b>'+R[o].n+'</b><span>'+R[o].cal+' cal · '+R[o].p+' g prot · '+R[o].tm+'</span>'+also(o,d)+'</button>').join('')+'</div>':'')+'</article>';
  return '<article class="meal'+(j===4?' extra':'')+'"><div class="mrow"><div class="mx"><div class="slot">'+L+'</div><h3>'+r.n+'</h3><div class="nums"><b>'+r.cal+'</b> cal · <b>'+r.p+' g</b> prot · '+r.tm+'</div>'+also(k,d)+'</div><button class="open" data-o="'+id+'" aria-expanded="'+open+'">'+(open?'Fermer':'Recette')+'</button><button class="x" data-p="'+d+'|'+j+'|no" aria-label="Enlever '+r.n+'">✕</button></div>'+
  (open?'<div class="rec"><h4>Pour 1 portion</h4><ul>'+r.i.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>Étapes</h4><ol>'+r.s.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>':'')+'</article>'}).join('')+
 '<p class="foot">Chiffres approximatifs. Pèse-toi 1 fois par semaine, à jeun, pour voir si ça descend. Les recettes de ton menu sont aussi dans la page Recettes, en haut.</p>';
}
const SHELF={saumon:2,poulet:3,dindeh:3,surl:3,dinde:7,tofu:14,thon:365,crev:120,oeuf:21,blancs:10,yog:14,lait:10,cremes:14,riz:180,flocons:180,pain:7,tortb:30,pita:7,hnoirs:365,patd:21,epin:5,champ:5,conc:7,edam:180,broc:5,carot:21,poiv:7,chou:7,oignon:30,overt:7,laitue:6,mais:180,ail:30,ging:21,coria:5};
const FRZ={saumon:1,poulet:1,dindeh:1,surl:1,dinde:1,pain:1,tortb:1,pita:1};
const shelf=k=>SHELF[k]||180;
const today=()=>{const n=new Date();return Math.floor((n-n.getTimezoneOffset()*6e4)/864e5)+(S.off||0)};
const wd=n=>((n+3)%7+7)%7;
const dname=n=>{const t=today();return n===t?'aujourd’hui':n===t+1?'demain':DN[wd(n)].toLowerCase()};
const short=k=>I[k][0].replace(/ \(.*\)/,'').toLowerCase();
const need=n=>{const q={},d=wd(n);S.c[d].forEach((k,j)=>{if(k==='no'||S.skip[d+'-'+j])return;for(const [it,v] of Object.entries(R[k].g))q[it]=(q[it]||0)+v*(I[it][3]||1)});return q};
function eat(st,k,v,n){const L=(st[k]||[]).filter(l=>l[2]>n||FRZ[k]).sort((a,b)=>a[2]-b[2]);if(I[k][1]==='p')return L.length?0:1;
 for(const l of L){const x=Math.min(l[0],v);l[0]-=x;v-=x;if(v<=1e-9)break}if(st[k]){st[k]=st[k].filter(l=>l[0]>1e-9);if(!st[k].length)delete st[k]}return v>1e-9?v:0}
function catchUp(){const t=today();S.st=S.st||{};if(S.lp==null||S.lp>t){S.lp=t;return}
 for(let n=S.lp;n<t;n++){const q=need(n);for(const k in q)eat(S.st,k,q[k],n)}
 for(const k in S.st){S.st[k]=S.st[k].filter(l=>{if(l[2]>t)return true;if(FRZ[k]){l[3]=1;return true}return false});if(!S.st[k].length)delete S.st[k]}S.lp=t}
const clone=()=>JSON.parse(JSON.stringify(S.st||{}));
function forecast(){const t=today(),st=clone();for(let n=t;n<t+14;n++){const q=need(n),miss=Object.keys(q).filter(k=>eat(st,k,q[k],n)>0);if(miss.length)return{n,miss}}return null}
const trip=()=>{const f=forecast();return f?f.n:today()};
function win(T){const o=[];for(let n=T;n<T+7;n++){const q=need(n);if(n>T&&Object.keys(q).some(k=>!FRZ[k]&&n-T>=shelf(k)))break;o.push(n)}return o}
function autoSel(){if(S.auto===false)return;const T=trip();S.sel={};win(T).forEach(n=>{if(has(wd(n)))S.sel[wd(n)]=true})}
const qty=(k,n)=>{const u=I[k][1];if(u==='p')return 1;if(u==='g'||u==='ml')return Math.ceil(n/25)*25;return Math.ceil(n-1e-9)};
const lab=(k,n,ap)=>{const [nm,u]=I[k];if(u==='p')return nm;if(u==='g'||u==='ml'){n=Math.round(n/25)*25||(n>0?25:0);return nm+' : '+(ap?'≈ ':'')+(n>=1000?(n/1000).toLocaleString('fr-CA',{maximumFractionDigits:2})+(u==='g'?' kg':' L'):n+' '+u)}
 if(u==='u'){n=ap?Math.round(n*2)/2:n;return nm+' : '+(ap?'≈ ':'')+String(n).replace('.',',')+(k==='oeuf'&&n>12?' ('+Math.ceil(n/12)+' douzaines)':'')}n=Math.ceil(n-1e-9);return nm+' : '+n+' '+u.replace(/\(s\)/g,n>1?'s':'')};
function shop(){const t=today(),T=trip(),st=clone(),q={},last={};
 for(let n=t;n<T+7;n++){const nd=need(n),buy=n>=T&&S.sel[wd(n)];for(const k in nd){const v=eat(st,k,nd[k],n);if(v>0&&buy){q[k]=(q[k]||0)+v;last[k]=n}}}
 return CAT.map((c,ci)=>[c,Object.keys(I).filter(k=>k in q&&I[k][2]===ci).map(k=>[k,lab(k,qty(k,q[k])),qty(k,q[k]),FRZ[k]&&last[k]-T>=shelf(k)?'Congèle ce qui sert à partir de '+dname(T+shelf(k))+'.':'']).sort((a,b)=>!!S.g[a[0]]-!!S.g[b[0]])]).filter(g=>g[1].length)}
function banner(){let h='';if(S.c.some((_,i)=>has(i))){const f=forecast(),t=today();
 if(!f)h='🛒 T’as tout pour les 2 prochaines semaines.';
 else if(f.n===t)h='🛒 <b>Épicerie aujourd’hui.</b>'+(!Object.keys(S.st||{}).length?' Ton frigo est vide dans l’app : coche ce que t’achètes, puis « Épicerie faite ».':' Il te manque '+f.miss.slice(0,2).map(short).join(', ')+(f.miss.length>2?' et '+(f.miss.length-2)+' autre'+(f.miss.length>3?'s':''):'')+'.');
 else h='🛒 <b>Prochaine épicerie : '+dname(f.n)+'</b> (dans '+(f.n-t)+' jour'+(f.n-t>1?'s':'')+'). T’as tout jusqu’à '+dname(f.n-1)+'.'}
 const e=$('nextG');e.innerHTML=h;e.hidden=!h}
function frigo(){const t=today(),ks=Object.keys(S.st||{}).sort((a,b)=>I[a][2]-I[b][2]);if(!ks.length)return '<section class="grp"><h2>Dans ton frigo</h2><p class="tip">Vide pour l’instant. Quand tu touches « Épicerie faite », ce que t’as coché arrive ici et baisse tout seul selon tes repas.</p></section>';
 return '<section class="grp"><h2>Dans ton frigo</h2><p class="tip">Ça baisse tout seul chaque jour selon ton menu. Touche ✕ si t’en as plus.</p>'+ks.map(k=>{const L=S.st[k],sum=L.reduce((a,l)=>a+l[0],0),fz=L.every(l=>l[3]),e=Math.min(...L.filter(l=>!l[3]).map(l=>l[2]).concat([1e9])),left=e-t;
  let st='';if(fz)st='au congélo';else if(FRZ[k]&&left<=1)st='cuisine ou congèle '+dname(e-1);else if(left<=1)st='à finir '+dname(e-1);else if(left<=7&&I[k][1]!=='p')st='frais jusqu’à '+dname(e-1);
  return '<div class="fr'+(left<=1&&!fz?' warn2':'')+'"><span>'+lab(k,sum,1)+(st?'<small>'+st+'</small>':'')+'</span><button class="x" data-rm="'+k+'" aria-label="Enlever '+I[k][0]+'">✕</button></div>'}).join('')+'</section>'}
function renderG(){
 const t=today(),T=trip(),W=[...Array(7)].map((_,i)=>T+i),L=shop(),all=L.flatMap(g=>g[1]),n=all.filter(x=>S.g[x[0]]).length,nm=W.reduce((a,x)=>{const d=wd(x);return a+S.c[d].filter((_,j)=>inShop(d,j)).length},0),nd=DN.filter((_,i)=>S.sel[i]).length,any=S.c.some((_,i)=>has(i));
 $('heroArea').innerHTML='<div class="hero"><div class="dname">Épicerie '+(dname(T)[0]==='a'?'d’':'de ')+dname(T)+'</div><p class="sub" style="margin:0 0 8px">'+(!any?'Choisis d’abord tes repas dans l’onglet Repas.':S.auto!==false?'J’ai coché les jours jusqu’à ta prochaine épicerie, pour que rien de frais se perde. Touche un jour pour changer.':'Tu choisis les jours toi-même.')+'</p><div class="days" style="padding-top:0">'+W.map(x=>{const i=wd(x);return '<button data-sd="'+i+'" aria-current="'+!!S.sel[i]+'"'+(has(i)?'':' disabled')+'>'+DN[i].slice(0,3)+'<small>'+(!has(i)?'vide':S.sel[i]?'✓':'+')+'</small></button>'}).join('')+'</div>'+(S.auto===false&&any?'<button class="pill" data-auto="1" style="text-align:center">Choisir les jours pour moi</button>':'')+(nd&&all.length?bar('Dans le panier',n,all.length,'p',''):'')+'</div>';
 if(!nd){$('main').innerHTML='<p class="tip">'+(any?'Touche les jours d’en haut, ou « Choisir les jours pour moi ».':'Rien à acheter pour l’instant : ajoute des repas dans l’onglet Repas.')+'</p>'+frigo();return}
 $('main').innerHTML='<p class="tip">'+nm+' repas, 1 personne. Ce que t’as déjà dans ton frigo est enlevé de la liste. Touche un repas pour l’enlever si tu manges ailleurs.</p>'+
 W.map(x=>{const d=wd(x);return S.sel[d]?'<div class="dayrow"><b>'+DN[d]+'</b><div class="tgs">'+S.c[d].map((k,j)=>k==='no'?'':'<button class="tg" data-k="'+d+'-'+j+'" aria-pressed="'+!S.skip[d+'-'+j]+'" aria-label="'+SH[j]+' : '+R[k].n+'">'+(S.skip[d+'-'+j]?'':'✓ ')+SH[j]+'</button>').join('')+'</div></div>':''}).join('')+
 (all.length?'<div class="gbar2"><button class="pill" id="gAll">Tout cocher</button><button class="pill" id="gClear">Tout décocher</button></div>'+L.map(g=>'<section class="grp"><h2>'+g[0]+'</h2>'+g[1].map(([k,s,,nt])=>{const on=!!S.g[k];return '<label class="gi'+(on?' on':'')+'"><input type="checkbox" data-g="'+k+'"'+(on?' checked':'')+'><span>'+s+(nt?'<small class="frz">🧊 '+nt+'</small>':'')+'</span></label>'}).join('')+'</section>').join('')+'<button class="done" id="gDone"'+(n?'':' disabled')+'>'+(n?'Épicerie faite : '+n+' article'+(n>1?'s':'')+' au frigo':'Coche ce que t’as acheté')+'</button>':'<p class="tip">T’as déjà tout ce qu’il faut pour ces jours-là.</p>')+
 frigo()+'<p class="foot">Sauvegarde automatique, et le bouton Sauvegarder en haut.</p>';
}
const keep=f=>{const y=scrollY,xs=[...document.querySelectorAll('.opts,#days')].map(e=>e.scrollLeft);f();changed();render();[...document.querySelectorAll('.opts,#days')].forEach((e,i)=>{if(xs[i]!=null)e.scrollLeft=xs[i]});scrollTo(0,y)};
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;const ds=t.dataset;
 if(ds.d!=null){S.d=+ds.d;S.pk=null;changed();render();scrollTo({top:0,behavior:'smooth'})}
 else if(ds.sd!=null)keep(()=>{const i=ds.sd;if(!has(i))return;S.auto=false;if(S.sel[i])delete S.sel[i];else S.sel[i]=true})
 else if(ds.k)keep(()=>{if(S.skip[ds.k])delete S.skip[ds.k];else S.skip[ds.k]=true})
 else if(ds.a)keep(()=>{S.pk=S.pk===ds.a?null:ds.a})
 else if(ds.p)keep(()=>{const [d,j,o]=ds.p.split('|');S.c[d][j]=o;S.pk=null;if(o==='no')delete S.o[d+'-'+j]})
 else if(ds.o)keep(()=>{S.o[ds.o]=!S.o[ds.o]})
 else if(t.id==='gClear')keep(()=>{S.g={}})
 else if(t.id==='gAll')keep(()=>{shop().forEach(g=>g[1].forEach(([k])=>S.g[k]=true))})
 else if(ds.auto)keep(()=>{S.auto=true})
 else if(ds.rm)keep(()=>{delete S.st[ds.rm]})
 else if(t.id==='gDone'){const tt=today();let c=0;shop().forEach(g=>g[1].forEach(([k,,q])=>{if(!S.g[k])return;(S.st[k]=S.st[k]||[]).push([q,tt,tt+shelf(k)]);c++}));S.g={};changed();render();scrollTo(0,0);toast(c+' article'+(c>1?'s':'')+' dans ton frigo')}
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
$('allOn').onclick=()=>{S.auto=false;DN.forEach((_,i)=>S.sel[i]=true);S.skip={};shop().forEach(g=>g[1].forEach(([k])=>S.g[k]=true));changed();render();toast('Tout coché')};
$('allRand').onclick=()=>{S.c=S.c.map(()=>SL.map(([,o],j)=>j===4?'no':o[1+Math.floor(Math.random()*(o.length-1))]));changed();render();toast('Semaine au hasard')};
$('allOff').onclick=()=>{S.c=DEF.map(x=>x.slice());S.sel={};S.skip={};S.g={};S.o={};changed();render();toast('Remis à zéro')};
$('devDay').onclick=()=>{S.off=(S.off||0)+1;catchUp();changed();render();toast('On est rendu '+DN[wd(today())].toLowerCase())};
$('devFr').onclick=()=>{S.st={};S.off=0;S.lp=null;catchUp();changed();render();toast('Frigo vidé, retour à aujourd’hui')};
$('devExit').onclick=()=>{S.dev=false;changed();$('devTools').hidden=true;render()};
addEventListener('keydown',e=>{if(e.key==='Escape')$('ov').hidden=true;if(S.t==='r'&&$('ov').hidden&&document.activeElement.tagName!=='INPUT'){if(e.key==='ArrowRight'){S.d=(S.d+1)%7;render()}if(e.key==='ArrowLeft'){S.d=(S.d+6)%7;render()}}});
(function start(){S=Object.assign(S,load());if(S.t!=='g')S.t='r';delete S.e;S.sel=S.sel||{};S.skip=S.skip||{};S.g=S.g||{};S.o=S.o||{};S.st=S.st||{};if(!Array.isArray(S.c)||S.c.length!==7||S.c.some(x=>!Array.isArray(x)||x.length!==5||x.some(k=>!R[k])))S.c=DEF.map(x=>x.slice());S.c=S.c.map((x,i)=>x.join()===OLD[i].join()?DEF[i].slice():x);catchUp();if(S.d==null)S.d=wd(today());render()})();
}
