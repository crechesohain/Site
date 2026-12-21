/* Parcours des enfants : textes français. Un texte = un futur fichier audio (enfants/voix/fr/<clé>.mp3).
   || = long silence dans la narration (ton de conte : lent, posé).
   «@ange … » = réplique dite par un personnage, avec sa propre voix.
   La version de référence des textes est dans le document « Le parcours des enfants – plan ». */
window.PARCOURS_TEXTES=window.PARCOURS_TEXTES||{};
window.PARCOURS_TEXTES.fr={
  ui:{
    nom:'Bethléem à Ohain', titre:'La visite des enfants',
    bulle:'Coucou ! Touche-moi et vérifie que tu m\'entends.', commencer:'Commencer la visite',
    reprendre:'Reprendre ma visite', scanner:'Scanner la carte', carteA:'La carte à trouver',
    cherche:'Montre la carte à ton téléphone', photo:'Prendre la carte en photo',
    sans:'Continuer sans la carte', simuler:'Aperçu : faire comme si la carte était trouvée',
    sansCamera:'L\'appareil photo ne s\'ouvre pas ici. Tu peux prendre la carte en photo.',
    illisible:'Je ne vois pas bien la carte. Essaie de plus près !',
    trouvee:'Bravo !', pause:'Pause', lire:'Écouter', encore:'Réécouter', suivant:'Suivant', retour:'Retour',
    chercher:'À toi de chercher !', trouve:'Trouvé !', toutTrouve:'Tu as tout trouvé !',
    priere:'Une petite prière', continuer:'Continuer la visite',
    branche:'Ta première branche brille !', suite:'La suite de la visite arrive bientôt : la vie de Jésus, la neige, Naples et la crèche de tous.',
    recommencer:'Recommencer', langue:'Changer de langue', plan:'Plan de l\'église', entree:'Entrée'
  },
  personnages:{empereur:'L\'empereur Auguste',joseph:'Joseph',aubergiste:'L\'aubergiste',ange:'L\'ange'},
  voix:{
    test:'Coucou, c\'est moi, l\'étoile ! Si tu m\'entends bien, touche « Commencer la visite ». Si tu ne m\'entends pas, monte le son du téléphone, puis touche-moi encore.',
    accueil:'Bonjour ! Je suis l\'étoile de Bethléem. Il y a très longtemps, j\'ai guidé les Rois mages jusqu\'à Jésus. Aujourd\'hui, c\'est toi que je guide ! Nous allons voir quatre grandes crèches. Près de chacune, il y a une carte à trouver. Montre-la à ton téléphone, et je te raconterai son histoire. À chaque carte, une de mes branches s\'allume. Ah, et dans une église, on marche doucement et on parle tout bas. On y va ? Suis-moi !',
    bonne:'Oh, tu l\'as trouvée ! Bravo ! Écoute bien.',
    autreEtape:'Jolie carte ! Mais celle-là, c\'est pour un autre moment de la visite. Cherche encore !',
    autreCode:'Hum, ce n\'est pas une de mes cartes. Cherche une carte avec une étoile dorée !',
    aide:'Tu ne trouves pas ? Demande de l\'aide à une grande personne, ou touche le bouton en bas de l\'écran.',
    retour:'Te revoilà ! On continue ?',
    '1-route':'La première crèche est à l\'entrée, à gauche. C\'est un grand village sous un ciel tout bleu. Cherche la carte de la lanterne !',
    '1-1':'Il y a très, très longtemps, dans un pays lointain, un homme et une femme marchaient sur la route. || L\'homme s\'appelait Joseph. Regarde, on le voit de dos, sa lanterne à la main. Et la femme s\'appelait Marie. || Marie attendait un bébé. Mais pas n\'importe quel bébé ! Un ange était venu lui dire : «@ange Ton enfant s\'appellera Jésus. Il sera le Fils de Dieu. » Et Marie avait répondu oui. || Ce soir-là, après des jours et des jours de marche, ils virent enfin briller des lumières. C\'était… Bethléem.',
    '1-2':'Mais pourquoi faire un si long voyage, avec un bébé qui va naître ? || C\'est à cause de l\'empereur Auguste. Il régnait à Rome, et il voulait compter toutes les personnes de son immense empire. «@empereur Que chaque famille aille s\'inscrire dans la ville de ses ancêtres ! » Et la ville de la famille de Joseph, c\'était Bethléem. || Tu vois la table, sur la place, avec les grands rouleaux ? L\'homme assis derrière, c\'est le scribe. Joseph s\'avance, il dit son nom, et le scribe l\'écrit. || L\'empereur croyait tout décider. Mais c\'est ici, à Bethléem, que Dieu avait promis d\'envoyer un Sauveur.',
    '1-3':'La nuit tombait, et Marie était très fatiguée. || Toc, toc, toc. Joseph frappa à la porte de l\'auberge. «@joseph Avez-vous une petite place pour nous ? » || «@aubergiste Non, c\'est complet ! » || Alors Joseph frappa à une autre porte. Et encore à une autre. Mais partout, on leur répondait la même chose : il n\'y avait plus de place. || Même leur petit âne n\'en pouvait plus. Regarde-le : il s\'est couché par terre, avec tous ses sacs sur le dos.',
    '1-4':'Enfin, à l\'écart du village, ils trouvèrent un abri. Ce n\'était pas une belle maison. C\'était une étable, la maison des animaux. || Et cette nuit-là, dans le silence… Jésus est né. || Marie n\'avait pas de berceau. Alors elle l\'enveloppa bien au chaud, et le coucha dans la mangeoire, sur la paille. || Dieu aurait pu choisir un palais. Il a choisi une étable, pour que tout le monde puisse s\'approcher de lui. Même les plus petits. || Même toi.',
    '1-5':'Pas très loin de là, des bergers gardaient leurs moutons dans la nuit. || Soudain, une grande lumière ! Un ange leur dit : «@ange N\'ayez pas peur ! Votre Sauveur est né ! » Et les bergers coururent jusqu\'à l\'étable. Ce furent les tout premiers à voir Jésus. || Et là-bas, dans le sable, tu vois ces voyageurs avec leurs chameaux ? Ce sont les Mages. Ils venaient de très, très loin, avec de l\'or, de l\'encens et de la myrrhe. || Et sais-tu qui leur montrait le chemin, chaque nuit, dans le ciel ? || C\'était moi !',
    '1-chercher':'Lève les yeux de ton écran, et cherche dans la crèche : l\'âne couché, le berger qui lève les bras vers le ciel, et les anges posés sur le toit de l\'étable.',
    '1-priere':'Jésus, à Bethléem, il n\'y avait pas de place pour toi. || Moi, je t\'ouvre la porte de mon cœur. Viens y habiter, et reste avec moi. || Merci d\'être venu tout petit, pour être tout près de nous. || Veille sur ma famille, et sur toutes les personnes qui n\'ont pas de maison. || Amen.'
  },
  etapes:{1:{titre:'La crèche de Bethléem',ou:'À l\'entrée, à gauche',carte:'La lanterne',
    scenes:['Le voyage','Le recensement','Plus de place','La naissance','Les visiteurs'],
    chercher:['L\'âne couché','Le berger aux bras levés','Les anges sur le toit']}}
};
