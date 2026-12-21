/* Le guide du viseur : repère les trois gros carrés d'un QR code dans l'image de la caméra, même quand le code n'est pas encore lisible,
   pour dire « approche-toi », « recule »… Rien n'est enregistré ni envoyé : tout se passe dans le téléphone. */
(function(){
  'use strict';
  /* g : niveaux de gris, w x h. Renvoie {n: carrés trouvés, m: taille d'un petit carreau en pixels, bord: un carré touche presque le bord, clair: 0-255} */
  function repere(g,w,h){
    var S=new Uint32Array((w+1)*(h+1)),x,y,t=0,r=Math.round(w/10),D=new Uint8Array(w*h);
    for(y=0;y<h;y++){var l=0;for(x=0;x<w;x++){l+=g[y*w+x];S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+l}t+=l}
    for(y=0;y<h;y++)for(x=0;x<w;x++){
      var a=Math.max(0,x-r),b=Math.min(w,x+r+1),c=Math.max(0,y-r),d=Math.min(h,y+r+1);
      D[y*w+x]=g[y*w+x]*(b-a)*(d-c)<(S[d*(w+1)+b]-S[c*(w+1)+b]-S[d*(w+1)+a]+S[c*(w+1)+a])*.88?1:0;
    }
    function bon(q){var s=q[0]+q[1]+q[2]+q[3]+q[4],m=s/7,e=Math.max(1,m*.55);return m>=1.1&&Math.abs(q[0]-m)<=e&&Math.abs(q[1]-m)<=e&&Math.abs(q[2]-3*m)<=e*2&&Math.abs(q[3]-m)<=e&&Math.abs(q[4]-m)<=e?m:0}
    function debout(x,y,m){ /* le même motif 1-1-3-1-1 doit se lire aussi de haut en bas */
      var q=[0,0,0,0,0],i=y,max=m*5;
      while(i>=0&&D[i*w+x]&&q[2]<max){q[2]++;i--} while(i>=0&&!D[i*w+x]&&q[1]<max){q[1]++;i--} while(i>=0&&D[i*w+x]&&q[0]<max){q[0]++;i--}
      i=y+1; while(i<h&&D[i*w+x]&&q[2]<max*2){q[2]++;i++} while(i<h&&!D[i*w+x]&&q[3]<max){q[3]++;i++} while(i<h&&D[i*w+x]&&q[4]<max){q[4]++;i++}
      var v=bon(q); return v&&v<m*1.7&&m<v*1.7?v:0;
    }
    var P=[];
    for(y=1;y<h;y+=2){
      var q=[0,0,0,0,0],k=0; /* dernières longueurs, k = nombre de changements */
      for(x=0;x<=w;x++){
        var v=x<w?D[y*w+x]:2;
        if(x&&v!==D[y*w+x-1]){
          if(D[y*w+x-1]&&k>=4){var m=bon(q);if(m){var cx=Math.round(x-q[4]-q[3]-q[2]/2),mv=debout(cx,y,m);
            if(mv){m=(m+mv)/2;var f=P.filter(function(p){return Math.abs(p.x-cx)<3*m&&Math.abs(p.y-y)<4*m})[0];if(f){f.n++;f.x+=(cx-f.x)/f.n;f.y+=(y-f.y)/f.n;f.m+=(m-f.m)/f.n}else P.push({x:cx,y:y,m:m,n:1})}}}
          q.shift();q.push(0);k++;
        }
        if(x<w) q[4]++;
      }
    }
    P=P.sort(function(a,b){return b.n-a.n}).slice(0,3); if(P.length) P=P.filter(function(p){return p.m>P[0].m*.6&&p.m<P[0].m*1.7});
    var M=P.reduce(function(s,p){return s+p.m},0)/(P.length||1);
    /* les vrais carrés d'un QR code sont écartés de 22 carreaux (ou 31 en diagonale) : écarte les faux dans le décor */
    var ec=[]; P.forEach(function(p,a){P.slice(a+1).forEach(function(q){ec.push(Math.sqrt((p.x-q.x)*(p.x-q.x)+(p.y-q.y)*(p.y-q.y))/M)})});
    var sem=ec.length>0&&ec.every(function(v){return v>14&&v<42});
    /* trop près : l'image n'est plus faite que de grands aplats très sombres et très clairs, sans presque rien entre les deux */
    var H=new Uint32Array(256),i,c1=0,lo=0,hi=255,no=0,bl=0; for(i=0;i<g.length;i++) H[g[i]]++;
    for(i=0;i<256;i++){c1+=H[i];if(c1<g.length*.05)lo=i;if(c1<g.length*.95)hi=i}
    var e=(hi-lo)*.3; for(i=0;i<256;i++){if(i<lo+e)no+=H[i];else if(i>hi-e)bl+=H[i]}
    no/=g.length;bl/=g.length;
    return {semblables:sem,n:P.length,plein:hi-lo>70&&no>.27&&bl>.27&&no+bl>.86,m:M,bord:P.some(function(p){return p.x<5*M||p.y<5*M||p.x>w-5*M||p.y>h-5*M}),clair:t/(w*h),p:P};
  }
  /* consigne : 'sombre' | 'pres' | 'recule' | 'centre' | 'stable' | 'vise' ; un QR code de la visite fait 29 carreaux de côté */
  function consigne(r,w){
    if(r.clair<38) return 'sombre';
    if(!r.n) return r.plein?'recule':'vise';
    var part=r.m*29/w;
    if(part>.92||r.n<3&&part>.62) return 'recule';
    if(part<.24) return r.n>1&&r.semblables?'pres':'vise';
    if(r.n<3) return r.n>1&&r.semblables?'centre':'vise';
    return r.semblables?'stable':'vise';
  }
  window.PARCOURS_VISEUR={repere:repere,consigne:consigne};
})();
