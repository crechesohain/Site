/* Mesure d'audience anonyme du site (pages vues et temps passé).
   - Aucun cookie, rien n'est enregistré sur l'appareil : le numéro de visite est tiré au hasard et ne vit que dans la mémoire de la page.
   - Ne mesure que sur creches-ohain.be (pas sur les aperçus), jamais les robots, ni les navigateurs qui demandent à ne pas être suivis.
   - Envoie : la page ouverte, le temps passé sur la page précédente et, à l'ouverture, d'où l'on vient (QR, lien, site),
     le fuseau horaire, la langue du navigateur et le type d'appareil. Reçu par la fonction creches.mesure de Supabase, qui vérifie tout.
   Ce fichier ne dépend pas de app.js : il lit seulement l'adresse (#...).
   Exception, la visite des enfants (enfants.html) : enfants.js annonce l'étape en cours avec MESURE_ENFANTS('enfants-1').
   Configuration : tous-config.js. */
(function(){
  var CFG=window.TOUS_CONFIG||{}, nav=navigator;
  if(!CFG.url||!CFG.cle||!window.fetch||!window.crypto) return;
  if(!/^(www\.)?creches-ohain\.be$/.test(location.hostname)) return;
  if(nav.doNotTrack==='1'||window.doNotTrack==='1'||nav.globalPrivacyControl) return;
  if(nav.webdriver||/bot|crawl|spider|preview|headless|lighthouse/i.test(nav.userAgent||'')) return;
  /* appareils de l'équipe : un navigateur resté connecté au tableau de bord (stats.html, « Rester connecté ») n'est pas compté */
  try{ if(localStorage.getItem('stats-session')) return; }catch(e){}

  function hasard(){
    if(crypto.randomUUID) return crypto.randomUUID();
    var b=crypto.getRandomValues(new Uint8Array(16)), h=[];
    b[6]=b[6]&15|64; b[8]=b[8]&63|128;
    for(var i=0;i<16;i++) h.push((b[i]+256).toString(16).slice(1));
    return h.slice(0,4).join('')+'-'+h.slice(4,6).join('')+'-'+h.slice(6,8).join('')+'-'+h.slice(8,10).join('')+'-'+h.slice(10).join('');
  }
  function source(){
    var r=document.referrer; if(!r) return 'direct';
    try{
      var u=new URL(r);
      if(u.hostname===location.hostname) return /^\/(c|s|e)\//i.test(u.pathname)?'qr':'direct'; /* adresse courte d'un QR (voir 404.html) */
      return u.hostname.replace(/^www\./,'').toLowerCase().slice(0,60);
    }catch(e){return 'direct'}
  }
  function appareil(){
    var tactile=window.matchMedia&&matchMedia('(pointer:coarse)').matches, petit=Math.min(screen.width,screen.height);
    return tactile?(petit<600?'telephone':'tablette'):'ordinateur';
  }
  function fuseau(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||null}catch(e){return null}}
  /* nom de la page d'après l'adresse ; null = page inconnue, non comptée */
  var ENFANTS=/^\/enfants(\.html|\/)?$/.test(location.pathname), etape='enfants';
  function page(){
    if(ENFANTS) return etape;
    var h=location.hash.replace(/^#/,''); if(!h) return 'accueil';
    var b=h.split('/')[0];
    if(/^(creche-de-tous|creer|etoile)$/.test(b)) return b;
    if(/^C-\d{3}$/i.test(h)) return h.toUpperCase();
    if(/^s-\d{2}$/i.test(h)) return h.toLowerCase();
    return /^(creches|carte|don|contact|a-propos|mentions-legales)$/.test(h)?h:null;
  }

  var V=hasard(), META={s:source(),f:fuseau(),l:String(nav.language||'').slice(0,2).toLowerCase(),a:appareil()};
  var n=-1, cur=null, t0=0, acc=0; /* n : rang de la page dans la visite ; t0/acc : temps où la page est réellement à l'écran */
  function ecoule(){return Math.round((acc+(t0?Date.now()-t0:0))/1000)}
  function envoi(b){
    try{fetch(CFG.url+'/rest/v1/rpc/mesure',{method:'POST',keepalive:true,headers:{'apikey':CFG.cle,'Content-Type':'application/json','Content-Profile':'creches'},body:JSON.stringify(b)}).catch(function(){})}catch(e){}
  }
  function duree(){ if(cur) envoi({p_v:V,p_n:n,p_s:ecoule()}) }
  function vue(q){
    var p=typeof q==='string'?q:page();
    if(p===cur) return;
    if(!p){ duree(); cur=null; t0=0; acc=0; return; }
    if(n>=300) return;
    var b={p_v:V,p_n:n+1,p_page:p,p_meta:META};
    if(cur) b.p_s=ecoule();
    n++; cur=p; acc=0; t0=document.visibilityState==='visible'?Date.now():0;
    envoi(b);
  }
  function pause(){ if(t0){acc+=Date.now()-t0;t0=0} duree() }
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='hidden') pause(); else if(cur&&!t0) t0=Date.now();
  });
  addEventListener('pagehide',function(){ if(t0) pause() });
  addEventListener('hashchange',vue);
  if(ENFANTS) window.MESURE_ENFANTS=function(p){ if(/^enfants(-[1-4]|-marche|-fin)?$/.test(p)){etape=p;vue()} };
  /* page de don : appui sur « Faire un don » ou « Copier l'IBAN » (on ne sait jamais si le don a été fait) */
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.payconiq a.bouton,#copier');
    if(t&&page()==='don') vue(t.id==='copier'?'don-iban':'don-bouton');
  },true);
  vue();
})();
