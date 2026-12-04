/* Langues du site : français (langue d'origine), néerlandais, anglais.
   - window.LANGUE : langue courante ('fr', 'nl' ou 'en').
   - window.tr('texte français', a0, a1…) : traduction d'un texte d'interface. La clé est le texte français
     lui-même (entités et balises HTML comprises) ; {0}, {1}… sont remplacés par les arguments.
   - Les dictionnaires (/ui.nl.json, /ui.en.json) sont chargés par app.js, qui remplit window.I18N.
     Sans traduction, on garde le français. */
(function(){
  var LANGUES=['fr','nl','en'];
  function valide(l){return LANGUES.indexOf(l)>=0}
  function memoriser(l){try{localStorage.setItem('langue',l)}catch(e){}}
  function choisir(){
    var m=/[?&]lang=([a-z]{2})(?:[&#]|$)/i.exec(location.search), l=m?m[1].toLowerCase():'';
    if(valide(l)){memoriser(l);return l}
    try{l=localStorage.getItem('langue')}catch(e){l=''}
    if(valide(l)) return l;
    var nav=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
    for(var i=0;i<nav.length;i++){
      l=String(nav[i]||'').slice(0,2).toLowerCase();
      if(valide(l)) return l;
    }
    return 'en';
  }
  var LANGUE=window.LANGUE=choisir();
  document.documentElement.lang=LANGUE;

  /* dictionnaire de la langue courante (vide en français), rempli par app.js */
  window.I18N={};
  window.tr=function(cle){
    var d=window.I18N, t=d&&typeof d[cle]==='string'&&d[cle]?d[cle]:cle, a=arguments;
    return String(t).replace(/\{(\d+)\}/g,function(m,i){var v=a[+i+1];return v==null?m:v});
  };
  /* « Pérou · Amérique du Sud » : chaque morceau est traduit séparément */
  window.trPays=function(p){
    return String(p==null?'':p).split(' · ').map(function(x){return window.tr(x)}).join(' · ');
  };
  /* guillemets autour d'un texte déjà échappé */
  window.citer=function(t){return window.LANGUE==='fr'?'«&nbsp;'+t+'&nbsp;»':'“'+t+'”'};

  window.changerLangue=function(l){
    if(!valide(l)) return;
    memoriser(l);
    /* on recharge la même page (même #), sans le ?lang= de l'adresse, qui sinon reprendrait la main */
    var q=location.search.replace(/^\?/,'').split('&').filter(function(x){return x&&!/^lang=/i.test(x)}).join('&');
    q=q?'?'+q:'';
    /* app.js sait changer de langue sans recharger la page (fondu) ; sinon, on recharge comme avant */
    if(window.appliquerLangue){
      if(q!==location.search){try{history.replaceState(history.state,'',location.pathname+q+location.hash)}catch(e){}}
      if(l!==window.LANGUE) window.appliquerLangue(l);
      return;
    }
    if(q!==location.search) location.replace(location.pathname+q+location.hash);
    else if(l!==LANGUE) location.reload();
  };

  /* sélecteur de langue (boutons [data-langue] de la page) */
  [].forEach.call(document.querySelectorAll('[data-langue]'),function(b){
    var l=b.getAttribute('data-langue');
    b.setAttribute('aria-pressed',l===LANGUE?'true':'false');
    b.addEventListener('click',function(){window.changerLangue(l)});
  });
})();
