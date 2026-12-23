(function(){
  /* ---------- langues : voir i18n.js (sans lui, le site reste en français) ---------- */
  var LANGUE=window.LANGUE||'fr', FR=LANGUE==='fr';
  var tr=window.tr||function(cle){var a=arguments;return String(cle).replace(/\{(\d+)\}/g,function(m,i){var v=a[+i+1];return v==null?m:v})};
  var trPays=window.trPays||function(p){return p};
  var citer=window.citer||function(t){return '«&nbsp;'+t+'&nbsp;»'};

  /* ---------- ciel étoilé et étoile qui monte ---------- */
  var ciel=document.getElementById('ciel');
  for(var k=0;k<70;k++){
    var e=document.createElement('i'), t=Math.random()<.15?2.4:(Math.random()<.5?1.6:1.1);
    e.style.cssText='left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;width:'+t+'px;height:'+t+'px;--d:'+(2.5+Math.random()*4).toFixed(1)+'s;--r:-'+(Math.random()*6).toFixed(1)+'s';
    if(Math.random()<.3)e.style.background='#f3e6c0';
    ciel.appendChild(e);
  }
  var astre=document.getElementById('astre'), ticking=false;


var ETOILE = {
  taille: 120,              // côté de #astre en px (cf. CSS)
  course: 0.9,              // fraction d'écran de défilement pour finir l'arc (ordinateur)
  courseTel: 0.55,          // idem sur téléphone : elle libère vite le texte
  reduit: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches
};
if (window.matchMedia) {
  var mqEtoile = matchMedia('(prefers-reduced-motion: reduce)');
  (mqEtoile.addEventListener ? mqEtoile.addEventListener('change', function (e) { ETOILE.reduit = e.matches; })
                             : mqEtoile.addListener(function (e) { ETOILE.reduit = e.matches; }));
}

function majEtoile(y, max) {
  var astre = document.getElementById('astre');
  if (!astre) return;
  var W = window.innerWidth, H = window.innerHeight;
  var tel = W < 720;

  /* Départ : centre, en haut (identique au rendu actuel : top 6vh) */
  var x0 = W / 2, y0 = H * 0.06 + ETOILE.taille / 2;

  /* Arrivée : marge droite, mesurée sur le conteneur .page */
  var x1, y1, s1;
  if (tel) {
    x1 = W - 18;                              // coin haut droit : à moitié dans
                                              // la gouttière de 18 px, à moitié
                                              // derrière les cartes
    y1 = 96;                                  // sous la barre du haut
    s1 = 0.34;                                // ≈ 40 px
  } else {
    var page = document.querySelector('.page');
    var r = page ? page.getBoundingClientRect() : { right: W * 0.7 };
    var contenu = Math.min(r.right, W);       // bord droit du contenu
    // .page a 18 px de padding : le texte s'arrête un peu avant r.right
    var marge = W - contenu;
    if (marge >= 100) {
      x1 = contenu + marge / 2;               // centre de la marge
      s1 = Math.max(0.42, Math.min(0.62, marge / 520));
    } else {
      x1 = W - 52;                            // marge étroite : contre le bord
      s1 = 0.4;
    }
    y1 = Math.max(150, H * 0.22);
  }

  /* Progression : 0 → 1 sur ~un écran de défilement, adoucie.
     Sur une page courte (accueil sur téléphone…), l'arc se termine
     avant la fin du défilement possible : l'étoile ne reste jamais
     « à mi-chemin » au-dessus du texte. */
  var course = Math.min(H * (tel ? ETOILE.courseTel : ETOILE.course), Math.max(H * 0.2, max * 0.6));
  var p = Math.min(1, Math.max(0, y / course));
  if (ETOILE.reduit) p = y > 24 ? 1 : 0;
  var e = p * p * (3 - 2 * p);                // smoothstep : départ et arrivée doux
  if (tel && document.documentElement.classList.contains('tete-courte')) e = 1; // page de section : l'étoile est déjà rangée, la photo d'abord

  /* Arc : courbe de Bézier quadratique ; le point de contrôle est
     au-dessus de la ligne départ→arrivée, l'étoile monte puis se pose. */
  var cx = x0 + (x1 - x0) * 0.6;
  var cy = Math.min(y0, y1) - (tel ? 20 : 70);
  var u = 1 - e;
  var x = u * u * x0 + 2 * u * e * cx + e * e * x1;
  var yy = u * u * y0 + 2 * u * e * cy + e * e * y1;

  /* Fin de page : elle descend un peu vers les mages (derniers 15 %) */
  var f = Math.min(1, Math.max(0, y / Math.max(1, max)));
  var fin = ETOILE.reduit ? 0 : Math.max(0, (f - 0.85) / 0.15);
  if (!tel) yy += fin * H * 0.12;

  var s = 1 + (s1 - 1) * e;
  var rot = e * 14 + fin * 6;                  // légère inclinaison : elle « file »

  astre.style.transform =
    'translate3d(' + (x - ETOILE.taille / 2).toFixed(1) + 'px,' +
    (yy - ETOILE.taille / 2).toFixed(1) + 'px,0) scale(' + s.toFixed(3) +
    ') rotate(' + rot.toFixed(1) + 'deg)';
  /* sur téléphone, on l'atténue un peu une fois posée : décor, pas signal */
  astre.style.opacity = (0.9 - (tel ? 0.2 : 0.05) * e).toFixed(2);
  astre.classList.add('guidee');
}

  function maj(){
    var y=window.scrollY||0, max=Math.max(1,document.documentElement.scrollHeight-innerHeight), f=Math.min(1,y/max);
    majEtoile(y, max);
    ciel.style.transform='translateY('+(-y*0.06)+'px)';
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(maj)}},{passive:true});
  addEventListener('resize',function(){requestAnimationFrame(maj)});

  /* ---------- menu (haut sur ordinateur, onglets en bas sur téléphone) ---------- */
  /* plus de bouton « burger » : le même menu est toujours visible */

  /* ---------- outils ---------- */
  var SEP='<div class="sep"><svg viewBox="0 0 10 10"><path fill="currentColor" d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4Z"/></svg></div>';
  // Typographie française : espace insécable avant : ; ! ? » et après «, pour qu'ils ne partent jamais seuls à la ligne.
  // (en français seulement : le néerlandais et l'anglais ne mettent pas d'espace avant ces signes)
  function typo(racine){
    if(!racine||!FR) return;
    var w=document.createTreeWalker(racine,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return /^(SCRIPT|STYLE|TEXTAREA)$/.test(p)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}), n;
    while((n=w.nextNode())){var t=n.nodeValue, u=t.replace(/[ \t]+([:;!?»])/g,'\u00a0$1').replace(/«[ \t]+/g,'«\u00a0'); if(u!==t) n.nodeValue=u;}
  }
  function esc(t){t=String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});return FR?t.replace(/ +([:;!?»])/g,'\u00a0$1').replace(/« +/g,'«\u00a0'):t}
  var creches=[], sections=[], site={};
  function trouve(id){return creches.filter(function(x){return x.id===id})[0]}
  function sectionDe(id){return sections.filter(function(s){return s.points.some(function(p){return p.id===id})})[0]}
  function continent(c){
    var t=String(c.paysFr||c.pays).toLowerCase(); /* toujours calculé sur le pays en français */
    if(t.indexOf('afrique')>=0) return 'Afrique';
    if(t.indexOf('amérique')>=0||t.indexOf('amerique')>=0) return 'Amériques';
    if(t.indexOf('asie')>=0) return 'Asie';
    if(t.indexOf('europe')>=0) return 'Europe';
    if(t.indexOf('océanie')>=0) return 'Océanie';
    return 'Origine à préciser';
  }
  function vignette(c,num){
    return '<a class="vignette" href="#'+c.id+'"><img src="/mini/'+c.photo+'" alt="" width="92" height="92" loading="lazy" decoding="async">'+(num?'<i>'+num+'</i>':'')+'<div><b>'+esc(c.titre)+'</b><span>'+(c.type==='ambiance'?tr('Mise en ambiance')+' · ':'')+esc(c.pays)+'</span></div></a>';
  }
  function carte(h){return '<article class="carte"><div class="contenu texte">'+h+'</div></article>'}
  function titre(t,sous){
    document.title=t+' · '+tr('Bethléem à Ohain');
    document.getElementById('numero').textContent=sous||'';
  }

  /* témoignage de la créatrice / du créateur de l'exposition (site.json → "temoignage"), masqué tant qu'il est vide */
  function temoignage(){
    var t=site.temoignage||{}, video=/\.(mp4|webm|m4v|mov)(\?|$)/i.test(t.video||'')?t.video:'';
    var estVideo=(t.type==='video'||(!t.type&&video))&&video;
    if(!t.texte&&!estVideo) return '';
    var h='<figure class="temoignage carte">';
    if(estVideo) h+='<video class="temoignage-video" src="'+esc(video)+'"'+(t.photo?' poster="'+esc(t.photo)+'"':'')+' controls playsinline preload="none"></video>';
    else if(t.photo) h+='<img class="temoignage-photo" src="'+esc(t.photo)+'" alt="'+(t.auteur?tr('Portrait de {0}',esc(t.auteur)):'')+'" width="120" height="120">';
    h+='<div class="contenu">';
    if(t.texte) h+='<blockquote>'+citer(esc(t.texte))+'</blockquote>';
    if(t.auteur) h+='<figcaption>'+esc(t.auteur)+'</figcaption>';
    return h+'</div></figure>';
  }
  /* bouton de retour : revient à la page précédente du site si c'est la bonne, sinon suit le lien */
  var precedent=null, courant=null;
  function retour(cible,libelle){
    return '<a class="retour" href="#'+cible+'" data-retour="'+esc(cible)+'"><span aria-hidden="true">←</span> '+esc(libelle)+'</a>';
  }

  /* dates et horaires (une ligne par élément) : site.json peut donner « dates_nl », « horaires_en »… ; sinon le champ français */
  function champSite(k){return site[k+'_'+LANGUE]||site[k]}

  /* ---------- pages ---------- */
  function accueil(){
    document.title=tr('Exposition de crèches de Noël à Ohain (Lasne) · Bethléem à Ohain');
    document.getElementById('numero').textContent='';
    document.getElementById('expo').style.visibility='hidden';
    var h='<div class="hero"><h1>'+tr('Bethléem à Ohain')+'</h1><div class="lieu">'+tr('Église Saint-Étienne d\'Ohain')+'</div>';
    var dates=champSite('dates'), horaires=champSite('horaires');
    if(dates) h+='<div class="dates">'+esc(dates)+'</div>';
    if(horaires&&horaires.length) h+='<div class="horaires">'+[].concat(horaires).map(function(l){return '<div>'+esc(l)+'</div>'}).join('')+'</div>';
    h+='</div>'+bandeauEnfants();
    h+='<p class="intro">'+tr('Plus de trois cents crèches venues des quatre coins du monde racontent la naissance de Jésus avec les couleurs, les matières et les visages de chaque peuple. Scannez le QR code de chaque section, puis touchez une crèche pour découvrir son histoire.')+'</p>';
    h+=temoignage();
    return h;
  }

  /* ---------- invitation à la visite des enfants (page à part : enfants.html) ----------
     Un simple lien et un dessin : rien de la visite (voix, photos, police) n'est chargé ici. */
  function bandeauEnfants(){
    var br='M74 80 Q90 62 94 16 Q100 2 106 16 Q110 62 126 80 Q100 104 74 80Z', b='', i;
    for(i=0;i<4;i++) b+='<path d="'+br+'" transform="rotate('+i*90+' 100 100)" fill="url(#beB)"/>';
    return '<a class="b-enfants" href="/enfants.html?lang='+LANGUE+'"><svg class="b-etoile" viewBox="0 0 200 200" aria-hidden="true"><defs>'+
      '<radialGradient id="beB" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="96"><stop offset=".3" stop-color="#ffe08a"/><stop offset="1" stop-color="#dca945"/></radialGradient>'+
      '<radialGradient id="beC" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#fff6d2"/><stop offset=".55" stop-color="#ffdf85"/><stop offset="1" stop-color="#f3bf52"/></radialGradient>'+
      '<linearGradient id="beQ" gradientUnits="userSpaceOnUse" x1="100" y1="100" x2="-22" y2="196"><stop offset="0" stop-color="#ffe6a3" stop-opacity=".8"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/></linearGradient></defs>'+
      '<g fill="url(#beQ)"><path d="M84 78 Q30 116 -34 142 Q36 142 92 108Z"/><path d="M88 88 Q40 150 -12 196 Q62 162 108 116Z"/><path d="M98 98 Q74 160 40 218 Q100 170 122 112Z"/></g>'+b+
      '<circle cx="100" cy="100" r="43" fill="url(#beC)"/><g fill="#ff9d7a" opacity=".55"><ellipse cx="72" cy="109" rx="8" ry="5.5"/><ellipse cx="128" cy="109" rx="8" ry="5.5"/></g>'+
      '<g class="b-yeux"><g fill="#33260f"><ellipse cx="84" cy="93" rx="7.5" ry="10"/><ellipse cx="116" cy="93" rx="7.5" ry="10"/></g><g fill="#fff"><circle cx="86.5" cy="89" r="3.2"/><circle cx="118.5" cy="89" r="3.2"/></g></g>'+
      '<path d="M87 109 Q100 113 113 109 Q113 128 100 128 Q87 128 87 109Z" fill="#6b2a1c"/><path d="M93 123 Q100 116 107 123 Q104 128 100 128 Q96 128 93 123Z" fill="#ff8f7a"/></svg>'+
      '<span class="b-texte"><span class="b-pour">'+tr('Pour les enfants')+'</span><span class="b-titre">'+tr('Suis l\'étoile&nbsp;!')+'</span><span class="b-quoi">'+tr('Une visite guidée à regarder et à écouter, racontée par l\'étoile des Rois mages.')+'</span><span class="b-bouton">'+tr('Commencer la visite')+'</span></span></a>';
  }

  var filtre='';
  function liste(){
    titre(tr('Les crèches'));
    var conts=[];
    creches.forEach(function(c){var k=continent(c);if(k&&conts.indexOf(k)<0)conts.push(k)});
    conts.sort();
    var h='<h1 class="titre-section">'+tr('Les crèches')+'</h1><div class="sous-titre">'+tr('{0} fiches',creches.length)+'</div>';
    h+='<div class="filtres"><button type="button" data-f=""'+(filtre?'':' class="actif"')+'>'+tr('Toutes')+'</button>';
    conts.forEach(function(k){h+='<button type="button" data-f="'+esc(k)+'"'+(filtre===k?' class="actif"':'')+'>'+esc(tr(k))+'</button>'});
    h+='</div><div class="liste grille">';
    creches.forEach(function(c){ if(!filtre||continent(c)===filtre) h+=vignette(c) });
    h+='</div>';
    if(!creches.length) h+=carte('<p>'+tr('Les fiches des crèches n\'ont pas pu être chargées. Vérifiez votre connexion puis rechargez la page.')+'</p>');
    return h;
  }

  /* ---------- mémoire des vues zoomées (carte et sections), pour les retrouver au retour ---------- */
  function lireMem(k){try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){return null}}
  function ecrireMem(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  var MEM={carte:lireMem('vue-carte'),sec:lireMem('vue-sections')||{}};
  function garderCarte(v){MEM.carte=v;ecrireMem('vue-carte',v)}
  function garderSection(id,v){if(v)MEM.sec[id]=v;else delete MEM.sec[id];ecrireMem('vue-sections',MEM.sec)}

  /* ---------- zoom de la page : bloqué quand le site gère lui-même le zoom (carte, photo en grand) ---------- */
  var meta=document.querySelector('meta[name=viewport]'), metaBase=meta?meta.content:'', verrous={}, zoomBloque=false;
  function bloqueGeste(e){e.preventDefault()}
  function verrouZoom(nom,on){
    if(on) verrous[nom]=1; else delete verrous[nom];
    var actif=Object.keys(verrous).length>0;
    if(actif===zoomBloque) return; zoomBloque=actif;
    if(meta) meta.content=actif?metaBase+', maximum-scale=1, user-scalable=no':metaBase;
    ['gesturestart','gesturechange'].forEach(function(t){
      if(actif) document.addEventListener(t,bloqueGeste,{passive:false}); else document.removeEventListener(t,bloqueGeste);
    });
  }
  /* si la page a été agrandie avec les doigts, on la remet à sa taille normale en changeant de page */
  function dezoomerPage(){
    if(!meta||zoomBloque||!window.visualViewport||visualViewport.scale<1.02) return;
    meta.content=metaBase+', maximum-scale=1';
    setTimeout(function(){if(!zoomBloque)meta.content=metaBase},400);
  }

  /* ---------- carte de l'église : tout l'écran, sauf les onglets ---------- */
  function carteEglise(){
    titre(tr('Carte de l\'église'));
    var souris=matchMedia('(hover:hover)').matches;
    var h='<div class="carte-plein" id="cartePlein">';
    h+='<div class="carte-tete"><h1>'+tr('La carte de l\'église')+'</h1></div>';
    h+='<div class="carte-zone" id="carteZone"><div class="carte-plan" id="carteEglise" aria-busy="true"></div>';
    h+='<div class="carte-outils"><button type="button" class="cz" data-cz="in" aria-label="'+tr('Agrandir le plan')+'">+</button><button type="button" class="cz" data-cz="out" aria-label="'+tr('Réduire le plan')+'">−</button></div>';
    h+='<button type="button" class="carte-tout" id="carteTout" hidden>'+tr('Voir tout le plan')+'</button></div>';
    h+='<p class="carte-info" id="carteInfo" aria-live="polite">'+(souris?tr('Cliquez sur un numéro doré pour voir ses crèches.'):tr('Touchez un numéro doré pour voir ses crèches. Le bouton + agrandit le plan.'))+'</p>';
    return h+'</div>';
  }
  var svgCarte=null;
  function brancherCarte(){
    var box=document.getElementById('carteEglise');
    document.documentElement.classList.toggle('carte-ouverte',!!box);
    verrouZoom('carte',!!box);
    if(!box) return;
    var cadre=document.getElementById('cartePlein'), zone=document.getElementById('carteZone'), info=document.getElementById('carteInfo'), tout=document.getElementById('carteTout');
    var aide=info.textContent, svg=null, MAX=5;
    /* au retour d'une section ou d'une fiche, on retrouve le plan comme on l'avait laissé */
    var etat0=(precedent&&/^(s-|C-)/i.test(precedent))?MEM.carte:null;
    var z={s:1,x:0,y:0,W:0,H:0}, pts={}, g=null, bouge=false, dernierTap=0;
    function placer(){ /* la barre d'onglets reste visible : en bas sur téléphone, en haut sur ordinateur */
      var b=document.querySelector('.barre').getBoundingClientRect(), enBas=b.top>innerHeight/2;
      cadre.style.top=enBas?'0px':Math.max(0,b.bottom-16)+'px';
      cadre.style.bottom=enBas?Math.max(0,innerHeight-b.top)+'px':'0px';
    }
    function vue(){return {s:z.s,fx:(zone.clientWidth/2-z.x)/(z.W*z.s),fy:(zone.clientHeight/2-z.y)/(z.H*z.s)}}
    function borne(){
      var dw=zone.clientWidth, dh=zone.clientHeight, w=z.W*z.s, hh=z.H*z.s;
      z.x=w<=dw?(dw-w)/2:Math.min(0,Math.max(dw-w,z.x));
      z.y=hh<=dh?(dh-hh)/2:Math.min(0,Math.max(dh-hh,z.y));
    }
    function pose(anime,sansMemo){
      borne();
      box.style.transition=anime?'transform .25s ease, width .25s ease, height .25s ease':'none';
      box.style.width=(z.W*z.s)+'px'; box.style.height=(z.H*z.s)+'px';
      box.style.transform='translate('+z.x+'px,'+z.y+'px)';
      tout.hidden=z.s<1.05;
      if(!sansMemo) garderCarte(vue());
    }
    function taille(etat){
      if(!svg||!document.body.contains(box)) return;
      placer();
      var vb=svg.viewBox.baseVal, r=vb.width/vb.height, dw=zone.clientWidth-12, dh=zone.clientHeight-12;
      if(dw/dh>r){z.H=dh;z.W=dh*r}else{z.W=dw;z.H=dw/r}
      if(etat&&etat.s>1.01){z.s=Math.min(MAX,etat.s);z.x=zone.clientWidth/2-etat.fx*z.W*z.s;z.y=zone.clientHeight/2-etat.fy*z.H*z.s}
      else{z.s=1;z.x=0;z.y=0}
      pose(false,true);
    }
    function zoome(n,cx,cy,anime){n=Math.max(1,Math.min(MAX,n));var k=n/z.s;z.x=cx-(cx-z.x)*k;z.y=cy-(cy-z.y)*k;z.s=n;pose(anime)}
    function loc(e){var r=zone.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
    function li(){return Object.keys(pts).map(function(k){return pts[k]})}
    /* un doigt qui tremble tombe souvent à côté du numéro : on prend le numéro le plus proche */
    function cible(cx,cy){
      var el=document.elementFromPoint(cx,cy), a=el&&el.closest&&el.closest('.zone');
      if(a&&box.contains(a)) return a;
      var mieux=null, dmin=26;
      box.querySelectorAll('.zone .pastille').forEach(function(c){
        var r=c.getBoundingClientRect(), d=Math.hypot(cx-(r.left+r.width/2),cy-(r.top+r.height/2))-r.width/2;
        if(d<dmin){dmin=d;mieux=c.parentNode}
      });
      return mieux;
    }
    function activer(a){
      var id=a.getAttribute('data-s'), s=sections.filter(function(x){return x.id===id})[0];
      box.querySelectorAll('.zone.choisie').forEach(function(x){x.classList.remove('choisie')});
      a.classList.add('choisie');
      if(s){garderCarte(vue());location.hash='#'+id;return}
      info.textContent=tr('Section {0} : ses crèches arrivent bientôt sur le site.',id.slice(2));
      clearTimeout(activer.t);
      activer.t=setTimeout(function(){if(document.body.contains(info)){info.textContent=aide;a.classList.remove('choisie')}},6000);
    }
    function poser(txt){
      if(!document.body.contains(box)) return;
      box.innerHTML=txt; box.removeAttribute('aria-busy'); svg=box.querySelector('svg');
      if(!FR){ /* libellés écrits dans carte.svg (Chœur, Entrée…) */
        [].forEach.call(svg.querySelectorAll('text:not(.num)'),function(e){e.textContent=tr(e.textContent)});
        if(svg.getAttribute('aria-label')) svg.setAttribute('aria-label',tr(svg.getAttribute('aria-label')));
      }
      /* recadre le plan sur l'église (moins de marges vides = numéros plus grands) */
      try{
        var bb=null;
        [].forEach.call(svg.children,function(el){
          if(/^(style|defs|title)$/i.test(el.tagName)||el.getAttribute('width')==='100%') return;
          var b=el.getBBox(); if(!b.width&&!b.height) return;
          bb=bb?{x1:Math.min(bb.x1,b.x),y1:Math.min(bb.y1,b.y),x2:Math.max(bb.x2,b.x+b.width),y2:Math.max(bb.y2,b.y+b.height)}:{x1:b.x,y1:b.y,x2:b.x+b.width,y2:b.y+b.height};
        });
        if(bb){
          svg.setAttribute('viewBox',(bb.x1-6)+' '+(bb.y1-6)+' '+(bb.x2-bb.x1+12)+' '+(bb.y2-bb.y1+12));
          var fond=svg.querySelector('rect[width="100%"]');
          if(fond){fond.setAttribute('x',bb.x1-20);fond.setAttribute('y',bb.y1-20);fond.setAttribute('width',bb.x2-bb.x1+40);fond.setAttribute('height',bb.y2-bb.y1+40)}
        }
      }catch(e){}
      svg.removeAttribute('width'); svg.removeAttribute('height');
      box.querySelectorAll('.zone').forEach(function(a){
        var id=a.getAttribute('data-s'), s=sections.filter(function(x){return x.id===id})[0], num=id.slice(2);
        a.classList.add(s?'ouverte':'bientot');
        var lib=s?tr('Section {0} – {1}',num,s.titre):tr('Section {0} – bientôt en ligne',num);
        a.setAttribute('aria-label',lib); var t=a.querySelector('title'); if(t) t.textContent=lib;
      });
      taille(etat0);
    }
    zone.addEventListener('pointerdown',function(e){
      if(e.target.closest('button')||(e.pointerType==='mouse'&&e.button!==0)) return;
      pts[e.pointerId]=loc(e); var l=li();
      if(l.length===1){bouge=false;g={t:'g',px:l[0].x,py:l[0].y,x:z.x,y:z.y}}
      else if(l.length===2){bouge=true;g={t:'p',d:Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)||1,s:z.s,cx:(l[0].x+l[1].x)/2,cy:(l[0].y+l[1].y)/2,x:z.x,y:z.y}}
    });
    zone.addEventListener('pointermove',function(e){
      if(!pts[e.pointerId]||!g) return; pts[e.pointerId]=loc(e); var l=li();
      if(g.t==='p'&&l.length===2){
        var dd=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y), cx=(l[0].x+l[1].x)/2, cy=(l[0].y+l[1].y)/2;
        var n=Math.max(1,Math.min(MAX,g.s*dd/g.d)), k=n/g.s;
        z.s=n; z.x=cx-(g.cx-g.x)*k; z.y=cy-(g.cy-g.y)*k; pose(false);
      } else if(g.t==='g'&&l.length===1){
        var dx=l[0].x-g.px, dy=l[0].y-g.py;
        if(!bouge&&Math.abs(dx)+Math.abs(dy)>12){bouge=true;try{zone.setPointerCapture(e.pointerId)}catch(_){}}
        if(bouge){z.x=g.x+dx;z.y=g.y+dy;pose(false)}
      }
    });
    function lache(e){delete pts[e.pointerId];var l=li();if(l.length===1)g={t:'g',px:l[0].x,py:l[0].y,x:z.x,y:z.y};else if(!l.length)g=null}
    zone.addEventListener('pointerup',function(e){
      if(!pts[e.pointerId]) return;
      var p=pts[e.pointerId], tap=!bouge&&li().length===1;
      lache(e);
      if(!tap) return;
      var a=cible(e.clientX,e.clientY), t=Date.now();
      if(a){dernierTap=0;activer(a)}
      else if(t-dernierTap<350){dernierTap=0;zoome(z.s<1.9?z.s*2:1,p.x,p.y,true)} /* double toucher à côté des numéros : zoom */
      else dernierTap=t;
    });
    zone.addEventListener('pointercancel',lache);
    /* les liens du plan ne s'ouvrent qu'au clavier (Entrée) : au doigt et à la souris, c'est « pointerup » qui décide */
    zone.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('.zone'); if(!a) return;
      e.preventDefault(); if(e.detail===0) activer(a);
    },true);
    zone.addEventListener('wheel',function(e){
      e.preventDefault(); var p=loc(e), dy=e.deltaMode===1?e.deltaY*16:e.deltaY;
      zoome(z.s*Math.exp(-Math.max(-120,Math.min(120,dy))*(e.ctrlKey?0.01:0.0025)),p.x,p.y,false);
    },{passive:false});
    cadre.querySelectorAll('[data-cz]').forEach(function(b){
      b.addEventListener('click',function(){zoome(z.s*(b.dataset.cz==='in'?1.8:1/1.8),zone.clientWidth/2,zone.clientHeight/2,true)});
    });
    tout.addEventListener('click',function(){z.s=1;pose(true)});
    addEventListener('resize',function rz(){if(!document.body.contains(box)){removeEventListener('resize',rz);return}taille(vue())});
    if(svgCarte) poser(svgCarte);
    else fetch('/carte.svg',{cache:'no-cache'}).then(function(r){return r.text()}).then(function(t){svgCarte=t;poser(t)}).catch(function(){box.innerHTML='<p class="aide">'+tr('Le plan n\'a pas pu être chargé.')+'</p>'});
  }

  var secCour=null;
  /* boutons posés sur la photo de section : + et − (ordinateur), « Agrandir » (téléphone), flèches quand la photo défile */
  function outilsVisio(){
    var chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>';
    return '<div class="visio-outils"><button type="button" class="cz vz-ordi" data-z="in" aria-label="'+tr('Agrandir la photo')+'">+</button><button type="button" class="cz vz-ordi" data-z="out" aria-label="'+tr('Réduire la photo')+'">−</button>'
      +'<button type="button" class="vz-agrandir" id="agrandir"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>'+tr('Agrandir')+'</button></div>'
      +'<button type="button" class="vz-fleche gauche" data-vf="-1" aria-label="'+tr('Revenir en arrière sur la photo')+'" hidden>'+chev+'</button>'
      +'<button type="button" class="vz-fleche droite" data-vf="1" aria-label="'+tr('Voir la suite de la photo')+'" hidden>'+chev+'</button>';
  }
  /* ---------- page récit : une section qui raconte une histoire (sections.json → "type":"recit", "chapitres") ---------- */
  function rondsRecit(s,bulles){
    var h='';
    s.chapitres.forEach(function(c,i){
      if(c.x==null) return;
      h+='<a class="rond recit" href="#'+s.id+'" data-chap="'+(i+1)+'" style="left:'+c.x+'%;top:'+c.y+'%" aria-label="'+(i+1)+' – '+esc(c.titre)+'">'+(i+1)+(bulles?'<span class="bulle" aria-hidden="true">'+esc(c.titre)+'</span>':'')+'</a>';
    });
    (s.bonus||[]).forEach(function(c,i){
      if(c.x==null) return;
      h+='<a class="rond recit ambiance" href="#'+s.id+'" data-chap="b'+(i+1)+'" style="left:'+c.x+'%;top:'+c.y+'%" aria-label="'+esc(c.titre)+'">✦'+(bulles?'<span class="bulle" aria-hidden="true">'+esc(c.titre)+'</span>':'')+'</a>';
    });
    return h;
  }
  function versetRecit(v){
    if(!v) return '';
    if(!v.texte) return '<p class="a-lire">'+tr('À lire dans la Bible : {0}',esc(v.ref))+'</p>';
    return '<blockquote>'+citer(esc(v.texte))+'<cite>'+esc(v.ref)+'</cite></blockquote>';
  }
  function recit(s){
    var n=s.chapitres.length, souris=matchMedia('(hover:hover)').matches;
    var h=retour('carte',tr('Carte de l\'église'));
    h+='<h1 class="titre-section">'+esc(s.titre)+'</h1><div class="sous-titre">'+esc(s.sousTitre||tr('Section'))+'</div>';
    if(s.intro) h+='<p class="intro recit-intro">'+esc(s.intro)+'</p>';
    h+='<div class="visio-cadre" id="visioCadre"><div class="visionneuse" id="visio"><div class="plan" id="plan"><img src="/'+s.photo+'" alt="'+tr('Vue d\'ensemble : {0}',esc(s.titre))+'">'+rondsRecit(s,true)+'</div></div>'+outilsVisio()+'</div>';
    h+='<div class="zoom"><button type="button" class="voir-tout" data-z="reset">'+tr('Voir toute la photo')+'</button></div>';
    h+='<p class="aide">'+(s.libre
      ?(souris?tr('Cliquez sur un numéro pour découvrir ce coin du décor.'):tr('Touchez la photo pour l\'agrandir, puis un numéro pour découvrir ce coin du décor.'))
      :(souris?tr('Suivez les numéros dans l\'ordre. Cliquez sur un numéro pour lire cette étape de l\'histoire.'):tr('Suivez les numéros dans l\'ordre. Touchez la photo pour l\'agrandir, puis un numéro pour lire cette étape de l\'histoire.')))+'</p>';
    h+='<ol class="recit">';
    s.chapitres.forEach(function(c,i){
      if(c.partie) h+='<li class="partie" aria-hidden="false"><span>'+esc(c.partie)+'</span></li>';
      h+='<li class="carte chapitre" id="chap-'+(i+1)+'" tabindex="-1">';
      if(c.photo) h+='<img class="photo" src="/'+c.photo+'" alt="'+esc(c.alt||c.titre)+'" width="1000" height="1000" loading="lazy" decoding="async">';
      h+='<div class="contenu"><div class="etape"><i>'+(i+1)+'</i><span>'+(s.libre?tr('À découvrir'):tr('Étape {0} sur {1}',i+1,n))+'</span></div><h2>'+esc(c.titre)+'</h2>';
      (c.texte||[]).forEach(function(p){h+='<p>'+esc(p)+'</p>'});
      if(c.saviez) h+='<div class="encart"><h2>✦ '+tr('Le saviez-vous&nbsp;?')+'</h2><p>'+esc(c.saviez)+'</p></div>';
      if(c.regard) h+='<div class="encart"><h2>✦ '+tr('Regardez bien')+'</h2><p>'+esc(c.regard)+'</p></div>';
      h+=versetRecit(c.verset)+'</div></li>';
    });
    h+='</ol>';
    if(s.jeu){
      h+='<div class="carte jeu"><div class="contenu"><h2>'+esc(s.jeu.titre)+'</h2><p>'+esc(s.jeu.texte)+'</p><details><summary class="bouton">'+esc(s.jeu.bouton||tr('Voir les réponses'))+'</summary><div class="bonus-grille">';
      s.jeu.reponses.forEach(function(r){h+='<div class="bonus-carte"><img src="/'+r.photo+'" alt="" width="1000" height="1000" loading="lazy" decoding="async"><div><b>'+esc(r.titre)+'</b><p>'+esc(r.texte)+'</p></div></div>'});
      h+='</div></details></div></div>';
    }
    if(s.bonus&&s.bonus.length){
      h+='<div class="sous-titre bonus-titre">'+esc(s.bonusTitre||tr('Et aussi dans le décor'))+'</div>';
      if(s.bonusIntro) h+='<p class="intro recit-intro">'+esc(s.bonusIntro)+'</p>';
      h+='<div class="bonus-grille large">';
      s.bonus.forEach(function(c,i){h+='<div class="bonus-carte chapitre" id="chap-b'+(i+1)+'" tabindex="-1"><img src="/'+c.photo+'" alt="'+esc(c.alt||'')+'" width="1000" height="1000" loading="lazy" decoding="async"><div><b>'+esc(c.titre)+'</b><p>'+esc(c.texte)+'</p></div></div>'});
      h+='</div>';
    }
    if(s.fin) h+='<p class="intro recit-fin">'+esc(s.fin)+'</p>';
    return h+'<p style="text-align:center"><a class="bouton" href="#carte">'+tr('Continuer la visite')+'</a></p>';
  }
  /* un numéro de la photo mène à son étape, plus bas dans la page */
  document.addEventListener('click',function(e){
    var r=e.target.closest&&e.target.closest('[data-chap]'); if(!r) return;
    e.preventDefault(); fermerPlein();
    var c=document.getElementById('chap-'+r.dataset.chap); if(!c) return;
    var doux=!matchMedia('(prefers-reduced-motion:reduce)').matches;
    c.scrollIntoView({behavior:doux?'smooth':'auto',block:'start'});
    document.querySelectorAll('.chapitre.vise').forEach(function(x){x.classList.remove('vise')});
    c.classList.add('vise'); c.focus({preventScroll:true});
  });

  function section(s){
    secCour=s;
    titre(s.titre);
    if(s.type==='recit') return recit(s);
    titre(s.titre);
    var h=retour('carte',tr('Carte de l\'église'));
    h+='<h1 class="titre-section">'+esc(s.titre)+'</h1><div class="sous-titre">'+esc(s.sousTitre||tr('Section'))+'</div>';
    h+='<div class="visio-cadre" id="visioCadre"><div class="visionneuse" id="visio"><div class="plan" id="plan"><img src="/'+s.photo+'" alt="'+tr('Vue d\'ensemble de la section {0}',esc(s.titre))+'">';
    var l='';
    s.points.forEach(function(p,i){
      var c=trouve(p.id), n=(c&&c.numero)?c.numero:(i+1);
      if(c){
        h+='<a class="rond'+(c.type==='ambiance'?' ambiance':'')+'" href="#'+c.id+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+n+' – '+esc(c.titre)+'">'+n+'<span class="bulle" aria-hidden="true">'+esc(c.titre)+'<small>'+esc(String(c.pays).split(' · ')[0])+'</small></span></a>';
        l+=vignette(c,n);
      } else {
        h+='<span class="rond attente" style="left:'+p.x+'%;top:'+p.y+'%" title="'+tr('Fiche en préparation')+'" role="img" aria-label="'+tr('{0} – fiche en préparation',n)+'">'+n+'</span>';
      }
    });
    h+='</div></div>'+outilsVisio()+'</div><div class="zoom"><button type="button" class="voir-tout" data-z="reset">'+tr('Voir toute la photo')+'</button></div>';
    h+='<p class="aide">'+(!s.points.length?tr('Touchez la photo pour l\'agrandir.'):matchMedia('(hover:hover)').matches?tr('Cliquez sur un point pour ouvrir la fiche. Molette pour zoomer, puis faites glisser.'):tr('Touchez la photo pour l\'agrandir, puis touchez un numéro pour ouvrir la fiche.'))+'</p>';
    if(s.texte) h+=carte(s.texte.map(function(p){return '<p>'+esc(p)+'</p>'}).join(''));
    return h+'<div class="liste grille">'+l+'</div>';
  }

  function fiche(c){
    var estAmb=c.type==='ambiance';
    titre(c.titre, c.numero?(estAmb?tr('Mise en ambiance n° {0}',c.numero):tr('Crèche n° {0}',c.numero)):'');
    var sp=sectionDe(c.id), h;
    if(sp&&precedent===sp.id) h=retour(sp.id,tr('Retour à la section'));
    else h=retour('creches',tr('Toutes les crèches'));
    h+='<article class="carte"><img class="photo" src="/'+c.photo+'" alt="'+esc(c.alt)+'" width="1200" height="1260"><div class="contenu">';
    h+=(estAmb?'<div class="badge-amb">'+tr('Mise en ambiance')+'</div>':'')+'<h1>'+esc(c.titre)+'</h1><div class="pays">'+esc(c.pays)+'</div>'+(estAmb?'<p class="note-amb">'+tr('Ce décor n\'est pas une crèche : il n\'y a pas d\'Enfant Jésus. Il fait partie de l\'exposition pour l\'atmosphère de Noël qu\'il raconte.')+'</p>':'')+SEP+'<dl class="infos">';
    c.infos.forEach(function(i){h+='<div><dt>'+esc(tr(i[0]))+'</dt><dd>'+esc(i[1])+'</dd></div>'});
    h+='</dl>'+SEP;
    c.sections.forEach(function(s,n){
      h+='<section'+(n?' style="margin-top:20px"':'')+'><h2>'+esc(s.titre)+'</h2>';
      s.texte.forEach(function(p){h+='<p>'+esc(p)+'</p>'});
      h+='</section>';
    });
    h+='<div class="encart"><h2>✦ '+tr('Le saviez-vous&nbsp;?')+'</h2><p>'+esc(c.saviez)+'</p></div>';
    if(c.verset) h+='<blockquote>'+citer(esc(c.verset.texte))+'<cite>'+esc(c.verset.ref)+'</cite></blockquote>';
    var s=sectionDe(c.id);
    if(s) h+='<a class="lien-section" href="#'+s.id+'">'+tr('Voir dans sa section · {0}',esc(s.titre))+'</a>';
    h+='<p class="lien-info">'+(estAmb?tr('Vous en savez plus sur ce décor&nbsp;? <a href="#contact">Écrivez-nous</a>'):tr('Vous en savez plus sur cette crèche&nbsp;? <a href="#contact">Écrivez-nous</a>'))+'</p>';
    return h+'</div></article>';
  }

  /* « Plus » : le quatrième onglet du téléphone (crèche de tous, don, contact, langue…) */
  function plus(){
    titre(tr('Plus'));
    var h='<h1 class="titre-section">'+tr('Plus')+'</h1><nav class="plus-liens" aria-label="'+tr('Plus')+'">';
    [['creche-de-tous','La crèche de tous'],['don','Faire un don'],['contact','Contact'],['a-propos','À propos'],['mentions-legales','Mentions légales']].forEach(function(l){
      h+='<a href="#'+l[0]+'">'+tr(l[1])+'</a>';
    });
    h+='</nav><div class="plus-langues" role="group" aria-label="Langue · Taal · Language">';
    [['fr','Français'],['nl','Nederlands'],['en','English']].forEach(function(l){
      h+='<button type="button" data-langue="'+l[0]+'" lang="'+l[0]+'" aria-pressed="'+(LANGUE===l[0])+'">'+l[1]+'</button>';
    });
    return h+'</div>';
  }

  function don(){
    titre(tr('Faire un don'));
    var d=site.don||{};
    var h='<h1>'+tr('Soutenir l\'église Saint-Étienne')+'</h1>';
    h+='<p>'+tr('L\'exposition est libre d\'accès. Si elle vous a touché, vous pouvez soutenir l\'église Saint-Étienne d\'Ohain par un don, petit ou grand. Merci&nbsp;!')+'</p>';
    if(d.payconiq){
      h+='<div class="payconiq"><h2>'+tr('Avec votre téléphone')+'</h2>';
      h+='<a class="bouton" href="'+esc(d.payconiq)+'" rel="noopener">'+tr('Faire un don')+'</a>';
      h+='<p class="note sur-mobile">'+tr('Le bouton ouvre l\'application de votre banque ou Bancontact&nbsp;Pay. Choisissez le montant et confirmez.')+'<br>'+tr('Rien ne s\'ouvre&nbsp;? Faites un virement, juste en dessous.')+'</p>';
      h+='<img class="qr-payconiq" src="payconiq-qr.svg" width="200" height="200" alt="'+tr('QR code de paiement de l\'église Saint-Étienne d\'Ohain')+'">';
      h+='<p class="note sur-ordi">'+tr('Scannez ce code avec l\'application de votre banque ou Bancontact&nbsp;Pay, pas avec l\'appareil photo.')+'</p></div>';
    }
    if(d.iban){
      if(d.payconiq) h+='<h2>'+tr('Par virement')+'</h2>';
      h+='<dl class="encadre-don">';
      if(d.titulaire) h+='<dt>'+tr('Bénéficiaire')+'</dt><dd>'+esc(d.titulaire)+'</dd>';
      h+='<dt>IBAN</dt><dd id="iban">'+esc(d.iban)+'</dd>';
      if(d.bic) h+='<dt>BIC</dt><dd>'+esc(d.bic)+'</dd>';
      if(d.communication) h+='<dt>'+tr('Communication')+'</dt><dd>'+esc(d.communication)+'</dd>';
      h+='</dl><button type="button" class="bouton" id="copier">'+tr('Copier l\'IBAN')+'</button>';
      h+='<p class="note">'+tr('Dans l\'application de votre banque, choisissez «&nbsp;Virement&nbsp;», collez l\'IBAN, puis indiquez le montant de votre choix.')+'</p>';
    } else if(!d.payconiq){
      h+='<p class="note">'+tr('Les coordonnées bancaires seront publiées très prochainement.')+'</p>';
    }
    return carte(h);
  }

  function contact(){
    titre(tr('Contact'));
    var h='<h1>'+tr('Nous écrire')+'</h1>';
    h+='<p>'+tr('Une question sur l\'exposition, une crèche que vous aimeriez prêter ou donner, une erreur à signaler sur une fiche&nbsp;? L\'équipe bénévole vous répondra avec plaisir.')+'</p>';
    if(site.formulaire) h+='<p><a class="bouton" href="'+esc(site.formulaire)+'" target="_blank" rel="noopener">'+tr('Ouvrir le formulaire')+'</a></p>';
    if(site.email) h+='<p>'+tr('Par e-mail&nbsp;: {0}','<a href="mailto:'+esc(site.email)+'">'+esc(site.email)+'</a>')+'</p>';
    h+='<p class="note">'+tr('Vos coordonnées servent uniquement à vous répondre. Voir les <a href="#mentions-legales">mentions légales</a>.')+'</p>';
    return carte(h);
  }

  function aPropos(){
    titre(tr('À propos'));
    var h='<h1>'+tr('À propos de l\'exposition')+'</h1>';
    h+='<p>'+tr('Chaque année à Noël, l\'église Saint-Étienne d\'Ohain accueille une collection de plus de trois cents crèches venues du monde entier. Sculptées, modelées, tissées ou peintes, elles montrent comment chaque peuple a accueilli la naissance du Christ dans son propre paysage.')+'</p>';
    h+='<h2>'+tr('Les fiches')+'</h2><p>'+tr('Chaque fiche présente l\'origine probable de la crèche, sa technique et une anecdote. Les textes ont été rédigés par l\'équipe avec l\'aide d\'un outil d\'intelligence artificielle, puis relus. L\'origine de certaines crèches reste une estimation : si vous en savez plus, <a href="#contact">écrivez-nous</a>.')+'</p>';
    h+='<h2>'+tr('Qui sommes-nous&nbsp;?')+'</h2><p>'+tr('Ce site est réalisé et géré bénévolement par un collectif de paroissiens. Ce n\'est pas une publication officielle de la fabrique d\'église.')+'</p>';
    return carte(h);
  }

  function mentions(){
    titre(tr('Mentions légales'));
    var h='<h1>'+tr('Mentions légales')+'</h1>';
    h+='<h2>'+tr('Éditeur')+'</h2><p>'+(site.responsable
      ?tr('Site réalisé et géré bénévolement par un collectif de paroissiens de l\'église Saint-Étienne d\'Ohain. Responsable de la publication&nbsp;: {0}.',esc(site.responsable))
      :tr('Site réalisé et géré bénévolement par un collectif de paroissiens de l\'église Saint-Étienne d\'Ohain.'))
      +'<br>'+tr('Contact&nbsp;: {0}','<a href="mailto:'+esc(site.email)+'">'+esc(site.email)+'</a>')+'</p>';
    h+='<h2>'+tr('Hébergement')+'</h2><p>'+tr('GitHub Pages, GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.<br>Nom de domaine enregistré auprès d\'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.')+'</p>';
    h+='<h2>'+tr('Contenus')+'</h2><p>'+tr('Les textes ont été rédigés par l\'équipe avec l\'aide d\'un outil d\'intelligence artificielle et relus. L\'identification des crèches est donnée à titre indicatif ; toute correction est la bienvenue. Les photos ont été prises par l\'équipe, tous droits réservés. Les citations bibliques sont de courts extraits.')+''+(FR?'':' '+tr('Dans cette version, les versets bibliques ont été traduits par l\'équipe à partir du texte français.'))+'</p>';
    h+='<h2>'+tr('Vie privée')+'</h2><p>'+tr('Ce site ne dépose aucun cookie et n\'enregistre rien sur votre appareil ; ses polices de caractères sont hébergées sur le site lui-même. L\'hébergeur conserve des journaux techniques (dont l\'adresse IP des visiteurs) pour assurer la sécurité du service.')+'</p>';
    h+='<h2>'+tr('Mesure d\'audience')+'</h2><p>'+tr('Pour savoir quelles crèches intéressent les visiteurs, nous comptons de façon anonyme les pages ouvertes, le temps passé sur chacune et les appuis sur les boutons de la page de don, ainsi que la provenance de la visite (QR code ou site d\'origine), le type d\'appareil, la langue du navigateur et son fuseau horaire (pour connaître le pays). Aucun cookie n\'est utilisé, votre adresse IP n\'est pas enregistrée dans ces statistiques et rien ne permet de vous reconnaître d\'une visite à l\'autre. Ces chiffres sont enregistrés chez Supabase (serveurs dans l\'Union européenne) et consultés uniquement par les bénévoles de l\'équipe. Le détail est effacé dans les deux semaines qui suivent la fin de l\'exposition ; seuls des totaux par jour sont conservés. Si votre navigateur demande à ne pas être suivi («&nbsp;Do Not Track&nbsp;» ou «&nbsp;Global Privacy Control&nbsp;»), votre visite n\'est pas comptée.')+'</p>';
    h+='<h2>'+tr('La visite des enfants')+'</h2><p>'+tr('La visite des enfants utilise l\'appareil photo du téléphone, avec votre accord, pour lire les cartes cachées près des crèches. Les images sont lues sur le téléphone&nbsp;: aucune n\'est enregistrée ni envoyée. Pour pouvoir reprendre la visite, la langue et l\'étape en cours sont gardées sur l\'appareil, sans aucune donnée personnelle. Les voix sont des voix de synthèse.')+'</p>';
    h+='<h2>'+tr('La crèche de tous')+'</h2><p>'+tr('Les personnages (dessin et nom choisis) et les étoiles (intention et signature) que vous ajoutez sont publiés sur ce site&nbsp;: n\'y mettez ni nom de famille, ni adresse, ni numéro de téléphone. Ils sont enregistrés chez Supabase (serveurs dans l\'Union européenne) sans aucune donnée permettant de vous identifier, relus par les bénévoles, et effacés au plus tard trois mois après l\'exposition. Pour faire retirer un personnage ou une étoile, <a href="#contact">écrivez-nous</a>.')+'</p>';
    h+='<p>'+tr('Si vous nous écrivez, vos nom, adresse e-mail et message servent uniquement à vous répondre. Ils sont lus par les bénévoles de l\'équipe, conservés dans un compte Google de l\'exposition, et supprimés sur simple demande ou au plus tard un an après l\'exposition. Vous pouvez demander l\'accès à vos données, leur correction ou leur suppression à l\'adresse ci-dessus.')+'</p>';
    return carte(h);
  }

  function introuvable(id){
    if(/^s-/i.test(id)){
      titre(tr('Section en préparation'));
      return retour('carte',tr('Carte de l\'église'))+carte('<h1>'+tr('Section en préparation')+'</h1><p>'+tr('Les crèches de cette section ({0}) seront bientôt en ligne. Revenez dans quelques jours&nbsp;!',esc(id.toUpperCase()))+'</p><p><a class="bouton" href="#carte">'+tr('Voir la carte de l\'église')+'</a></p>');
    }
    var estFiche=/^C-/i.test(id);
    titre(estFiche?tr('Fiche en préparation'):tr('Page introuvable'));
    var h=retour('creches',tr('Toutes les crèches'));
    return h+carte('<h1>'+(estFiche?tr('Fiche en préparation'):tr('Page introuvable'))+'</h1><p>'+(estFiche?tr('La fiche de cette crèche ({0}) n\'est pas encore publiée. Revenez bientôt&nbsp;!',esc(id)):tr('Cette page n\'existe pas ou plus.'))+'</p><p><a class="bouton" href="#creches">'+tr('Voir toutes les crèches')+'</a></p>');
  }

  /* ---------- visionneuse de section : zoom au pincement, glisser, double-clic ---------- */
  var V=null;
  /* version haute définition de la photo de section, chargée seulement quand on zoome */
  function hd(img){
    var s=secCour; if(!s||!s.photoHD||img.dataset.hd) return;
    img.dataset.hd='1'; var i=new Image(); i.onload=function(){img.src=i.src}; i.src='/'+s.photoHD;
  }
  /* ---------- photo de section en plein écran (lecture facile au téléphone) ---------- */
  /* volontaire : fermée avec le bouton Fermer (on oublie alors le zoom) ; sinon on la ferme pour ouvrir une fiche */
  function fermerPlein(volontaire){
    var o=document.getElementById('plein'); if(!o) return;
    o.remove(); document.documentElement.classList.remove('plein-ouvert');
    verrouZoom('plein',false);
    if(volontaire===true&&secCour) garderSection(secCour.id,null);
    var b=document.getElementById('agrandir'); if(b) b.focus({preventScroll:true});
  }
  function ouvrirPlein(fx,etat){
    var s=secCour; if(!s) return; fermerPlein();
    var h='<div class="plein-tete"><span>'+esc(s.titre)+'</span><button type="button" class="plein-fermer" id="pleinFermer">'+tr('Fermer')+' <span aria-hidden="true">✕</span></button></div>';
    h+='<div class="plein-defile" id="pleinDefile"><div class="plein-plan"><img src="/'+s.photo+'" alt="'+tr('Vue d\'ensemble de la section {0}',esc(s.titre))+'">';
    if(s.type==='recit') h+=rondsRecit(s,false);
    (s.type==='recit'?[]:s.points).forEach(function(p,i){
      var c=trouve(p.id), n=(c&&c.numero)?c.numero:(i+1);
      if(c) h+='<a class="rond'+(c.type==='ambiance'?' ambiance':'')+'" href="#'+c.id+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+n+' – '+esc(c.titre)+'">'+n+'</a>';
      else h+='<span class="rond attente" style="left:'+p.x+'%;top:'+p.y+'%" role="img" aria-label="'+tr('{0} – fiche en préparation',n)+'">'+n+'</span>';
    });
    h+='</div><div class="carte-outils plein-outils"><button type="button" class="cz" data-pz="in" aria-label="'+tr('Agrandir la photo')+'">+</button><button type="button" class="cz" data-pz="out" aria-label="'+tr('Réduire la photo')+'">−</button></div></div>';
    h+='<button type="button" class="plein-fermer-flottant" id="pleinFermer2" aria-label="'+tr('Fermer la photo')+'">✕</button><p class="plein-aide">'+tr('Touchez + pour agrandir · faites glisser la photo · touchez un numéro')+'</p>';
    var o=document.createElement('div'); o.id='plein'; o.className='plein'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true'); o.setAttribute('aria-label',tr('Photo de la section en grand'));
    o.innerHTML=h; typo(o); document.body.appendChild(o); document.documentElement.classList.add('plein-ouvert');
    verrouZoom('plein',true);
    var d=document.getElementById('pleinDefile'), im=o.querySelector('img'), pl=o.querySelector('.plein-plan');
    /* zoom et déplacement gérés ici (pas le zoom de la page) */
    var z={s:1,x:0,y:0,W:0,H:0,min:1,max:3}, pts={}, g=null, bouge=false, dernierTap=0, sec=s;
    function vue(){return {plein:true,s:z.s,fx:(d.clientWidth/2-z.x)/(z.W*z.s),fy:(d.clientHeight/2-z.y)/(z.H*z.s)}}
    function borne(){
      var dw=d.clientWidth, dh=d.clientHeight, w=z.W*z.s, hh=z.H*z.s;
      z.x = w<=dw ? (dw-w)/2 : Math.min(0,Math.max(dw-w,z.x));
      z.y = hh<=dh ? (dh-hh)/2 : Math.min(0,Math.max(dh-hh,z.y));
    }
    function pose(anime,sansMemo){
      borne();
      pl.style.transition=anime?'transform .25s ease, width .25s ease, height .25s ease':'none';
      pl.style.width=(z.W*z.s)+'px'; pl.style.height=(z.H*z.s)+'px';
      pl.style.transform='translate('+z.x+'px,'+z.y+'px)';
      if(z.W*z.s>2600||z.s>1.4) hd(im);
      if(!sansMemo&&z.W) garderSection(sec.id,vue());
    }
    function taille(et){
      if(!im.naturalWidth) return;
      var r=im.naturalWidth/im.naturalHeight, dh=d.clientHeight, dw=d.clientWidth;
      z.H=dh; z.W=Math.round(dh*r);
      z.min=Math.min(1,dw/z.W); z.max=3;
      if(et){ z.s=Math.max(z.min,Math.min(z.max,et.s)); z.x=dw/2-et.fx*z.W*z.s; z.y=dh/2-et.fy*z.H*z.s; }
      else { z.s=1; z.x=dw/2-(typeof fx==='number'?fx:0.5)*z.W; z.y=0; }
      pose(false);
    }
    if(im.complete) taille(etat); else im.addEventListener('load',function(){taille(etat)});
    addEventListener('resize',function rz(){ if(!document.body.contains(o)){removeEventListener('resize',rz);return} taille(z.W?vue():null); });
    function loc(e){var r=d.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
    function li(){return Object.keys(pts).map(function(k){return pts[k]})}
    function zoome(n,cx,cy,anime){ n=Math.max(z.min,Math.min(z.max,n)); var k=n/z.s; z.x=cx-(cx-z.x)*k; z.y=cy-(cy-z.y)*k; z.s=n; pose(anime); }
    d.addEventListener('pointerdown',function(e){
      pts[e.pointerId]=loc(e); var l=li();
      if(l.length===1){ bouge=false; g={t:'g',px:l[0].x,py:l[0].y,x:z.x,y:z.y}; }
      else if(l.length===2){ bouge=true; g={t:'p',d:Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y),s:z.s,cx:(l[0].x+l[1].x)/2,cy:(l[0].y+l[1].y)/2,x:z.x,y:z.y}; }
    });
    d.addEventListener('pointermove',function(e){
      if(!pts[e.pointerId]||!g) return; pts[e.pointerId]=loc(e); var l=li();
      if(g.t==='p'&&l.length===2){
        var dd=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y), cx=(l[0].x+l[1].x)/2, cy=(l[0].y+l[1].y)/2;
        var n=Math.max(z.min,Math.min(z.max,g.s*dd/g.d)), k=n/g.s;
        z.s=n; z.x=cx-(g.cx-g.x)*k; z.y=cy-(g.cy-g.y)*k; pose(false);
      } else if(g.t==='g'&&l.length===1){
        var dx=l[0].x-g.px, dy=l[0].y-g.py;
        if(!bouge&&Math.abs(dx)+Math.abs(dy)>12){ bouge=true; try{d.setPointerCapture(e.pointerId)}catch(_){} }
        if(bouge){ z.x=g.x+dx; z.y=g.y+dy; pose(false); }
      }
    });
    function lache(e){ delete pts[e.pointerId]; var l=li(); if(l.length===1) g={t:'g',px:l[0].x,py:l[0].y,x:z.x,y:z.y}; else if(!l.length) g=null; }
    /* toucher à côté d'un numéro (doigt qui tremble) : on ouvre le numéro le plus proche ; double toucher ailleurs : zoom */
    d.addEventListener('pointerup',function(e){
      var p=pts[e.pointerId], tap=p&&!bouge&&li().length===1; lache(e);
      if(!tap||(e.target.closest&&e.target.closest('.rond,button'))) return;
      var mieux=null, dmin=26;
      pl.querySelectorAll('a.rond').forEach(function(a){
        var r=a.getBoundingClientRect(), dd=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))-r.width/2;
        if(dd<dmin){dmin=dd;mieux=a}
      });
      var t=Date.now();
      if(mieux){ dernierTap=0; mieux.click(); }
      else if(t-dernierTap<350){ dernierTap=0; zoome(z.s<1.5?2:1,p.x,p.y,true); }
      else dernierTap=t;
    });
    d.addEventListener('pointercancel',lache);
    o.querySelectorAll('[data-pz]').forEach(function(b){
      b.addEventListener('pointerdown',function(e){e.stopPropagation()});
      b.addEventListener('click',function(){zoome(z.s*(b.dataset.pz==='in'?1.6:1/1.6),d.clientWidth/2,d.clientHeight/2,true)});
    });
    d.addEventListener('click',function(e){ if(bouge){e.preventDefault();e.stopPropagation();bouge=false} },true);
    d.addEventListener('dblclick',function(e){ if(e.target.closest&&e.target.closest('.rond')) return; var p=loc(e); zoome(z.s<1.5?2:1,p.x,p.y,true); });
    d.addEventListener('wheel',function(e){ e.preventDefault(); var p=loc(e), dy=e.deltaMode===1?e.deltaY*16:e.deltaY; zoome(z.s*Math.exp(-Math.max(-120,Math.min(120,dy))*(e.ctrlKey?0.01:0.0025)),p.x,p.y,false); },{passive:false});
    document.getElementById('pleinFermer').addEventListener('click',function(){fermerPlein(true)});
    document.getElementById('pleinFermer2').addEventListener('click',function(){fermerPlein(true)});
    o.querySelectorAll('a.rond').forEach(function(a){a.addEventListener('click',function(){if(!a.dataset.chap)cacherPage();fermerPlein()})});
    document.getElementById('pleinFermer').focus({preventScroll:true});
  }
  addEventListener('keydown',function(e){if(e.key==='Escape')fermerPlein(true)});
  addEventListener('hashchange',fermerPlein);

  function visionneuse(){
    var visio=document.getElementById('visio'), plan=document.getElementById('plan'); V=null;
    if(!visio) return;
    var img=plan.querySelector('img');
    var st={s:1,x:0,y:0,w:0,h:0}, MAX=4, pts={}, geste=null, bouge=false, dernierTap=0, aRestaurer=null;
    var cadre=document.getElementById('visioCadre'), tactile=matchMedia('(hover:none)').matches, bande=false, rondPx=30, memoBande;
    var aide=document.querySelector('#vue .aide'), fleches=cadre?[].slice.call(cadre.querySelectorAll('[data-vf]')):[];
    /* plus petit écart entre deux numéros, en px à l'écran : les numéros sont aussi gros que possible sans se recouvrir */
    function ecart(){
      var r=[].slice.call(plan.querySelectorAll('.rond')), m=1e9;
      r.forEach(function(a,i){for(var j=0;j<i;j++){
        m=Math.min(m,Math.hypot((parseFloat(a.style.left)-parseFloat(r[j].style.left))*st.w/100,(parseFloat(a.style.top)-parseFloat(r[j].style.top))*st.h/100));
      }});
      return m;
    }
    function centreVu(){return bande?(visio.scrollLeft+visio.clientWidth/2)/st.w:0.5}
    function majFleches(){
      if(fleches.length<2) return;
      fleches[0].hidden=!bande||visio.scrollLeft<8;
      fleches[1].hidden=!bande||visio.scrollLeft>st.w-visio.clientWidth-8;
    }
    function dims(){
      if(!img.naturalWidth) return;
      var hote=(cadre||visio).parentNode, dispo=hote.clientWidth, r=img.naturalWidth/img.naturalHeight;
      /* téléphone, photo en largeur : au lieu d'une bande minuscule, la photo prend 55 % de la hauteur de l'écran
         et se fait glisser sur le côté (geste simple, pas de pincement) */
      var H0=Math.round(Math.min(window.innerHeight*0.55,560));
      bande=tactile&&H0*r>dispo*1.15;
      if(bande){
        dispo=document.documentElement.clientWidth;
        st.w=Math.round(H0*r); st.h=H0; st.s=1; st.x=0; st.y=0;
        visio.style.width=dispo+'px'; visio.style.height=H0+'px';
      } else {
        var w=Math.min(dispo, window.innerHeight*0.78*r);
        st.w=Math.round(w); st.h=Math.round(w/r);
        visio.style.width=st.w+'px'; visio.style.height=st.h+'px';
      }
      if(cadre){cadre.classList.toggle('bande',bande); cadre.style.width=bande?'':st.w+'px'}
      visio.classList.toggle('bande',bande);
      plan.style.width=st.w+'px'; plan.style.height=st.h+'px';
      rondPx=Math.max(tactile?28:24,Math.min(36,ecart()*1.1));
      var m=aRestaurer; aRestaurer=null;
      if(m&&!bande&&!m.bande){ st.s=Math.max(1,Math.min(MAX,m.s)); st.x=st.w/2-m.fx*st.w*st.s; st.y=st.h/2-m.fy*st.h*st.s; }
      appliquer(false,true);
      if(bande){
        if(m&&m.bande) visio.scrollLeft=Math.max(0,m.fx*st.w-dispo/2);
        if(aide&&!aide.dataset.bande){aide.dataset.bande='1';aide.textContent=tr('Faites glisser la photo sur le côté pour voir la suite. Touchez un numéro pour en savoir plus.');typo(aide)}
        /* photo HD (2,5 à 3 Mo) seulement si la photo normale serait floue à cette taille sur cet écran */
        if(st.w*(window.devicePixelRatio||1)>img.naturalWidth*1.25) hd(img);
      }
      majFleches();
    }
    visio.addEventListener('scroll',function(){
      majFleches(); clearTimeout(memoBande);
      memoBande=setTimeout(function(){if(bande&&secCour&&document.body.contains(visio))garderSection(secCour.id,{plein:false,bande:true,fx:centreVu()})},200);
    },{passive:true});
    fleches.forEach(function(b){
      b.addEventListener('pointerdown',function(e){e.stopPropagation()});
      b.addEventListener('click',function(){visio.scrollBy({left:(+b.dataset.vf)*visio.clientWidth*0.8,behavior:REDUIT.matches?'auto':'smooth'})});
    });
    /* doigt qui tremble : le numéro le plus proche, à 26 px près */
    function proche(cx,cy){
      var mieux=null, dmin=26;
      plan.querySelectorAll('a.rond').forEach(function(a){
        var r=a.getBoundingClientRect(), d=Math.hypot(cx-(r.left+r.width/2),cy-(r.top+r.height/2))-r.width/2;
        if(d<dmin){dmin=d;mieux=a}
      });
      return mieux;
    }
    function borner(){
      st.s=Math.max(1,Math.min(MAX,st.s));
      st.x=Math.min(0,Math.max(st.w-st.w*st.s,st.x));
      st.y=Math.min(0,Math.max(st.h-st.h*st.s,st.y));
    }
    function appliquer(anime,sansMemo){
      borner();
      plan.style.transition=anime?'transform .25s ease, width .25s ease, height .25s ease':'none';
      plan.style.width=(st.w*st.s)+'px'; plan.style.height=(st.h*st.s)+'px';
      plan.style.transform='translate('+st.x+'px,'+st.y+'px)';
      if(st.s>1.4) hd(img);
      /* ronds : toujours numérotés et lisibles, dès la photo entière ; ils grossissent un peu avec le zoom */
      var px=Math.max(rondPx,Math.min(34,rondPx*(0.6+0.4*st.s)));
      plan.style.setProperty('--inv',(px/38).toFixed(4));
      visio.classList.toggle('zoome',st.s>1.01);
      visio.style.touchAction=bande?'':(st.s>1.01?'none':'pan-y');
      if(!bande&&!sansMemo&&st.w&&secCour&&!document.getElementById('plein')) garderSection(secCour.id,st.s>1.01?{plein:false,s:st.s,fx:(st.w/2-st.x)/(st.w*st.s),fy:(st.h/2-st.y)/(st.h*st.s)}:null);
    }
    function zoomer(f,cx,cy,anime){ // cx,cy : point fixe, en px dans la visionneuse
      var n=Math.max(1,Math.min(MAX,st.s*f)), k=n/st.s;
      st.x=cx-(cx-st.x)*k; st.y=cy-(cy-st.y)*k; st.s=n; appliquer(anime);
    }
    function local(e){var r=visio.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
    function liste(){return Object.keys(pts).map(function(k){return pts[k]})}
    visio.addEventListener('pointerdown',function(e){
      pts[e.pointerId]=local(e); bouge=false;
      var l=liste();
      if(l.length===2){
        var d=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);
        geste={type:'pince',d:d,s:st.s,cx:(l[0].x+l[1].x)/2,cy:(l[0].y+l[1].y)/2,x:st.x,y:st.y};
      } else if(l.length===1){
        geste={type:'glisse',px:l[0].x,py:l[0].y,x:st.x,y:st.y};
      }
    });
    visio.addEventListener('pointermove',function(e){
      if(!pts[e.pointerId]||!geste) return;
      pts[e.pointerId]=local(e);
      var l=liste();
      if(geste.type==='pince'&&l.length===2&&e.pointerType==='touch'){ pts={}; geste=null; bouge=true; ouvrirPlein(0.5); return; }
      if(geste.type==='pince'&&l.length===2){
        bouge=true;
        var d=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y), cx=(l[0].x+l[1].x)/2, cy=(l[0].y+l[1].y)/2;
        var n=Math.max(1,Math.min(MAX,geste.s*d/geste.d)), k=n/geste.s;
        st.s=n; st.x=cx-(geste.cx-geste.x)*k; st.y=cy-(geste.cy-geste.y)*k; appliquer(false);
      } else if(geste.type==='glisse'&&l.length===1&&st.s>1.01){
        var dx=l[0].x-geste.px, dy=l[0].y-geste.py;
        if(Math.abs(dx)+Math.abs(dy)>6){bouge=true; if(visio.setPointerCapture) try{visio.setPointerCapture(e.pointerId)}catch(_){}}
        if(bouge){st.x=geste.x+dx; st.y=geste.y+dy; appliquer(false)}
      }
    });
    function fin(e){
      delete pts[e.pointerId];
      var l=liste();
      if(l.length===1) geste={type:'glisse',px:l[0].x,py:l[0].y,x:st.x,y:st.y}; else if(!l.length) geste=null;
    }
    visio.addEventListener('pointerup',function(e){
      // double tap au doigt : zoom avant / retour
      if(e.pointerType==='touch'&&!bouge&&liste().length===1){
        var t=Date.now(), p=local(e);
        if(st.s<=1.01){
          /* un toucher sur un numéro (ou tout près) ouvre sa fiche ; ailleurs sur la photo, on l'agrandit */
          if(!(e.target.closest&&e.target.closest('.rond,button'))){
            var mieux=proche(e.clientX,e.clientY);
            if(mieux) mieux.click(); else { e.preventDefault(); ouvrirPlein((p.x+(bande?visio.scrollLeft:0))/st.w); }
          }
        }
        else if(t-dernierTap<300&&!(e.target.closest&&e.target.closest('.rond'))){ st.s=1;st.x=0;st.y=0;appliquer(true); dernierTap=0 }
        else dernierTap=t;
      }
      fin(e);
    });
    visio.addEventListener('pointercancel',fin);
    visio.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')fin(e)});
    // un glissement ne doit pas ouvrir la fiche sous le doigt
    visio.addEventListener('click',function(e){if(bouge||(dernierType==='touch'&&st.s<=1.01&&!(e.target.closest&&e.target.closest('a.rond')))){e.preventDefault();e.stopPropagation();bouge=false}},true);
    var dernierType='';visio.addEventListener('pointerdown',function(e){dernierType=e.pointerType},true);
    var ag=document.getElementById('agrandir'); if(ag) ag.addEventListener('click',function(){ouvrirPlein(centreVu())});
    visio.addEventListener('dblclick',function(e){
      if(e.target.closest&&e.target.closest('.rond')) return;
      var p=local(e); if(st.s>1.01){st.s=1;st.x=0;st.y=0;appliquer(true)} else zoomer(2.5,p.x,p.y,true);
    });
    // molette : la page défile normalement ; seul le pincement du pavé tactile (ctrl + molette) zoome
    // molette (ordinateur) : vers le haut = zoom avant ; vers le bas = zoom arrière,
    // puis, une fois revenu à la vue d'ensemble, la page reprend son défilement normal
    visio.addEventListener('wheel',function(e){
      var dy=e.deltaMode===1?e.deltaY*16:e.deltaY;
      if(!e.ctrlKey&&dy>0&&st.s<=1.01) return;
      e.preventDefault(); var p=local(e);
      zoomer(Math.exp(-Math.max(-120,Math.min(120,dy))*(e.ctrlKey?0.01:0.0025)),p.x,p.y,false);
    },{passive:false});
    document.querySelectorAll('#vue [data-z]').forEach(function(b){
      b.addEventListener('pointerdown',function(e){e.stopPropagation()});
      b.addEventListener('click',function(){
        if(b.dataset.z==='reset'){st.s=1;st.x=0;st.y=0;appliquer(true);return}
        zoomer(b.dataset.z==='in'?1.6:1/1.6,st.w/2,st.h/2,true);
      });
    });
    if(img.complete) dims(); else img.addEventListener('load',dims);
    V={dims:dims,restaurer:function(m){aRestaurer=m;if(img.complete&&img.naturalWidth)dims()}};
  }
  addEventListener('resize',function(){if(V)V.dims()});
  function brancher(){
    var idt=location.hash.replace('#','');
    if(window.TOUS) window.TOUS.brancher(idt);
    visionneuse();
    brancherCarte();
    document.querySelectorAll('[data-retour]').forEach(function(a){
      a.addEventListener('click',function(e){
        if(precedent===a.dataset.retour||(precedent===''&&a.dataset.retour==='')){e.preventDefault();history.back()}
      });
    });
    fondu();
    document.querySelectorAll('.filtres button').forEach(function(b){
      b.addEventListener('click',function(){filtre=b.dataset.f;rendre(false)});
    });
    document.querySelectorAll('#vue [data-langue]').forEach(function(b){
      b.addEventListener('click',function(){if(window.changerLangue)window.changerLangue(b.getAttribute('data-langue'))});
    });
    var cp=document.getElementById('copier');
    if(cp) cp.addEventListener('click',function(){
      var t=document.getElementById('iban').textContent;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent=tr('IBAN copié')},function(){cp.textContent=tr('Sélectionnez l\'IBAN pour le copier')});
    });
  }

  /* ---------- galerie : les vignettes du premier écran apparaissent ensemble ----------
     les vignettes ne sont plus préchargées à l'ouverture du site (4 Mo) : chacune se charge
     quand elle arrive à l'écran ; on n'attend que celles qui sont déjà visibles */
  function fondu(){
    document.querySelectorAll('.liste').forEach(function(l){
      var bas=window.innerHeight*1.2;
      var imgs=[].slice.call(l.querySelectorAll('img')).filter(function(i){var r=i.getBoundingClientRect();return r.top<bas&&r.bottom>0});
      if(!imgs.length||imgs.every(function(i){return i.complete})) return;
      l.classList.add('attente');
      var fini=false;
      function montrer(){if(!fini){fini=true;l.classList.remove('attente')}}
      Promise.all(imgs.map(function(i){return i.complete?0:new Promise(function(ok){i.addEventListener('load',ok);i.addEventListener('error',ok)})})).then(montrer);
      setTimeout(montrer,2500); /* filet de sécurité si le réseau est lent */
    });
  }

  /* ---------- routeur ---------- */
  var pages={'creches':liste,'carte':carteEglise,'plus':plus,'don':don,'contact':contact,'a-propos':aPropos,'mentions-legales':mentions};
  function rendre(remonter){
    var id=location.hash.replace('#',''), c=trouve(id), s=sections.filter(function(x){return x.id===id})[0];
    var base=id.split('/')[0], tous=window.TOUS&&/^(creche-de-tous|creer|etoile)$/.test(base);
    document.getElementById('expo').style.visibility='';
    document.querySelector('.page').classList.toggle('large',!!s||id==='creches'||id==='carte');
    document.querySelector('.page').classList.toggle('tres-large',base==='creche-de-tous');
    document.documentElement.classList.toggle('tete-courte',!!s); /* section : en-tête réduit au téléphone, la photo arrive tout de suite */
    var vue=document.getElementById('vue');
    if(remonter!==false){precedent=courant;courant=id}
    vue.innerHTML=c?fiche(c):(s?section(s):(tous?window.TOUS.page(id):(pages[id]?pages[id]():(/^(C-|s-)/i.test(id)?introuvable(id):accueil()))));
    typo(vue);
    if(tous) titre(base==='creer'?tr('Crée ton personnage'):(base==='etoile'?tr('Allume une étoile'):tr('La crèche de tous')));
    /* onglet actif : la fiche appartient aux « crèches », une section à la « carte », la création à « la crèche de tous » */
    var rub=c?'creches':((s||/^s-/i.test(id))?'carte':(tous?'creche-de-tous':id));
    var dansPlus=/^(plus|creche-de-tous|don|contact|a-propos|mentions-legales)$/.test(rub); /* au téléphone, ces pages sont rangées sous « Plus » */
    document.querySelectorAll('#menu a').forEach(function(a){
      var on=a.getAttribute('href')==='/#'+rub||(rub===''&&a.getAttribute('href')==='/#')||(dansPlus&&a.getAttribute('href')==='/#plus');
      a.classList.toggle('actif',on);
      if(on) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    brancher();
    /* retour d'une fiche vers sa section : on retrouve la photo comme on l'avait laissée (plein écran, zoom) */
    if(s&&remonter!==false&&precedent){
      var cp=trouve(precedent), m=MEM.sec[s.id];
      if(m&&cp&&sectionDe(cp.id)===s){ if(m.plein) ouvrirPlein(m.fx,m); else if(V&&V.restaurer) V.restaurer(m); }
    }
    dezoomerPage();
    if(remonter!==false){
      var y=history.state&&typeof history.state.y==='number'?history.state.y:0;
      window.scrollTo(0,y);
      if(y) requestAnimationFrame(function(){window.scrollTo(0,y)});
      if(premier) premier=false; else vue.focus({preventScroll:true});
    }
    maj();
  }
  var premier=true;
  window.TOUS_rendre=function(){rendre(false)};
  /* mémorise la position de défilement de chaque page pour la retrouver au retour */
  var memo;
  function memoriser(){try{history.replaceState({y:window.scrollY},'')}catch(e){}}
  addEventListener('scroll',function(){clearTimeout(memo);memo=setTimeout(memoriser,200)},{passive:true});
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href^="#"],a[href^="/#"]'))memoriser()},true);
  /* les fichiers sont gardés en texte : à chaque changement de langue on repart de données françaises intactes */
  var brut={};
  function json(u,def){
    var p=brut[u]!=null?Promise.resolve(brut[u]):fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(x){if(x)brut[u]=x;return x});
    return p.then(function(x){return x?JSON.parse(x):def}).catch(function(){return def});
  }

  /* ---------- traductions (néerlandais, anglais) : fusionnées dans les données avant le premier rendu ---------- */
  function objet(o){return !!o&&typeof o==='object'&&!Array.isArray(o)}
  function chaine(x){return typeof x==='string'}
  /* creches.<langue>.json : { "C-001": { titre, alt, infos:[4 valeurs], sections:[{titre,texte:[]}], saviez, verset:{texte,ref} } }
     une fiche absente reste en français ; son pays et ses étiquettes sont traduits par le dictionnaire */
  function fusionFiches(T){
    T=objet(T)?T:{};
    creches.forEach(function(c){
      c.paysFr=c.pays; c.pays=trPays(c.pays);
      var t=T[c.id]; if(!objet(t)) return;
      ['titre','alt','saviez'].forEach(function(k){if(chaine(t[k])&&t[k]) c[k]=t[k]});
      if(Array.isArray(t.infos)&&Array.isArray(c.infos)) c.infos=c.infos.map(function(i,n){return [i[0],chaine(t.infos[n])&&t.infos[n]?t.infos[n]:i[1]]}); /* l'étiquette reste française : traduite à l'affichage */
      if(Array.isArray(t.sections)&&Array.isArray(c.sections)) c.sections=c.sections.map(function(s,n){
        var u=t.sections[n]; if(!objet(u)) return s;
        return {titre:chaine(u.titre)&&u.titre?u.titre:s.titre,texte:Array.isArray(u.texte)&&u.texte.length&&u.texte.every(chaine)?u.texte:s.texte};
      });
      if(objet(t.verset)&&objet(c.verset)) c.verset={texte:chaine(t.verset.texte)&&t.verset.texte?t.verset.texte:c.verset.texte,ref:chaine(t.verset.ref)&&t.verset.ref?t.verset.ref:c.verset.ref};
    });
  }
  /* sections.<langue>.json : { "s-02": { … } }, même forme que la section française, textes seulement.
     Fusion en profondeur ; les champs techniques (id, photo, points, x, y…) ne sont jamais touchés. */
  var FIGES={id:1,type:1,libre:1,photo:1,photoHD:1,points:1,x:1,y:1,numero:1};
  function fusion(a,b){
    Object.keys(b).forEach(function(k){
      if(FIGES[k]) return;
      var v=b[k], o=a[k];
      if(chaine(v)){ if(v&&(o==null||chaine(o))) a[k]=v; }
      else if(Array.isArray(v)){
        if(v.length&&v.every(chaine)){ if(o==null||(Array.isArray(o)&&o.every(chaine))) a[k]=v; }   /* paragraphes : remplacés */
        else if(Array.isArray(o)) v.forEach(function(x,i){ if(objet(x)&&objet(o[i])) fusion(o[i],x) }); /* chapitres, bonus, réponses : par indice */
      }
      else if(objet(v)){ if(o==null) o=a[k]={}; if(objet(o)) fusion(o,v); }
    });
  }
  function fusionSections(T){
    if(!objet(T)) return;
    sections.forEach(function(s){ if(objet(T[s.id])) fusion(s,T[s.id]) });
  }
  /* menu, pied de page… : éléments marqués data-tr="texte français" (data-tr-aria pour un aria-label) */
  function traduireCoque(){
    [].forEach.call(document.querySelectorAll('[data-tr]'),function(e){e.textContent=tr(e.getAttribute('data-tr'))});
    [].forEach.call(document.querySelectorAll('[data-tr-aria]'),function(e){e.setAttribute('aria-label',tr(e.getAttribute('data-tr-aria')))});
    var m=document.querySelector('meta[name=description]');
    if(m){ if(!m.getAttribute('data-fr')) m.setAttribute('data-fr',m.content); m.content=tr(m.getAttribute('data-fr')); }
    [].forEach.call(document.querySelectorAll('[data-langue]'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-langue')===LANGUE?'true':'false')});
  }
  function fichiers(l){
    var a=[json('/creches.json',[]),json('/sections.json',[]),json('/site.json',{})];
    if(l!=='fr') a.push(json('/ui.'+l+'.json',{}),json('/creches.'+l+'.json',{}),json('/sections.'+l+'.json',{}));
    return Promise.all(a);
  }
  function installer(l,d){
    LANGUE=window.LANGUE=l; FR=l==='fr'; document.documentElement.lang=l;
    creches=d[0];sections=d[1];site=d[2];
    window.I18N=(!FR&&objet(d[3]))?d[3]:{};
    if(!FR){ fusionFiches(d[4]); fusionSections(d[5]); }
    traduireCoque(); typo(document.body);
  }

  /* ---------- fondus : d'une page à l'autre, et d'une langue à l'autre ---------- */
  var pageEl=document.querySelector('.page'), REDUIT=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false}, minuterie;
  function montrerPage(){ if(pageEl){ void pageEl.offsetWidth; pageEl.classList.remove('sort'); } document.body.classList.remove('langue-change'); }
  /* cache la page d'un coup (sans fondu) : elle réapparaîtra en fondu avec la page suivante */
  function cacherPage(){ if(!pageEl||REDUIT.matches) return; pageEl.style.transition='none'; pageEl.classList.add('sort'); void pageEl.offsetWidth; pageEl.style.transition=''; }
  function changerPage(){
    clearTimeout(minuterie);
    if(REDUIT.matches||!pageEl){ rendre(); montrerPage(); return; }
    pageEl.classList.add('sort');
    minuterie=setTimeout(function(){ rendre(); montrerPage(); },140);
  }
  /* changement de langue sans recharger : la page s'efface, les textes changent, elle revient au même endroit */
  var langueEnCours=0;
  window.appliquerLangue=function(l){
    var tour=++langueEnCours;
    clearTimeout(minuterie);
    if(!REDUIT.matches){ document.body.classList.add('langue-change'); if(pageEl) pageEl.classList.add('sort'); }
    var pause=new Promise(function(ok){setTimeout(ok,REDUIT.matches?0:170)});
    Promise.all([fichiers(l),pause]).then(function(){return fichiers(l)}).then(function(d){
      if(tour!==langueEnCours) return;
      installer(l,d); rendre(false); montrerPage();
    }).catch(function(){location.reload()});
  };

  fichiers(LANGUE).then(function(d){
    installer(LANGUE,d); rendre(); montrerPage();
  });
  setTimeout(montrerPage,4000); /* filet de sécurité : la page ne reste jamais invisible */
  addEventListener('hashchange',changerPage);
})();
