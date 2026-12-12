# Galerien, Lightbox, Videos

Ausgelagert aus `../CLAUDE.md` (12.12.2026). Vor Arbeiten an diesem Teil lesen.

**Cover-Making-of-Galerie** (Yamuna "The Making of the Album Cover",
erstmals 2026-09-11 als bespoke `.process-grid`, seit 2026-09-23 auf Leos
Wunsch ("die Galerie auch in einer Reihe, wie die andere Galerie")
umgebaut): mischt Fotos und kurze, stumme Boomerang-Loop-Videos in einer
**ganz normalen `.epk-gallery.epk-gallery--color`** (dieselbe Komponente
wie jede Photos-Sektion — 2/4 Spalten responsiv, ab >4 Elementen
automatisch `.epk-gallery--row` mit Pfeil-Nav, s. `gallery-nav.js`).
**Kein eigenes `.process-grid` mehr.** Jedes Element ist ein
`<figure class="process-item">` (nur `margin:0; min-width:0` — Letzteres
nötig, sonst verzerrt ein enthaltenes `<video>` die Grid-Spaltenbreiten
ungleich, klassischer CSS-Grid-Fallstrick bei Replaced Elements) mit
`.cover-trigger` (Foto: `<img>`, Video: `<video autoplay muted loop
playsinline poster="...">` — beide gleich gestylt via `.cover-trigger img`/
`.cover-trigger video`) + `<figcaption class="process-caption">` für die
Unterschrift.

**Weiches Galerie-Scrollen (2026-10-04, Leo-Wunsch):** die Pfeil-Klicks der
Foto-Reihen (`gallery-nav.js`, `.epk-gallery--row`) und der Gear-Galerie
(`gear-slider.js`) nutzen NICHT das browsereigene `behavior:"smooth"`
(kurz, ruckelig), sondern `assets/js/soft-scroll.js`:
`window.softScrollBy(el, dx)`. **Technik FLIP, GPU-basiert** (Leo: „hängt ein
bisschen“ — die erste Version setzte `scrollLeft` pro Frame per
`requestAnimationFrame` im Hauptthread und stockte, sobald der Browser
gleichzeitig große Fotos dekodierte): `scrollLeft` springt sofort aufs Ziel,
jedes Kind bekommt aber ein `translate3d(delta,0,0)` und gleitet per
CSS-Transition (850 ms, `cubic-bezier(.65,0,.35,1)`) zurück auf 0 — das
läuft auf dem Compositor, unabhängig vom Hauptthread. Während der Fahrt ist
`scroll-snap-type` kurz `none`; Aufräumen nach `DURATION+80 ms` per Timeout;
`wheel`/`touchstart`/`pointerdown` räumen sofort auf (springt dann ans Ziel);
`prefers-reduced-motion` = Sprung. Fallback auf natives `smooth`, falls
`soft-scroll.js` fehlt. **`scroll-behavior:smooth` ist bei
`.epk-gallery--row` entfernt.** Zusätzlich lädt/dekodiert `gear-slider.js`
nach `load` (Idle) alle Gear-Bilder vor (`loading=eager` + `img.decode()`),
damit der zweite Slide beim Gleiten nicht erst Bilder nachladen muss.
`soft-scroll.js` muss VOR `gallery-nav.js`/`gear-slider.js` eingebunden sein
(index.html + die 5 Seiten mit Foto-Reihen). **Test-Falle:** in der
verborgenen Browser-Pane pausieren CSS-Transitions, solange die Pane nicht
gezeichnet wird — erst einen `computer`-Screenshot machen, dann sofort
`getComputedStyle(kind).transform` samplen. Und: Seiten ohne `?t=N` am
`<script>` laufen im Tab oft mit der alten gecachten JS (hier: Loft Arts
zeigte alte rAF-Version, bis `?t=` dran war). Die Lightbox-Wischer/Pfeile
gleiten 520 ms mit `cubic-bezier(.45,0,.2,1)` (vorher 300 ms `ease`);
`go()` ignoriert Klicks/Tasten, solange die Animation läuft
(`animating`-Flag).

**Lightbox schließen (2026-10-03, Leo-Wunsch):** außer per X, Esc, **Leertaste**
(2026-10-04, `preventDefault`, damit die Seite nicht scrollt und ein fokussierter
Trigger-Button nicht neu auslöst) oder Backdrop schließt **jeder Klick auf die schwarze Fläche** um Foto/Video —
`lightbox.js` prüft `!e.target.closest(".lightbox-img, .lightbox-credit")`
(die Wrapper `.lightbox-content/-stage/-slide` decken den Rand ab, ein
reiner `target === overlay`-Test würde dort nicht greifen). Klick auf das
Foto/Video selbst oder die Credit-Zeile (mit Link) schließt nicht; Pfeile
haben ihre eigenen Handler. Gilt für alle Galerien und Video-Items.

**Bild-/Video-Credit in der Lightbox = die Bildunterschrift selbst:** jeder
Trigger bekommt zusätzlich `data-credit="<Fallback-Text>"
data-i18n-attr="data-credit:<gleicher-i18n-key-wie-figcaption>"` — dadurch
zeigt die Lightbox (`.lightbox-credit`) beim Anklicken dieselbe
(sprachabhängige) Unterschrift, die auch unter dem Grid-Thumbnail steht.

**Videos in der Lightbox (lightbox.js, erweitert 2026-09-23):** ein Trigger
mit `data-lightbox="pfad/zum/video.mp4" data-lightbox-video
data-lightbox-poster="pfad/zum/poster.jpg"` spielt beim Anklicken ein
echtes `<video>` **nur im zentrierten Slide** ab (autoplay/muted/loop/
playsinline) — die beiden Nachbar-Slides (links/rechts beim Swipen) zeigen
immer nur `data-lightbox-poster` als normales `<img>`, nie ein zweites
Video. So bleibt die bestehende Swipe-/Drag-Mechanik (die nur mit
Bild-Slides rechnet) unverändert, und es autoplayt nie ein unsichtbares
Video im Hintergrund. `close()` pausiert ein evtl. noch laufendes Video
explizit. **Rückwärtskompatibel** — alle anderen Galerien setzen
`data-lightbox-video` nie, verhalten sich exakt wie vorher (verifiziert:
Yamuna-Pressefotos, Bänsch-Discography, Bänsch-Photos zeigen nach dem
Umbau weiterhin nur `<img>`-Slides).

**Boomerang-Loop-Technik:** Quellvideos (meist Handy-Clips, z.B.
WhatsApp-Export mit Ton) werden mit ffmpeg vorwärts+rückwärts
aneinandergehängt (`reverse`+`concat`-Filter), quadratisch
zugeschnitten/skaliert und ohne Audiospur neu kodiert — mit `loop`-Attribut
ergibt das einen nahtlosen Pingpong-Loop. Kommandozeile:
```
ffmpeg -i in.mp4 -filter_complex \
  "[0:v]crop=w='min(iw,ih)':h='min(iw,ih)',scale=640:640,setsar=1,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0[out]" \
  -map "[out]" -an -c:v libx264 -crf 26 -preset medium -pix_fmt yuv420p -movflags +faststart out.mp4
```
(ffmpeg-Binary s. "Bekannte Eigenheiten" unten). Rohe Quelldateien danach
nach `Inbox/processed/` (gitignored, s. "Inbox").
