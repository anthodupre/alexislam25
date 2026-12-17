// Recettes : seulement les recettes du menu choisi dans Meal prep (clé 'repas-semaine-v2'),
// jusqu'à « Nouvelle semaine ». Données dans ../assets/recettes-data.js.
// Sauvegarde : localStorage, clé 'recettes-v1' (recettes ouvertes + mode DEV). Code DEV : BURGER.
{
const {R,SL}=window.REPAS;
const K='recettes-v1';
const $=i=>document.getElementById(i);
// Les recettes du menu (Meal prep), relues à chaque retour sur la page.
const menu=()=>{try{const m=JSON.parse(localStorage.getItem('repas-semaine-v2'))||{};return new Set((Array.isArray(m.c)?m.c.flat():[]).filter(k=>R[k]&&k!=='no'))}catch(e){return new Set()}};
// Jours où chaque recette est prévue dans le menu, ex. « Lun · Jeu ».
const days=()=>{try{const m=JSON.parse(localStorage.getItem('repas-semaine-v2'))||{},o={};(Array.isArray(m.c)?m.c:[]).forEach((x,i)=>(Array.isArray(x)?x:[]).forEach(k=>{if(R[k]&&k!=='no'){(o[k]=o[k]||[]);if(!o[k].includes(i))o[k].push(i)}}));return o}catch(e){return {}}};
const DS=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];let D={};
let GR=[],ALL=[];
const build=()=>{const pick=menu(),seen=new Set();GR=SL.map(([lab,opts])=>{const ks=opts.filter(k=>k!=='no'&&(S.all||pick.has(k))&&!seen.has(k));ks.forEach(k=>seen.add(k));return [lab.replace(' (optionnel)',''),ks]}).filter(g=>g[1].length);ALL=GR.flatMap(g=>g[1])};
let S={o:{},dev:false},q='';
try{Object.assign(S,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
S.o=S.o&&typeof S.o==='object'?S.o:{};
const store=()=>{try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
let tt;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1600)}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const match=r=>!q||norm(r.n+' '+r.i.join(' ')).includes(q);
const id=lab=>'g-'+norm(lab).replace(/[^a-z]/g,'');
function render(){
 build();D=days();
 $('godTag').hidden=!S.dev;
 $('sub').textContent=ALL.length?(S.all?'Toutes les recettes (mode test).':(ALL.length===1?'La recette de ton menu, pour 1 portion, prête en 20 minutes ou moins. Elle reste là':'Les '+ALL.length+' recettes de ton menu, pour 1 portion, prêtes en 20 minutes ou moins. Elles restent là')+' jusqu’à « Nouvelle semaine » dans Meal prep.'):'Rien de choisi encore dans ton menu.';
 $('q').hidden=!ALL.length;
 if(!ALL.length){$('chips').innerHTML='';$('main').innerHTML='<p class="tip">Choisis tes repas dans <a href="../repas/">Meal prep</a> : leurs recettes vont apparaître ici.</p>';return}
 $('chips').innerHTML=GR.map(([lab,ks])=>'<a href="#'+id(lab)+'">'+lab+' · '+ks.length+'</a>').join('');
 let shown=0;
 const html=GR.map(([lab,ks])=>{const list=ks.filter(k=>match(R[k]));shown+=list.length;if(!list.length)return '';
  return '<h2 class="bk" id="'+id(lab)+'">'+lab+'</h2>'+list.map(k=>{const r=R[k],open=!!S.o[k];
   return '<article class="meal"><div class="mrow"><div class="mx"><h3>'+r.n+'</h3><div class="nums"><b>'+r.cal+'</b> cal · <b>'+r.p+' g</b> prot · '+r.tm+'</div>'+(D[k]?'<span class="also">'+D[k].map(i=>DS[i]).join(' · ')+'</span>':'')+'</div><button class="open" data-o="'+k+'" aria-expanded="'+open+'">'+(open?'Fermer':'Voir la recette')+'</button></div>'+
   (open?'<div class="rec"><h4>Pour 1 portion</h4><ul>'+r.i.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>Étapes</h4><ol>'+r.s.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>':'')+'</article>'}).join('')}).join('');
 $('main').innerHTML=(shown?html:'<p class="tip">Aucune recette trouvée pour « '+$('q').value.replace(/[<>&"]/g,'')+' ».</p>')+'<p class="foot">Chiffres approximatifs, pour 1 portion.</p>';
}
document.addEventListener('click',e=>{const t=e.target.closest('button[data-o]');if(!t)return;const y=scrollY;S.o[t.dataset.o]=!S.o[t.dataset.o];if(!S.o[t.dataset.o])delete S.o[t.dataset.o];store();render();scrollTo(0,y)});
$('q').addEventListener('input',e=>{q=norm(e.target.value.trim());render()});
$('saveBtn').onclick=()=>toast(store()?'Sauvegardé':'Sauvegarde impossible ici (navigation privée ?)');
$('setBtn').onclick=()=>{$('ov').hidden=false;$('devTools').hidden=!S.dev;$('devArea').hidden=true;$('devMsg').textContent=''};
$('closeOv').onclick=()=>{$('ov').hidden=true};
$('ov').onclick=e=>{if(e.target.id==='ov')$('ov').hidden=true};
$('closeAll').onclick=()=>{S.o={};store();render();$('ov').hidden=true;toast('Recettes fermées')};
$('devBtn').onclick=()=>{if(S.dev){$('devTools').hidden=false;return}$('devArea').hidden=false;$('devCode').focus()};
const tryCode=()=>{if($('devCode').value.trim().toUpperCase()==='BURGER'){S.dev=true;store();$('devArea').hidden=true;$('devTools').hidden=false;$('devCode').value='';render()}else $('devMsg').textContent='Code invalide.'};
$('devOk').onclick=tryCode;
$('devCode').onkeydown=e=>{if(e.key==='Enter')tryCode()};
$('openAll').onclick=()=>{ALL.forEach(k=>S.o[k]=true);store();render();$('ov').hidden=true;toast('Recettes ouvertes')};
$('resetAll').onclick=()=>{S.o={};S.all=false;$('q').value='';q='';store();render();toast('Remis à zéro')};
$('showAll').onclick=()=>{S.all=!S.all;store();render();$('ov').hidden=true;toast(S.all?'Toutes les recettes':'Ton menu seulement')};
$('devExit').onclick=()=>{S.dev=false;S.all=false;store();$('devTools').hidden=true;render()};
addEventListener('keydown',e=>{if(e.key==='Escape')$('ov').hidden=true});
render();
// Retour sur la page (bouton précédent, autre onglet) : relit le menu.
addEventListener('pageshow',e=>{if(e.persisted)render()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
}
