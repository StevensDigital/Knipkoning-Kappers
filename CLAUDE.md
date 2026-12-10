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

Kleine statische receptensite ("De Keukentafel") voor het gezin van de gebruiker ("wat gaan we koken?"), in HTML + CSS met een klein beetje JavaScript (`js/print.js`, `js/menu.js`, `js/zoeken.js`): geen framework, geen build-stap, geen package manager, geen tests. Alle inhoud en communicatie met de gebruiker is in het Nederlands.

- Startpagina is `index.html`; openen = dubbelklikken.
- **Git:** de map is een Git-project (branch `main`), gekoppeld aan GitHub: `origin` = https://github.com/StevensDigital/Recepten-site (sinds 4-12-2026). Maak na elke afgeronde stap een opslagpunt (commit) met een korte Nederlandse beschrijving. Push alleen naar GitHub als de gebruiker erom vraagt. Inloggen gaat via Git Credential Manager in de browser; `gh` is niet geïnstalleerd. `.gitignore` slaat Windows-hulpbestanden en `.claude/settings.local.json` over.

## Bekijken / controleren

Er is geen Python of Node op deze machine, dus geen lokale webserver.

- **Browser-pane:** toont een losse `data:`-kopie van de pagina, ook al zegt `tabs_context` `file:///…`. De app laadt de CSS en de foto's er wel bij (via `claude-preview-part://…`), dus je ziet de echte opmaak (gezien op 3-12-2026). **Links naar andere pagina's werken er niet:** relatieve paden zoals `recepten/pannenkoeken.html` hebben in een `data:`-kopie geen map om vanuit te zoeken. Open een andere pagina daarom los, of klik door in een gewone browser (daar werken de links wel). Handig om snel te kijken en menu/zoeken uit te proberen.
- **Headless Edge:** voor schermafbeeldingen op vaste breedtes (laptop en telefoon), naar de scratchpad en daarna bekijken met Read:

```powershell
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$u = 'file:///' + ((Resolve-Path 'recepten\pasta-pesto.html').Path -replace '\\','/' -replace ' ','%20')
& $edge --headless=new --disable-gpu --hide-scrollbars "--user-data-dir=<scratchpad>\edge" "--window-size=1200,1600" "--screenshot=<scratchpad>\shot.png" $u
```

- Spaties in het pad moeten als `%20` in de URL, anders mislukt de screenshot.
- Edge headless heeft een minimale vensterbreedte (~500px); een 375px-screenshot lijkt daardoor afgesneden. Test mobiel op 500px.
- Edge blijft soms hangen nadat de screenshot geschreven is: draai het commando op de achtergrond of stop het proces daarna.

## Structuur en conventies

