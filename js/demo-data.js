/* =========================================================
   VOORBEELDGEGEVENS (demo) – Knipkoning Kappers
   ---------------------------------------------------------
   Alles wat later uit een echt boekingssysteem komt
   (bijv. Salonized of Treatwell) staat in dit ene bestand.
   Vervang dit bestand, dan blijft de rest van de site werken.
   ========================================================= */

window.KNIPKONING = {

  // Diensten: prijs in euro's, duur in minuten (briefing §5)
  diensten: [
    { id: "knippen",       naam: "Knippen heren",                     prijs: 20,   duur: 30 },
    { id: "fade",          naam: "Skin fade / fade",                  prijs: 25,   duur: 45 },
    { id: "jongens",       naam: "Jongens tot 12 jaar",               prijs: 15,   duur: 25 },
    { id: "baard",         naam: "Baard trimmen en contouren",        prijs: 12.5, duur: 20 },
    { id: "knippen-baard", naam: "Knippen + baard",                   prijs: 30,   duur: 45 },
    { id: "hot-towel",     naam: "Hot towel scheerbeurt",             prijs: 20,   duur: 30 },
    { id: "wenkbrauwen",   naam: "Wenkbrauwen of harsen (neus/oren)", prijs: 7.5,  duur: 10 },
    { id: "kaal",          naam: "Kaal scheren (hoofd)",              prijs: 15,   duur: 20 }
  ],

  // Extra dienst voorstellen bij het boeken (briefing §8)
  upsell: {
    van: "knippen",
    naar: "knippen-baard",
    tekst: "Baard erbij? Samen €30 in plaats van €32,50."
  },

  // De 3 kappers (namen zijn placeholders)
  kappers: [
    { id: "karim",   naam: "Karim" },
    { id: "youssef", naam: "Youssef" },
    { id: "emre",    naam: "Emre" }
  ],

  // Openingstijden per weekdag (0 = zondag ... 6 = zaterdag), in hele uren
  openingstijden: {
    0: null,
    1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 20]
  },

  // Afwijkende dagen (feestdagen). Datum als "JJJJ-MM-DD".
  // null = gesloten, [open, dicht] = aangepaste tijden.
  afwijkend: {
    "2026-12-24": [9, 17],
    "2026-12-25": null,
    "2026-12-26": null,
    "2026-12-31": [9, 16],
    "2027-01-01": null,
    "2027-04-27": null
  },

  // Meldingen bovenaan de site, alleen zichtbaar tussen 'van' en 'tot'
  meldingen: [
    { van: "2026-12-10", tot: "2027-01-01",
      tekst: "Feestdagen: 24 dec open tot 17:00 · 25 en 26 dec gesloten · 31 dec open tot 16:00 · 1 jan gesloten." },
    { van: "2027-02-27", tot: "2027-03-10",
      tekst: "Suikerfeest komt eraan: boek op tijd! De dagen ervoor zijn we extra lang open." },
    { van: "2027-05-08", tot: "2027-05-17",
      tekst: "Offerfeest komt eraan: boek op tijd!" }
  ],

  // Drukte schatten op basis van dag en uur (demo).
  // 0 = rustig, 1 = normaal, 2 = druk
  schatDrukte: function (datum) {
    var dag = datum.getDay();
    var uur = datum.getHours();
    if (dag === 6) return uur < 11 ? 1 : 2;                 // zaterdag: druk
    if (dag === 5) return uur < 12 ? 0 : (uur < 16 ? 1 : 2); // vrijdagmiddag druk
    if (uur < 12) return 0;                                 // doordeweekse ochtend rustig
    if (uur < 16) return dag === 2 || dag === 3 ? 0 : 1;    // di/wo middag rustig
    return 1;                                               // avond normaal
  },

  // Bij elk drukte-niveau: naam en verwachte wachttijd voor binnenlopers
  drukteNiveaus: [
    { naam: "rustig",  wachten: "±5 min" },
    { naam: "normaal", wachten: "±15 min" },
    { naam: "druk",    wachten: "±30 min" }
  ],

  // Is een tijdslot bij een kapper al bezet? (demo: vast 'toeval' per dag en kapper)
  isBezet: function (datumTekst, kapperId, minuten) {
    var tekst = datumTekst + kapperId + minuten;
    var som = 0;
    for (var i = 0; i < tekst.length; i++) som = (som * 31 + tekst.charCodeAt(i)) % 1000;
    return som % 10 < 4; // ongeveer 40% bezet
  }
};
