# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Afspraken met de gebruiker

Mijn algemene afspraken (beginner, Nederlands, eerst een plan, werkwijze, techniek en "Een pagina is pas af als") staan in mijn persoonlijke CLAUDE.md (`C:\Users\svn\.claude\CLAUDE.md`) en gelden ook hier.

## Project

Website voor **Knipkoning Kappers**, een verzonnen herenkapper/barbershop in de Schilderswijk, Den Haag (eigenaar Karim). Oefenproject, week 3 van "Claude Code leren in 3 weken", en tegelijk een voorbeeldsite om aan echte ondernemers te laten zien. **Alle inhoudelijke wensen staan in `briefing.md`; lees die eerst.** Statische site in HTML + CSS met een beetje JavaScript: geen framework, geen build-stap, geen package manager, geen tests. Alle inhoud en communicatie met de gebruiker is in het Nederlands.

**Stand van zaken (17-12-2026):** de volledige Nederlandse versie staat (6 pagina's in de hoofdmap). Engels, Turks en Arabisch zijn nog niet gemaakt: in de taalkeuze staan EN/TR/AR uitgeschakeld met "binnenkort", en `hreflang`-labels ontbreken nog (toevoegen zodra de vertaalde pagina's er zijn). Werk deze sectie bij zodra er pagina's en conventies bijkomen.

**Opbouw en conventies:**
- `css/style.css`: kleuren, fonts en afstanden als variabelen in `:root` (zwart `#0d0d0d`, antraciet `#1c1c1e`/`#2a2a2d`, goud `#d4a937`). Koppen in Impact (systeemfont), tekst in system-ui, minimaal 16px. Mobiel eerst; breakpoints 40rem en 60rem (vanaf 60rem: menu in de header en geen vaste balk onderaan).
- Knoppen: `.knop--hoofd` (goud, zwarte tekst) alleen voor "Maak een afspraak"; al het andere is `.knop--rustig`.
- `js/demo-data.js`: alle voorbeeldgegevens (diensten, prijzen, duur, kappers Karim/Youssef/Emre, openingstijden, afwijkende feestdagen, meldingen voor feestdagen/Suikerfeest/Offerfeest, drukte-schatting, bezette tijden). Dit bestand later vervangen door een echt boekingssysteem. Meldingen en feestdagen per jaar hier bijwerken.
- `js/main.js`: mobiel menu, drukte-regel en drukte-blok (`data-drukte-regel`, `data-drukte-blok`), melding (`data-melding`), vandaag markeren in openingstijden (`data-dag`) en het boekingsvoorbeeld op `afspraak.html`.
- Gedeelde blokken op elke pagina (in deze volgorde): demo-label, header met menu en taalkeuze, drukte-regel, melding, `<main id="inhoud">`, footer, vaste mobiele balk (Afspraak · Bellen · WhatsApp), daarna de twee scripts.
- `images/`: placeholder-afbeeldingen als kleine SVG's (fades, team, hero, kaart, Instagram-tegels, favicon). Echte foto's later als verkleinde `.jpg`/`.webp` < 300 KB.
- schema.org `HairSalon` en `FAQPage` staan alleen op `index.html`; bewust geen reviews.
- Placeholders: Voorbeeldstraat 1, 2525 XX Den Haag; tel 070 123 45 67 (`+31701234567`); WhatsApp 06 12 34 56 78 (`wa.me/31612345678`); KvK 00000000.

- **Git:** de map is een Git-project (branch `main`), gekoppeld aan een eigen GitHub-opslagplaats: `origin` = https://github.com/StevensDigital/Knipkoning-Kappers (sinds 10-12-2026). Dit is een andere opslagplaats dan de receptensite. Maak na elke afgeronde stap een opslagpunt (commit) met een korte Nederlandse beschrijving. Push alleen naar GitHub als de gebruiker erom vraagt. Inloggen gaat via Git Credential Manager in de browser; `gh` is niet geïnstalleerd.
- **Online zetten:** later via Netlify (geen eigen domeinnaam in deze versie).
- De map staat in OneDrive. Geeft Git vreemde fouten over vergrendelde bestanden, laat de gebruiker dan de OneDrive-synchronisatie pauzeren.

## Pagina's (gepland, zie briefing §10)

