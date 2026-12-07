// Manual contents. Each chapter: id (the #link), group, title and body in Italian and English;
// sub = a sub-heading inside the group (Calcio, Eventi…), shown in the sidebar and the breadcrumb.
// In bodies: {{iconId}} puts the app's button icon (icone.js), <svg data-ex="…"> an example picture
// (esempi.js), <a href="#id"> links another chapter.
const GROUPS = [
  ["inizia", "Inizia", "Get started"],
  ["layout", "Costruire il layout", "Building the layout"],
  ["campi", "Campi, palla e disegno", "Fields, ball and drawing"],
  ["condividi", "Condividere", "Sharing"],
  ["esempi", "Esempi", "Examples"],
  ["rif", "Riferimento", "Reference"],
];
const fig = (ex, it, en) => [`<figure><svg data-ex="${ex}"></svg><figcaption>${it}</figcaption></figure>`, `<figure><svg data-ex="${ex}"></svg><figcaption>${en}</figcaption></figure>`];
const tip = (it, en) => [`<div class="tip"><b>Suggerimento</b>${it}</div>`, `<div class="tip"><b>Tip</b>${en}</div>`];
const used = (ids) => [`<p class="used">Funzioni usate: ${ids.map((i) => `<a href="#${i}" data-title="${i}"></a>`).join("")}</p>`, `<p class="used">Features used: ${ids.map((i) => `<a href="#${i}" data-title="${i}"></a>`).join("")}</p>`];
// a chapter body from pairs [it, en]; plain strings are used for both languages
const two = (...parts) => [0, 1].map((l) => parts.map((p) => (Array.isArray(p) ? p[l] : p)).join("\n"));

