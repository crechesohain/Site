/* Version de relecture du site (relecture.html, page non référencée).
   Ajoute sous chaque fiche une case « Remarques de relecture ». Les remarques sont enregistrées dans Supabase
   (schéma « creches », table relecture_commentaires, via les fonctions relecture_lister / relecture_ajouter),
   protégées par la clé du lien de relecture (?cle=…). Un agent les lit ensuite pour corriger les fiches.
   Ne modifie pas app.js : la case est ajoutée après chaque affichage de fiche. */
(function () {
  var CFG = window.TOUS_CONFIG || {};
  var ETATS = {
    nouveau: 'Reçue, pas encore traitée',
    corrige: 'Corrigée (visible après la prochaine mise en ligne)',
    en_ligne: 'Corrigée et en ligne',
    non_retenu: 'Non retenue',
    question: 'Question en retour'
  };

  /* clé du lien : dans l'adresse (?cle=…), gardée ensuite sur l'appareil */
  var cle = new URLSearchParams(location.search).get('cle');
  try { if (cle) localStorage.setItem('relecture-cle', cle); else cle = localStorage.getItem('relecture-cle'); } catch (e) {}

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lire(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function ecrire(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function rpc(nom, args) {
    return fetch(CFG.url + '/rest/v1/rpc/' + nom, {
      method: 'POST', cache: 'no-store',
      headers: { 'apikey': CFG.cle, 'Content-Type': 'application/json', 'Content-Profile': 'creches', 'Accept-Profile': 'creches' },
      body: JSON.stringify(args)
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (d) {
        if (!r.ok) { var m = (d && d.message) || ''; throw new Error(/cle_invalide/.test(m) ? 'cle' : /trop_rapide/.test(m) ? 'rapide' : 'reseau'); }
        return d;
      });
    });
  }

  function date(t) {
    var d = new Date(t);
    return d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'long' }) + ' à ' + d.toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
  }

  function remarque(c) {
    var h = '<li class="rq rq-' + esc(c.statut) + '"><div class="rq-tete"><b>' + esc(c.auteur) + '</b><span>' + date(c.cree_le) + '</span></div>';
    h += '<p class="rq-texte">' + esc(c.texte) + '</p>';
    h += '<div class="rq-etat">' + esc(ETATS[c.statut] || c.statut) + '</div>';
    if (c.reponse) h += '<p class="rq-reponse"><b>Réponse :</b> ' + esc(c.reponse) + '</p>';
    return h + '</li>';
  }

  function panneau(id) {
    var box = document.createElement('section');
    box.className = 'carte relecture';
    box.dataset.fiche = id;
    if (!cle) {
      box.innerHTML = '<div class="contenu"><h2>Remarques de relecture</h2><p class="rq-alerte">Ce lien de relecture est incomplet. Demandez le lien complet à Raphaël.</p></div>';
      return box;
    }
    box.innerHTML = '<div class="contenu"><h2>Remarques de relecture · ' + esc(id) + '</h2>' +
      '<ul class="rq-liste" aria-live="polite"><li class="rq-vide">Chargement des remarques…</li></ul>' +
      '<form class="rq-form" novalidate>' +
      '<label for="rq-auteur">Votre prénom</label><input id="rq-auteur" name="auteur" maxlength="60" autocomplete="given-name" required value="' + esc(lire('relecture-auteur')) + '">' +
      '<label for="rq-texte">Votre remarque sur cette fiche</label>' +
      '<textarea id="rq-texte" name="texte" rows="5" maxlength="4000" required placeholder="Par exemple : le pays me semble faux, c\'est plutôt le Mexique ; une faute au 2e paragraphe ; il manque le bœuf dans la liste des personnages ; la photo est coupée…"></textarea>' +
      '<p class="rq-aide">Soyez précis : citez la phrase ou le passage concerné et dites ce qu\'il faudrait écrire à la place. Une remarque par sujet, c\'est encore mieux.</p>' +
      '<button type="submit" class="bouton">Envoyer la remarque</button><p class="rq-msg" role="status"></p></form></div>';
    var liste = box.querySelector('.rq-liste'), form = box.querySelector('form'), msg = box.querySelector('.rq-msg');

    function charger() {
      return rpc('relecture_lister', { p_cle: cle, p_fiche: id }).then(function (d) {
        liste.innerHTML = d && d.length ? d.map(remarque).join('') : '<li class="rq-vide">Aucune remarque pour l\'instant sur cette fiche.</li>';
      }, function (e) {
        liste.innerHTML = '<li class="rq-vide">' + (e.message === 'cle' ? 'Ce lien de relecture n\'est plus valable. Demandez le nouveau lien à Raphaël.' : 'Impossible de charger les remarques (connexion ?). Rechargez la page.') + '</li>';
        if (e.message === 'cle') form.hidden = true;
      });
    }
    charger();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var auteur = form.auteur.value.trim(), texte = form.texte.value.trim(), bt = form.querySelector('button');
      if (!auteur) { msg.textContent = 'Indiquez votre prénom.'; form.auteur.focus(); return; }
      if (!texte) { msg.textContent = 'Écrivez votre remarque.'; form.texte.focus(); return; }
      ecrire('relecture-auteur', auteur);
      bt.disabled = true; msg.textContent = 'Envoi…';
      rpc('relecture_ajouter', { p_cle: cle, p_fiche: id, p_auteur: auteur, p_texte: texte }).then(function () {
        form.texte.value = ''; msg.textContent = 'Merci, votre remarque est enregistrée.';
        return charger();
      }, function (er) {
        msg.textContent = er.message === 'cle' ? 'Ce lien de relecture n\'est plus valable.' : er.message === 'rapide' ? 'Trop d\'envois en même temps : réessayez dans une minute.' : 'L\'envoi n\'a pas marché (connexion ?). Votre texte est toujours là : réessayez.';
      }).then(function () { bt.disabled = false; });
    });
    return box;
  }

  /* après chaque affichage d'une fiche (C-XXX), on ajoute la case sous la fiche */
  function ajouter() {
    var vue = document.getElementById('vue'); if (!vue) return;
    var id = location.hash.replace('#', '');
    if (!/^C-\d{3}$/.test(id) || !vue.querySelector('article.carte')) return;
    var deja = vue.querySelector('.relecture');
    if (deja && deja.dataset.fiche === id) return;
    if (deja) deja.remove();
    vue.appendChild(panneau(id));
  }
  document.addEventListener('DOMContentLoaded', function () {
    var vue = document.getElementById('vue');
    if (vue) new MutationObserver(ajouter).observe(vue, { childList: true });
  });

  /* les liens du menu et du bas de page (/#…) restent dans la version de relecture */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="/#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    location.hash = a.getAttribute('href').slice(1);
  });
})();
