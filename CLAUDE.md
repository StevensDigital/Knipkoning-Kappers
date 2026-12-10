# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Afspraken met de gebruiker

### Over mij
- Ik ben beginner. Leg in gewone taal uit wat je doet en waarom.
- Antwoord in het Nederlands.

### Werkwijze
- Maak eerst een plan bij opdrachten met meer dan één bestand en wacht op mijn akkoord.
- Werk in kleine stappen. Maak na elke afgeronde stap een Git-opslagpunt.
- Vraag het als iets onduidelijk is, in plaats van te gokken.

### Techniek
- Gewone HTML, CSS en een beetje JavaScript. Geen frameworks tenzij ik erom vraag.
- Mappen: index.html in de hoofdmap, css/, js/ en images/.
- Bestandsnamen in kleine letters, met koppeltekens, zonder spaties.

### Een pagina is pas af als
- hij goed werkt op een telefoon (vanaf 375 px breed) en op een laptop;
- hij een eigen `<title>`, een meta description en precies één `<h1>` heeft;
- alle afbeeldingen een alt-tekst hebben en kleiner zijn dan 300 KB;
- de tekst minimaal 16px is, met goed contrast;
- er één duidelijke knop is voor de belangrijkste actie.

### Controle
- Controleer na elke wijziging zelf de punten hierboven en meld wat je niet kon controleren.

## Project

Website voor **Knipkoning Kappers**, een verzonnen herenkapper/barbershop in de Schilderswijk, Den Haag (eigenaar Karim). Oefenproject, week 3 van "Claude Code leren in 3 weken", en tegelijk een voorbeeldsite om aan echte ondernemers te laten zien. **Alle inhoudelijke wensen staan in `briefing.md`; lees die eerst.** Statische site in HTML + CSS met een beetje JavaScript: geen framework, geen build-stap, geen package manager, geen tests. Alle inhoud en communicatie met de gebruiker is in het Nederlands.

**Stand van zaken (10-12-2026):** er is nog geen code. Alleen `briefing.md`, `CLAUDE.md` en `.gitignore`. Werk deze sectie bij zodra er pagina's en conventies bijkomen.

- **Git:** de map is een Git-project (branch `main`). Nog **niet** gekoppeld aan GitHub; er komt een eigen, aparte opslagplaats (dus niet de receptensite `Recepten-site`). Maak na elke afgeronde stap een opslagpunt (commit) met een korte Nederlandse beschrijving. Push alleen naar GitHub als de gebruiker erom vraagt. Inloggen gaat via Git Credential Manager in de browser; `gh` is niet geïnstalleerd.
- **Online zetten:** later via Netlify (geen eigen domeinnaam in deze versie).
- De map staat in OneDrive. Geeft Git vreemde fouten over vergrendelde bestanden, laat de gebruiker dan de OneDrive-synchronisatie pauzeren.

## Pagina's (gepland, zie briefing §9)

| Pagina | Bestand |
| --- | --- |
| Home | `index.html` |
| Diensten en prijzen | `diensten.html` |
| Afspraak maken | `afspraak.html` |
| Over Karim | `over-karim.html` |
| Contact | `contact.html` |

Talen: eerst een volledige Nederlandse versie. Engels, Turks en Arabisch (van rechts naar links, `dir="rtl"`) komen later; hoe (aparte pagina's per taal of taalwissel met JavaScript) is nog niet besloten. Vraag dit voordat je eraan begint.

## Vaste keuzes voor deze site

- **Hoofdknop** (afspraak "één duidelijke knop"): op elke pagina is **"Maak een afspraak"** de enige opvallende (gouden) knop. Binnenlopen, bellen, WhatsApp, Instagram en TikTok zijn duidelijk minder opvallend.
- **Stijl:** zwart en antraciet, goud als accent, wit voor tekst; strakke, krachtige koppen; een kroon als subtiel logo-element. Kleuren, fonts en afstanden als CSS-variabelen in `:root` in **één stylesheet** `css/style.css`. Let op contrast: zwarte tekst op goud, geen witte.
- **Geen externe bestanden of insluitingen** (geen Google Fonts, geen ingesloten Google Maps- of Instagram-feed): dat houdt de site snel en zonder cookiebanner. Kaart = eigen afbeelding met een link naar Google Maps.
- **Header en footer worden in elke pagina gekopieerd** (geen includes). Pas bij een wijziging alle pagina's aan.
- **Demo-boeking en drukte-blok:** voorbeeldgegevens staan los in een eigen JavaScript-bestand, zodat ze later makkelijk vervangen kunnen worden door een echt boekingssysteem (bijv. Salonized of Treatwell).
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