const CHAPTERS = [
  // ------------------------------------------------------------------ INIZIA
  {
    id: "intro", g: "inizia", t: ["Introduzione", "Introduction"],
    b: two(
      ["<p class=\"lead\">dotty serve a mettere persone al loro posto: i musicisti di un'orchestra, i giocatori di una squadra, gli invitati di un evento, gli studenti di un'aula. Ogni persona è un <b>dot</b>: un pallino colorato con un numero o un nome.</p>",
       "<p class=\"lead\">dotty puts people in their place: the players of an orchestra, a team's line-up, the guests at an event, the students in a classroom. Each person is a <b>dot</b>: a coloured circle with a number or a name.</p>"],
      ["<h2>In tre passi</h2><div class=\"quick\"><div><b>1</b>Scegli un modello in <a href=\"#modelli\">Nuovo…</a>, oppure parti vuoto</div><div><b>2</b>Sposta i dot, dai un nome e un gruppo</div><div><b>3</b><a href=\"#esportare\">Esporta</a> in PDF o PNG, o stampa</div></div>",
       "<h2>In three steps</h2><div class=\"quick\"><div><b>1</b>Pick a template in <a href=\"#modelli\">New…</a>, or start empty</div><div><b>2</b>Move the dots, give them names and groups</div><div><b>3</b><a href=\"#esportare\">Export</a> to PDF or PNG, or print</div></div>"],
      ["<h2>Esplora</h2>", "<h2>Explore</h2>"],
      ["<div class=\"cards\" data-cards=\"ex-orchestra ex-uscita ex-corner ex-tavoli box disegno\"></div>", "<div class=\"cards\" data-cards=\"ex-orchestra ex-uscita ex-corner ex-tavoli box disegno\"></div>"],
    ),
  },
  {
    id: "primo", g: "inizia", t: ["Il primo layout in 2 minuti", "Your first layout in 2 minutes"],
    b: two(
      ["<p>Un esempio veloce: la formazione della tua squadra per sabato.</p>", "<p>A quick example: your team's line-up for Saturday.</p>"],
      fig("formazione", "Un 4-4-2 pronto da modificare.", "A 4-4-2 ready to edit."),
      ["<ol class=\"steps\"><li>Premi {{newBtn}} <b>Nuovo…</b>, scegli <b>Calcio</b>, poi <b>a 11</b> e il modello <b>4-4-2</b>.</li><li>Clicca un dot: nel pannello <b>Focus</b> cambia il numero e scrivi il nome del giocatore in <b>Nome (sotto il dot)</b>.</li><li>Trascina i dot per sistemare le posizioni.</li><li>Premi {{printBtn}} <b>Esporta…</b> e scegli PNG per mandarlo in chat.</li></ol>",
       "<ol class=\"steps\"><li>Press {{newBtn}} <b>New…</b>, choose <b>Football</b>, then <b>11-a-side</b> and the <b>4-4-2</b> template.</li><li>Click a dot: in the <b>Focus</b> panel change the number and type the player's name in <b>Name (under the dot)</b>.</li><li>Drag the dots to adjust the positions.</li><li>Press {{printBtn}} <b>Export…</b> and choose PNG to send it in a chat.</li></ol>"],
      tip("Il layout resta salvato in questo browser: chiudi pure la pagina. Per tenerne una copia usa <a href=\"#salvare\">Salva</a>.", "The layout stays saved in this browser: you can close the page. To keep a copy use <a href=\"#salvare\">Save</a>."),
    ),
  },
  {
    id: "app", g: "inizia", t: ["Com'è fatta l'app", "Finding your way around"],
    b: two(
      ["<h2>In alto</h2><p>{{newBtn}} Nuovo · {{openBtn}} Apri · {{saveBtn}} Salva, poi gli elementi da aggiungere: {{addSeat}} dot, {{addLabel}} testo, {{addBox}} box, {{addArrow}} freccia, {{addImg}} immagine di sfondo, {{addBall}} palla, e infine {{undo}} annulla e ripeti, {{printBtn}} esporta, {{keysBtn}} scorciatoie, {{helpLink}} questo manuale, lingua e tema.</p>",
       "<h2>At the top</h2><p>{{newBtn}} New · {{openBtn}} Open · {{saveBtn}} Save, then the items you can add: {{addSeat}} dot, {{addLabel}} text, {{addBox}} box, {{addArrow}} arrow, {{addImg}} background image, {{addBall}} ball, and finally {{undo}} undo and redo, {{printBtn}} export, {{keysBtn}} shortcuts, {{helpLink}} this manual, language and theme.</p>"],
      ["<h2>Al centro</h2><p>Il layout. Trascinando sul vuoto sposti la vista; con la rotella, il pinch o due dita fai lo zoom.</p>", "<h2>In the middle</h2><p>The layout. Drag on empty space to move the view; zoom with the wheel, a pinch or two fingers.</p>"],
      ["<h2>In basso</h2><p>Zoom {{zOut}} {{zIn}}, {{zFit}} adatta alla finestra, {{multi}} selezione multipla, {{hookBtn}} aggancia la palla, {{lockBtn}} lucchetto, {{penBtn}} penna, {{wideBtn}} espandi il layout.</p>",
       "<h2>At the bottom</h2><p>Zoom {{zOut}} {{zIn}}, {{zFit}} fit to window, {{multi}} multiple selection, {{hookBtn}} hook the ball, {{lockBtn}} lock, {{penBtn}} pen, {{wideBtn}} expand the layout.</p>"],
      ["<h2>A destra</h2><p>Il pannello con tre schede: {{tabSel}} <b>Focus</b> (l'elemento selezionato), {{tabSec}} <b>Gruppi</b> (colori e legenda), {{tabView}} <b>Vista</b> (legenda, griglia, collegamenti).</p>",
       "<h2>On the right</h2><p>The panel with three tabs: {{tabSel}} <b>Focus</b> (the selected item), {{tabSec}} <b>Groups</b> (colours and legend), {{tabView}} <b>View</b> (legend, grid, links).</p>"],
    ),
  },
  // ------------------------------------------------------------------ COSTRUIRE
  {
    id: "dot", g: "layout", t: ["Dot e nomi", "Dots and names"],
    b: two(
      ["<p>Un dot è una persona. Aggiungilo con {{addSeat}} oppure con un <b>doppio clic</b> su un punto vuoto.</p>", "<p>A dot is a person. Add one with {{addSeat}} or by <b>double-clicking</b> an empty spot.</p>"],
      ["<p>Nel pannello <b>Focus</b>:</p><ul><li><b>Numero</b>: quello che si legge dentro il dot (numero di maglia, leggio, posto).</li><li><b>Nome (sotto il dot)</b>: il nome della persona.</li><li><b>Gruppo (colore)</b>: vedi <a href=\"#gruppi\">Gruppi e legenda</a>.</li><li><b>Fila</b>: i dot con la stessa fila sono collegati da una linea (si attiva in Vista).</li><li><b>Dimensione</b>.</li></ul>",
       "<p>In the <b>Focus</b> panel:</p><ul><li><b>Number</b>: what is written inside the dot (shirt number, desk, seat).</li><li><b>Name (under the dot)</b>: the person's name.</li><li><b>Group (colour)</b>: see <a href=\"#gruppi\">Groups and legend</a>.</li><li><b>Row</b>: dots in the same row are linked by a line (turn it on in View).</li><li><b>Size</b>.</li></ul>"],
    ),
  },
  {
    id: "gruppi", g: "layout", t: ["Gruppi e legenda", "Groups and legend"],
    b: two(
      fig("gruppi", "Un gruppo per sezione: il colore dice chi è chi.", "One group per section: the colour says who is who."),
      ["<p>Ogni dot appartiene a un gruppo: archi, ottoni, squadra A, famiglia della sposa… Il gruppo decide il <b>colore</b> e compare nella <b>legenda</b>.</p><p>Nella scheda {{tabSec}} <b>Gruppi</b> cambi nome, colore e descrizione, scegli quali gruppi vanno in legenda e ne crei di nuovi con <b>+ Aggiungi gruppo</b>. Nella scheda {{tabView}} <b>Vista</b> decidi dove mettere la legenda e come disporla.</p>",
       "<p>Every dot belongs to a group: strings, brass, team A, the bride's family… The group sets the <b>colour</b> and appears in the <b>legend</b>.</p><p>In the {{tabSec}} <b>Groups</b> tab you change name, colour and description, choose which groups go in the legend and create new ones with <b>+ Add group</b>. In the {{tabView}} <b>View</b> tab you decide where the legend goes and how it is laid out.</p>"],
    ),
  },
  {
    id: "box", g: "layout", t: ["Box e forme", "Boxes and shapes"],
    b: two(
      fig("forme", "Le forme di un box.", "The shapes of a box."),
      ["<p>Un box {{addBox}} è una superficie: un palco, un tavolo, un'area del campo, una zona della sala. Nel pannello <b>Focus</b> scegli la <b>Forma</b>:</p><ul><li><b>Rettangolo</b> (il predefinito) e <b>Quadrato</b>;</li><li><b>Cerchio</b>: perfetto per i tavoli rotondi;</li><li><b>Triangolo</b>;</li><li><b>Poligono</b>, con il numero di <b>Lati</b> da 5 a 12.</li></ul><p>Trascina i quadratini bianchi sui bordi per ridimensionarlo: quadrato e cerchio restano regolari. Il <b>Testo</b> compare al centro; lo <b>Sfondo</b> può essere pieno, a motivi o un campo da gioco (vedi <a href=\"#campi\">Campi in metri reali</a>).</p>",
       "<p>A box {{addBox}} is a surface: a stage, a table, an area of the pitch, a zone of the room. In the <b>Focus</b> panel pick its <b>Shape</b>:</p><ul><li><b>Rectangle</b> (the default) and <b>Square</b>;</li><li><b>Circle</b>: just right for round tables;</li><li><b>Triangle</b>;</li><li><b>Polygon</b>, with 5 to 12 <b>Sides</b>.</li></ul><p>Drag the small white squares on the edges to resize it: squares and circles stay even. The <b>Text</b> shows in the middle; the <b>Background</b> can be plain, patterned or a playing field (see <a href=\"#campi\">Fields in real metres</a>).</p>"],
    ),
  },
  {
    id: "frecce", g: "layout", t: ["Frecce e linee", "Arrows and lines"],
    b: two(
      fig("frecce", "Dritta con etichetta, curva tratteggiata, solo linea.", "Straight with a label, dashed curve, line only."),
      ["<ol class=\"steps\"><li>Premi {{addArrow}}: compare una freccia, già selezionata.</li><li>Trascina i <b>cerchietti alle estremità</b> per decidere da dove parte e dove arriva.</li><li>Trascina il <b>cerchietto al centro</b> di lato per curvarla (vicino alla linea dritta si raddrizza da sola), oppure scrivi la <b>Curvatura</b>.</li><li>Scrivi un'<b>Etichetta</b>: compare a metà, sul lato esterno della curva.</li></ol><p>Il <b>Tratto</b> può essere pieno o tratteggiato: decidi tu cosa significano, per esempio passaggio e corsa. Togli la spunta a <b>Punta di freccia</b> per avere una linea semplice.</p>",
       "<ol class=\"steps\"><li>Press {{addArrow}}: an arrow appears, already selected.</li><li>Drag the <b>small circles at its ends</b> to set where it starts and ends.</li><li>Drag the <b>middle circle</b> sideways to bend it (near the straight line it snaps back), or type the <b>Curve</b>.</li><li>Type a <b>Label</b>: it shows halfway, on the outside of the bend.</li></ol><p>The <b>Stroke</b> can be solid or dashed: you decide what they mean, for example pass and run. Untick <b>Arrowhead</b> for a plain line.</p>"],
    ),
  },
  {
    id: "testi", g: "layout", t: ["Testi", "Text"],
    b: two(
      ["<p>{{addLabel}} aggiunge un testo libero: un titolo, il nome di una zona, una nota. Nel pannello scegli il gruppo (il colore) e l'<b>Allineamento</b> rispetto al punto in cui l'hai messo.</p>",
       "<p>{{addLabel}} adds free text: a title, the name of an area, a note. In the panel pick its group (the colour) and its <b>Alignment</b> around the point where you placed it.</p>"],
    ),
  },
  {
    id: "immagini", g: "layout", t: ["Immagini di sfondo", "Background images"],
    b: two(
      ["<p>Con {{addImg}} metti sotto ai dot un'immagine: la planimetria di una sala, una foto del palco, lo schema di un campo. L'immagine resta dentro il layout e nel file che salvi: non viene caricata da nessuna parte.</p><p>Nel pannello regoli dimensioni e <b>Opacità</b>. Con <b>Bloccata</b> non la sposti più per sbaglio; per sbloccare tutte le immagini usa la scheda {{tabView}} <b>Vista</b>.</p>",
       "<p>With {{addImg}} you put a picture under the dots: a room's floor plan, a photo of the stage, a drawing of a pitch. The image stays inside the layout and in the file you save: it is not uploaded anywhere.</p><p>In the panel set its size and <b>Opacity</b>. With <b>Locked</b> you can't move it by mistake; to unlock all images use the {{tabView}} <b>View</b> tab.</p>"],
    ),
  },
  {
    id: "selezione", g: "layout", t: ["Selezionare, allineare, distribuire", "Select, align, distribute"],
    b: two(
      ["<ul><li><b>Clic</b> per selezionare, <b>trascina</b> per spostare; le frecce della tastiera spostano di 1 (con <kbd>Maiusc</kbd> di 10).</li><li>Più elementi: {{multi}} <b>Selezione multipla</b>, oppure <kbd>Ctrl</kbd>/<kbd>⌘</kbd> e trascina un rettangolo; <kbd>Maiusc</kbd>+clic aggiunge o toglie.</li><li>Con più elementi selezionati il pannello offre <b>Allinea</b> e <b>Distribuisci</b>.</li><li><kbd>Ctrl</kbd>+<kbd>D</kbd> duplica, <kbd>Canc</kbd> elimina, <kbd>Ctrl</kbd>+<kbd>Z</kbd> annulla.</li></ul>",
       "<ul><li><b>Click</b> to select, <b>drag</b> to move; the arrow keys move by 1 (by 10 with <kbd>Shift</kbd>).</li><li>Several items: {{multi}} <b>Multiple selection</b>, or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> and drag a rectangle; <kbd>Shift</kbd>+click adds or removes.</li><li>With several items selected the panel offers <b>Align</b> and <b>Distribute</b>.</li><li><kbd>Ctrl</kbd>+<kbd>D</kbd> duplicates, <kbd>Delete</kbd> removes, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes.</li></ul>"],
      tip("Con la griglia attiva (scheda Vista) gli elementi si allineano da soli al passo che scegli.", "With the grid on (View tab) items snap to the step you choose."),
    ),
  },
  // ------------------------------------------------------------------ CAMPI, PALLA, DISEGNO
  {
    id: "modelli", g: "campi", t: ["Modelli e preferiti", "Templates and favourites"],
    b: two(
      ["<p>{{newBtn}} <b>Nuovo…</b> apre i modelli: <b>Vuoto</b>, <b>Orchestra</b>, <b>Calcio</b> (a 11, a 7, a 5), <b>Basket</b> (5 contro 5, 3x3), <b>Rugby</b> (a 15, a 13, a 7, touch) e <b>Hockey</b>. Molti modelli esistono in due varianti: <b>Solo la squadra</b> e <b>Con avversari</b>.</p><p>Tocca la stella ☆ per mettere un modello nei <b>Preferiti</b>: li ritrovi per primi. Con <b>Campo colorato</b> scegli se il campo ha un colore, e quale.</p>",
       "<p>{{newBtn}} <b>New…</b> opens the templates: <b>Empty</b>, <b>Orchestra</b>, <b>Football</b> (11, 7, 5-a-side), <b>Basketball</b> (5 v 5, 3x3), <b>Rugby</b> (15s, 13s, 7s, touch) and <b>Hockey</b>. Many templates come in two versions: <b>Team only</b> and <b>With opponents</b>.</p><p>Tap the star ☆ to add a template to your <b>Favourites</b>: they come first. <b>Coloured field</b> sets whether the field has a colour, and which.</p>"],
      tip("Un modello sostituisce il layout attuale: se hai sbagliato, {{undo}} Annulla.", "A template replaces the current layout: if that was a mistake, {{undo}} Undo."),
    ),
  },
  {
    id: "campi", g: "campi", t: ["Campi in metri reali", "Fields in real metres"],
    b: two(
      ["<p>Un campo è un box con lo <b>Sfondo</b> di uno sport. Le linee sono quelle del regolamento e in scala: se cambi le <b>Misure</b> (in metri, o scegliendo un formato già pronto) il campo si allunga o si accorcia, le aree restano giuste.</p><p>Il colore del campo è quello del suo gruppo; togli <b>Campo colorato</b> per averlo trasparente con le linee grigie, utile per stampare.</p>",
       "<p>A field is a box whose <b>Background</b> is a sport. Markings follow the rules and the scale: change the <b>Size</b> (in metres, or by picking a ready-made format) and the field grows or shrinks while the areas stay right.</p><p>The field takes its group's colour; untick <b>Coloured field</b> to make it transparent with grey lines, handy for printing.</p>"],
    ),
  },
  {
    id: "palla", g: "campi", t: ["La palla", "The ball"],
    b: two(
      fig("palla", "La palla agganciata al 9 lo segue quando lo sposti.", "The ball hooked to number 9 follows him when you move him."),
      ["<p>Ogni modello sportivo ha già la sua palla; ne aggiungi altre con {{addBall}}. Nel pannello scegli il tipo: calcio, basket, rugby, disco da hockey o semplice. Puoi usare qualsiasi palla su qualsiasi campo.</p><h2>Agganciarla a un dot</h2><ol class=\"steps\"><li>Seleziona la palla (insieme al dot, se vuoi scegliere tu a chi).</li><li>Premi <kbd>H</kbd>, o {{hookBtn}} in basso, o il pulsante nel pannello.</li><li>Sposta il dot: la palla lo segue alla stessa distanza.</li></ol><p>Premi di nuovo <kbd>H</kbd> per sganciarla.</p>",
       "<p>Every sports template already has its ball; add more with {{addBall}}. In the panel choose its kind: football, basketball, rugby, hockey puck or plain. Any ball works on any field.</p><h2>Hooking it to a dot</h2><ol class=\"steps\"><li>Select the ball (together with the dot, if you want to choose which one).</li><li>Press <kbd>H</kbd>, or {{hookBtn}} at the bottom, or the button in the panel.</li><li>Move the dot: the ball follows at the same distance.</li></ol><p>Press <kbd>H</kbd> again to unhook it.</p>"],
    ),
  },
  {
    id: "disegno", g: "campi", t: ["Lucchetto e penna", "Lock and pen"],
    b: two(
      fig("penna", "Disegnare sopra il layout, come su una lavagna.", "Drawing over the layout, like on a whiteboard."),
      ["<p>{{lockBtn}} <b>Blocca il layout</b>: niente si sposta e non si aggiunge nulla; trascinando muovi solo la vista.</p><p>{{penBtn}} <b>Penna</b>: disegni a mano libera con il mouse o con il dito. Il layout si blocca e si espande da solo; in alto compare la barra:</p><ul><li>colori e <b>slider</b> dello spessore;</li><li>{{inkArrow}} <b>freccia</b>: ogni tratto finisce con una punta;</li><li>{{inkErase}} <b>gomma</b>: cancella solo la parte di tratto sotto il cerchio;</li><li>{{inkClear}} cancella tutti i disegni;</li><li>{{inkDone}} <b>Fine</b> (o <kbd>Esc</kbd>): tutto torna com'era prima.</li></ul><p>I disegni si salvano con il layout.</p>",
       "<p>{{lockBtn}} <b>Lock the layout</b>: nothing moves and nothing can be added; dragging only moves the view.</p><p>{{penBtn}} <b>Pen</b>: draw freehand with the mouse or a finger. The layout locks and expands for you; the bar appears at the top:</p><ul><li>colours and the thickness <b>slider</b>;</li><li>{{inkArrow}} <b>arrow</b>: every stroke ends with a head;</li><li>{{inkErase}} <b>eraser</b>: rubs out only the part of a stroke under its circle;</li><li>{{inkClear}} clear all drawings;</li><li>{{inkDone}} <b>Done</b> (or <kbd>Esc</kbd>): everything goes back to how it was.</li></ul><p>Drawings are saved with the layout.</p>"],
      ["<p>{{wideBtn}} <b>Espandi il layout</b> riduce il pannello a una colonna con le tre icone: toccane una per riaprirlo.</p>", "<p>{{wideBtn}} <b>Expand the layout</b> shrinks the panel to a column with the three icons: tap one to open it again.</p>"],
    ),
  },
  // ------------------------------------------------------------------ CONDIVIDERE
  {
    id: "salvare", g: "condividi", t: ["Salvare e aprire", "Saving and opening"],
    b: two(
      ["<ul><li>Il layout resta <b>in questo browser</b>: riaprendo dotty lo ritrovi.</li><li>{{saveBtn}} <b>Salva</b> scarica un file <code>.json</code> con tutto il layout, immagini comprese.</li><li>{{openBtn}} <b>Apri…</b> lo riapre, anche su un altro computer o telefono.</li></ul>",
       "<ul><li>The layout stays <b>in this browser</b>: open dotty again and it is there.</li><li>{{saveBtn}} <b>Save</b> downloads a <code>.json</code> file with the whole layout, images included.</li><li>{{openBtn}} <b>Open…</b> loads it back, on another computer or phone too.</li></ul>"],
      tip("Se cancelli i dati del browser perdi il layout salvato lì: per quelli importanti usa Salva.", "Clearing your browser data also clears the layout kept there: use Save for the ones that matter."),
    ),
  },
  {
    id: "esportare", g: "condividi", t: ["Esportare e stampare", "Exporting and printing"],
    b: two(
      ["<p>{{printBtn}} <b>Esporta…</b> crea:</p><ul><li><b>PDF</b>: A4 orizzontale o verticale, A3, oppure adattato al disegno, per stampare;</li><li><b>PNG</b>: un'immagine fino a 4 volte la risoluzione, per chat ed email;</li><li><b>SVG</b>: vettoriale, per chi lo ritocca con un programma di grafica.</li></ul><p>Lo sfondo può essere scuro o <b>bianco (per la stampa)</b>.</p>",
       "<p>{{printBtn}} <b>Export…</b> makes:</p><ul><li><b>PDF</b>: A4 landscape or portrait, A3, or fitted to the drawing, for printing;</li><li><b>PNG</b>: an image up to 4× the resolution, for chats and email;</li><li><b>SVG</b>: vector, for touching up in a design program.</li></ul><p>The background can be dark or <b>white (for printing)</b>.</p>"],
    ),
  },
  // ------------------------------------------------------------------ ESEMPI
  {
    id: "ex-orchestra", g: "esempi", t: ["Orchestra sinfonica", "Symphony orchestra"], ex: "orch",
    b: two(
      fig("orch", "Archi davanti, legni al centro, ottoni e percussioni dietro.", "Strings in front, woodwinds in the middle, brass and percussion at the back."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Orchestra</b> → <b>Orchestra completa</b>.</li><li>Nella scheda {{tabSec}} <b>Gruppi</b> controlla i nomi delle sezioni e i colori.</li><li>Sposta i leggii; con <b>Fila</b> collega quelli della stessa fila.</li><li>Scrivi i nomi dei musicisti sotto i dot.</li><li>{{printBtn}} Esporta in PDF A4 con sfondo bianco per il concerto.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Orchestra</b> → <b>Full orchestra</b>.</li><li>In the {{tabSec}} <b>Groups</b> tab check the section names and colours.</li><li>Move the desks; use <b>Row</b> to link the ones in the same row.</li><li>Type the players' names under the dots.</li><li>{{printBtn}} Export to an A4 PDF with a white background for the concert.</li></ol>"],
      used(["modelli", "gruppi", "dot", "esportare"]),
    ),
  },
  {
    id: "ex-uscita", g: "esempi", t: ["Uscita dal basso", "Building from the back"], sub: ["Calcio", "Football"], ex: "uscita",
    b: two(
      fig("uscita", "Portiere con palla, centrali larghi, il mediano si abbassa, terzini alti.", "Keeper on the ball, centre-backs split wide, the holding midfielder drops, full-backs high."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>4-3-3 · Con avversari</b>.</li><li>Allarga i due centrali verso le linee laterali e alza i terzini; il 6 si abbassa davanti al portiere.</li><li>Sposta gli avversari che pressano: due davanti ai centrali, uno sul 6.</li><li>Seleziona la palla e il portiere, premi <kbd>H</kbd>: la palla lo segue.</li><li>Con {{addArrow}} disegna i passaggi a tratto pieno e il movimento del 6 tratteggiato; curva le frecce che devono girare intorno agli avversari.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>4-3-3 · With opponents</b>.</li><li>Split the two centre-backs towards the touchlines and push the full-backs up; number 6 drops in front of the keeper.</li><li>Move the pressing opponents: two on the centre-backs, one on the 6.</li><li>Select the ball and the keeper, press <kbd>H</kbd>: the ball follows him.</li><li>With {{addArrow}} draw the passes solid and the 6's movement dashed; bend the arrows that must go around opponents.</li></ol>"],
      used(["modelli", "palla", "frecce"]),
    ),
  },
  {
    id: "ex-pressing", g: "esempi", t: ["Pressing alto", "High press"], sub: ["Calcio", "Football"], ex: "pressing",
    b: two(
      fig("pressing", "Le due punte vanno sui centrali, esterni sui terzini, il blocco sale.", "The front two jump the centre-backs, wide players on the full-backs, the block steps up."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>4-4-2 · Con avversari</b>.</li><li>Porta la squadra avversaria nella sua metà campo, con la palla a un centrale.</li><li>Alza i tuoi reparti: punte sui centrali, centrocampo a ridosso, difesa a metà campo.</li><li>Frecce tratteggiate arancioni per gli scatti in pressione: per le corse curve usa il cerchietto centrale.</li><li>Seleziona tutta la difesa con {{multi}} e spostala insieme per provare altezze diverse.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>4-4-2 · With opponents</b>.</li><li>Move the opponents into their half, with the ball at a centre-back.</li><li>Push your lines up: strikers on the centre-backs, midfield close behind, defence at halfway.</li><li>Dashed orange arrows for the pressing sprints: bend curved runs with the middle circle.</li><li>Select the whole back line with {{multi}} and move it together to try different heights.</li></ol>"],
      used(["modelli", "frecce", "selezione"]),
    ),
  },
  {
    id: "ex-contropiede", g: "esempi", t: ["Contropiede 3 contro 2", "3 v 2 counter-attack"], sub: ["Calcio", "Football"], ex: "contropiede",
    b: two(
      fig("contropiede", "Il 10 punta al centro, le ali allargano i due difensori.", "Number 10 drives at the centre, the wingers stretch the two defenders."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>Metà campo</b>.</li><li>Aggiungi tre dot del tuo gruppo con {{addSeat}} (o un doppio clic) e numerali 7, 10, 11.</li><li>Aggiungi due difensori e il portiere nel gruppo degli avversari.</li><li>Dai la palla al 10 e agganciala con <kbd>H</kbd>.</li><li>Una freccia piena per la conduzione, due tratteggiate e curve per gli inserimenti delle ali.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>Half pitch</b>.</li><li>Add three dots in your group with {{addSeat}} (or a double-click) and number them 7, 10, 11.</li><li>Add two defenders and the keeper in the opponents' group.</li><li>Give the ball to 10 and hook it with <kbd>H</kbd>.</li><li>A solid arrow for the dribble, two dashed curved ones for the wingers' runs.</li></ol>"],
      used(["dot", "gruppi", "palla", "frecce"]),
    ),
  },
  {
    id: "ex-corner", g: "esempi", t: ["Calcio d'angolo", "Corner kick"], sub: ["Calcio", "Football"], ex: "corner",
    b: two(
      fig("corner", "Attacchi al primo palo, al centro e al secondo palo; difesa a zona sull'area piccola.", "Runs to the near post, the middle and the far post; zonal defence on the six-yard box."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>Metà campo</b>.</li><li>Metti il battitore sulla bandierina con la palla.</li><li>Disponi gli attaccanti intorno al dischetto e i difensori sulla linea dell'area piccola.</li><li>La traiettoria del cross: una freccia piena molto curvata dalla bandierina al centro dell'area.</li><li>Gli inserimenti: frecce tratteggiate verso primo palo, centro e secondo palo, con un'<b>Etichetta</b> se vuoi dare un nome allo schema.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>Half pitch</b>.</li><li>Put the taker at the corner flag with the ball.</li><li>Place the attackers around the penalty spot and the defenders on the six-yard line.</li><li>The cross: a solid, strongly bent arrow from the flag to the middle of the box.</li><li>The runs: dashed arrows to the near post, middle and far post, with a <b>Label</b> if you want to name the routine.</li></ol>"],
      used(["frecce", "palla", "dot"]),
    ),
  },
  {
    id: "ex-punizione", g: "esempi", t: ["Punizione dal limite", "Free kick on the edge of the box"], sub: ["Calcio", "Football"], ex: "punizione",
    b: two(
      fig("punizione", "Barriera a 9,15 m dalla palla, portiere sul lato scoperto, tiro a giro.", "Wall 9.15 m from the ball, keeper on the open side, a curled shot."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>Metà campo</b>.</li><li>Metti la palla appena fuori dall'area e il tiratore dietro.</li><li>La barriera: quattro dot avversari più piccoli (<b>Dimensione</b>) affiancati; seleziona i quattro e usa <b>Allinea</b> e <b>Distribuisci</b>.</li><li>Il tiro: freccia piena arancione curvata sopra la barriera verso l'angolo.</li><li>Un compagno finge il tiro: freccia tratteggiata corta.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>Half pitch</b>.</li><li>Put the ball just outside the box and the taker behind it.</li><li>The wall: four smaller opponent dots (<b>Size</b>) side by side; select the four and use <b>Align</b> and <b>Distribute</b>.</li><li>The shot: a solid orange arrow bent over the wall towards the corner.</li><li>A team-mate runs over the ball: a short dashed arrow.</li></ol>"],
      used(["dot", "selezione", "frecce"]),
    ),
  },
  {
    id: "ex-rimessa", g: "esempi", t: ["Rimessa laterale", "Throw-in"], sub: ["Calcio", "Football"], ex: "rimessa",
    b: two(
      fig("rimessa", "Un compagno viene incontro, l'altro attacca la profondità.", "One team-mate comes short, the other runs in behind."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Calcio</b> → <b>a 11</b> → <b>Metà campo</b>.</li><li>Il 2 sulla linea laterale con la palla; il 7 e l'8 vicini, l'11 più avanti.</li><li>Marca ognuno con un avversario.</li><li>Movimenti: il 7 viene incontro (tratteggiata corta), l'11 scatta in profondità (tratteggiata arancione).</li><li>La rimessa lunga: freccia piena dal 2 allo spazio dietro la difesa.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Football</b> → <b>11-a-side</b> → <b>Half pitch</b>.</li><li>Number 2 on the touchline with the ball; 7 and 8 close by, 11 further up.</li><li>Mark each of them with an opponent.</li><li>Movements: 7 comes short (short dashed), 11 runs in behind (dashed orange).</li><li>The long throw: a solid arrow from 2 into the space behind the defence.</li></ol>"],
      used(["dot", "frecce", "palla"]),
    ),
  },
  {
    id: "ex-tavoli", g: "esempi", t: ["Tavoli rotondi", "Round tables"], sub: ["Eventi", "Events"], ex: "tavoli",
    b: two(
      fig("tavoli", "Cinque tavoli rotondi, un colore per ogni gruppo di invitati.", "Five round tables, one colour per group of guests."),
      ["<p>Si parte da un layout vuoto: niente modello, solo forme e dot.</p><ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Vuoto</b>.</li><li>{{addBox}} un box, <b>Forma</b> → <b>Cerchio</b>, <b>Diametro</b> 60, testo \"Tavolo 1\". Duplicalo con <kbd>Ctrl</kbd>+<kbd>D</kbd> per gli altri tavoli.</li><li>Nella scheda {{tabSec}} <b>Gruppi</b> crea un gruppo per famiglia o per tavolo.</li><li>Aggiungi gli invitati come dot intorno ai tavoli, con il nome sotto.</li><li>La torta? Un <b>Poligono</b> a 8 lati. Il palco? Un rettangolo con il testo \"Palco\".</li><li>{{printBtn}} Esporta in PDF A3 da appendere all'ingresso.</li></ol>",
       "<p>This one starts from an empty layout: no template, just shapes and dots.</p><ol class=\"steps\"><li>{{newBtn}} New… → <b>Empty</b>.</li><li>{{addBox}} a box, <b>Shape</b> → <b>Circle</b>, <b>Diameter</b> 60, text \"Table 1\". Duplicate it with <kbd>Ctrl</kbd>+<kbd>D</kbd> for the other tables.</li><li>In the {{tabSec}} <b>Groups</b> tab make a group per family or per table.</li><li>Add the guests as dots around the tables, with their names underneath.</li><li>The cake? An 8-sided <b>Polygon</b>. The stage? A rectangle with the text \"Stage\".</li><li>{{printBtn}} Export an A3 PDF to hang at the entrance.</li></ol>"],
      used(["box", "gruppi", "dot", "esportare"]),
    ),
  },
  {
    id: "ex-aula", g: "esempi", t: ["Aula o riunione", "Classroom or meeting"], sub: ["Eventi", "Events"], ex: "aula",
    b: two(
      fig("aula", "Banchi in file, un colore per gruppo di lavoro, l'uscita indicata con una freccia.", "Desks in rows, one colour per working group, the way out marked with an arrow."),
      ["<ol class=\"steps\"><li>{{newBtn}} Nuovo… → <b>Vuoto</b>.</li><li>Un rettangolo per la cattedra e uno per il primo banco; duplica i banchi e usa <b>Allinea</b> e <b>Distribuisci</b> per metterli in file ordinate.</li><li>Due dot per banco; un gruppo per ogni gruppo di lavoro.</li><li>Una freccia tratteggiata con l'<b>Etichetta</b> \"Uscita\" per il percorso di evacuazione.</li><li>Con una planimetria vera? Mettila come {{addImg}} immagine di sfondo e disegnaci sopra.</li></ol>",
       "<ol class=\"steps\"><li>{{newBtn}} New… → <b>Empty</b>.</li><li>A rectangle for the teacher's desk and one for the first desk; duplicate the desks and use <b>Align</b> and <b>Distribute</b> to set them in neat rows.</li><li>Two dots per desk; one group per working group.</li><li>A dashed arrow with the <b>Label</b> \"Exit\" for the evacuation route.</li><li>Got a real floor plan? Put it in as a {{addImg}} background image and build on top of it.</li></ol>"],
      used(["box", "selezione", "frecce", "immagini"]),
    ),
  },
  // ------------------------------------------------------------------ RIFERIMENTO
  {
    id: "tasti", g: "rif", t: ["Scorciatoie", "Shortcuts"],
    b: two(
      ["<p>Le trovi anche nell'app con {{keysBtn}}. Su Mac usa <kbd>⌘</kbd> al posto di <kbd>Ctrl</kbd>.</p><table><tr><td>Doppio clic sul vuoto</td><td>Nuovo dot</td></tr><tr><td><kbd>Ctrl</kbd>+trascina</td><td>Seleziona più elementi</td></tr><tr><td><kbd>Maiusc</kbd>+clic</td><td>Aggiungi o togli dalla selezione</td></tr><tr><td><kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd></td><td>Sposta di 1 (con <kbd>Maiusc</kbd> di 10)</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>A</kbd></td><td>Seleziona tutto</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>D</kbd></td><td>Duplica</td></tr><tr><td><kbd>Canc</kbd></td><td>Elimina</td></tr><tr><td><kbd>H</kbd></td><td>Aggancia o sgancia la palla</td></tr><tr><td><kbd>+</kbd> <kbd>−</kbd> <kbd>0</kbd></td><td>Zoom avanti, indietro, adatta</td></tr><tr><td><kbd>Spazio</kbd>+trascina</td><td>Sposta la vista</td></tr><tr><td><kbd>Esc</kbd></td><td>Esci dalla penna</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd></td><td>Annulla / ripeti</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Ctrl</kbd>+<kbd>O</kbd></td><td>Salva / apri un file</td></tr></table>",
       "<p>Also in the app under {{keysBtn}}. On a Mac use <kbd>⌘</kbd> instead of <kbd>Ctrl</kbd>.</p><table><tr><td>Double-click empty space</td><td>New dot</td></tr><tr><td><kbd>Ctrl</kbd>+drag</td><td>Select several items</td></tr><tr><td><kbd>Shift</kbd>+click</td><td>Add to or remove from the selection</td></tr><tr><td><kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd></td><td>Move by 1 (by 10 with <kbd>Shift</kbd>)</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>A</kbd></td><td>Select all</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>D</kbd></td><td>Duplicate</td></tr><tr><td><kbd>Delete</kbd></td><td>Delete</td></tr><tr><td><kbd>H</kbd></td><td>Hook or unhook the ball</td></tr><tr><td><kbd>+</kbd> <kbd>−</kbd> <kbd>0</kbd></td><td>Zoom in, out, fit</td></tr><tr><td><kbd>Space</kbd>+drag</td><td>Move the view</td></tr><tr><td><kbd>Esc</kbd></td><td>Leave the pen</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd></td><td>Undo / redo</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Ctrl</kbd>+<kbd>O</kbd></td><td>Save / open a file</td></tr></table>"],
    ),
  },
  {
    id: "privacy", g: "rif", t: ["Privacy", "Privacy"],
    b: two(
      ["<p>dotty non usa cookie, non ha account e non invia dati a nessuno: i layout restano nel tuo browser e nei file che salvi tu. Il sito è ospitato su GitHub Pages, che registra i dati tecnici delle visite (<a href=\"https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement\" rel=\"noopener\">informativa privacy di GitHub</a>).</p>",
       "<p>dotty uses no cookies, has no accounts and sends no data anywhere: your layouts stay in your browser and in the files you save. The site is hosted on GitHub Pages, which logs technical data about visits (<a href=\"https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement\" rel=\"noopener\">GitHub's privacy statement</a>).</p>"],
    ),
  },
];
