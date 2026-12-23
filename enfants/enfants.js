/* La visite des enfants (6-12 ans) : l'étoile de Bethléem guide, on scanne une carte, elle raconte.
   Page indépendante de app.js. Textes : enfants/textes-<langue>.js */
(function(){
  'use strict';
  /* ---------- réglages ---------- */
  var APERCU=location.hostname!=='creches-ohain.be';        /* aperçu : bouton pour sauter le scan */
  var LANGUES=[['fr','Français'],['nl','Nederlands'],['en','English']];
  var CARTES={lanterne:1,soleil:2,cerf:3,pain:4};
  var PHOTO='recit/';
  /* x,y : point important de la photo en % ; z : zoom ; p : numéro de la phrase où le plan apparaît */
  var SCENES={1:[
    [{f:'s-02-1',x:78,y:62,z:1.25,p:0},{f:'s-02-1',x:52,y:18,z:1.7,p:10}],
    [{f:'s-02-2',x:50,y:55,z:1.12,p:0},{f:'s-02-2',x:34,y:66,z:1.65,p:5},{f:'s-02-2',x:70,y:58,z:1.55,p:7},{f:'s-02-2',x:55,y:20,z:1.3,p:8}],
    [{f:'s-02-3',x:47,y:48,z:1.3,p:0},{f:'s-02-3',x:57,y:73,z:1.45,p:5},{f:'s-02-3',x:20,y:100,z:2.3,gx:33,gy:92,p:8}],
    [{f:'s-02-4',x:62,y:48,z:1.55,p:0}],
    [{f:'s-02-5',x:31,y:58,z:1.4,p:0},{f:'s-02-6',x:45,y:58,z:1.3,p:7}]
  ],2:[
    [{f:'s-01-1',x:52,y:72,z:1.4,p:0}],
    [{f:'s-01-2',x:50,y:72,z:1.35,p:0}],
    [{f:'s-01-3',x:55,y:60,z:1.45,p:0}],
    [{f:'s-01-4',x:42,y:48,z:1.45,p:0}],
    [{f:'s-01-5',x:55,y:50,z:1.35,p:0}],
    [{f:'s-01-6',x:58,y:66,z:1.3,p:0}],
    [{f:'s-01-7',x:52,y:45,z:1.35,p:0}],
    [{f:'s-01-8',x:44,y:55,z:1.3,p:0}],
    [{f:'s-01-9',x:55,y:62,z:1.35,p:0}],
    [{f:'s-01-10',x:58,y:58,z:1.45,p:0}],
    [{f:'@rameaux',x:48,y:50,z:1.25,p:0}],
    [{f:'s-01-12',x:48,y:57,z:1.45,p:0}],
    [{f:'s-01-13',x:46,y:60,z:1.4,p:0}],
    [{f:'s-01-14',x:58,y:52,z:1.4,p:0}],
    [{f:'s-01-15',x:45,y:68,z:1.35,p:0}],
    [{f:'s-01-16',x:47,y:62,z:1.35,p:0}],
    [{f:'s-01-17',x:48,y:68,z:1.35,p:0}],
    [{f:'s-01-18',x:58,y:65,z:1.4,p:0}],
    [{f:'s-01-19',x:38,y:40,z:1.45,p:0}],
    [{f:'s-01-20',x:53,y:62,z:1.25,p:0}],
    [{f:'s-01-21',x:52,y:68,z:1.4,p:0}],
    [{f:'s-01-22',x:50,y:45,z:1.25,p:0}],
    [{f:'s-01-23',x:60,y:45,z:1.3,p:0}],
    [{f:'s-01-24',x:38,y:50,z:1.35,p:0}]
  ],3:[
    [{f:'s-11-1',x:55,y:62,z:1.35,p:0},{f:'s-11-6',x:62,y:60,z:1.3,p:3},{f:'s-11-4',x:45,y:80,z:1.4,p:4}],
    [{f:'s-11-3',x:20,y:62,z:1.5,p:0},{f:'s-11-5',x:42,y:30,z:1.3,p:1},{f:'s-11-7',x:35,y:40,z:1.3,p:3}],
    [{f:'s-11-9',x:40,y:45,z:1.25,p:0},{f:'s-11-8',x:50,y:62,z:1.3,p:3}],
    [{f:'s-11-12',x:52,y:58,z:1.3,p:0},{f:'s-11-13',x:57,y:36,z:1.4,p:2},{f:'s-11-14',x:45,y:66,z:1.3,p:3}],
    [{f:'s-11-9',x:38,y:62,z:1.4,p:0},{f:'s-11-10',x:48,y:62,z:1.45,p:1}]
  ],4:[
    [{f:'s-14-6',x:45,y:45,z:1.2,p:0},{f:'s-14-3',x:62,y:68,z:1.5,p:2},{f:'s-14-2',x:45,y:72,z:1.4,p:3},{f:'s-14-9',x:80,y:75,z:1.4,p:4},{f:'s-14-5',x:22,y:40,z:1.4,p:5}],
    [{f:'s-14-1',x:62,y:74,z:1.6,p:0},{f:'s-14-j1',x:65,y:62,z:1.3,p:4}],
    [{f:'s-14-6',x:45,y:45,z:1.15,p:0},{f:'s-14-j1',x:65,y:64,z:1.45,p:2},{f:'s-14-j2',x:58,y:82,z:1.4,p:3},{f:'s-14-j3',x:30,y:62,z:1.5,p:4},{f:'s-14-6',x:40,y:60,z:1.3,p:5},{f:'s-14-j1',x:65,y:68,z:1.8,p:7}],
    [{f:'s-14-3',x:62,y:68,z:1.4,p:0},{f:'s-14-j1',x:65,y:68,z:1.5,p:2}]
  ]};
  /* version courte et douce de la vie de Jésus : aucune image de la croix */
  var COURT=[SCENES[2][0],SCENES[2][2],SCENES[2][5],SCENES[2][6],SCENES[2][8],SCENES[2][10],SCENES[2][12],SCENES[2][21],[{f:'s-01-22',x:50,y:45,z:1.3,p:0},{f:'s-01-23',x:60,y:45,z:1.3,p:3}]];
  /* étape longue : première scène de chaque partie ; une respiration entre deux parties */
  var PARTIES={2:[0,2,4,10,17,21]};
  var INDICES={1:[['s-02-3',33,93,4.2],['s-02-5',31,58,4],['s-02-4',30,9,4.6]],
    2:[['@elephant',52,58,1.3],['s-01-6',65,84,2.4],['@coq',50,50,2]],
    3:[['s-11-9',38,72,2],['s-11-10',48,64,2.6],['s-11-j2',50,58,1.6]],
    4:[['s-14-3',62,68,3],['s-14-1',62,74,3],['s-14-j1',66,72,2.4]]};
  /* plan de l'église : x,y = la crèche ; d = chemin depuis l'étape d'avant ; de = point de départ de l'étoile */
  var BUTS={1:{x:212,y:762,d:'M202 868 Q250 846 226 800'},
    2:{x:273,y:872,d:'M222 792 Q250 812 264 842'},
    3:{x:96,y:420,d:'M262 842 Q262 706 200 694 Q92 690 92 600 L95 456'},
    4:{x:441,y:420,d:'M128 414 Q273 372 406 414'}};
  var LIENS={perso:'#creer',etoile:'#etoile'};
  function lien(a){return 'https://creches-ohain.be/?lang='+E.lang+a}
  function photo(f){return f.charAt(0)==='@'?'enfants/img/'+f.slice(1)+'.jpg':PHOTO+f+'.jpg'}

  var $=function(s,r){return (r||document).querySelector(s)};
  var app=$('#app'), vue=$('#vue'), masc=$('#mascotte');
  var E={lang:'fr',etape:1,ecran:'langue',scene:0,trouves:[],branches:0,court:null,faites:[],passees:[]}; /* faites : crèches trouvées ; passees : crèches passées, on y revient en scannant leur carte */
  function court(){return E.etape===2&&E.court===true}
  function lesScenes(){return court()?COURT:SCENES[E.etape]}
  function prefixe(){return E.etape+(court()?'c':'')}
  function T(){return window.PARCOURS_TEXTES[E.lang]}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* espaces insécables devant la ponctuation double (français) */
  function typo(s){return E.lang!=='fr'?esc(s):esc(s).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')}
  function garder(){try{localStorage.setItem('enfants',JSON.stringify({lang:E.lang,etape:E.etape,ecran:E.ecran,scene:E.scene,branches:E.branches,court:E.court,faites:E.faites,passees:E.passees,t:Date.now()}))}catch(e){}}
  function lireGarde(){try{var g=JSON.parse(localStorage.getItem('enfants'));return g&&Date.now()-g.t<6*3600e3&&window.PARCOURS_TEXTES[g.lang]?g:null}catch(e){return null}}

  /* ---------- dessins ---------- */
  var IC={
    joue:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.8l10.6-6.8a1 1 0 0 0 0-1.6L9.500 4.400A1 1 0 0 0 8 5.200z"/></svg>',
    pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/></svg>',
    encore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.600-5.900"/><path d="M3.500 3.500v4.500H8"/></svg>',
    suite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M12.500 6l6 6-6 6"/></svg>',
    photo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"><path d="M3 8.500A1.500 1.500 0 0 1 4.500 7H8l1.500-2.500h5L16 7h3.500A1.500 1.500 0 0 1 21 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500z"/><circle cx="12" cy="13" r="3.600"/></svg>'
  };
  var ETOILE4='M12 1.500c1 6 3.500 8.500 10 10.500-6.500 2-9 4.500-10 10.500-1-6-3.500-8.500-10-10.500 6.500-2 9-4.500 10-10.500z';
  /* une branche arrondie ; les quatre sont des rotations de celle du haut */
  var BR='M74 80 Q90 62 94 16 Q100 2 106 16 Q110 62 126 80 Q100 104 74 80Z';
  function mascotte(){
    var b=''; for(var i=0;i<4;i++) b+='<g transform="rotate('+i*90+' 100 100)"><path class="br" d="'+BR+'"/></g>';
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><defs>'+
      '<radialGradient id="gBr" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="96"><stop offset=".3" stop-color="#ffd978"/><stop offset="1" stop-color="#d9a441"/></radialGradient>'+
      '<radialGradient id="gOn" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="96"><stop offset=".3" stop-color="#ffe9a8"/><stop offset="1" stop-color="#fffbe6"/></radialGradient>'+
      '<radialGradient id="gCo" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#fff6d2"/><stop offset=".55" stop-color="#ffdf85"/><stop offset="1" stop-color="#f3bf52"/></radialGradient>'+
      '<radialGradient id="gAu"><stop offset="0" stop-color="#ffe6a3" stop-opacity=".6"/><stop offset=".35" stop-color="#ffe6a3" stop-opacity=".27"/><stop offset=".68" stop-color="#ffe6a3" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="gQu" gradientUnits="userSpaceOnUse" x1="100" y1="100" x2="-22" y2="196"><stop offset="0" stop-color="#ffe6a3" stop-opacity=".85"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/></linearGradient></defs>'+
      '<circle class="aura" cx="100" cy="100" r="128" fill="url(#gAu)"/>'+
      '<g class="queue" fill="url(#gQu)"><path d="M84 78 Q30 116 -34 142 Q36 142 92 108Z"/><path d="M88 88 Q40 150 -12 196 Q62 162 108 116Z"/><path d="M98 98 Q74 160 40 218 Q100 170 122 112Z"/></g>'+
      b+'<circle cx="100" cy="100" r="43" fill="url(#gCo)"/>'+
      '<g fill="#ff9d7a" opacity=".55"><ellipse cx="72" cy="109" rx="8" ry="5.500"/><ellipse cx="128" cy="109" rx="8" ry="5.500"/></g>'+
      '<g class="yeux"><g class="regard"><g fill="#33260f"><ellipse cx="84" cy="93" rx="7.500" ry="10"/><ellipse cx="116" cy="93" rx="7.500" ry="10"/></g><g fill="#fff"><circle cx="86.500" cy="89" r="3.200"/><circle cx="118.500" cy="89" r="3.200"/><circle cx="82" cy="97" r="1.500"/><circle cx="114" cy="97" r="1.500"/></g></g></g>'+
      '<g class="clos" fill="none" stroke="#33260f" stroke-width="4" stroke-linecap="round"><path d="M76 93q8 7 16 0M108 93q8 7 16 0"/></g>'+
      '<path class="fermee" d="M88 112 Q100 124 112 112" fill="none" stroke="#33260f" stroke-width="4" stroke-linecap="round"/>'+
      '<g class="ouverte"><path d="M87 109 Q100 113 113 109 Q113 128 100 128 Q87 128 87 109Z" fill="#6b2a1c"/><path d="M93 123 Q100 116 107 123 Q104 128 100 128 Q96 128 93 123Z" fill="#ff8f7a"/></g></svg>';
  }
  function carte(){return window.PARCOURS_OBJETS.svg(E.etape)} /* l'objet à trouver : même dessin que celui à imprimer (objets.js) */
  function progres(){
    var h=''; for(var i=0;i<4;i++) h+='<path class="'+(i<E.branches?'on':'')+'" transform="rotate('+i*90+')" d="M-12 -11 Q-4 -20 0 -46 Q4 -20 12 -11 L0 0Z"/>';
    $('#progres').innerHTML=h; $('#progres').setAttribute('aria-label',E.branches+' / 4');
    masc.querySelectorAll('.br').forEach(function(p,i){p.classList.toggle('on',i<E.branches)});
  }

  /* ---------- voix : fichier MP3 s'il existe, sinon voix du téléphone, sinon simple minuterie ---------- */
  var son=new Audio(); son.preload='auto';
  var V={jeton:0,phrases:[],i:0,cle:'',opt:{},enPause:false,actif:false};
  /* voix provisoires des personnages (les vraies seront dans les MP3) */
  var PERSO={empereur:{pitch:.35,rate:.88,n:1},joseph:{pitch:.8,rate:.95,n:2},aubergiste:{pitch:.55,rate:1.05,n:3},ange:{pitch:1.75,rate:.9,n:4},marie:{pitch:1.4,rate:.95,n:5},jesus:{pitch:.85,rate:.9,n:6},jesusenfant:{pitch:1.6,rate:1,n:7},pere:{pitch:.3,rate:.75,n:8},aveugle:{pitch:.7,rate:1,n:9},foule:{pitch:1.2,rate:1.1,n:10},servante:{pitch:1.3,rate:1.1,n:11},pierre:{pitch:.6,rate:1.1,n:12},francois:{pitch:.9,rate:.9,n:13}};
  /* texte -> [{t:phrase, qui:personnage ou ''}] */
  function decoupe(t){
    var r=[]; t.split(/(«@[^»]*»)/).forEach(function(m){
      var q=/^«@(\w+)\s+([^»]*)»$/.exec(m), qui=q?q[1]:'', txt=q?q[2]:m;
      (txt.match(/[^.!?…]+(?:[.!?…]+(?:\s*»)?|$)/g)||[]).forEach(function(s){s=s.trim();if(s&&/[a-zà-ÿ]/i.test(s))r.push({t:s,qui:qui})});
    }); return r;
  }
  var SILENCE=220, LONG=650, VITESSE=.95; /* ton de conte : lent, avec des silences */
  function duree(p){return 900+p.t.length*76}
  function voixTel(n){ /* n : numéro d'un personnage, pour prendre une autre voix si le téléphone en a plusieurs */
    if(!('speechSynthesis' in window)) return null;
    var l=speechSynthesis.getVoices().filter(function(v){return v.lang.toLowerCase().indexOf(E.lang)===0});
    var base=l.filter(function(v){return /thomas|premium|enhanced|natural|google/i.test(v.name)})[0]||l[0]||null;
    if(n&&l.length>1){var a=l.filter(function(v){return v!==base});return a[(n-1)%a.length]}
    return base;
  }
  function taire(){
    V.jeton++; V.actif=false; masc.classList.remove('parle');
    son.onended=son.ontimeupdate=son.onerror=null; son.pause(); clearInterval(horloge);
    if('speechSynthesis' in window) speechSynthesis.cancel();
  }
  /* opt : phrase(i,texte), fin() */
  function dire(cle,opt){
    taire(); V.cle=cle; V.opt=opt||{}; V.phrases=[]; V.longs={};
    T().voix[cle].split('||').forEach(function(m){V.phrases=V.phrases.concat(decoupe(m));V.longs[V.phrases.length-1]=1}); V.i=0; V.enPause=false; V.actif=true;
    jouer();
  }
  function montre(){ if(V.opt.phrase) V.opt.phrase(V.i,V.phrases[V.i].t,V.phrases[V.i].qui); }
  function finir(){ var f=V.opt.fin; V.actif=false; masc.classList.remove('parle'); if(f) f(); }
  function jouer(){
    var j=++V.jeton;
    var r=voixPrete(); if(r) return jouerFichier(j,r);
    phraseSuivante(j);
  }
  function voixPrete(){var v=(window.PARCOURS_VOIX||{})[E.lang];return v&&v[V.cle]}
  var horloge;
  /* ---------- chargement d'avance ----------
     Chaque voix est téléchargée en entier avant d'être lue : une connexion lente ne peut pas la couper au milieu.
     Tout se passe dans cette page : le reste du site ne charge rien de tout ceci. */
  var STOCK={}, file=[], enCours=0;
  function adresse(cle){return 'enfants/voix/'+E.lang+'/'+cle+'.mp3'}
  function pousse(){
    while(enCours<3&&file.length) (function(x){
      enCours++; x.go().then(function(v){x.fini=true;x.ok(v)},function(){x.fini=true;x.rate=true;x.non()}).then(function(){enCours--;pousse()});
    })(file.shift());
  }
  function insiste(f,n){return f().catch(function(e){if(n<=0)throw e;return new Promise(function(ok){setTimeout(ok,1500)}).then(function(){return insiste(f,n-1)})})}
  function prendre(adr,vite){ /* renvoie {fini,rate,url,p} ; vite : passe devant les autres */
    var x=STOCK[adr];
    if(x&&x.rate){x=null}
    if(!x){
      x=STOCK[adr]={adr:adr,go:function(){return insiste(function(){
        if(/\.jpg$/.test(adr)) return new Promise(function(ok,non){var im=new Image();im.onload=ok;im.onerror=non;im.src=adr;x.im=im});
        var ab=window.AbortController?new AbortController():null, t=setTimeout(function(){if(ab)ab.abort()},60000);
        return fetch(adr,ab?{signal:ab.signal}:{}).then(function(q){if(!q.ok)throw 0;return q.blob()}).then(function(b){clearTimeout(t);x.url=URL.createObjectURL(b.type.indexOf('audio')===0?b:new Blob([b],{type:'audio/mpeg'}))},function(e){clearTimeout(t);throw e});
      },3)}};
      x.p=new Promise(function(ok,non){x.ok=ok;x.non=non}); x.p.catch(function(){});
      file[vite?'unshift':'push'](x); pousse();
    } else if(vite&&file.indexOf(x)>0){file.splice(file.indexOf(x),1);file.unshift(x)}
    return x;
  }
  function clesVoix(e){ /* 0 : accueil et petites phrases ; 1 à 4 : une crèche et le chemin vers la suivante */
    var l=Object.keys((window.PARCOURS_VOIX||{})[E.lang]||{}).filter(function(c){
      var n=/^(\d)(c?)-(.+)$/.exec(c), chemin=n&&/^(route|avant|age|fin)$/.test(n[3]);
      if(e===0) return !n||c==='1-route';
      if(!n) return false;
      if(chemin) return +n[1]===e+1;
      if(+n[1]!==e) return false;
      if(e!==2||E.court===null) return true;            /* vie de Jésus, version pas encore choisie : les deux */
      return E.court?!!n[2]||n[3]==='chercher':!n[2];
    });
    function rang(c){return /-(route|avant|age)$/.test(c)?0:/^2c/.test(c)?1:2}
    return e===2||e===1?l.map(function(c,i){return [rang(c),i,c]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]}):l;
  }
  function charger(e){ /* la première photo et toutes les voix d'abord, puis les autres photos */
    if(e>4) return [];
    var sc=e===2&&E.court?COURT:SCENES[e];
    var v=(e?sc[0]:[]).map(function(q){return prendre(photo(q.f))}).concat(clesVoix(e).map(function(c){return prendre(adresse(c))}));
    if(e) sc.forEach(function(x){x.forEach(function(q){prendre(photo(q.f))})});
    return v;
  }
  /* retire de la file ce qui ne servira plus (crèche passée, autre version) */
  function oublier(re){file=file.filter(function(x){if(!re.test(x.adr)) return true;delete STOCK[x.adr];return false})}
  /* attend que toutes les voix d'une étape soient là ; montre l'avancement dans el */
  function quandPret(e,el,suite){
    var l=charger(e), t=tour, depuis=Date.now();
    function part(){return l.length?l.filter(function(x){return x.fini}).length/l.length:1}
    if(part()>=1) return suite();
    el.innerHTML='<span class="attente"><b>'+typo(T().ui.attente)+'</b><i><u></u></i><button type="button" class="petit" hidden>'+T().ui.quandMeme+'</button></span>';
    var b=$('button',el), h=setInterval(function(){
      if(t!==tour) return clearInterval(h);
      $('u',el).style.width=Math.round(part()*100)+'%'; if(Date.now()-depuis>12000) b.hidden=false;
      if(part()>=1) go();
    },150);
    function go(){clearInterval(h);el.innerHTML='';suite()}
    clic(b,go);
  }
  function jouerFichier(j,r){ /* r : repères fabriqués avec le MP3 (t : débuts de phrases, b : moments où l'étoile parle) */
    var adr=adresse(V.cle), x=prendre(adr,true);
    if(!x.url&&V.cle!=='test'){ /* le test du son doit partir pendant le toucher : lui seul peut être lu sans attendre */
      x.p.then(function(){if(j===V.jeton)jouerFichier(j,r)},function(){if(j===V.jeton)phraseSuivante(j)}); return;
    }
    var src=x.url||adr;
    if(son.getAttribute('src')!==src) son.src=src; else if(V.i===0){try{son.currentTime=0}catch(e){}}
    montre(); clearInterval(horloge);
    horloge=setInterval(function(){
      if(j!==V.jeton) return clearInterval(horloge);
      var t=son.currentTime,k=V.i; while(k+1<r.t.length&&t>=r.t[k+1]) k++;
      if(k!==V.i){V.i=k;montre()}
      masc.classList.toggle('parle',!son.paused&&r.b.some(function(x){return t>=x[0]&&t<=x[1]}));
    },70);
    son.onended=function(){ if(j===V.jeton){clearInterval(horloge);finir()} };
    function secours(){ if(j===V.jeton){clearInterval(horloge);phraseSuivante(j)} }
    son.onerror=secours;
    var p=son.play(); if(p&&p.catch) p.catch(function(e){ if(!e||e.name!=='AbortError') secours() });
  }
  function phraseSuivante(j){
    if(j!==V.jeton) return;
    if(V.i>=V.phrases.length) return finir();
    montre();
    var ph=V.phrases[V.i], t=ph.t, pe=PERSO[ph.qui], v=voixTel(pe&&pe.n), passe=false;
    function apres(){ if(passe||j!==V.jeton) return; passe=true; clearTimeout(garde); masc.classList.remove('parle'); var der=V.i>=V.phrases.length-1, s=der?0:V.longs[V.i]?LONG:SILENCE; V.i++; setTimeout(function(){phraseSuivante(j)},s); }
    var garde;
    if(v){
      var u=new SpeechSynthesisUtterance(t.replace(/[«»]/g,'')); u.voice=v; u.lang=v.lang; u.rate=pe?pe.rate:VITESSE; u.pitch=pe?pe.pitch:1;
      u.onstart=function(){ if(j===V.jeton) masc.classList.toggle('parle',!pe) };
      u.onend=apres; u.onerror=apres; V.u=u; /* référence gardée : sinon Chrome peut oublier la fin */
      garde=setTimeout(apres,duree(ph)*2.5+4000);
      speechSynthesis.speak(u);
    } else { masc.classList.toggle('parle',!pe); garde=setTimeout(apres,duree(ph)); }
  }
  function pause(){ V.enPause=true; var f=V.opt,i=V.i,c=V.cle,p=V.phrases; taire(); V.opt=f;V.i=i;V.cle=c;V.phrases=p; }
  function reprendre(){ V.enPause=false; V.actif=true; jouer(); }
  if('speechSynthesis' in window) speechSynthesis.getVoices();

  /* petit carillon quand une carte est trouvée */
  var ctx;
  function carillon(){
    try{ ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume();
      [784,988,1175,1568].forEach(function(f,i){var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.11;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+1)});
    }catch(e){}
  }
  /* petit « ding » quand l'enfant a trouvé un détail : plus aigu à chaque fois (n = 1, 2, 3…) */
  function ding(n){
    try{ ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume();
      var f=[659,784,988][(n-1)%3], t0=ctx.currentTime+.01;
      [[f,0,.2],[f*1.5,.09,.2],[f*3,.09,.05]].forEach(function(q){var o=ctx.createOscillator(),g=ctx.createGain(),t=t0+q[1];o.type='triangle';o.frequency.value=q[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(q[2],t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.55);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.6)});
    }catch(e){}
  }
  function etincelles(x,y,n){
    var z=$('#etincelles'),h='';
    for(var i=0;i<n;i++){var a=Math.random()*6.283,r=70+Math.random()*190;h+='<svg viewBox="0 0 24 24" style="left:'+x+'px;top:'+y+'px;--dx:'+Math.cos(a)*r+'px;--dy:'+Math.sin(a)*r+'px;--e:'+(0.5+Math.random()*1.3).toFixed(2)+';animation-delay:'+(Math.random()*.25).toFixed(2)+'s"><path d="'+ETOILE4+'"/></svg>'}
    z.innerHTML=h; setTimeout(function(){z.innerHTML=''},1800);
  }

  /* ---------- l'étoile se déplace ---------- */
  function place(x,y,s,cls){
    masc.style.setProperty('--mx',x+'px'); masc.style.setProperty('--my',y+'px'); masc.style.setProperty('--ms',s>.7?s*Math.min(1,H()/740):s);
    ['touche','cherche-mode','prie'].forEach(function(c){masc.classList.toggle(c,c===cls)});
    masc.tabIndex=cls==='touche'?0:-1;
  }
  function L(){return app.clientWidth} function H(){return app.clientHeight}
  function fete(){masc.classList.remove('fete');void masc.offsetWidth;masc.classList.add('fete');setTimeout(function(){masc.classList.remove('fete')},1700)}

  /* ---------- écrans ---------- */
  var tour=0, minuteurs=[];
  function plusTard(f,ms){var t=tour;minuteurs.push(setTimeout(function(){if(t===tour)f()},ms))}
  /* statistiques anonymes (mesure.js) : page ouverte, en chemin, dans l'histoire d'une crèche (1 à 4), arrivé au bout */
  function mesurer(nom){
    if(!window.MESURE_ENFANTS) return;
    MESURE_ENFANTS(/^(langue|accueil)$/.test(nom)?'enfants':nom==='fin'?'enfants-fin':/^(recit|souffle|chercher|choix|priere)$/.test(nom)?'enfants-'+E.etape:'enfants-marche');
  }
  function ecran(nom,html){
    tour++; minuteurs.forEach(clearTimeout); minuteurs=[]; taire(); fermerCamera();
    mesurer(nom); E.ecran=nom; app.dataset.ecran=nom; document.documentElement.lang=E.lang;
    fermerDemande(); var vieux=$('.ecran:not(.sort)',vue); if(vieux){vieux.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});vieux.classList.add('sort');setTimeout(function(){vieux.remove()},320)}
    var d=document.createElement('section'); d.className='ecran'; d.innerHTML=html; vue.appendChild(d);
    document.title=T().ui.titre+' · '+T().ui.nom; $('#btnSite').href='https://creches-ohain.be/?lang='+E.lang; $('#btnSite').setAttribute('aria-label',T().ui.site); $('#btnLangue').textContent=E.lang.toUpperCase(); $('#btnLangue').setAttribute('aria-label',T().ui.langue);
    $('#hautTitre').textContent=nom==='accueil'?'':T().etapes[E.etape].titre;
    progres(); if(nom!=='langue'&&nom!=='accueil') garder();
    vue.focus({preventScroll:true}); return d;
  }
  function phraseDans(el){return function(i,t,qui){el.innerHTML='<span'+(qui?' class="perso"':'')+'>'+(qui?'<b>'+esc(T().personnages[qui])+'</b>':'')+typo(qui?(E.lang==='fr'?'« '+t+' »':'“'+t+'”'):t)+'</span>'}}
  function clic(el,f){if(el) el.addEventListener('click',f)}

  function langue(){
    var pretes=LANGUES.filter(function(l){return window.PARCOURS_TEXTES[l[0]]});
    if(pretes.length<2&&!APERCU){E.lang=pretes[0][0];return accueil()}
    var d=ecran('langue','<div class="hautmasc" style="height:34dvh"></div><div class="langues">'+LANGUES.map(function(l){
      var ok=!!window.PARCOURS_TEXTES[l[0]];
      return '<button type="button" class="gros'+(ok?'':' doux')+'" lang="'+l[0]+'" data-l="'+l[0]+'"'+(ok?'':' disabled')+'>'+l[1]+(ok?'':' <small>'+({nl:'binnenkort',en:'coming soon'})[l[0]]+'</small>')+'</button>'}).join('')+'</div><div class="pousse"></div>');
    place(L()/2,H()*.25,1.05);
    d.querySelectorAll('[data-l]').forEach(function(b){clic(b,function(){var l=b.dataset.l;if(l!==E.lang){E.lang=l;oublier(/enfants\/voix\//)}accueil()})});
  }

  function accueil(){
    var u=T().ui, g=lireGarde(), peut=g&&g.lang===E.lang&&(g.etape>1||['avant','age','route','scan','recit','souffle','chercher','priere','fin'].indexOf(g.ecran)>=0);
    var d=ecran('accueil','<p class="nomexpo">'+u.nom+'</p><h1>'+u.titre+'</h1><div class="sousmasc"><div class="bulle" aria-live="polite">'+typo(u.bulle)+'</div></div><div class="pousse"></div><div class="actions" style="width:100%;display:flex;flex-direction:column;align-items:center"></div>');
    charger(0); charger(peut?g.etape:1);
    var bulle=$('.bulle',d), act=$('.actions',d);
    var yE=132+(H()*.44-20)/2; place(L()/2,yE,Math.min(1.25,(H()*.44-20)/222)/Math.min(1,H()/740),'touche'); masc.setAttribute('aria-label',u.bulle);
    masc.onclick=function(){
      fete(); etincelles(L()/2,yE,12);
      dire('test',{phrase:function(i,t){bulle.innerHTML=typo(t)}});
      if(!act.children.length) plusTard(function(){
        quandPret(0,act,function(){
        act.innerHTML='<button type="button" class="gros" id="go">'+u.commencer+IC.suite+'</button>'+(peut?'<button type="button" class="petit" id="rep">'+u.reprendre+'</button>':'');
        clic($('#go'),bienvenue); clic($('#rep'),function(){E.etape=g.etape;E.scene=g.scene||0;E.branches=g.branches||0;E.court=g.court===undefined?null:g.court;E.faites=g.faites||[1,2,3,4].slice(0,g.branches||0);E.passees=g.passees||[];reprise(g.ecran)});
        });
      },900);
    };
  }
  function reprise(e){ if(e==='recit') recit(E.scene); else if(e==='souffle') recit(E.scene); else if(e==='chercher') chercher(); else if(e==='priere') apresCherche(); else if(e==='fin') fin(); else if(e==='avant'||e==='age') avant(); else route(); }

  function bienvenue(){
    masc.onclick=null; E.etape=1;E.scene=0;E.branches=0;E.court=null;E.faites=[];E.passees=[];
    var u=T().ui, d=ecran('bienvenue','<div style="height:44dvh;flex:none"></div><p class="dit" aria-live="polite"></p><div class="pousse"></div><button type="button" class="gros" id="ok">'+u.suivant+IC.suite+'</button>');
    $('#hautTitre').textContent=u.titre;
    place(L()/2,H()*.31,1.35);
    dire('accueil',{phrase:phraseDans($('.dit',d)),fin:function(){plusTard(route,700)}});
    clic($('#ok'),route);
  }

  function plan(){
    var b=BUTS[E.etape];
    return '<svg viewBox="20 226 506 690" role="img" aria-label="'+T().ui.plan+'"><g fill="#24396a" stroke="#6f86bd" stroke-width="4" stroke-linejoin="round"><path d="M171 395 V276 Q273 208 375 276 V395 H488 V680 H358 V900 H188 V680 H58 V395Z"/></g>'+
      '<path d="M256 395h34v440h-34z" fill="#3c5490"/>'+
      '<g fill="#3c5490">'+[[100,470],[100,520],[100,570],[306,470],[306,520],[306,570]].map(function(r){return '<rect x="'+r[0]+'" y="'+r[1]+'" width="140" height="22" rx="8"/>'}).join('')+'</g>'+
      '<g transform="translate(273 318)" stroke="#ffe6a3" stroke-width="7" stroke-linecap="round"><path d="M0 -26V26M-15 -9H15"/></g>'+
      [[273,872],[212,762],[96,420],[441,420]].map(function(p,i){var n=[2,1,3,4][i],on=n===E.etape;return '<g id="pt'+n+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(on?26:20)+'" fill="'+(on?'#f0c75e':'#0f1a2e')+'" stroke="#f0c75e" stroke-width="4"/>'+'<text x="'+p[0]+'" y="'+(p[1]+9)+'" text-anchor="middle" font-size="25" font-weight="600" fill="'+(on?'#24304a':'#ffe6a3')+'">'+n+'</text></g>'}).join('')+
      '<path class="chemin" d="'+b.d+'"/><circle class="but" id="but" cx="'+b.x+'" cy="'+b.y+'" r="34"/>'+
      '<g id="porte"><rect x="180" y="852" width="14" height="42" rx="4" fill="#ffe6a3"/><text x="94" y="882" text-anchor="middle" font-size="25" font-weight="600" fill="#ffe6a3">'+T().ui.entree+'</text></g></svg>';
  }
  function route(){
    var u=T().ui, et=T().etapes[E.etape];
    var d=ecran('route','<h1 style="font-size:clamp(24px,7vw,31px)">'+et.ou+'</h1><div class="planeglise">'+plan()+'</div><div class="arrivee">'+carte()+'<p class="dit" aria-live="polite"></p></div><button type="button" class="gros" id="scan">'+IC.photo+u.scanner+'</button><button type="button" class="petit" id="sans">'+u.sans+'</button>');
    clic($('#sans'),sansScanner);
    function vers(sel,dx,dy){var a=$(sel,d);if(!a)return;var r=a.getBoundingClientRect(),z=app.getBoundingClientRect();var k=H()<640?.62:1;place(r.left-z.left+r.width/2+dx*k,r.top-z.top+r.height/2+dy*k,.42*k)}
    plusTard(function(){vers(E.etape===1?'#porte rect':'#pt'+(E.etape-1),E.etape===1?0:20,-14)},60);
    plusTard(function(){vers('#but',E.etape===4?-34:34,-44)},1700);
    dire(E.etape+'-route',{phrase:phraseDans($('.dit',d))});
    clic($('#scan'),scan);
  }

  /* ---------- écouter sans scanner (à la maison, ou si l'objet reste introuvable) : on demande d'abord confirmation ---------- */
  function fermerDemande(){var x=$('.demande');if(x)x.remove()}
  function sansScanner(){
    var u=T().ui, retour=document.activeElement, x=document.createElement('div'); fermerDemande();
    x.className='demande'; x.innerHTML='<div role="alertdialog" aria-modal="true" aria-labelledby="dmT" aria-describedby="dmP"><h2 id="dmT">'+u.surTitre+'</h2><p id="dmP">'+u.surTexte+'</p><button type="button" class="gros" id="dmNon">'+u.surNon+'</button><button type="button" class="gros doux" id="dmOui">'+u.surOui+'</button></div>';
    app.appendChild(x);
    function non(){fermerDemande();if(retour&&retour.focus)retour.focus({preventScroll:true})}
    clic($('#dmNon'),non); clic(x,function(e){if(e.target===x)non()});
    x.addEventListener('keydown',function(e){
      if(e.key==='Escape') non();
      if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('#dmNon')?$('#dmOui'):$('#dmNon')).focus()}
    });
    clic($('#dmOui'),function(){faite();E.trouves=[];recit(0)});
    $('#dmNon').focus({preventScroll:true});
  }

  /* ---------- scan ---------- */
  var lecteur=null;
  function fermerCamera(){ if(lecteur){try{lecteur.stop();lecteur.destroy()}catch(e){} lecteur=null} }
  function lire(texte){ /* renvoie la carte trouvée, ou null */
    var m=/(?:^|\/)e\/([a-z]+)\/?(?:[?#].*)?$/i.exec(String(texte).trim());
    return m&&CARTES[m[1].toLowerCase()]?CARTES[m[1].toLowerCase()]:null;
  }
  /* Une photo de téléphone est trop grande et trop détaillée : le grain du papier ou les reflets du plastique perdent le lecteur.
     On la relit donc en petit, à plusieurs tailles, puis en se rapprochant du centre. */
  function lirePhoto(f){
    return new Promise(function(ok,non){
      var adr=URL.createObjectURL(f), im=new Image();
      im.onerror=function(){URL.revokeObjectURL(adr);non()};
      im.onload=function(){
        var essais=[[1,900],[1,600],[1,1300],[1,400],[.6,800],[.6,500],[.35,700],[1,1800]], W=im.naturalWidth, H=im.naturalHeight;
        (function suivant(){
          var e=essais.shift(); if(!e){URL.revokeObjectURL(adr);return non()}
          var w=W*e[0], h=H*e[0], k=Math.min(1,e[1]/Math.max(w,h)), c=document.createElement('canvas');
          c.width=Math.round(w*k); c.height=Math.round(h*k);
          var x=c.getContext('2d'); x.imageSmoothingQuality='high'; x.drawImage(im,(W-w)/2,(H-h)/2,w,h,0,0,c.width,c.height);
          QrScanner.scanImage(c,{returnDetailedScanResult:true}).then(function(q){URL.revokeObjectURL(adr);ok(q.data)},suivant);
        })();
      };
      im.src=adr;
    });
  }
  function scan(){
    var u=T().ui;
    var d=ecran('scan','<h1 style="font-size:clamp(23px,6.6vw,29px)">'+u.cherche+'</h1><div class="viseur"><div class="fant">'+carte()+'</div><video playsinline muted></video><div class="halo"></div><div class="coin"></div><svg class="vu" aria-hidden="true"><path/></svg><b class="consigne" aria-live="polite"></b></div><p class="info" aria-live="polite"></p>'+
      '<label class="gros" id="lPhoto" hidden style="display:none">'+IC.photo+u.photo+'<input type="file" accept="image/*" capture="environment" id="fPhoto" style="position:absolute;opacity:0;width:1px;height:1px"></label>'+
      '<button type="button" class="petit" id="sans">'+u.sans+'</button>'+(APERCU?'<button type="button" class="petit" id="simu">'+u.simuler+'</button>':''));
    var info=$('.info',d), video=$('video',d), vis=$('.viseur',d), con=$('.consigne',d), dernier='', fini=false, mauvais=0;
    plusTard(function(){var r=$('.viseur',d).getBoundingClientRect(),z=app.getBoundingClientRect();place(r.right-z.left-18,r.top-z.top+14,.5,'cherche-mode')},80);
    function trouve(txt,coins){
      if(fini) return; var n=lire(txt);
      /* la carte d'une autre crèche (passée, déjà vue ou trouvée en avance) : on y va tout de suite */
      if(n&&n!==E.etape){E.etape=n;E.scene=0;if(n===2)E.court=null}
      if(n===E.etape){fini=true;return coins?attrape(coins):gagne()}
      mauvais=Date.now();
      if(txt===dernier) return; dernier=txt; setTimeout(function(){dernier=''},6000);
      dire('autreCode-'+E.etape,{phrase:function(i,t){info.innerHTML=typo(V.phrases.slice(0,i+1).map(function(p){return p.t}).join(' '))}});
    }
    function gagne(){ if(E.etape===2&&E.court===null) age(bravo); else bravo() } /* vie de Jésus trouvée en avance : d'abord la question de l'âge */
    /* le QR code est lu : l'image se fige, un halo vert l'entoure, puis « Bravo ! » */
    function attrape(c){
      var W=vis.clientWidth,H2=vis.clientHeight,k=Math.max(W/video.videoWidth,H2/video.videoHeight),mx=0,my=0;
      var q=c.map(function(p){return [(p.x-video.videoWidth/2)*k+W/2,(p.y-video.videoHeight/2)*k+H2/2]});
      q.forEach(function(p){mx+=p[0]/4;my+=p[1]/4});
      q=q.map(function(p){return ((p[0]-mx)*1.16+mx).toFixed(1)+' '+((p[1]-my)*1.16+my).toFixed(1)});
      var v=$('.vu',d); v.setAttribute('viewBox','0 0 '+W+' '+H2); $('path',v).setAttribute('d','M'+q.join('L')+'Z');
      video.pause(); vis.classList.add('ok'); con.textContent=u.tenu; ding(3); if(navigator.vibrate) navigator.vibrate(60);
      taire(); info.textContent=''; plusTard(gagne,1100);
    }
    /* consignes en direct, d'après ce que voit la caméra */
    function guide(){
      var w=300,h=Math.round(w*vis.clientHeight/vis.clientWidth),c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),t=tour,vu='',fois=0,change=0,rien=Date.now();
      c.width=w;c.height=h;
      /* deuxième lecture, à plusieurs tailles : de très près, le grain du papier plastifié gêne la première */
      var tailles=[300,200,420,150], tour2=0, occupe=false, moteur=QrScanner.createQrEngine();
      function relire(lw,lh){
        if(occupe||fini) return; occupe=true;
        var z=tailles[tour2++%tailles.length],b=document.createElement('canvas'),k=z/lw; b.width=z;b.height=Math.round(lh*k);
        b.getContext('2d').drawImage(video,(video.videoWidth-lw)/2,(video.videoHeight-lh)/2,lw,lh,0,0,b.width,b.height);
        moteur.then(function(q){return QrScanner.scanImage(b,{returnDetailedScanResult:true,qrEngine:q})}).then(function(q){
          if(t===tour) trouve(q.data,q.cornerPoints.map(function(p){return {x:p.x/k+(video.videoWidth-lw)/2,y:p.y/k+(video.videoHeight-lh)/2}}));
        }).catch(function(){}).then(function(){occupe=false});
      }
      var hor=setInterval(function(){
        if(t!==tour||fini) return clearInterval(hor);
        if(!video.videoWidth) return;
        var k=Math.max(w/video.videoWidth,h/video.videoHeight),lw=w/k,lh=h/k;
        relire(lw,lh);
        x.drawImage(video,(video.videoWidth-lw)/2,(video.videoHeight-lh)/2,lw,lh,0,0,w,h);
        var px=x.getImageData(0,0,w,h).data,g=new Uint8Array(w*h); for(var i=0,j=0;i<g.length;i++,j+=4) g[i]=(px[j]*77+px[j+1]*150+px[j+2]*29)>>8;
        var m=PARCOURS_VISEUR.consigne(PARCOURS_VISEUR.repere(g,w,h),w), n=Date.now();
        if(m!=='vise') rien=n; else if(n-rien>5000&&(n-rien)%8000>4000) m='cherche'; /* rien en vue depuis un moment */
        if(n-mauvais<3500) m='';
        fois=m===vu?fois+1:1; vu=m;
        if(fois>=2&&con.dataset.m!==m&&n-change>700){change=n;con.dataset.m=m;con.textContent=m?u.guide[m]:'';vis.classList.toggle('presque',m==='stable')}
      },200);
    }
    function sansCamera(){
      if(fini) return; fermerCamera(); video.remove(); con.remove(); $('.halo',d).remove(); $('.fant',d).style.opacity=1;
      info.textContent=u.sansCamera; $('#lPhoto').style.display='';
    }
    clic($('#sans'),sansScanner); clic($('#simu'),function(){fini=true;bravo()});
    $('#fPhoto').addEventListener('change',function(ev){
      var f=ev.target.files[0]; ev.target.value=''; if(!f) return;
      info.textContent=u.regarde;
      lirePhoto(f).then(function(t){info.textContent='';trouve(t)},function(){info.textContent=u.illisible});
    });
    if(!window.QrScanner||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) return sansCamera();
    var t=tour;
    lecteur=new QrScanner(video,function(r){trouve(r.data,r.cornerPoints)},{returnDetailedScanResult:true,preferredCamera:'environment',maxScansPerSecond:8,
      calculateScanRegion:function(v){var w=v.videoWidth,h=v.videoHeight,c=Math.round(Math.min(w,h)*.96);return{x:Math.round((w-c)/2),y:Math.round((h-c)/2),width:c,height:c,downScaledWidth:560,downScaledHeight:560}},onDecodeError:function(){}});
    lecteur.start().then(function(){if(t!==tour) return; $('.fant',d).style.opacity=0; guide()}).catch(function(){if(t===tour) sansCamera()});
    plusTard(function(){ if(!fini&&!$('.demande')&&$('#lPhoto').style.display==='none'){dire('aide',{phrase:function(i,t){info.innerHTML=typo(t)}})}},30000);
  }

  /* une branche s'allume par crèche trouvée, dans n'importe quel ordre */
  function faite(){ if(E.faites.indexOf(E.etape)>=0) return false; E.faites.push(E.etape); E.branches=Math.max(E.branches,E.faites.length); return true }
  function bravo(){
    var u=T().ui, premiere=faite(); E.scene=0; E.trouves=[];
    var d=ecran('bravo','<div style="height:50dvh;flex:none"></div><h1>'+u.trouvee+'</h1><p class="dit" aria-live="polite" style="margin-top:12px"></p>');
    place(L()/2,H()*.36,1.55); carillon();
    plusTard(function(){etincelles(L()/2,H()*.36,34);fete()},premiere?500:200);
    plusTard(function(){dire('bonne',{phrase:phraseDans($('.dit',d)),fin:function(){plusTard(function(){recit(0)},400)}})},900);
    lesScenes()[0].forEach(function(p){new Image().src=photo(p.f)});
  }

  /* ---------- récit ---------- */
  function recit(n){
    E.scene=n; var u=T().ui, et=T().etapes[E.etape], S=lesScenes(), sc=S[n], cle=prefixe()+'-'+(n+1), nb=S.length, pa=court()?null:PARTIES[E.etape], np=0, deb=0, finp=nb;
    if(pa){pa.forEach(function(x,k){if(n>=x){np=k;deb=x;finp=k+1<pa.length?pa[k+1]:nb}})}
    var nph=0; T().voix[cle].split('||').forEach(function(m){nph+=decoupe(m).length});
    if(sc.length===1&&nph>4) sc=[sc[0],Object.assign({},sc[0],{z:sc[0].z*1.3,p:Math.ceil(nph/2)})];
    if(S[n+1]) S[n+1].forEach(function(p){new Image().src=photo(p.f)});
    var d=ecran('recit','<div class="photo">'+sc.map(function(p){return '<div class="plan" style="--x:'+p.x+';--y:'+p.y+';--z:'+p.z+';--gx:'+(p.gx||p.x)+';--gy:'+(p.gy||p.y)+'"><div><img src="'+photo(p.f)+'" alt=""><i></i></div></div>'}).join('')+'</div>'+
      '<div class="panneau"><h2>'+(pa?'<small>'+u.partie.replace('{0}',np+1).replace('{1}',pa.length)+'</small>':'')+(court()?et.scenesCourt:et.scenes)[n]+'</h2><p class="dit" aria-live="polite"></p><div class="points" aria-label="'+(n+1)+' / '+nb+'">'+sc0(finp-deb,n-deb)+'</div>'+
      '<div class="cmd"><button type="button" id="enc" aria-label="'+u.encore+'">'+IC.encore+'</button><button type="button" class="p" id="pp" aria-label="'+u.pause+'">'+IC.pause+'</button><button type="button" id="suiv" aria-label="'+u.suivant+'">'+IC.suite+'</button></div></div>');
    var plans=d.querySelectorAll('.plan'), pp=$('#pp'), dit=phraseDans($('.dit',d));
    plusTard(function(){var r=$('.panneau',d).getBoundingClientRect(),z=app.getBoundingClientRect();place(54,r.top-z.top-26,.5)},40);
    function phrase(i,t,qui){dit(i,t,qui);var k=0;sc.forEach(function(p,q){if(i>=p.p)k=q});plans.forEach(function(p,q){p.classList.toggle('on',q===k)})}
    function bouton(){pp.innerHTML=V.enPause?IC.joue:IC.pause;pp.setAttribute('aria-label',V.enPause?u.lire:u.pause)}
    function lance(){dire(cle,{phrase:phrase,fin:function(){pp.innerHTML=IC.joue;pp.setAttribute('aria-label',u.encore);$('#suiv').classList.add('appel');plusTard(suite,1500)}});bouton()}
    function suite(){ if(n+1>=nb) chercher(); else if(pa&&pa.indexOf(n+1)>0) souffle(n+1,pa.indexOf(n+1)); else recit(n+1); }
    charger(E.etape); charger(E.etape+1); pp.disabled=true; $('#enc').disabled=true;
    plusTard(function(){quandPret(E.etape,$('.dit',d),function(){pp.disabled=false;$('#enc').disabled=false;lance()})},650);
    clic($('#enc'),function(){minuteurs.forEach(clearTimeout);$('#suiv').classList.remove('appel');lance()});
    clic($('#suiv'),suite);
    clic(pp,function(){ if(V.enPause){reprendre();bouton()} else if(V.actif){pause();bouton()} else {minuteurs.forEach(clearTimeout);lance()} });
  }
  function souffle(n,k){ /* respiration entre deux parties d'une longue histoire */
    E.scene=n; var u=T().ui, et=T().etapes[E.etape], nbp=PARTIES[E.etape].length;
    var d=ecran('souffle','<div style="height:44dvh;flex:none"></div><p class="nomexpo">'+u.partie.replace('{0}',k+1).replace('{1}',nbp)+'</p><h1>'+et.parties[k]+'</h1><div class="pousse"></div><button type="button" class="gros" id="co">'+u.onContinue+IC.suite+'</button><button type="button" class="petit" id="loin">'+u.plusLoin+'</button>');
    place(L()/2,H()*.31,1.2); clic($('#co'),function(){recit(n)}); clic($('#loin'),chercher);
  }
  function sc0(nb,n){var h='';for(var i=0;i<nb;i++)h+='<i class="'+(i<n?'fait':i===n?'on':'')+'"></i>';return h}

  /* ---------- à toi de chercher ---------- */
  function chercher(){
    var u=T().ui, et=T().etapes[E.etape]; E.trouves=[];
    var d=ecran('chercher','<div class="hautmasc" style="flex:none"></div><h1 style="font-size:clamp(25px,7.4vw,32px)">'+typo(u.chercher)+'</h1><p class="dit" aria-live="polite" style="font-size:17px;min-height:5.6em;margin-top:6px"></p><div class="cherche">'+et.chercher.map(function(c,i){
      var v=INDICES[E.etape][i], z=v[3], b=function(p){return Math.max(0,Math.min(100,(p*z-50)/(z-1)))};
      return '<button type="button" data-i="'+i+'" aria-pressed="false"><span class="vig" style="background-image:url('+photo(v[0])+');background-size:'+z*100+'%;background-position:'+b(v[1])+'% '+b(v[2])+'%"></span><span class="t">'+c+'</span><svg class="coche" viewBox="0 0 24 24"><path stroke-width="1.800" d="'+ETOILE4+'"/></svg></button>'}).join('')+'</div><div class="bas" style="width:100%;display:flex;flex-direction:column;align-items:center"><button type="button" class="petit" id="passe">'+u.suivant+'</button></div>');
    place(L()/2,H()>640?104:92,H()>640?.44:.3,'cherche-mode');
    var dit=$('.dit',d);
    dire(E.etape+'-chercher',{phrase:function(i,t){dit.innerHTML='<span>'+typo(t)+'</span>'}});
    d.querySelectorAll('[data-i]').forEach(function(b){clic(b,function(){
      if(b.classList.contains('ok')) return; b.classList.add('ok'); b.setAttribute('aria-pressed','true'); E.trouves.push(b.dataset.i); ding(E.trouves.length);
      var r=$('.coche',b).getBoundingClientRect(),z=app.getBoundingClientRect(); etincelles(r.left-z.left+22,r.top-z.top+22,9);
      if(E.trouves.length===et.chercher.length){taire();plusTard(carillon,350);fete();dit.innerHTML='<span>'+typo(u.toutTrouve)+'</span>';plusTard(apresCherche,1700)}
    })});
    clic($('#passe'),apresCherche);
  }
  function apresCherche(){
    var u=T().ui, d=ecran('choix','<div style="height:46dvh;flex:none"></div><button type="button" class="gros doux" id="pr">'+u.priere+'</button><button type="button" class="gros" id="co">'+u.continuer+IC.suite+'</button>');
    E.ecran='priere';garder();
    place(L()/2,H()*.33,1.3); clic($('#pr'),priere); clic($('#co'),etapeSuivante);
  }
  function priere(){
    var u=T().ui, k=0, d=ecran('priere','<div style="height:25dvh;flex:none"></div><div class="grandtexte">'+T().voix[prefixe()+'-priere'].split('||').map(function(m){return '<p>'+decoupe(m).map(function(p){return '<span data-p="'+(k++)+'">'+typo(p.t)+'</span>'}).join(' ')+'</p>'}).join('')+'</div><div class="pousse"></div><button type="button" class="gros" id="co">'+u.continuer+IC.suite+'</button>');
    place(L()/2,H()*.21,.86,'prie');
    plusTard(function(){dire(prefixe()+'-priere',{phrase:function(i){d.querySelectorAll('[data-p]').forEach(function(x){x.classList.toggle('on',+x.dataset.p<=i)})}})},900); clic($('#co'),etapeSuivante);
  }
  /* la crèche suivante ni vue ni passée : d'abord plus loin dans la visite, puis celles d'avant */
  function etapeSuivante(){
    var l=[1,2,3,4].filter(function(n){return E.faites.indexOf(n)<0&&E.passees.indexOf(n)<0}), n=l.filter(function(x){return x>E.etape})[0]||l[0];
    if(!n) return fin(); E.etape=n;E.scene=0; if(n===2) avant(); else route();
  }

  /* ---------- la vie de Jésus : prévenir que c'est long, puis choisir la version ---------- */
  function question(nom,titre,b1,s1,b2,s2,f1,f2){
    function bt(id,cl,b,x){return '<button type="button" class="gros'+cl+'" id="'+id+'"><span>'+b+(x?'<small>'+x+'</small>':'')+'</span></button>'}
    var d=ecran(nom,'<div style="height:30dvh;flex:none"></div><h1>'+typo(titre)+'</h1><p class="dit" aria-live="polite" style="margin:12px 0"></p><div class="pousse"></div>'+bt('q1','',b1,s1)+bt('q2',' doux',b2,s2));
    place(L()/2,H()*.235,1);
    plusTard(function(){dire('2-'+nom,{phrase:phraseDans($('.dit',d))})},500);
    clic($('#q1'),f1); clic($('#q2'),f2);
  }
  function avant(){
    var u=T().ui; E.etape=2;E.scene=0;E.court=null;
    question('avant',u.avantTitre,u.ecouter,'',u.passer,'',function(){age()},function(){oublier(/\/2c?-|s-01-|@|rameaux/);if(E.passees.indexOf(2)<0)E.passees.push(2);etapeSuivante()});
  }
  function age(suite){
    var u=T().ui;
    question('age',u.ageTitre,u.ageOui,u.complete,u.ageNon,u.courte,function(){choix(false,suite)},function(){choix(true,suite)});
  }
  function choix(c,suite){E.court=c;oublier(c?/\/2-\d|s-01-|rameaux/:/\/2c-/);charger(2);(suite||route)()}
  function fin(){
    E.etape=4;E.branches=4; var u=T().ui, d=ecran('fin','<div style="height:31dvh;flex:none"></div><h1 style="font-size:clamp(24px,7vw,31px)">'+typo(u.fin)+'</h1><p class="dit" aria-live="polite" style="margin:12px 0"></p><div class="pousse"></div><a class="gros" href="'+lien(LIENS.perso)+'">'+u.perso+IC.suite+'</a><a class="gros doux" href="'+lien(LIENS.etoile)+'">'+u.etoile+'</a><button type="button" class="petit" id="re">'+u.recommencer+'</button>');
    $('#hautTitre').textContent=u.titre;
    place(L()/2,H()*.24,1.05); plusTard(function(){fete();etincelles(L()/2,H()*.24,34);carillon()},700);
    plusTard(function(){dire('5-fin',{phrase:phraseDans($('.dit',d))})},1900);
    clic($('#re'),function(){try{localStorage.removeItem('enfants')}catch(e){} E.branches=0;E.etape=1;E.faites=[];E.passees=[];langue()});
  }

  /* un sous-titre ne déborde jamais sur la suite : s'il est trop long pour sa place, il s'écrit plus petit */
  function ajuste(){
    vue.querySelectorAll('.ecran:not(.sort) .dit').forEach(function(el){
      el.style.fontSize=''; var s=el.firstElementChild, f=parseFloat(getComputedStyle(el).fontSize);
      while(s&&f>14&&(s.offsetHeight>el.clientHeight+1)) el.style.fontSize=(--f)+'px';
    });
  }
  new MutationObserver(ajuste).observe(vue,{childList:true,subtree:true}); addEventListener('resize',ajuste);
  [app,vue].forEach(function(e){e.addEventListener('scroll',function(){e.scrollTop=0;e.scrollLeft=0})});
  /* ---------- démarrage ---------- */
  $('.flotte',masc).innerHTML=mascotte();
  $('.ciel').innerHTML=Array.apply(0,Array(46)).map(function(){var t=1+Math.random()*2.4;return '<i style="left:'+(Math.random()*100).toFixed(1)+'%;top:'+(Math.random()*78).toFixed(1)+'%;width:'+t.toFixed(1)+'px;height:'+t.toFixed(1)+'px;--d:'+(2.5+Math.random()*4).toFixed(1)+'s;--r:-'+(Math.random()*5).toFixed(1)+'s"></i>'}).join('');
  clic($('#btnLangue'),function(){masc.onclick=null;langue()});
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){ if(V.actif){var b=$('#pp'); pause(); if(b){b.innerHTML=IC.joue}} if(E.ecran==='scan') fermerCamera(); }
    else if(E.ecran==='scan') scan();
    else if(V.enPause&&E.ecran!=='recit') reprendre();
  });
  addEventListener('pagehide',taire);
  /* arrivée depuis le site (bandeau de l'accueil) : ?lang=nl ouvre directement dans la bonne langue */
  var dem=/[?&]lang=(fr|nl|en)(?:&|$)/i.exec(location.search);
  /* dès l'ouverture, pendant le choix de la langue : les voix de la langue la plus probable (lien, dernière visite, téléphone) */
  var prob=[dem&&dem[1],(lireGarde()||{}).lang,(navigator.language||'').slice(0,2),'fr'].filter(function(l){return l&&window.PARCOURS_TEXTES[l.toLowerCase()]})[0];
  E.lang=prob.toLowerCase(); charger(0);
  if(dem&&window.PARCOURS_TEXTES[dem[1].toLowerCase()]){E.lang=dem[1].toLowerCase();accueil()} else langue();
})();