| Pagina | Bestand |
| --- | --- |
| Home | `index.html` |
| Diensten en prijzen (met producten en stijlgalerij "Kies je fade") | `diensten.html` |
| Afspraak maken | `afspraak.html` |
| Over Karim (met team van 3 kappers) | `over-karim.html` |
| Contact | `contact.html` |
| Privacyverklaring (alleen gelinkt vanuit de footer) | `privacyverklaring.html` |

**Talen (besloten 10-12-2026):** aparte pagina's per taal. Nederlands staat in de hoofdmap; Engels, Turks en Arabisch krijgen elk een eigen map (`en/`, `tr/`, `ar/`) met dezelfde 6 bestandsnamen. Alle versies krijgen `hreflang`-labels in de `<head>`, en de taalkeuze linkt naar dezelfde pagina in de andere taal. Arabisch krijgt `lang="ar" dir="rtl"` en de opmaak spiegelt mee (gebruik in CSS `margin-inline`/`padding-inline` i.p.v. links/rechts). Pagina's in een taalmap gebruiken `../css/…`, `../js/…` en `../images/…`. Volgorde: eerst de volledige Nederlandse versie, daarna pas de andere talen.

## Vaste keuzes voor deze site

- **Hoofdknop** (afspraak "één duidelijke knop"): op elke pagina is **"Maak een afspraak"** de enige opvallende (gouden) knop. Binnenlopen, bellen, WhatsApp, Instagram en TikTok zijn duidelijk minder opvallend.
- **Stijl:** zwart en antraciet, goud als accent, wit voor tekst; strakke, krachtige koppen; een kroon als subtiel logo-element. Kleuren, fonts en afstanden als CSS-variabelen in `:root` in **één stylesheet** `css/style.css`. Let op contrast: zwarte tekst op goud, geen witte.
- **Geen externe bestanden of insluitingen** (geen Google Fonts, geen ingesloten Google Maps- of Instagram-feed): dat houdt de site snel en zonder cookiebanner. Kaart = eigen afbeelding met een link naar Google Maps.
- **Header en footer worden in elke pagina gekopieerd** (geen includes). Pas bij een wijziging alle pagina's aan: 6 per taal, dus straks 24 bestanden.
- **Demo-boeking en drukte-blok:** voorbeeldgegevens staan los in een eigen JavaScript-bestand, zodat ze later makkelijk vervangen kunnen worden door een echt boekingssysteem (bijv. Salonized of Treatwell). Bij het boeken kiest de klant een dienst, een kapper (een van de 3, of "maakt niet uit"), een dag en een vrije tijd; de tijdsduur per dienst staat in briefing §5.
- **Placeholders:** adres, telefoonnummer, foto's en social-accounts (`@knipkoning.denhaag`) zijn nep. Laat duidelijk zien dat het een demo is en presenteer voorbeeldreviews niet als echte reviews (ook niet in schema.org).
- **Vindbaarheid:** elke pagina krijgt een eigen `<title>` en meta description met "Schilderswijk" en "Den Haag"; schema.org `HairSalon` met naam, openingstijden en prijzen; een korte FAQ (zie briefing §12).
- **Foto's:** placeholders tot er echte zijn. Altijd met een beschrijvende Nederlandse `alt`, verkleind en kleiner dan 300 KB.

## Bekijken / controleren

Er is geen Python of Node op deze machine, dus geen lokale webserver. Openen = dubbelklikken op `index.html`.

- **Browser-pane:** toont een losse `data:`-kopie van de pagina. CSS en foto's laden wel mee, maar **links naar andere pagina's werken er niet**. Open een andere pagina daarom los, of klik door in een gewone browser.
- **Headless Edge:** voor schermafbeeldingen op vaste breedtes (laptop en telefoon), naar de scratchpad en daarna bekijken met Read:

```powershell
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$u = 'file:///' + ((Resolve-Path 'index.html').Path -replace '\\','/' -replace ' ','%20')
& $edge --headless=new --disable-gpu --hide-scrollbars "--user-data-dir=<scratchpad>\edge" "--window-size=1200,1600" "--screenshot=<scratchpad>\shot.png" $u
```

- Spaties in het pad moeten als `%20` in de URL, anders mislukt de screenshot.
- Edge headless heeft een minimale vensterbreedte (~500px); een 375px-screenshot lijkt daardoor afgesneden. Test mobiel op 500px.
- Edge blijft soms hangen nadat de screenshot geschreven is: draai het commando op de achtergrond of stop het proces daarna.
