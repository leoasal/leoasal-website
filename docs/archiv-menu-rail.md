# Archiv: Menü als Marker-Rail (nicht mehr aktiv)

Ausgelagert aus `../CLAUDE.md` (12.12.2026). Vor Arbeiten an diesem Teil lesen.

> **Archiv: Marker-Rail-Variante** (bis 2026-10-02 live). Vollständig
> erhalten als Branch `menu-option-side-rail` (Stand der Rail) bzw. Tag
> `menu-rail-last-main` (letzter `main`-Commit vor dem Dropdown-Merge, inkl.
> aller damaligen Doku). Zurückwechseln: `git revert -m 1 <Merge-Commit>`
> oder die Dateien aus dem Tag holen (`git checkout menu-rail-last-main --
> index.html <alle Unterseiten> assets/css/style.css assets/js/
> anchor-scroll.js`), `menu.js`-Einbindung entfernen. Der folgende Abschnitt
> bis "Home-Punkt" beschreibt diese **nicht mehr aktive** Variante, bleibt
> aber bewusst stehen, falls Leo wieder wechseln will.

**Header/Nav-Layout, dreistufig responsiv (2026-09-30 komplett umgebaut,**
Vorgänger-Version mit `.lang-switch--mobile`-Doppelkopie und mittig
schwebenden Social-Icons existiert nicht mehr): Leo fand die Hauptnav "zu
voll" (damals 6 Punkte, seither ist "Home" als 7. dazugekommen, s. unten
— und irgendwann noch "Unterricht" als 8., s. "Offene Punkte" weiter unten)
und wollte die Sprachauswahl rechts neben die Social-Icons und die
Hauptnav als linke, beim Scrollen mitwandernde "Marker-Galerie" statt
einer horizontalen Leiste — **die Galerie sitzt inzwischen rechts, nicht
links** (Leo hat das direkt im Anschluss korrigiert: "mache das menü auf
die rechte seite"). Außerdem gibt es jetzt einen **"Home"-Punkt ganz oben**
in jeder Nav-Liste (führt zu `#home`, dem `.hero`-Element auf index.html —
per Klick auf Leo-Wunsch ergänzt: "ganz an den Anfang der Website"),
**7 Punkte gesamt**: Home/Blog/Bio/Dates/Projects/Gear/Contact. Ergebnis —
drei Breakpoints:

- **`<800px` (mobil):** `.site-header .container` ist `display:flex;
  justify-content:space-between` mit genau 2 sichtbaren Kindern —
  `.logo` links, `.header-actions` (wrapt `.site-social` + `.lang-switch`)
  rechts. `.site-nav` und `.side-rail` sind hier `display:none`.
  Haupt-Navigation läuft über die bestehende `.mobile-nav` (fixe
  Bottom-Bar, unverändert, 7 Items durch `.mobile-nav a { flex:1 }`
  automatisch gleich verteilt — kein CSS-Fix nötig beim Hinzufügen eines
  8. Punkts).
- **`800–1099px` (schmales Desktop/Tablet, Fallback-Stufe):** zu schmal,
  damit ein `position:fixed`-Rail neben dem zentrierten 960px-`.container`
  Platz hat, ohne Seiteninhalt zu überlappen (bei ~800px hat der Container
  praktisch keinen Außenabstand). Deshalb hier stattdessen die **alte
  horizontale `.site-nav`-Leiste** als dritter Flex-Punkt zwischen `.logo`
  und `.header-actions` (`.site-header .container` hat in dieser Stufe
  3 sichtbare Kinder statt 2, `space-between` verteilt sie).
- **`≥1100px`:** `.site-nav` versteckt sich, stattdessen erscheint
  `.side-rail` — eine **fixe vertikale Leiste rechts am Viewport-Rand**
  (`position:fixed; right:2rem; top:50%; transform:translateY(-50%)`),
  eigenständiges `<nav>` außerhalb von `.site-header` (nicht Teil des
  Headers, bleibt beim Scrollen stehen). Enthält dieselben Punkte wie
  `.site-nav`/`.mobile-nav`, aber vertikal gestapelt in einer
  `.side-rail-track`-Box mit halbtransparentem weißem Frosted-Glass-
  Hintergrund (`rgba(255,255,255,0.85)` + `backdrop-filter:blur(6px)`,
  **notwendig, nicht kosmetisch** — ohne Hintergrund sind die Labels auf
  dunklen Foto-Hintergründen wie dem Hero-Bild unlesbar, das war der erste
  Entwurf und musste korrigiert werden). Text ist rechtsbündig
  (`.side-rail a { text-align:right }`), die dünne vertikale Linie
  (`.side-rail-line`) und der gleitende Akzent-Balken
  (`.side-rail-indicator`, 3px breit, 1.15rem hoch) sitzen dafür
  **rechts** in der Box (`right:` statt `left:`, gespiegelt seit dem
  Seitenwechsel) — das ist die "Marker-Galerie, die sich beim Scrollen
  weiterbewegt".

**Rail blendet sich aus (nur index.html, 2026-10-02):** `<nav class="side-rail
side-rail--autohide">` ist beim Laden unsichtbar (`opacity:0`, Überblendung
0.9 s, bleibt hit-testbar). `anchor-scroll.js` setzt bei jedem Scroll
`.is-visible` und entfernt es `HIDE_DELAY_MS` (400 ms) nach dem letzten
Scroll-Event; zusätzlich `.is-pointer-active` bei **jeder** Mausbewegung auf
der Seite (Ort des Zeigers egal, kein Radius mehr — Leo-Wunsch), entfernt
`POINTER_IDLE_MS` (1500 ms) nach Stillstand der Maus. `:hover` auf der Rail
und `:focus-within` halten sie per CSS sichtbar. Test per synthetischem
`mousemove` auf `window`; die Timer laufen auch in verborgener Pane.

**Unterseiten (6 Projektseiten, Impressum, Datenschutz) haben gar keine
`.side-rail` mehr** (2026-10-02, Leo: "Kein Menü auf den Unterseiten") — das
`<nav>` ist dort aus dem HTML entfernt. Heißt: ab ≥1100px (`.site-nav`
versteckt, Rail fehlt) gibt es auf Unterseiten keine Hauptnav, nur Logo +
Zurück-Link; 800–1099px zeigt weiter `.site-nav`, <800px `.mobile-nav`.

**Scrollspy + Rail-Balken, kontinuierlich statt sprunghaft (2026-10-02,
auf Leos Wunsch: "beim Runterscrollen bewegt sich der Streifen langsam und
proportional nach unten", "genau auf Höhe des Markers", "Streifen selbst
bewegen als Navigation", "navigiert nicht exakt zum Marker"):**
- **Balken-Position proportional zur Scrollposition:**
  `anchor-scroll.js` berechnet pro Frame (`requestAnimationFrame`-gedrosselt,
  **kein** CSS-`transition` mehr auf dem Balken — die Bewegung kommt direkt
  vom Scrollen) die "Landing-Position" jeder Sektion (`absTop(sec) -
  scroll-margin-top`, geklemmt auf das Seitenende). Zwischen zwei
  Landing-Positionen wird der Balken linear zwischen den Mitten der beiden
  Marker interpoliert (`railCentres()` = Link-Mitte relativ zur Oberkante
  von `.side-rail-track`, per `getBoundingClientRect`). Das aktive Label
  (`aria-current="location"`, auch in `.site-nav`/`.mobile-nav`) ist die
  *nächstgelegene* Sektion (`t >= 0.5 ? i+1 : i`). Verifiziert: bei 0/25/50/
  75/100 % Weg zwischen Bio und Dates steht der Balken exakt bei
  0/0.25/0.5/0.75/1 des Marker-Abstands.
- **Balken exakt auf Marker-Höhe:** `.side-rail-indicator` braucht
  `top: 0` — ohne explizites `top` sitzt ein `position:absolute`-Element an
  seiner statischen Position, also um das `padding-top` der Box (0.85rem)
  zu tief; das war der Grund für "immer etwas unterhalb des Markers".
  Gemessen: Abweichung Balkenmitte ↔ Link-Mitte ≤ 0.2px an allen Markern.
- **Balken ziehbar (nur index.html):** `anchor-scroll.js` setzt
  `.side-rail-track.is-draggable`; Pointer-Events (`pointerdown/move/up`
  mit `setPointerCapture`) auf dem Balken, vergrößerte Trefferfläche per
  `::before`. Beim Ziehen wird die Rail-Y-Position per Umkehrabbildung in
  eine Scrollposition umgerechnet (`window.scrollTo({behavior:"instant"})`);
  der Balken folgt über den normalen Scroll-Handler. Magnetzone ±6px um jede
  Marker-Mitte, damit man beim Zielen exakt bündig landet. Unterseiten
  haben keine Rail.
- **Landung bündig unter dem Header:** `scroll-margin-top` von
  `.home-section`/`.hero` ist jetzt `var(--header-h)` (= `--nav-height + 1px`
  Border = 65px, vorher fest 80px → 15px vom vorherigen Abschnitt lugten
  oben heraus). `anchor-scroll.js` liest den Offset aus dem Header
  (`HEADER_OFFSET = header.offsetHeight`) bzw. aus dem berechneten
  `scroll-margin-top`, **nie mehr hartkodiert** — Header-Höhe nur noch an
  einer Stelle (CSS) ändern. `#contact` hat `min-height: calc(100vh -
  var(--header-h))`, sonst endet die Seite vor der Landung und "Contact"
  kann nicht bündig angefahren werden (leere Fläche unter dem Kontakt-Text
  ist Absicht).
- **Nachjustieren nach Seitenwechsel:** Nach Ankunft über `index.html#...`
  wächst Inhalt oberhalb teils nach (Termine, Lazy-Bilder) und schiebt die
  Sektion nach unten; `settle()` korrigiert 2.5 s lang per `scrollTo`,
  solange der Nutzer nicht selbst scrollt (`userTookOver`).
- **Test-Falle:** Ist die Browser-Pane verborgen (`document.visibilityState
  === "hidden"`), läuft `requestAnimationFrame` nicht — Scrollspy-Tests
  zeigen dann stale Zustände, kein Code-Fehler. Tab vorher mit `tabs_select`
  nach vorn holen.
