/* Les quatre objets à scanner. Unité : le millimètre (190 x 277, une feuille A4 moins les marges).
   Chaque objet = une liste de morceaux, du fond vers l'avant : s = silhouette (pour le contour), a = dessin, r = morceau aussi imprimé à part, à coller en relief.
   Le QR code occupe toujours x 64-126 ; q = son y. Sert à l'écran (sans QR code) et à la fabrication du PDF à imprimer. */
(function(){
  'use strict';
  function p(d,f,x){return '<path d="'+d+'" fill="'+(f||'none')+'" '+(x||'')+'/>'}
  function R(x,y,w,h,r,f,z){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+(z||'')+'/>'}
  function C(x,y,r,f,z){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(z||'')+'/>'}
  function E(x,y,a,b,f,z){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(z||'')+'/>'}
  function rr(x,y,w,h,r){return 'M'+(x+r)+' '+y+'H'+(x+w-r)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r)+'V'+(y+h-r)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+'H'+(x+r)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r)+'V'+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Z'}
  function rond(x,y,r){return 'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z'}
  function et(x,y,k,f){return '<path transform="translate('+(x-12*k)+' '+(y-12*k)+') scale('+k+')" d="M12 0c1 7 4 11 12 12-8 1-11 5-12 12-1-7-4-11-12-12 8-1 11-5 12-12z" fill="'+f+'"/>'}
  var CREME='#fffaf0';

  function lanterne(code){
    var anse='M62 58 Q58 12 95 12 Q132 12 128 58', toit='M36 90 L64 50 Q95 40 126 50 L154 90Z', pied='M38 226 H152 L166 256 H24Z', nuit='';
    [[65,192,14],[83,186,18],[106,190,16],[127,194,10]].forEach(function(m){nuit+=R(m[0]-6,m[1],m[2],210-m[1],0,'#7a5a4a')+C(m[0]-6+m[2]/2,m[1],m[2]/2,'#7a5a4a')+R(m[0]-8+m[2]/2,m[1]+6,4,6,2,'#ffd45e')});
    return {q:112,m:[
      {s:[{d:anse,w:9}],a:p(anse,'none','stroke="#b97c26" stroke-width="9" stroke-linecap="round"')+p(anse,'none','stroke="#f0c75e" stroke-width="3" stroke-linecap="round"')},
      {s:[{d:'M42 88H148V230H42Z'}],a:R(42,88,106,142,0,'#c98f35')+R(51,98,88,120,4,'#ffc65c')+R(55,102,80,112,3,CREME)+nuit+
        (code||p('M95 108c22 28 30 40 30 54a30 30 0 0 1-60 0c0-14 8-26 30-54z','#f5a63c')+p('M95 140c10 13 14 20 14 28a14 14 0 0 1-28 0c0-8 4-15 14-28z','#ffe6a3'))},
      {r:1,s:[{d:toit},{d:rr(30,86,130,15,6)}],a:p(toit,'#c98f35')+p('M64 50 Q95 40 126 50 L130 56 Q95 46 60 56Z','#f0c75e')+p('M50 90 L72 58M140 90 L118 58','none','stroke="#a8732a" stroke-width="2.500"')+R(30,86,130,15,6,'#e8b551')+R(34,89,122,3,1.5,'#ffe6a3')+et(95,71,1.25,'#fff3c9')},
      {r:1,s:[{d:pied},{d:rr(28,214,134,15,6)}],a:p(pied,'#c98f35')+p('M30 244 H160 L166 256 H24Z','#a8732a')+R(28,214,134,15,6,'#e8b551')+R(32,217,126,3,1.5,'#ffe6a3')+et(62,238,.6,'#ffe6a3')+et(95,237,.75,'#ffe6a3')+et(128,238,.6,'#ffe6a3')}
    ]};
  }
  function soleil(code){
    var X=95,Y=138,ray='',dr='',i,a,r,b;
    function pt(r,a){a=a*Math.PI/180;return (X+r*Math.sin(a)).toFixed(1)+' '+(Y-r*Math.cos(a)).toFixed(1)}
    for(i=0;i<16;i++){a=i*22.5;r=i%2?78:88;b=i%2?7:9;var d='M'+pt(58,a-b)+'Q'+pt(r-10,a-b*.55)+' '+pt(r,a)+'Q'+pt(r-10,a+b*.55)+' '+pt(58,a+b)+'Z';ray+=d;dr+=p(d,i%2?'#f39a2d':'#ffc233')}
    return {q:107,m:[
      {s:[{d:ray,w:3},{d:rond(X,Y,64)}],a:C(X,Y,64,'#f39a2d')+dr},
      {r:1,s:[{d:rond(X,Y,62)}],a:C(X,Y,62,'#ffd23f')+C(X,Y,57,'#ffdf6b')+
        '<g fill="none" stroke="#7a3b2e" stroke-width="3.400" stroke-linecap="round">'+p('M70 96q6-8 12 0M108 96q6-8 12 0')+p(code?'M82 180q13 11 26 0':'M66 152q29 30 58 0')+'</g>'+
        E(code?50:58,138,6.5,5,'#ff9d5c','opacity=".75"')+E(code?140:132,138,6.5,5,'#ff9d5c','opacity=".75"')+
        (code?R(59,102,72,72,7,CREME)+code:E(76,118,6,9,'#7a3b2e')+E(114,118,6,9,'#7a3b2e')+C(78,114,2.4,'#fff')+C(116,114,2.4,'#fff'))}
    ]};
  }
  function cerf(code){
    var bois='M78 74 Q50 66 44 18 M50 46 Q32 44 24 26 M61 62 Q44 64 32 54 M112 74 Q140 66 146 18 M140 46 Q158 44 166 26 M129 62 Q146 64 158 54',
        tete='M64 84 Q95 60 126 84 Q132 112 116 138 Q95 160 74 138 Q58 112 64 84Z', og='M68 92 Q40 78 32 92 Q42 110 70 106Z', od='M122 92 Q150 78 158 92 Q148 110 120 106Z',
        corps='M60 140 Q95 128 130 140 L142 190 H48Z', neige='M44 176 Q44 164 56 166 Q66 158 78 165 Q95 158 110 165 Q124 158 134 166 Q146 164 146 176 Q140 184 132 177 Q122 184 112 177 Q98 185 84 177 Q72 184 62 177 Q50 184 44 176Z';
    return {q:187,m:[
      {s:[{d:bois,w:9},{d:corps}],a:p(bois,'none','stroke="#8a5a34" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"')+p(bois,'none','stroke="#c98f52" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"')+p(corps,'#a86f42')},
      {r:1,s:[{d:rr(46,170,98,92,8)},{d:neige}],a:R(46,170,98,92,8,'#8a5a34')+R(50,174,90,84,5,'#b9834f')+R(56,180,78,76,4,CREME)+(code||et(95,218,2.6,'#f0c75e'))+p(neige,'#fff')+p('M46 178 Q52 183 62 177 Q72 184 84 177 Q98 185 112 177 Q122 184 132 177 Q140 184 145 178','none','stroke="#cfe0f2" stroke-width="1.500"')},
      {r:1,s:[{d:tete},{d:og},{d:od},{d:'M68 130 L122 130 L126 158 Q95 176 64 158Z'}],a:p('M68 130 L122 130 L126 158 Q95 176 64 158Z','#c8372d')+p('M72 146 L70 161M84 152 L83 166M95 152V168M106 152 L107 166M118 146 L120 161','none','stroke="#ffe6a3" stroke-width="2"')+
        p(og,'#a86f42')+p(od,'#a86f42')+p('M64 95 Q46 87 40 93 Q48 103 64 101Z','#e9bd94')+p('M126 95 Q144 87 150 93 Q142 103 126 101Z','#e9bd94')+p(tete,'#b97d4b')+
        p('M95 70 Q86 92 95 116 Q104 92 95 70Z','#d29a66')+E(95,134,19,14,'#f1d3b2')+E(95,127,8,5.5,'#2a1a10')+E(93,125.5,2.4,1.4,'#fff','opacity=".7"')+p('M95 132v5q-6 6-11 1M95 137q6 6 11 1','none','stroke="#5a3522" stroke-width="2" stroke-linecap="round"')+
        E(77,106,6,7.5,'#2a1a10')+E(113,106,6,7.5,'#2a1a10')+C(79,103,2.3,'#fff')+C(115,103,2.3,'#fff')+E(70,121,5,3.6,'#f08a6a','opacity=".6"')+E(120,121,5,3.6,'#f08a6a','opacity=".6"')+C(84,82,2,'#f1d3b2')+C(106,82,2,'#f1d3b2')+C(95,77,2,'#f1d3b2')}
    ]};
  }
  function pain(code){
    var mie='M20 78 Q20 22 95 22 Q170 22 170 78 Q170 98 154 104 V206 H36 V104 Q20 98 20 78Z', panier='M20 192 H170 L156 256 Q155 260 150 260 H40 Q35 260 34 256Z',
        linge='M14 184 Q14 178 20 178 H170 Q176 178 176 184 V198 L160 212 L144 200 L128 214 L112 200 L95 216 L78 200 L62 214 L46 200 L30 212 L14 198Z', t='', i, j;
    for(j=0;j<3;j++)for(i=0;i<9;i++)t+=R(30+i*15+(j%2?7:0),214+j*14,12,11,3,(i+j)%2?'#c08a4c':'#cf9c5e');
    return {q:103,m:[
      {s:[{d:mie}],a:p(mie,'#c67f36')+p('M29 78 Q29 31 95 31 Q161 31 161 78 Q161 91 145 97 V206 H45 V97 Q29 91 29 78Z','#f0b968')+p('M29 78 Q29 31 95 31 Q161 31 161 78 Q150 50 95 50 Q40 50 29 78Z','#e2a04c')+
        '<g fill="none" stroke="#fbe0ad" stroke-width="6" stroke-linecap="round">'+p('M52 62l14 13M78 54l14 15M106 54l14 15M130 62l9 9')+'</g>'+R(58,97,74,76,6,CREME)+
        (code||'<g fill="#e0a640">'+p('M95 168V120','none','stroke="#c98f35" stroke-width="4" stroke-linecap="round"')+E(95,110,5,9,'#e0a640')+[124,140,156].map(function(y){return E(83,y,5,9,'#e0a640','transform="rotate(-35 83 '+y+')"')+E(107,y,5,9,'#e0a640','transform="rotate(35 107 '+y+')"')}).join('')+'</g>')},
      {r:1,s:[{d:panier},{d:linge}],a:'<clipPath id="oPan"><path d="'+panier+'"/></clipPath>'+p(panier,'#a0703c')+'<g clip-path="url(#oPan)">'+t+'</g>'+p('M36 250 H154 L153 257 Q152 260 148 260 H42 Q38 260 37 257Z','#8a5a34')+
        '<clipPath id="oLin"><path d="'+linge+'"/></clipPath>'+p(linge,'#fff')+'<g clip-path="url(#oLin)" stroke="#c8372d" opacity=".85">'+[0,1,2,3,4,5,6,7,8].map(function(i){return p('M'+(22+i*18)+' 176V218','none','stroke-width="5" opacity=".55"')}).join('')+p('M12 184H178M12 198H178','none','stroke-width="5" opacity=".55"')+'</g>'}
    ]};
  }
  var L=[null,lanterne,soleil,cerf,pain];
  /* contour blanc autour des silhouettes : b = largeur en mm ; coupe = trait gris à suivre avec les ciseaux */
  function contour(ms,b,coupe){
    function tr(coul,e){return ms.map(function(m){return m.s.map(function(s){return '<path d="'+s.d+'" fill="'+(s.w>4?'none':coul)+'" stroke="'+coul+'" stroke-width="'+((s.w||0)+2*e)+'" stroke-linejoin="round" stroke-linecap="round"/>'}).join('')}).join('')}
    return (coupe?tr('#8d8d8d',b+.35):'')+tr('#fff',b);
  }
  window.PARCOURS_OBJETS={
    contour:contour, objet:function(e,code){return L[e](code)},
    svg:function(e){var o=L[e]();return '<svg viewBox="0 2 190 268" aria-hidden="true">'+contour(o.m,4)+o.m.map(function(m){return m.a}).join('')+'</svg>'}
  };
})();
