/* =========================================================
   Knipkoning Kappers – gedrag van de site
   Gebruikt de voorbeeldgegevens uit js/demo-data.js
   ========================================================= */
(function () {
  "use strict";

  var data = window.KNIPKONING;
  var nu = new Date();
  var DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  var MAANDEN = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

  /* ---------- Hulpjes ---------- */
  function alle(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function twee(n) { return (n < 10 ? "0" : "") + n; }
  function datumTekst(d) { return d.getFullYear() + "-" + twee(d.getMonth() + 1) + "-" + twee(d.getDate()); }
  function tijdTekst(minuten) { return Math.floor(minuten / 60) + ":" + twee(minuten % 60); }
  function euro(bedrag) { return "€" + (bedrag % 1 === 0 ? bedrag : bedrag.toFixed(2).replace(".", ",")); }

  // Openingstijden voor een datum: [open, dicht] of null (gesloten)
  function tijdenVoor(d) {
    var sleutel = datumTekst(d);
    if (data.afwijkend.hasOwnProperty(sleutel)) return data.afwijkend[sleutel];
    return data.openingstijden[d.getDay()];
  }

  /* ---------- Mobiel menu ---------- */
  var menuKnop = document.querySelector(".menu-knop");
  var nav = document.getElementById("hoofdmenu");
  if (menuKnop && nav) {
    menuKnop.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuKnop.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Jaartal in de footer ---------- */
  alle("[data-jaar]").forEach(function (el) { el.textContent = nu.getFullYear(); });

  /* ---------- Feestdag-melding ---------- */
  var vandaag = datumTekst(nu);
  var melding = data.meldingen.filter(function (m) { return vandaag >= m.van && vandaag <= m.tot; })[0];
  alle("[data-melding]").forEach(function (el) {
    if (melding) { el.textContent = melding.tekst; el.hidden = false; }
  });

  /* ---------- Drukte ---------- */
  var tijden = tijdenVoor(nu);
  var isOpen = tijden && nu.getHours() >= tijden[0] && nu.getHours() < tijden[1];
  var niveau = isOpen ? data.schatDrukte(nu) : -1;
  var info = niveau >= 0 ? data.drukteNiveaus[niveau] : null;
  var stipKlasse = "stip stip--" + (info ? info.naam : "dicht");

  // Wanneer gaan we weer open?
  function volgendeOpening() {
    var d = new Date(nu);
    for (var i = 0; i < 8; i++) {
      var t = tijdenVoor(d);
      if (t && (i > 0 || nu.getHours() < t[0])) {
        var wanneer = i === 0 ? "vandaag" : (i === 1 ? "morgen" : DAGEN[d.getDay()]);
        return wanneer + " om " + t[0] + ":00";
      }
      d.setDate(d.getDate() + 1);
    }
    return "binnenkort";
  }

  // Korte regel onder de header
  alle("[data-drukte-regel]").forEach(function (el) {
    el.innerHTML = info
      ? '<span class="' + stipKlasse + '"></span> Nu: <strong>' + info.naam + "</strong> · " + info.wachten + " wachten"
      : '<span class="' + stipKlasse + '"></span> Nu gesloten · open ' + volgendeOpening();
  });

  // Groot blok "Nu bij Knipkoning"
  alle("[data-drukte-blok]").forEach(function (el) {
    var status = el.querySelector("[data-status]");
    var uitleg = el.querySelector("[data-uitleg]");
    var uitnodiging = el.querySelector("[data-uitnodiging]");
    if (info) {
      el.classList.add("drukte-blok--" + info.naam);
      status.innerHTML = '<span class="' + stipKlasse + '"></span> ' + info.naam;
      uitleg.textContent = "Verwachte wachttijd als je binnenloopt: " + info.wachten + ". Open tot " + tijden[1] + ":00.";
      if (info.naam === "rustig") uitnodiging.hidden = false;
    } else {
      status.innerHTML = '<span class="' + stipKlasse + '"></span> gesloten';
      uitleg.textContent = "We zijn weer open " + volgendeOpening() + ". Plan alvast online je afspraak.";
    }
  });

  /* ---------- Openingstijden: vandaag markeren ---------- */
  alle("[data-dag]").forEach(function (rij) {
    if (Number(rij.getAttribute("data-dag")) === nu.getDay()) rij.classList.add("vandaag");
  });

  /* =========================================================
     Boekingsvoorbeeld (alleen op afspraak.html)
     ========================================================= */
  var formulier = document.getElementById("boeking");
  if (!formulier) return;

  var keuze = { dienst: null, kapper: "maakt-niet-uit", dag: null, tijd: null };
  var lijstDiensten = document.getElementById("keuze-dienst");
  var lijstKappers = document.getElementById("keuze-kapper");
  var lijstDagen = document.getElementById("keuze-dag");
  var lijstTijden = document.getElementById("keuze-tijd");
  var upsell = document.getElementById("upsell");
  var samenvatting = document.getElementById("samenvatting");
  var bevestig = document.getElementById("bevestig");
  var bevestiging = document.getElementById("bevestiging");

  function dienstMet(id) { return data.diensten.filter(function (d) { return d.id === id; })[0]; }

  // Maakt één keuze-rondje (radio) met label
  function maakKeuze(groep, waarde, html, aangevinkt, uit) {
    var id = groep + "-" + waarde;
    var div = document.createElement("div");
    div.className = "keuze";
    div.innerHTML = '<input type="radio" name="' + groep + '" id="' + id + '" value="' + waarde + '"' +
      (aangevinkt ? " checked" : "") + (uit ? " disabled" : "") + '><label for="' + id + '">' + html + "</label>";
    return div;
  }

  // Stap 1: diensten
  data.diensten.forEach(function (d) {
    lijstDiensten.appendChild(maakKeuze("dienst", d.id,
      "<span>" + d.naam + "<br><small>" + d.duur + " min</small></span><strong class=\"goud\">" + euro(d.prijs) + "</strong>"));
  });

  // Stap 2: kappers
  lijstKappers.appendChild(maakKeuze("kapper", "maakt-niet-uit", "<span>Maakt niet uit<br><small>snelst geholpen</small></span>", true));
  data.kappers.forEach(function (k) {
    lijstKappers.appendChild(maakKeuze("kapper", k.id, "<span>" + k.naam + "</span>"));
  });

  // Stap 3: de komende 6 dagen dat we open zijn
  var dagen = [];
  var d = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
  while (dagen.length < 6) {
    var t = tijdenVoor(d);
    var vandaagTeLaat = dagen.length === 0 && datumTekst(d) === vandaag && t && nu.getHours() >= t[1] - 1;
    if (t && !vandaagTeLaat) dagen.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }

  function tekenDagen() {
    lijstDagen.innerHTML = "";
    dagen.forEach(function (dag) {
      var sleutel = datumTekst(dag);
      var naam = sleutel === vandaag ? "Vandaag" : DAGEN[dag.getDay()].slice(0, 2);
      lijstDagen.appendChild(maakKeuze("dag", sleutel,
        "<strong>" + naam.charAt(0).toUpperCase() + naam.slice(1) + "</strong><small>" + dag.getDate() + " " + MAANDEN[dag.getMonth()] + "</small>",
        keuze.dag === sleutel));
    });
  }

  // Is een kapper vrij vanaf 'start' (minuten) voor 'duur' minuten?
  function kapperVrij(dagSleutel, kapperId, start, duur) {
    for (var m = start - (start % 15); m < start + duur; m += 15) {
      if (data.isBezet(dagSleutel, kapperId, m)) return false;
    }
    return true;
  }

  // Welke kapper is vrij? (bij "maakt niet uit" de eerste die vrij is)
  function vrijeKapper(dagSleutel, start, duur) {
    var kandidaten = keuze.kapper === "maakt-niet-uit" ? data.kappers : data.kappers.filter(function (k) { return k.id === keuze.kapper; });
    for (var i = 0; i < kandidaten.length; i++) {
      if (kapperVrij(dagSleutel, kandidaten[i].id, start, duur)) return kandidaten[i];
    }
    return null;
  }

  // Stap 4: vrije tijden
  function tekenTijden() {
    lijstTijden.innerHTML = "";
    if (!keuze.dienst || !keuze.dag) {
      lijstTijden.innerHTML = '<p class="leeg">Kies eerst een dienst en een dag.</p>';
      return;
    }
    var dienst = dienstMet(keuze.dienst);
    var dag = dagen.filter(function (x) { return datumTekst(x) === keuze.dag; })[0];
    var t = tijdenVoor(dag);
    var vroegst = t[0] * 60;
    if (keuze.dag === vandaag) {
      var nuMin = nu.getHours() * 60 + nu.getMinutes() + 30; // minstens een half uur vooruit
      vroegst = Math.max(vroegst, Math.ceil(nuMin / 15) * 15);
    }
    var aantal = 0;
    for (var m = vroegst; m + dienst.duur <= t[1] * 60; m += 15) {
      var vrij = vrijeKapper(keuze.dag, m, dienst.duur);
      lijstTijden.appendChild(maakKeuze("tijd", String(m), tijdTekst(m), keuze.tijd === String(m), !vrij));
      if (vrij) aantal++;
    }
    if (aantal === 0) lijstTijden.innerHTML = '<p class="leeg">Geen vrije tijden meer op deze dag. Kies een andere dag.</p>';
  }

  function tekenSamenvatting() {
    bevestiging.hidden = true;
    if (!keuze.dienst || !keuze.dag || !keuze.tijd) {
      samenvatting.innerHTML = '<p class="leeg">Nog niet compleet: kies een dienst, een dag en een tijd.</p>';
      bevestig.disabled = true;
      return;
    }
    var dienst = dienstMet(keuze.dienst);
    var dag = dagen.filter(function (x) { return datumTekst(x) === keuze.dag; })[0];
    var start = Number(keuze.tijd);
    var kapper = vrijeKapper(keuze.dag, start, dienst.duur);
    samenvatting.innerHTML =
      "<dl>" +
      "<dt>Dienst</dt><dd>" + dienst.naam + "</dd>" +
      "<dt>Kapper</dt><dd>" + (kapper ? kapper.naam : "-") + (keuze.kapper === "maakt-niet-uit" ? " (maakt niet uit)" : "") + "</dd>" +
      "<dt>Wanneer</dt><dd>" + DAGEN[dag.getDay()] + " " + dag.getDate() + " " + MAANDEN[dag.getMonth()] + ", " + tijdTekst(start) + " – " + tijdTekst(start + dienst.duur) + "</dd>" +
      "<dt>Prijs</dt><dd>" + euro(dienst.prijs) + " (betalen in de zaak)</dd>" +
      "</dl>";
    bevestig.disabled = false;
  }

  function alles() {
    upsell.hidden = keuze.dienst !== data.upsell.van;
    tekenTijden();
    tekenSamenvatting();
  }

  formulier.addEventListener("change", function (e) {
    var naam = e.target.name;
    if (!naam) return;
    keuze[naam] = e.target.value;
    if (naam !== "tijd") keuze.tijd = null; // andere keuze = tijd opnieuw kiezen
    alles();
  });

  // Upsell: "Baard erbij?"
  document.getElementById("upsell-tekst").textContent = data.upsell.tekst;
  upsell.querySelector("button").addEventListener("click", function () {
    var radio = document.getElementById("dienst-" + data.upsell.naar);
    radio.checked = true;
    keuze.dienst = data.upsell.naar;
    keuze.tijd = null;
    alles();
    radio.focus();
  });

  // Demo: er wordt niets verstuurd
  formulier.addEventListener("submit", function (e) {
    e.preventDefault();
    bevestiging.hidden = false;
    bevestiging.focus();
  });

  keuze.dag = dagen.length ? datumTekst(dagen[0]) : null;
  tekenDagen();
  alles();
})();