- **Eén stylesheet** `css/style.css` voor alle pagina's. Kleuren, radius, schaduw en fonts staan als CSS-variabelen in `:root`; gebruik die in plaats van losse waarden. **Geen Google Fonts of andere externe bestanden:** koppen gebruiken een boekletter die al op het toestel staat (`--font-head`: Iowan Old Style / Palatino), tekst het systeemlettertype (`--font-body`). Stijl bewust sober (radius 6px, randjes i.p.v. schaduwen, geen emoji als icoontjes, geen zwevende kaarten); het eigen detail is het geruite tafelkleedrandje boven de footer. Elke `<head>` linkt naar `images/favicon.svg`.
- **Header en footer zijn in elke pagina gekopieerd** (geen includes). Wijzig je navigatie, sitenaam of footer, pas dan alle 5 HTML-bestanden aan. Elke receptpagina zet `aria-current="page"` op zijn eigen nav-link.
- **Menubalk (alle 5 pagina's gelijk):** links een hamburgerknop (`nav.hoofdmenu` > `button.hamburger` + `ul.menu-lijst`), dan het logo, rechts een zoekveld (`form.zoeken` met `#zoekveld`, `name="zoek"`).
  - Menu-indeling: **Hartig** ▸ Pasta (Pasta pesto) / Mexicaans (Taco's al pastor); **Zoet** ▸ Appeltaart, Pannenkoeken. Elke groep is een `li.submenu` met een `button.submenu-knop` en een eigen `<ul>`. **Geen lege groepen:** een groep komt er pas bij als er een recept in staat (bijv. Aziatisch, of "Aardappel, vlees & groente", voluit en niet als "AVG").
  - Uitklappen: op een laptop met de muis erop staan (CSS `:hover` binnen `@media (hover: hover)`); op telefoon/toetsenbord tikken/klikken (`js/menu.js` zet de class `open` en `aria-expanded`). Onder 720px klappen submenu's naar beneden open i.p.v. naar rechts.
  - **Zoeken** (`js/zoeken.js`): filtert op de homepagina live de `.card`s op zichtbare tekst + `data-zoekwoorden` (soort en ingrediënten), zonder accenten en op woordbegin; niets gevonden → `p.geen-resultaten`. Op een receptpagina stuurt het formulier je naar `index.html?zoek=…`.
  - Scripts onderaan de `body`: `index.html` laadt `menu.js` + `zoeken.js`; receptpagina's `print.js` + `menu.js` + `zoeken.js`.
- **Relatieve paden verschillen per niveau:** `index.html` gebruikt `css/…`, `images/…`, `recepten/…`; pagina's in `recepten/` gebruiken `../css/…`, `../images/…`, `../js/…`, `../index.html` en onderling alleen de bestandsnaam.
- **Receptpagina-sjabloon** (`recepten/*.html`): back-link → `.recipe-hero` (foto + `h1` + intro + `.meta` met tijd · personen · moeilijkheid) → `section.recipe-section` met `.recipe-body` (grid: `.ingredients` links, `.steps` met `<ol>` rechts; de stapnummers komen uit een CSS-counter) → `aside.tip`. Groepen ingrediënten krijgen een `<h4>` met elk een eigen `<ul>`. Onderaan `.ingredients` staat `<a class="naar-bereiding" href="#bereiding">Naar de bereiding ↓</a>` (alleen zichtbaar onder 720px) en `.steps` heeft `id="bereiding"` (bij pasta pesto `bereiding-pesto` en `bereiding-pasta`).
- **`.meta`** is gewone tekst met puntjes ertussen (CSS `li + li::before`), zonder emoji: `<li>30 min</li><li>4 personen</li><li>Makkelijk</li>`.
- **Deelrecept:** extra `section.recipe-section.sub-recipe` met eigen `id` vóór het hoofdrecept, zoals de zelfgemaakte pesto in `pasta-pesto.html`. Het hoofdrecept verwijst ernaar met een ankerlink ("zie hierboven"), en de tijd in `.meta` is het totaal van beide.
- **Homepagina:** elk recept heeft een `.card` in `ul.card-grid` (max. 3 naast elkaar) met foto, titel, korte omschrijving, `.meta` met tijd · personen · moeilijkheid (kort, maar gelijk aan de receptpagina; ook titel en omschrijving moeten bij het recept passen) en een `<span class="button">Bekijk recept</span>`. Het land staat niet zichtbaar op de kaart, maar wel in `data-zoekwoorden`. Het is een `span` en geen `button`, omdat de hele kaart al een `<a>` is.
- **Hoofdknop per pagina** (afspraak "één duidelijke knop"): homepagina = "Bekijk recept" per kaart; receptpagina = `<button class="button print-knop">` in `.recipe-hero`, die werkt via `js/print.js` (script onderaan de `body`). De `@media print`-regels in `style.css` verbergen header, footer, back-link en printknop.
- **Foto's** staan in `images/` met dezelfde naam als de receptpagina (`pannenkoeken.jpg`, `pasta-pesto.jpg`, `appeltaart.jpg`). Ze staan als `<img class="photo" … width="880" height="550">` met een beschrijvende Nederlandse `alt`; op de homepagina krijgen alle kaarten behalve de eerste `loading="lazy"`. `.photo` dwingt een 16:10-verhouding af met `object-fit: cover`. Nieuwe foto's eerst bijsnijden tot 16:10 en verkleinen naar 880×550, JPEG-kwaliteit ±70 (rond 90 KB; kan met System.Drawing in PowerShell). Altijd kleiner dan 300 KB.
- **Kleuraccent per pagina:** alle pagina's hebben dezelfde achtergrond (`--bg`). Een class op `<body>` geeft alleen een eigen gekleurde streep onder de menubalk via `--thema`: `thema-home` blauw, `thema-appeltaart` roze, `thema-pesto` groen, `thema-pannenkoeken` beige, `thema-mexico` vlagkleuren groen-wit-rood. Een nieuw recept zonder thema-class krijgt een lichte standaardstreep.
- **Elke pagina** heeft een eigen `<title>` en een `<meta name="description">` van één zin.

## Nieuw recept toevoegen

1. Kopieer een bestaande pagina in `recepten/` (naam in kleine letters met koppeltekens) en vul de inhoud in, ook de `<title>` en meta description.
2. Voeg de link toe op de juiste plek in het hamburgermenu in de header van **alle** pagina's (maak zo nodig een nieuwe groep, bijv. Hartig ▸ Aziatisch). Paden: `recepten/…` op index, alleen de bestandsnaam in `recepten/`.
3. Voeg een `.card` toe op `index.html`, met een `data-zoekwoorden`-attribuut (hartig/zoet, soort keuken, ingrediënten) voor de zoekfunctie.
4. Verklein de foto (zie "Foto's"), zet hem in `images/` en verwijs ernaar op beide plekken.
