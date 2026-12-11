(function () {
  var EN = {
    "Accueil":"Home","Cultes":"Services","Zoom":"Zoom","Temps forts":"Highlights","Donner":"Give",
    "Je m'inscris":"Sign up","Inscription":"Registration","Contact":"Contact",
    "Rejoignez la famille Spirit Embassy France.":"Join the Spirit Embassy France family.",
    "Identité":"Identity","Prénom *":"First name *","Nom *":"Last name *","E-mail *":"Email *",
    "Téléphone *":"Phone *","Date de naissance":"Date of birth","Genre":"Gender","Femme":"Female","Homme":"Male",
    "Adresse":"Address","Adresse *":"Address *","Code postal *":"Postal code *","Ville *":"City *","Pays":"Country",
    "Parcours":"Journey","Avez-vous déjà été baptisé(e) ? *":"Have you already been baptized? *",
    "Non":"No","Oui":"Yes","Souhaitez-vous être baptisé(e) ?":"Would you like to be baptized?",
    "Oui, je souhaite être baptisé(e)":"Yes, I would like to be baptized",
    "Je souhaite en savoir plus":"I would like to know more","Pas pour le moment":"Not for now",
    "En quelle année avez-vous été baptisé(e) ?":"In what year were you baptized?",
    "Souhaitez-vous être rebaptisé(e) ?":"Would you like to be rebaptized?",
    "Servir l'église":"Serve the church",
    "Souhaitez-vous servir dans l'église ? *":"Would you like to serve in the church? *",
    "Oui, je souhaite servir":"Yes, I would like to serve",
    "Dans quel domaine souhaitez-vous servir ?":"In which area would you like to serve?",
    "Jours de disponibilité en semaine":"Weekday availability",
    "Lundi":"Monday","Mardi":"Tuesday","Mercredi":"Wednesday","Jeudi":"Thursday","Vendredi":"Friday",
    "Samedi":"Saturday","Dimanche":"Sunday","Consentement":"Consent",
    "Envoyer mon inscription":"Submit my registration","Merci !":"Thank you!",
    "Votre inscription est bien enregistrée.":"Your registration has been saved.",
    "Retour à l'accueil":"Back to home","Inscrire une autre personne":"Register another person",
    "Mentions légales":"Legal notice","Confidentialité":"Privacy","Espace responsables":"Leaders area",
    "Bienvenue dans notre famille. Venez adorer, grandir et servir avec nous à Sarcelles et en ligne.":
      "Welcome to our family. Come worship, grow and serve with us in Sarcelles and online.",
    "Nos cultes":"Our services","Devenez membre":"Become a member",
    "Inscrivez-vous pour rejoindre la famille Spirit Embassy France.":"Sign up to join the Spirit Embassy France family.",
    "Une famille":"A family","Le baptême":"Baptism","Les cultes":"Services",
    "Des cellules de maison et des groupes de prière pour grandir ensemble, près de chez vous.":"House cells and prayer groups to grow together, close to home.",
    "Faites le pas de la foi et accompagnez-vous d'un parcours vers le baptême.":"Take the step of faith and follow a path towards baptism.",
    "Des cultes chaque semaine, sur place à Sarcelles et en ligne sur Zoom.":"Weekly services, in person in Sarcelles and online on Zoom.",
    "Rejoindre sur Zoom":"Join on Zoom",
    "Offrandes et semences":"Offerings and seeds","Dîme":"Tithe","Social":"Charity",
    "Devenir partenaire":"Become a partner",
    "Merci de soutenir l'œuvre de Dieu à Spirit Embassy France.":"Thank you for supporting God's work at Spirit Embassy France.",
    "Revivez les moments marquants de notre église.":"Relive the highlights of our church.",
    "Prochains événements":"Upcoming events",
    "Aucun événement programmé pour le moment.":"No event scheduled for now.",
    "Nous contacter":"Contact us","Nous trouver":"Find us",
    "Ouvrir dans Plans (iPhone)":"Open in Apple Maps","Ouvrir dans Google Maps":"Open in Google Maps",
    "Calendrier (iPhone / Apple)":"Calendar (iPhone / Apple)","Google Agenda":"Google Calendar",
    "Écrire un e-mail":"Send an email","Passer au contenu":"Skip to content"
  };

  var lang = localStorage.getItem("lang") === "en" ? "en" : "fr";
  window.SE_LANG = lang;
  document.documentElement.lang = lang;

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function translate() {
    if (lang !== "en") return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode.nodeName;
        return (p === "SCRIPT" || p === "STYLE" || !n.nodeValue.trim())
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var k = norm(t.nodeValue);
      if (Object.prototype.hasOwnProperty.call(EN, k)) {
        var lead = t.nodeValue.match(/^\s*/)[0];
        var trail = t.nodeValue.match(/\s*$/)[0];
        t.nodeValue = lead + EN[k] + trail;
      }
    });
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(function (el) {
      ["placeholder", "title", "aria-label"].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && Object.prototype.hasOwnProperty.call(EN, norm(v))) el.setAttribute(a, EN[norm(v)]);
      });
    });
  }

  function init() {
    var main = document.querySelector("main");
    if (main && !main.id) main.id = "contenu-principal";

    if (!document.querySelector(".skip")) {
      var skip = document.createElement("a");
      skip.className = "skip";
      skip.href = "#" + (main ? main.id : "");
      skip.textContent = "Passer au contenu";
      document.body.insertBefore(skip, document.body.firstChild);
    }

    var logo = document.querySelector("header .logo");
    if (logo && !logo.querySelector(".logo-img")) {
      var s = document.createElement("span");
      s.className = "logo-img";
      s.setAttribute("role", "img");
      s.setAttribute("aria-label", "Logo Spirit Embassy");
      logo.insertBefore(s, logo.firstChild);
    }

    var liens = document.querySelector("header .liens");
    if (liens) {
      if (!liens.querySelector('a[href="contact.html"]')) {
        var c = document.createElement("a");
        c.href = "contact.html";
        c.textContent = "Contact";
        liens.appendChild(c);
      }
      if (!liens.querySelector(".langue")) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "langue";
        b.textContent = lang === "fr" ? "EN" : "FR";
        b.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
        b.onclick = function () {
          localStorage.setItem("lang", lang === "fr" ? "en" : "fr");
          location.reload();
        };
        liens.appendChild(b);
      }
    }

    var foot = document.querySelector("footer");
    if (foot && !foot.querySelector(".legal")) {
      var p = document.createElement("p");
      p.className = "legal";
      p.innerHTML = '<a href="mentions.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="contact.html">Contact</a>';
      foot.appendChild(p);
    }

    translate();
    setTimeout(translate, 400);
    setTimeout(translate, 1500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
  // Mesure d'audience GoatCounter, sans cookie
  if (!document.querySelector('script[data-goatcounter]')) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "//gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://se-france.goatcounter.com/count");
    document.head.appendChild(gc);
  }