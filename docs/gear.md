# Gear-Sektion

Ausgelagert aus `../CLAUDE.md` (12.12.2026). Vor Arbeiten an diesem Teil lesen.

**Gear-Sektion (`#gear` in index.html, neu 2026-09-30):** Leo wollte eine
Sektion für Marken/Ausrüstung, mit der er kooperiert (erster Eintrag:
Vision Ears, In-Ear-Monitore) — als eigener Punkt im One-Pager, genau wie
Blog/Bio/Dates/Projects/Contact (s. Architektur-Hinweis ganz oben in
diesem Abschnitt), **Position 6 von 8 (Home/Blog/Bio/Dates/Projects/Gear/Lessons/Contact); seit 2026-11-05 steht Lessons zwischen Gear und Contact** (2026-09-30
per Rückfrage zunächst ans Ende gesetzt, dann von Leo explizit vor
Contact korrigiert: "gear soll als 5. punkt, vor kontakt, sein"). **Erster
Entwurf war außerdem eine eigenständige `gear.html` mit eigenem
Header/Nav-Link `gear.html`** — von Leo direkt korrigiert ("soll auch nur
ein Marker auf dem One-Pager sein"); jetzt `gear.html` nur noch
Redirect-Stub auf `index.html#gear` wie die anderen 5. Nav-Link auf allen
Seiten mit echtem Header ist `index.html#gear` (bzw. auf index.html
selbst nur `#gear`), **eingefügt zwischen Projects und Contact** +
`nav.gear`-i18n-Key (auch auf impressum.html/datenschutz.html, dort wie
die anderen Nav-Labels hartcodiert ohne `data-i18n`). die
`.menu-panel`-Liste hat jetzt **8 Einträge** inkl. Home (Dropdown wächst
automatisch, kein CSS-Fix nötig).
`assets/js/anchor-scroll.js`: `spyIds`-Array ist
`["home","blog","bio","dates","projects","gear","lessons","contact"]` — **die
Reihenfolge in diesem Array muss immer exakt der DOM-Reihenfolge der
Sektionen entsprechen** (die Landing-Positionen müssen aufsteigend sein,
sonst bricht die Landing-Positions-Logik des Scrollspy. `index.html` lädt jetzt
zusätzlich `assets/js/lightbox.js` (vorher nicht nötig, da die Homepage
bis dahin keine Lightbox-Galerie hatte). Hintergrund-Alternierung dadurch
`#gear` = weiß (5. Band), `#contact` = grau (6. Band, vorher weiß als
5. Band) — bei künftigem Verschieben von Sektionen immer beide
Hintergrundklassen der betroffenen Sektionen neu durchzählen, nicht nur
die neue Sektion isoliert einfärben.

**Vision-Ears-Logo (2026-10-03):** farbiges Wortmarken-Logo
(`assets/images/visionears-logo.png`, 560 px breit, aus `VE Straight Colour/
VE VE straight_2.png`, transparent → passt auf dem weißen `#gear`-Band,
verlinkt auf vision-ears.de). **Es sitzt rechts neben dem Zitat, bündig mit
dessen Oberkante** (Leo: erste Platzierung über der Überschrift gefiel nicht,
dann "etwas höher und kleiner"): `<div class="gear-quote-row">` (Flex,
`align-items:flex-start`, `space-between`) wrappt `.gear-quote` +
`.brand-side` (rechts: nur das verlinkte `.brand-logo`, 150 px breit, Hover
= leicht transparent; **ausschließlich der Logo-Link**, es gibt bewusst keinen
zusätzlichen Text-Link `vision-ears.de` mehr, Leo hat ihn entfernt); unter 640 px stapelt es (Logo unter dem Zitat,
120 px). Bewusst das eckige statt
des runden Logos: Wortmarke bleibt klein lesbar, das Rund-Siegel hat
winzigen Text ("CUSTOM IN-EARS"). Das Rund-Logo (`VE Round Colour/
VE Round2.png`) liegt nur in Leos Downloads als Alternative. Das Zitat
(`.gear-quote p`) ist 0.85rem, der Footer 0.75rem.

**Gear als horizontale Galerie (2026-10-04, Leo-Wunsch):** die Marken-Blöcke
stehen nicht mehr untereinander, sondern nebeneinander in
`.gear-slider > #gear-slides.gear-slides` (Flex, `overflow-x:auto`,
`scroll-snap-type:x mandatory`, Scrollbar versteckt — Wischen/Trackpad geht
nativ). Jede Marke ist ein `.gear-slide` (100 % Breite, `position:relative`,
**`padding: 0 4.5rem` auf beiden Seiten in jedem Slide** — damit das
Inhaltsfeld überall exakt gleich breit/mittig sitzt, egal ob links, rechts
oder beide Pfeile da sind; mobil 3 rem) = `.gear-slide-body` (der bisherige
h3+Text+Galerie-Block) plus **absolut positioniertem** Pfeil-Balken
(`right:0`/`left:0`, `top:0;bottom:0`): `.gear-toggle` (**gleiche Klassen/Optik wie die Kalender-Pfeile
`.dates-toggle`**, nur hochkant: 3 rem breit, volle Slide-Höhe, Trennlinie,
Chevron per `rotate(-90deg)` = nach rechts bzw. `90deg` = nach links). Der
erste Slide (Vision Ears) hat rechts `.gear-toggle--next` und links einen
**deaktivierten Platzhalter-Balken** (`.gear-toggle--start`; **spiegelbildlich
sitzt am Ende des letzten Slides (Sonor) derselbe Platzhalter als
`.gear-toggle--next.gear-toggle--end`** — lange Linie links im Balken + dasselbe
Doppelstrich-Paar, gleiche Optik, `disabled`; Leo 2026-10-05: „die Linien am
Anfang auch ans Ende“. Bei einer neuen Marke wandert der End-Platzhalter in
den neuen letzten Slide und der bisher letzte bekommt einen echten
`--next`-Balken). Beschreibung des Anfangs-Platzhalters (`.gear-toggle--start`: gleiche Position/
Breite wie `--prev` auf dem nächsten Slide, `disabled`/`aria-hidden`/
`tabindex=-1`, `pointer-events:none`, **mit** der langen Trennlinie rechts im
Balken (`border-right`, wie bei `--prev`) und statt des Pfeils ein kurzer
senkrechtes **Doppelstrich-Paar** `.gear-start-mark` (zwei 1-px-Striche, 4 px
Abstand per `box-shadow:4px 0 0`, per `translateX(-2px)` im Balken
zentriert), je 1.6 rem hoch (Höhe des Pfeil-Icons),
**so schwach wie die lange Linie** (`--line`-Grau, gemessen identisch;
Leo, 2026-10-04, nach mehreren Varianten: Strich, blasser Pfeil, blasser
Strich ohne Linie, violetter Strich — zuletzt „schwächer, ungefähr so wie
der lange Strich“)), der letzte
(Sonor) links `.gear-toggle--prev`; **neue Marke = neuer `.gear-slide`**, der
bisher letzte bekommt zusätzlich einen `--next`-Balken, der neue einen
`--prev`. `assets/js/gear-slider.js` scrollt bei Klick auf
`[data-gear-step]` um eine Streifenbreite (`scrollBy`, smooth). i18n:
`gear.next`/`gear.prev` (aria-label der Balken). Alle Slides haben die Höhe
des höchsten (Flex-Stretch) — der kürzere Block hat unten Leerraum. Der
Eyebrow über "Gear" heißt jetzt **"Equipment"** (en/de; es "Equipamiento")
statt "Endorsements"/"Kooperationen"/"Colaboraciones". `.gear-brand` gibt es
nicht mehr.

**Gear mobil (<640 px, eigenes Design, 2026-11-02):** die Desktop-Optik
(Pfeil-Balken, Trennlinien, Doppelstrich-Platzhalter) ergibt auf dem Handy
keinen Sinn und würde den Inhalt auf ~190 px quetschen. Deshalb unter 640 px:
`.gear-toggle { display:none }`, Slides ohne Padding (volle Breite), und ein
Umschalter `.gear-tabs` (zwei `.gear-tab`-Buttons „Vision Ears"/„Sonor",
`data-gear-go="0|1"`, ab 640 px `display:none`) im Stil des Sprachumschalters/
Dropdowns: Großbuchstaben, Letter-Spacing, aktive Marke (`aria-current="true"`)
in `--accent-dark` mit Unterstrich, inaktive 55 % Deckkraft. Antippen gleitet
per `softScrollBy` zum Slide, Wischen aktualisiert den aktiven Tab
(`syncTabs()` in `gear-slider.js`). Zitat dort als weiche graue Karte
(`--bg-soft`) statt Akzentstrich, Vision-Ears-Logo mittig **über** dem Zitat
(`.gear-quote-row` dort `column-reverse`; die Regel steht im zweiten
`@media (max-width:639px)`-Block weiter unten — nicht im ersten, sonst wird
sie überschrieben).
**Neue Marke:** zusätzlich einen `.gear-tab` mit passendem `data-gear-go`
anhängen. Verworfene Alternative B (Marken untereinander, ohne Slider) ist
als `#gear[data-mobile="stack"]` im CSS vorhanden, aber nicht aktiv.

Sektionsaufbau (wie jede Homepage-Sektion): `.page-header` mit Eyebrow
(`gear.eyebrow`, i18n) + `<h2>` "Gear" (`gear.heading`, i18n — auf
Spanisch "Equipo", wie `nav.gear`). **Als erweiterbare Liste angelegt:**
jede Marke kriegt einen eigenen `<h3>`-Block **als eigener `.gear-slide`**
(s. "Gear als horizontale Galerie" oben; kein eigenes `.home-section`-Band,
da Gear insgesamt eine einzelne Homepage-Sektion ist). Aktuell zwei Marken
(Vision Ears, Sonor). Vision Ears: `<h3>Vision Ears Artist</h3>`
(2026-09-30 — ursprünglich `<h3>Vision Ears</h3>` mit separatem
Eyebrow-Badge "Vision Ears Artist" darüber, auf Leos Wunsch
zusammengelegt: Badge raus, Markenname selbst heißt jetzt "Vision Ears
Artist"), Intro-Satz (`gear.visionears.text`, i18n), Zitat
(`.gear-quote`, neue CSS-Klasse — linker Akzent-Strich + kursiv, s.
`style.css`) als **echtes, übersetztes** `gear.visionears.quote`
(i18n in allen 3 Sprachen — das deutsche Original ist das tatsächliche,
öffentlich auf vision-ears.de veröffentlichte Testimonial-Zitat, EN/ES
sind Übersetzungen davon), Zitat-Footer ist nur noch `— Leo Asal`
(2026-09-30 den vision-ears.de-Link dort entfernt — er stand direkt
neben dem separaten `.project-link` weiter unten, war doppelt), 4 Fotos
in einer `.epk-gallery.epk-gallery--color` (**in Farbe**, 2026-10-03 auf Leos
Wunsch; ohne `--color` wären sie Graustufen; Standard-4-Spalten-Grid, kein
inline-Override mehr — s. Foto-Herkunft unten), Link auf vision-ears.de
nur über das Logo (s. u.). **Sonor-Vintage-Series-Block (2026-10-04):** zweiter Marken-Slide neben Vision
Ears (`<h3>Sonor Vintage Series</h3>`), Satz `gear.sonor.text` (i18n, 3 Sprachen — bewusst nur
"Leo spielt ein Sonor Vintage Series Schlagzeug in der Lackierung California
Blue" (EN-Wortlaut von Leo vorgegeben), keine Endorsement-
Behauptung, da Leo es als "mein Sonor Vintage Series" beschrieb), darunter
eine normale `.epk-gallery.epk-gallery--color` mit 4 Fotos des grünen Kits
(`assets/images/sonor-photo-1.jpg`–`-4.jpg`, aus iPhone-Originalen
(Bild 2 = `IMG_8343`, Bild 3 = `IMG_8339`; Bild 1 seit 2026-10-05 die
neue Aufnahme `IMG_8338.jpeg` (Draufsicht von links; Leo lieferte sie am
selben Tag in drei Fassungen nach, aktuell ist die dritte/hellste, `…-v3` in
`Inbox/processed/`; nicht zu verwechseln mit dem gleichnamigen alten
`IMG_8338`); im HTML hängt `?v=2` an `sonor-photo-1.jpg`, damit Browser die
ersetzte Datei neu laden); **Bild 4 ist das
beschriftete Setup-Foto** (`setup-beschriftet-dunkel.jpg`, Draufsicht mit
weißen Beschriftungsboxen je Trommel/Becken, 2000×1500 q85; seit 2026-10-05
in der finalen Fassung mit allen Modellnamen, kein „[Modell folgt]“ mehr) 4032×3024 auf 1600×1200 skaliert, JPEG q82;
Grid zeigt sie quadratisch zugeschnitten, die Lightbox das volle 4:3-Bild).
Die Galerie hat seit 2026-10-05 **8 Einträge**, bewusst als **normales
4-Spalten-Raster in zwei Reihen** (alle sichtbar; eine seitlich scrollende
`.epk-gallery--row` mit Pfeilen versteckte die neuen Bilder — Leo: „ich sehe
die neuen Fotos und Video nicht“; `gallery-nav.js` ist deshalb in index.html
**nicht** geladen): Bild 5 = `IMG_8365` (türkises Kit von oben), 6 =
`IMG_8367` (Kit auf der Bühne), 7 = `SE2_9504` (Live-Foto von Leo,
6000×4000 → 1600×1067, Vorschau `object-position:65% 50%`; **Fotograf: Simon
Engelbert**, Credit „© Simon Engelbert“ → instagram.com/simon.engelbert.photo
als `data-credit`/`-name`/`-url` direkt am Trigger-Button, erscheint in der
Lightbox), 8 = **Video** `IMG_8368.MOV` →
`sonor-video.mp4` (**Boomerang vorwärts+rückwärts, ohne Ton**, 960×720, 15 s,
CRF 29; **Anfang 0,8 s abgeschnitten** (`-ss 0.8` vor dem Input, dort lief
eine Person durchs Bild), **1,2× Geschwindigkeit fest ins Video gerechnet**
(`setpts=PTS/1.2,fps=30`, nicht per `playbackRate` — gilt so auch in der
Lightbox), Ergebnis 11,3 s / 2,1 MB; Poster
`sonor-video-poster.jpg` bei 1,2 s des Originals; im HTML hängt `?v=3` an der
Video-URL, damit Browser die ersetzte Datei neu laden). Videos im
Thumbnail-Raster nutzen das Yamuna-Making-of-Muster (`data-lightbox-video`,
`data-lightbox-poster`), aber ohne `autoplay`: `<video src=… preload="none"
data-play-when-visible muted loop playsinline>` zeigt das Poster, lädt beim
Seitenaufruf nichts, und `gear-slider.js` ruft `play()` per
IntersectionObserver, sobald es sichtbar ist. **Kein Leer-Bild vor dem Video (2026-11-02):** das Grid-`<video>` hat das Poster
zusätzlich als `background` (inline), und `lightbox.js` setzt auf dem
Lightbox-`<video>` `poster` + `background` + `preload=auto` — sonst zeigte ein
noch nicht ladendes Video kurz eine leere Fläche. **Fallen:** (1) Autoplay in
einem verdeckten Slide oder `preload="metadata"` ließ das Thumbnail blank;
(2) der Browser pausiert das Video mitten in der Wechsel-Animation sofort
wieder (`AbortError`, „nicht sichtbar“) — deshalb Neustart per
`pause`-Listener und 1 s nach jedem Slide-Wechsel (`playVisible()`);
(3) Test-Tab/Besucher können alte gecachte `gear-slider.js` haben (Pages:
`cache-control: max-age=600`) — das Video bleibt dann ein Standbild, ist aber
per Klick in der Lightbox abspielbar. Die übrigen Sonor-Fotos haben keinen Credit (Leos eigene Fotos). Vorschau von Bild 3 hat inline
`object-position:25% 50%`, damit das Set im quadratischen Ausschnitt mittig
sitzt (Leo: „weiter in die Mitte, also nach rechts“); die Lightbox zeigt
weiter das volle Bild. Originale in
`Inbox/processed/`. **Neue Marke ergänzen:** neuen `.gear-slide` hinter
Sonor anhängen (h3 + Text + Galerie im `.gear-slide-body`), den End-
Platzhalter (`.gear-toggle--end`) aus Sonor in den neuen letzten Slide
verschieben, Sonor bekommt dafür einen echten `.gear-toggle--next`
(`data-gear-step="1"`, `data-i18n-attr="aria-label:gear.next"`), der neue
Slide einen echten `.gear-toggle--prev` (`data-gear-step="-1"`); i18n-Texte in
allen drei JSONs.

Fotos (`assets/images/visionears-photo-1.jpg` bis `-4.jpg`, seit
2026-09-30): ursprünglich 2 von Instagram gezogene 640×640-Crops (s.
Git-Historie/CHANGELOG), dann von Leo durch 4 echte, hochauflösende
Fotos aus der Inbox ersetzt (Originaldateien: `medium_Leo_Asal_c_
Christian_Nordstroem_...png`, `SJM2023-C15-RuedigerBaldauf-017.jpg`,
`SJM2023-C5-MichaelManson-021.jpg`/`-022.jpg` — Smooth-Jazz-Festival-
Livefotos, alle mit sichtbarem In-Ear). Die beiden `SJM2023-C5-*`-Fotos
sind Querformat (1800×1200) und wurden mit PIL auf ein zentriertes
1200×1200-Quadrat zugeschnitten (Leo leicht rechts der Mitte im Original,
daher Crop-Box `x=[350,1550]` statt striktem Mittig-Crop), die anderen
beiden waren schon quadratisch. Weil jetzt 4 statt 2 Bilder da sind, ist
der frühere `.epk-gallery`-Sonderfall (`style="grid-template-columns:
repeat(2,1fr);max-width:32rem"`, s.o.) wieder entfernt — die Standard-
4-Spalten-Grid passt jetzt exakt. Credit `data-credit-name`/`-url` auf
"Christian Nordström" / `https://www.smoothjazzphoto.com` umgestellt
(vorher `@smoothjazzphoto`-Instagram-Handle) — der Name steht auch als
sichtbares Wasserzeichen in den Originalfotos. Die alten 2
Instagram-Crops wurden von der Seite entfernt (Leo: "die alten beiden
Fotos kannst du dann löschen").
