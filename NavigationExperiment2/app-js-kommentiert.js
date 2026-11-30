/**
 * Lesefassung von app.js mit Erklärungen direkt im Quelltext.
 * Die Anwendung selbst bleibt in app.js unverändert.
 */

// Kapselt die Anwendung in einer sofort ausgeführten Funktion; ihre Variablen bleiben ausserhalb des globalen Namensraums.
(() => {
  // Aktiviert den strikten Modus, damit bestimmte Programmierfehler sofort sichtbar werden.
  'use strict';

  // Eine Kachelgruppe umfasst vier feste Rasterplätze und wird an Breakpoints als Einheit umgebrochen.
  // Beginnt die Konfiguration der Kachelgruppen. Reihenfolge und Plätze hier bestimmen das Raster.
  const groups = [
    [
      // Konfiguriert «Projekte» (ID `projekte`) mit Icon `layers` und Beschreibung «Projekte planen und steuern».
      { id: 'projekte', title: 'Projekte', description: 'Projekte planen und steuern', icon: 'layers' },
      // Konfiguriert «Aufgaben» (ID `aufgaben`) mit Icon `check-square` und Beschreibung «Aufgaben erledigen».
      { id: 'aufgaben', title: 'Aufgaben', description: 'Aufgaben erledigen', icon: 'check-square' },
      // Konfiguriert «Kunden» (ID `kunden`) mit Icon `users` und Beschreibung «Kunden und Kontakte verwalten». Der Tile wird zusätzlich violett markiert.
      { id: 'kunden', title: 'Kunden', description: 'Kunden und Kontakte verwalten', icon: 'users', purple: true },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
    ],
    [
      // Konfiguriert «Kalender» (ID `kalender`) mit Icon `calendar` und Beschreibung «Termine im Blick».
      { id: 'kalender', title: 'Kalender', description: 'Termine im Blick', icon: 'calendar' },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
      // Konfiguriert «Kontakte» (ID `kontakte`) mit Icon `contact` und Beschreibung «Kontaktdaten pflegen». Der Tile wird zusätzlich violett markiert.
      { id: 'kontakte', title: 'Kontakte', description: 'Kontaktdaten pflegen', icon: 'contact', purple: true },
      // Konfiguriert «Dokumente» (ID `dokumente`) mit Icon `document` und Beschreibung «Dateien zentral ablegen und teilen». Der Tile wird zusätzlich violett markiert.
      { id: 'dokumente', title: 'Dokumente', description: 'Dateien zentral ablegen und teilen', icon: 'document', purple: true },
    ],
    [
      // Konfiguriert «Team» (ID `team`) mit Icon `team` und Beschreibung «Rollen und Kapazitäten». Der Tile wird zusätzlich violett markiert.
      { id: 'team', title: 'Team', description: 'Rollen und Kapazitäten', icon: 'team', purple: true },
      // Konfiguriert «Berichte» (ID `berichte`) mit Icon `bars` und Beschreibung «Auswertungen und Übersichten».
      { id: 'berichte', title: 'Berichte', description: 'Auswertungen und Übersichten', icon: 'bars' },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
      // Konfiguriert «Finanzen» (ID `finanzen`) mit Icon `coins` und Beschreibung «Kosten, Rechnungen und Zahlungen».
      { id: 'finanzen', title: 'Finanzen', description: 'Kosten, Rechnungen und Zahlungen', icon: 'coins' },
    ],
    [
      // Konfiguriert «Zeiterfassung» (ID `zeiterfassung`) mit Icon `clock` und Beschreibung «Zeiten erfassen».
      { id: 'zeiterfassung', title: 'Zeiterfassung', description: 'Zeiten erfassen', icon: 'clock' },
      // Konfiguriert «Angebote» (ID `angebote`) mit Icon `offer` und Beschreibung «Angebote erstellen und versenden».
      { id: 'angebote', title: 'Angebote', description: 'Angebote erstellen und versenden', icon: 'offer' },
      // Konfiguriert «Freigaben» (ID `freigaben`) mit Icon `shield` und Beschreibung «Anfragen prüfen».
      { id: 'freigaben', title: 'Freigaben', description: 'Anfragen prüfen', icon: 'shield' },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
    ],
    [
      // Konfiguriert «Lager» (ID `lager`) mit Icon `package` und Beschreibung «Bestände und Waren». Der Tile wird zusätzlich violett markiert.
      { id: 'lager', title: 'Lager', description: 'Bestände und Waren', icon: 'package', purple: true },
      // Konfiguriert «Aufträge» (ID `auftraege`) mit Icon `clipboard` und Beschreibung «Aufträge planen und abwickeln». Der Tile wird zusätzlich violett markiert.
      { id: 'auftraege', title: 'Aufträge', description: 'Aufträge planen und abwickeln', icon: 'clipboard', purple: true },
      // Konfiguriert «Einkauf» (ID `einkauf`) mit Icon `cart` und Beschreibung «Bedarfe anfragen und bestellen». Der Tile wird zusätzlich violett markiert.
      { id: 'einkauf', title: 'Einkauf', description: 'Bedarfe anfragen und bestellen', icon: 'cart', purple: true },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
    ],
    [
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
      // Konfiguriert «Anlagen» (ID `anlagen`) mit Icon `settings` und Beschreibung «Anlagen verwalten».
      { id: 'anlagen', title: 'Anlagen', description: 'Anlagen verwalten', icon: 'settings' },
      // Konfiguriert «Nachrichten» (ID `nachrichten`) mit Icon `mail` und Beschreibung «Intern kommunizieren». Der Tile wird zusätzlich violett markiert.
      { id: 'nachrichten', title: 'Nachrichten', description: 'Intern kommunizieren', icon: 'mail', purple: true },
      // Konfiguriert «Wissen» (ID `wissen`) mit Icon `book` und Beschreibung «Informationen und Anleitungen».
      { id: 'wissen', title: 'Wissen', description: 'Informationen und Anleitungen', icon: 'book' },
    ],
    [
      // Konfiguriert «Personal» (ID `personal`) mit Icon `team` und Beschreibung «Mitarbeitende und Rollen verwalten».
      { id: 'personal', title: 'Personal', description: 'Mitarbeitende und Rollen verwalten', icon: 'team' },
      // Konfiguriert «Reisen» (ID `reisen`) mit Icon `briefcase` und Beschreibung «Dienstreisen organisieren». Der Tile wird zusätzlich violett markiert.
      { id: 'reisen', title: 'Reisen', description: 'Dienstreisen organisieren', icon: 'briefcase', purple: true },
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
      // Konfiguriert «Support» (ID `support`) mit Icon `headset` und Beschreibung «Hilfe und Anfragen».
      { id: 'support', title: 'Support', description: 'Hilfe und Anfragen', icon: 'headset' },
    ],
    [
      // Lässt diesen Platz frei; er kann im Anordnungsmodus als Ablageziel dienen.
      null,
      // Konfiguriert «Statistik» (ID `statistik`) mit Icon `bars` und Beschreibung «Kennzahlen im Blick». Der Tile wird zusätzlich violett markiert.
      { id: 'statistik', title: 'Statistik', description: 'Kennzahlen im Blick', icon: 'bars', purple: true },
      // Konfiguriert «Einstellungen» (ID `einstellungen`) mit Icon `settings` und Beschreibung «System konfigurieren».
      { id: 'einstellungen', title: 'Einstellungen', description: 'System konfigurieren', icon: 'settings' },
      // Konfiguriert «Automationen» (ID `automationen`) mit Icon `zap` und Beschreibung «Abläufe automatisieren». Der Tile wird zusätzlich violett markiert.
      { id: 'automationen', title: 'Automationen', description: 'Abläufe automatisieren', icon: 'zap', purple: true },
    ],
  ];
  // Flacht die Gruppen für Suche und Trefferliste ab und entfernt leere Slots.
  const tiles = groups.flat().filter(Boolean);


  // Wurzelelement des Dokuments; darüber steuert das Skript globale Theme- und Skalierungswerte.
  const root = document.documentElement;
  // HTML-Elemente und Statusvariablen Der Rahmen der skalierten Referenzfläche aus `index.html`.
  const frame = document.getElementById('stage-frame');
  // HTML-Elemente und Statusvariablen Der Container, in den die Kachelgruppen eingefügt werden.
  const layout = document.getElementById('tile-layout');
  // HTML-Elemente und Statusvariablen Das Texteingabefeld für die Suche.
  const search = document.getElementById('tile-search');
  // HTML-Elemente und Statusvariablen Das Formular, das Suchfeld und Trefferliste zusammenhält.
  const searchForm = document.getElementById('search-form');
  // HTML-Elemente und Statusvariablen Die gesamte aufklappbare Trefferliste.
  const searchResults = document.getElementById('search-results');
  // HTML-Elemente und Statusvariablen Der Container nur für die einzelnen Suchtreffer.
  const searchResultList = document.getElementById('search-result-list');
  // HTML-Elemente und Statusvariablen Die Glocken-Schaltfläche im Kopfbereich.
  const notificationsButton = document.getElementById('notifications-button');
  // HTML-Elemente und Statusvariablen Die Profil-Schaltfläche im Kopfbereich.
  const profileButton = document.getElementById('profile-button');
  // HTML-Elemente und Statusvariablen Eine Liste mit Benachrichtigungs- und Profil-Popover.
  const panels = [document.getElementById('notifications-panel'), document.getElementById('profile-panel')];
  // Map für den schnellen Zugriff von Kachel-ID auf Button.
  const tileButtons = new Map();
  // Setzt «Projekte» als anfängliche Auswahl.
  let selectedTileId = 'projekte';
  // Merkt den Toast-Timer, damit neue Meldungen die vorherige Ausblendung abbrechen können.
  let toastTimer;
  // Merkt den Timer für die verzögerte Ansage der Suchtreffer.
  let searchTimer;
  // Index des aktiven Suchtreffers; −1 steht für «keiner ausgewählt».
  let activeResultIndex = -1;
  // Steuert, ob Drag-and-drop zum Anordnen aktiv ist.
  let arranging = false;
  // Enthält während eines Ziehvorgangs Quelle, Vorschau und Drop-Ziel; sonst ist kein Drag aktiv.
  let dragState = null;

  // SVG-Symbol erzeugen Definiert einen Helfer, der das gewünschte Symbol als SVG-Element erzeugt.
  function makeIcon(name) {
    // SVG-Symbol erzeugen Legt die Variable `svg` an oder aktualisiert sie im Abschnitt «SVG-Symbol erzeugen».
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    // SVG-Symbol erzeugen Legt die Variable `use` an oder aktualisiert sie im Abschnitt «SVG-Symbol erzeugen».
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    // SVG-Symbol erzeugen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «SVG-Symbol erzeugen».
    svg.setAttribute('aria-hidden', 'true');
    // SVG-Symbol erzeugen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «SVG-Symbol erzeugen».
    use.setAttribute('href', `#i-${name}`);
    // SVG-Symbol erzeugen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («SVG-Symbol erzeugen»).
    svg.append(use);
    // SVG-Symbol erzeugen Gibt einen Wert zurück oder beendet die aktuelle Funktion frühzeitig im Abschnitt «SVG-Symbol erzeugen».
    return svg;
  }

  // Baut das Kachelraster neu auf; derselbe Weg wird nach dem Verschieben erneut genutzt.
  function buildTiles() {
    // Entfernt zuerst den alten Rasterinhalt, damit beim Neuaufbau nichts doppelt erscheint.
    layout.replaceChildren();
    // Leert den ID-zu-Button-Index, der beim Aufbau neu gefüllt wird.
    tileButtons.clear();
    // Durchläuft die Gruppen in ihrer festgelegten Reihenfolge.
    groups.forEach((group, index) => {
      // Kachelgruppen aufbauen Legt die Variable `groupElement` an oder aktualisiert sie im Abschnitt «Kachelgruppen aufbauen».
      const groupElement = document.createElement('div');
      groupElement.className = 'tile-group';
      // Kachelgruppen aufbauen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Kachelgruppen aufbauen».
      groupElement.setAttribute('role', 'group');
      // Kachelgruppen aufbauen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Kachelgruppen aufbauen».
      groupElement.setAttribute('aria-label', `Kachelgruppe ${index + 1}`);

      // Durchläuft alle Rasterplätze der aktuellen Gruppe, auch die absichtlich leeren.
      group.forEach((tile, slotIndex) => {
        // Unterscheidet einen leeren Platz von einer Kachel.
        if (!tile) {
          // Kachelgruppen aufbauen Erzeugt für einen leeren Platz ein einfaches HTML-Element.
          const gap = document.createElement('span');
          gap.className = 'tile-gap';
          // Kachelgruppen aufbauen Verbirgt die rein optische Lücke vor Screenreadern.
          gap.setAttribute('aria-hidden', 'true');
          // Kachelgruppen aufbauen Speichert die Gruppennummer direkt am Element, damit Drag-and-Drop das Ziel wiederfindet.
          gap.dataset.groupIndex = String(index);
          // Kachelgruppen aufbauen Speichert die Slot-Nummer innerhalb der Gruppe am Element.
          gap.dataset.slotIndex = String(slotIndex);
          // Kachelgruppen aufbauen Fügt die leere Zelle in die Gruppe ein.
          groupElement.append(gap);
          // Überspringt diesen Slot: ein freier Platz bekommt keinen Kachelbutton.
          return;
        }

        // Kachelgruppen aufbauen Erzeugt den Button für eine echte Kachel.
        const button = document.createElement('button');
        button.type = 'button';
        // Kachelgruppen aufbauen Setzt die Grundklasse und ergänzt bei violetten Kacheln die Farbklasse.
        button.className = `tile${tile.purple ? ' tile--purple' : ''}`;
        // Meldet die Auswahl mit `aria-pressed` auch für Screenreader.
        button.setAttribute('aria-pressed', String(tile.id === selectedTileId));

        // Kachelgruppen aufbauen Erzeugt den Container für das Kachelsymbol.
        const icon = document.createElement('span');
        icon.className = 'tile-icon';
        // Kachelgruppen aufbauen Fügt das passende SVG-Symbol anhand des Datensatzes ein.
        icon.append(makeIcon(tile.icon));

        // Kachelgruppen aufbauen Erzeugt den Container für Titel und Beschreibung.
        const copy = document.createElement('span');
        copy.className = 'tile-copy';
        // Kachelgruppen aufbauen Erzeugt das Textelement für den Titel.
        const title = document.createElement('span');
        title.className = 'tile-title';
        // Kachelgruppen aufbauen Setzt den Titel als Text; HTML in den Daten wird nicht interpretiert.
        title.textContent = tile.title;
        // Kachelgruppen aufbauen Erzeugt das Textelement für die Beschreibung.
        const description = document.createElement('span');
        description.className = 'tile-description';
        // Kachelgruppen aufbauen Setzt den Beschreibungstext der Kachel.
        description.textContent = tile.description;
        // Kachelgruppen aufbauen Ordnet Titel und Beschreibung untereinander im Textcontainer an.
        copy.append(title, description);
        // Kachelgruppen aufbauen Ordnet Symbol und Text innerhalb des Buttons an.
        button.append(icon, copy);
        // Ein Klick wählt diese Kachel aus.
        button.addEventListener('click', () => selectTile(tile));
        // Startet das Ziehen und übergibt die aktuelle Gruppe und Slotposition als Quelle.
        button.addEventListener('pointerdown', event => startTileDrag(event, tile, button, index, slotIndex));
        // Kachelgruppen aufbauen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Kachelgruppen aufbauen»).
        groupElement.append(button);
        // Speichert den erzeugten Button unter seiner Kachel-ID, damit er später fokussiert werden kann.
        tileButtons.set(tile.id, button);
      });
      // Kachelgruppen aufbauen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Kachelgruppen aufbauen»).
      layout.append(groupElement);
    });
  }


  // Initialisiert die Drag-Vorschau und merkt den ursprünglichen Kachelplatz.
  function startTileDrag(event, tile, button, groupIndex, slotIndex) {
    // Lässt andere Maustasten und Ziehen ausserhalb des Anordnungsmodus unbehandelt.
    if (!arranging || event.button !== 0) return;
    // Ziehen beginnen Verhindert das native Browser-Verhalten für diesen Zeigerdruck.
    event.preventDefault();

    // Erfasst die sichtbaren Abmessungen der Originalkachel für die Vorschau.
    const rect = button.getBoundingClientRect();
    // Liest den Bühnenzoom aus CSS; bei fehlendem Wert wird 1:1 verwendet.
    const scale = Number.parseFloat(getComputedStyle(root).getPropertyValue('--stage-scale')) || 1;
    // Kopiert den Kachelbutton samt Inhalt als frei bewegliche Vorschau.
    const preview = button.cloneNode(true);
    // Ziehen beginnen Kennzeichnet die Kopie als Drag-Vorschau für die CSS-Gestaltung.
    preview.classList.add('tile-preview');
    // Ziehen beginnen Entfernt den Auswahlzustand von der reinen Vorschaukopie.
    preview.removeAttribute('aria-pressed');
    // Fixiert die Vorschau am Browserfenster, nicht im Grid-Fluss.
    preview.style.position = 'fixed';
    preview.style.left = `${rect.left}px`;
    preview.style.top = `${rect.top}px`;
    // Korrigiert die Breite um den Bühnenzoom, damit der Klon gleich gross aussieht.
    preview.style.width = `${rect.width / scale}px`;
    // Korrigiert die Höhe mit demselben Faktor.
    preview.style.height = `${rect.height / scale}px`;
    // Skaliert den Klon wieder auf die sichtbare Grösse der Originalkachel.
    preview.style.transform = `scale(${scale})`;
    // Ziehen beginnen Fügt die Vorschau direkt in den Dokumentkörper ein, damit sie über dem Raster liegt.
    document.body.append(preview);

    // Legt den Zustand für den laufenden Drag an.
    dragState = {
      // Ziehen beginnen Unterstützt den Abschnitt «Ziehen beginnen»; Details ergeben sich aus dem Ausdruck links.
      tile, button, preview, groupIndex, slotIndex,
      // Noch kein Ziel gewählt: die Zielindizes werden erst über einem freien Feld gesetzt.
      targetGroupIndex: null, targetSlotIndex: null,
      // Merkt Startpunkt des Zeigers und dass es vorerst noch ein Klick sein könnte.
      startX: event.clientX, startY: event.clientY, moved: false,
    };
    // Behält die Zeigersteuerung auch ausserhalb des Originalbuttons.
    button.setPointerCapture(event.pointerId);
    // Ziehen beginnen Verbindet Zeigerbewegungen mit der Aktualisierungsfunktion.
    button.addEventListener('pointermove', moveTileDrag);
    // Beendet den Drag nach dem Loslassen genau einmal.
    button.addEventListener('pointerup', endTileDrag, { once: true });
    // Räumt den Drag auch bei einem vom Browser abgebrochenen Zeigerkontakt auf.
    button.addEventListener('pointercancel', endTileDrag, { once: true });
  }

  // Ziehen aktualisieren Aktualisiert Vorschau und mögliches Ablageziel bei jeder Zeigerbewegung.
  function moveTileDrag(event) {
    // Ziehen aktualisieren Prüft eine Bedingung, bevor der Abschnitt «Ziehen aktualisieren» fortfährt.
    if (!dragState) return;
    // Speichert `dragState` unter `{ preview, button }` für den folgenden Ablauf «Vorschau bewegen».
    const { preview, button } = dragState;
    // Erst nach sechs Pixeln Bewegung zählt die Interaktion als Drag; so bleibt normales Klicken möglich.
    if (Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY) > 6) dragState.moved = true;

    // Ziehen aktualisieren Legt die Variable `previewRect` an oder aktualisiert sie im Abschnitt «Ziehen aktualisieren».
    const previewRect = preview.getBoundingClientRect();
    preview.style.left = `${event.clientX - previewRect.width / 2}px`;
    preview.style.top = `${event.clientY - previewRect.height / 2}px`;

    // Sucht unter dem Zeiger einen freien Rasterplatz.
    const gap = document.elementFromPoint(event.clientX, event.clientY)?.closest('.tile-gap');
    // Hebt den momentan getroffenen freien Platz hervor und entfernt die Markierung von den übrigen.
    layout.querySelectorAll('.tile-gap').forEach(cell => cell.classList.toggle('drop-slot', cell === gap));
    // Speichert die Gruppe des aktuellen Drop-Ziels.
    dragState.targetGroupIndex = gap ? Number(gap.dataset.groupIndex) : null;
    // Speichert den Slot des aktuellen Drop-Ziels.
    dragState.targetSlotIndex = gap ? Number(gap.dataset.slotIndex) : null;

    // Ziehen aktualisieren Wenn eine freie Zelle getroffen wurde, wird die Vorschau genau dort positioniert.
    if (gap) {
      // Ziehen aktualisieren Legt die Variable `rect` an oder aktualisiert sie im Abschnitt «Ziehen aktualisieren».
      const rect = gap.getBoundingClientRect();
      preview.style.left = `${rect.left}px`;
      preview.style.top = `${rect.top}px`;
    }
    // Verbirgt die Originalkachel erst nach Beginn einer echten Ziehbewegung.
    button.classList.toggle('is-dragging', dragState.moved);
  }

  // Loslassen und nur in freie Zellen verschieben Schliesst einen aktiven Ziehvorgang ab.
  function endTileDrag() {
    // Loslassen und nur in freie Zellen verschieben Prüft eine Bedingung, bevor der Abschnitt «Loslassen und nur in freie Zellen verschieben» fortfährt.
    if (!dragState) return;
    // Liest die Drag-Daten aus, bevor der Zustand gelöscht wird.
    const { tile, button, preview, groupIndex, slotIndex, targetGroupIndex, targetSlotIndex, moved } = dragState;
    // Loslassen und nur in freie Zellen verschieben Entfernt den Bewegungs-Handler von der ursprünglichen Kachel.
    button.removeEventListener('pointermove', moveTileDrag);
    // Loslassen und nur in freie Zellen verschieben Macht die Quellkachel wieder sichtbar.
    button.classList.remove('is-dragging');
    // Loslassen und nur in freie Zellen verschieben Entfernt die Hervorhebung von allen freien Zellen.
    layout.querySelectorAll('.tile-gap').forEach(cell => cell.classList.remove('drop-slot'));
    // Entfernt den visuellen Vorschau-Klon.
    preview.remove();
    // Setzt den Drag-Zustand zurück.
    dragState = null;

    // Loslassen und nur in freie Zellen verschieben Zusätzlicher Schutz vor einem Klick, der nach einem Ziehen ausgelöst werden könnte.
    if (moved) {
      // Erzeugt einen einmaligen Handler, um den Klick nach dem Ziehen abzufangen.
      const suppressClick = event => {
        // Loslassen und nur in freie Zellen verschieben Verhindert das Standardverhalten dieses nachfolgenden Klicks.
        event.preventDefault();
        // Loslassen und nur in freie Zellen verschieben Stoppt die weitere Verarbeitung des Klicks, insbesondere die Kachelauswahl.
        event.stopImmediatePropagation();
        // Loslassen und nur in freie Zellen verschieben Entfernt den Klick-Unterdrücker, sobald er gebraucht wurde.
        button.removeEventListener('click', suppressClick, true);
      };
      // Registriert den Klickschutz in der Capture-Phase vor den normalen Klickaktionen.
      button.addEventListener('click', suppressClick, true);
      // Loslassen und nur in freie Zellen verschieben Räumt ihn nach einer halben Sekunde auch dann auf, wenn kein Klick folgt.
      window.setTimeout(() => button.removeEventListener('click', suppressClick, true), 500);
    }
    // Ein Klick ohne Ziehbewegung verändert die Kachelposition nicht.
    if (!moved) return;
    // Prüft, ob das Ziehen auf einem freien Rasterplatz endete.
    if (targetGroupIndex === null || targetSlotIndex === null) {
      // Meldet, dass ein freier Zielplatz nötig ist.
      toast('Ziehe die Kachel auf einen freien Platz.');
      // Loslassen und nur in freie Zellen verschieben Gibt einen Wert zurück oder beendet die aktuelle Funktion frühzeitig im Abschnitt «Loslassen und nur in freie Zellen verschieben».
      return;
    }
    // Bricht ab, wenn Ziel inzwischen belegt ist oder Quelle nicht mehr zur gezogenen Kachel passt.
    if (groups[targetGroupIndex][targetSlotIndex] !== null || groups[groupIndex][slotIndex] !== tile) return;

    // Gibt den ursprünglichen Slot frei.
    groups[groupIndex][slotIndex] = null;
    // Setzt die Kachel auf den freien Zielslot; belegte Kacheln werden nicht getauscht.
    groups[targetGroupIndex][targetSlotIndex] = tile;
    // Rendert das Grid mit der aktualisierten Platzverteilung.
    buildTiles();
    // Bestätigt die Verschiebung mit dem Namen der Kachel.
    toast(`${tile.title} verschoben.`);
  }


  // Schaltet den Anordnungsmodus ein oder aus.
  function setArrangeMode(enabled) {
    arranging = enabled;
    // Anordnen-Modus umschalten Schaltet die passende CSS-Klasse ein oder aus; sie macht freie Zellen anklickbar.
    layout.classList.toggle('is-arranging', enabled);
    // Anordnen-Modus umschalten Findet den Anordnen-Button im HTML.
    const button = document.getElementById('arrange-button');
    // Anordnen-Modus umschalten Aktualisiert den zugänglichen Ein/Aus-Zustand des Buttons.
    button.setAttribute('aria-pressed', String(enabled));
    // Anordnen-Modus umschalten Ändert den sichtbaren Buttontext passend zum Modus.
    button.textContent = enabled ? 'Anordnen beenden' : 'Kacheln anordnen';
    // Gibt eine kurze Rückmeldung zum Anordnungsmodus.
    toast(enabled ? 'Ziehe Kacheln auf freie Plätze.' : 'Anordnen beendet.');
  }


  // Skaliert die Referenzbühne auf Desktop und überlässt kleineren Ansichten das flexible CSS-Layout.
  function fitReferenceCanvas() {
    // Referenzfläche an die Fensterbreite anpassen Legt die Variable `width` an oder aktualisiert sie im Abschnitt «Referenzfläche an die Fensterbreite anpassen».
    const width = document.documentElement.clientWidth;
    // Use the same media query as CSS: clientWidth excludes a desktop scrollbar.
    // Referenzfläche an die Fensterbreite anpassen Prüft eine Bedingung, bevor der Abschnitt «Referenzfläche an die Fensterbreite anpassen» fortfährt.
    if (window.matchMedia('(max-width: 1199px)').matches) {
      // Referenzfläche an die Fensterbreite anpassen Unterstützt den Abschnitt «Referenzfläche an die Fensterbreite anpassen»; Details ergeben sich aus dem Ausdruck links.
      frame.style.removeProperty('width');
      // Referenzfläche an die Fensterbreite anpassen Unterstützt den Abschnitt «Referenzfläche an die Fensterbreite anpassen»; Details ergeben sich aus dem Ausdruck links.
      frame.style.removeProperty('height');
      // Referenzfläche an die Fensterbreite anpassen Unterstützt den Abschnitt «Referenzfläche an die Fensterbreite anpassen»; Details ergeben sich aus dem Ausdruck links.
      root.style.setProperty('--stage-scale', '1');
      // Referenzfläche an die Fensterbreite anpassen Gibt einen Wert zurück oder beendet die aktuelle Funktion frühzeitig im Abschnitt «Referenzfläche an die Fensterbreite anpassen».
      return;
    }
    // Berechnet den Desktop-Zoom zur 1920-Pixel-Referenzbreite; eine Vergrösserung über 100 % ist ausgeschlossen.
    const scale = Math.min(1, width / 1920);
    // Referenzfläche an die Fensterbreite anpassen Unterstützt den Abschnitt «Referenzfläche an die Fensterbreite anpassen»; Details ergeben sich aus dem Ausdruck links.
    root.style.setProperty('--stage-scale', String(scale));
    frame.style.width = `${1920 * scale}px`;
    frame.style.height = `${1080 * scale}px`;
  }


  // Zeigt eine Meldung kurzzeitig als Toast an.
  function toast(message) {
    // Bricht einen vorherigen Toast-Timer ab, damit die neue Nachricht ihre volle Zeit sichtbar bleibt.
    window.clearTimeout(toastTimer);
    // Toast-Hinweis anzeigen Legt die Variable `container` an oder aktualisiert sie im Abschnitt «Toast-Hinweis anzeigen».
    const container = document.getElementById('toast-root');
    // Toast-Hinweis anzeigen Legt die Variable `node` an oder aktualisiert sie im Abschnitt «Toast-Hinweis anzeigen».
    const node = document.createElement('div');
    node.className = 'toast';
    // Toast-Hinweis anzeigen Legt die Variable `text` an oder aktualisiert sie im Abschnitt «Toast-Hinweis anzeigen».
    const text = document.createElement('span');
    text.textContent = message;
    // Toast-Hinweis anzeigen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Toast-Hinweis anzeigen»).
    node.append(makeIcon('check'), text);
    // Ersetzt den Inhalt des Elements vollständig durch den neu berechneten Zustand.
    container.replaceChildren(node);
    // Blendet die Meldung nach 2,6 Sekunden aus.
    toastTimer = window.setTimeout(() => container.replaceChildren(), 2600);
  }


  // Schliesst Benachrichtigungs- und Profil-Popover gemeinsam.
  function closePanels() {
    // Popover schliessen Wiederholt die angehängte Aktion für jedes Element der Liste im Abschnitt «Popover schliessen».
    panels.forEach(panel => { panel.hidden = true; });
    // Popover schliessen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Popover schliessen».
    notificationsButton.setAttribute('aria-expanded', 'false');
    // Popover schliessen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Popover schliessen».
    profileButton.setAttribute('aria-expanded', 'false');
  }

  // Wählt eine Kachel aus und beendet zuvor offene Menüs oder Suchvorschläge.
  function selectTile(tile) {
    // Kachel auswählen Unterstützt den Abschnitt «Kachel auswählen»; Details ergeben sich aus dem Ausdruck links.
    closePanels();
    // Kachel auswählen Unterstützt den Abschnitt «Kachel auswählen»; Details ergeben sich aus dem Ausdruck links.
    closeSearchResults();
    // Speichert die Auswahl anhand der Kachel-ID.
    selectedTileId = tile.id;
    // Setzt `aria-pressed` nur bei der gewählten Kachel auf aktiv.
    tileButtons.forEach((button, id) => button.setAttribute('aria-pressed', String(id === tile.id)));
    // Kachel auswählen Unterstützt den Abschnitt «Kachel auswählen»; Details ergeben sich aus dem Ausdruck links.
    toast(`${tile.title} ausgewählt.`);
  }


  // Aktualisiert das Farbschema und speichert es standardmässig im Browser.
  function setTheme(theme, persist = true) {
    // Light-/Dark-Mode setzen Legt die Variable `dark` an oder aktualisiert sie im Abschnitt «Light-/Dark-Mode setzen».
    const dark = theme === 'dark';
    // Setzt das Theme am Wurzelelement; CSS wählt anhand davon Light oder Dark Mode.
    root.dataset.theme = dark ? 'dark' : 'light';
    // Light-/Dark-Mode setzen Legt die Variable `action` an oder aktualisiert sie im Abschnitt «Light-/Dark-Mode setzen».
    const action = dark ? 'Light Mode aktivieren' : 'Dark Mode aktivieren';
    // Light-/Dark-Mode setzen Legt die Variable `button` an oder aktualisiert sie im Abschnitt «Light-/Dark-Mode setzen».
    const button = document.getElementById('theme-button');
    // Light-/Dark-Mode setzen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Light-/Dark-Mode setzen».
    button.setAttribute('aria-label', action);
    button.title = action;
    // Light-/Dark-Mode setzen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Light-/Dark-Mode setzen».
    button.setAttribute('aria-pressed', String(dark));
    // Ersetzt den Inhalt des Elements vollständig durch den neu berechneten Zustand.
    button.replaceChildren(makeIcon(dark ? 'sun' : 'moon'));
    // Light-/Dark-Mode setzen Legt die Variable `profileTheme` an oder aktualisiert sie im Abschnitt «Light-/Dark-Mode setzen».
    const profileTheme = document.getElementById('profile-theme-button');
    // Light-/Dark-Mode setzen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Light-/Dark-Mode setzen».
    profileTheme.querySelector('use').setAttribute('href', dark ? '#i-sun' : '#i-moon');
    profileTheme.querySelector('span').textContent = dark ? 'Zum Light Mode wechseln' : 'Zum Dark Mode wechseln';
    // Passt die Browserfarbe des Tabs an das aktive Theme an.
    document.querySelector('meta[name="theme-color"]').content = dark ? '#102330' : '#e9f2ff';
    // Light-/Dark-Mode setzen Prüft eine Bedingung, bevor der Abschnitt «Light-/Dark-Mode setzen» fortfährt.
    if (persist) {
      // Speichert das Theme lokal; gesperrter Speicher soll die App nicht stoppen.
      try { localStorage.setItem('klarwerk-theme', root.dataset.theme); } catch { /* Bei deaktiviertem lokalem Speicher bleibt der Prototyp trotzdem nutzbar. */ }
    }
  }


  // Sucht Kacheln über Titel und Beschreibung.
  function matchingTiles() {
    // Normalisiert die Eingabe für einen nicht case-sensitiven Vergleich in deutscher Sprache.
    const query = search.value.trim().toLocaleLowerCase('de');
    // Gibt nur Kacheln zurück, deren Titel oder Beschreibung den Suchtext enthalten.
    return tiles.filter(tile => `${tile.title} ${tile.description}`.toLocaleLowerCase('de').includes(query));
  }


  // Markiert den aktiven Treffer und kann ihn in den sichtbaren Bereich scrollen.
  function setActiveResult(index, ensureVisible = false) {
    activeResultIndex = index;
    // Suchtreffer-Tastaturauswahl steuern Legt die Variable `options` an oder aktualisiert sie im Abschnitt «Suchtreffer-Tastaturauswahl steuern».
    const options = Array.from(searchResultList.children);
    // Aktualisiert die Screenreader-Auswahlmarkierung für alle Treffer.
    options.forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    // Suchtreffer-Tastaturauswahl steuern Legt die Variable `active` an oder aktualisiert sie im Abschnitt «Suchtreffer-Tastaturauswahl steuern».
    const active = options[index];
    // Suchtreffer-Tastaturauswahl steuern Prüft eine Bedingung, bevor der Abschnitt «Suchtreffer-Tastaturauswahl steuern» fortfährt.
    if (active) {
      // Suchtreffer-Tastaturauswahl steuern Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Suchtreffer-Tastaturauswahl steuern».
      search.setAttribute('aria-activedescendant', active.id);
      // Suchtreffer-Tastaturauswahl steuern Prüft eine Bedingung, bevor der Abschnitt «Suchtreffer-Tastaturauswahl steuern» fortfährt.
      if (ensureVisible) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    // Suchtreffer-Tastaturauswahl steuern Unterstützt den Abschnitt «Suchtreffer-Tastaturauswahl steuern»; Details ergeben sich aus dem Ausdruck links.
    } else {
      // Suchtreffer-Tastaturauswahl steuern Unterstützt den Abschnitt «Suchtreffer-Tastaturauswahl steuern»; Details ergeben sich aus dem Ausdruck links.
      search.removeAttribute('aria-activedescendant');
    }
  }


  // Schliesst die Vorschlagsliste und hebt die aktive Auswahl auf.
  function closeSearchResults() {
    searchResults.hidden = true;
    // Suchliste schliessen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Suchliste schliessen».
    search.setAttribute('aria-expanded', 'false');
    // Suchliste schliessen Unterstützt den Abschnitt «Suchliste schliessen»; Details ergeben sich aus dem Ausdruck links.
    setActiveResult(-1);
  }


  // Begrenzt die Höhe der Trefferliste auf den sichtbaren Platz unter dem Suchfeld.
  function resizeSearchResults() {
    // Höhe der Suchliste begrenzen Prüft eine Bedingung, bevor der Abschnitt «Höhe der Suchliste begrenzen» fortfährt.
    if (searchResults.hidden) return;
    // Verwendet den visuellen Viewport, etwa wenn eine mobile Bildschirmtastatur eingeblendet ist.
    const viewport = window.visualViewport;
    // Höhe der Suchliste begrenzen Legt die Variable `viewportBottom` an oder aktualisiert sie im Abschnitt «Höhe der Suchliste begrenzen».
    const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    // Höhe der Suchliste begrenzen Legt die Variable `available` an oder aktualisiert sie im Abschnitt «Höhe der Suchliste begrenzen».
    const available = viewportBottom - searchForm.getBoundingClientRect().bottom - 20;
    // Übergibt den verfügbaren Platz als CSS-Wert, begrenzt auf 0 bis 360 Pixel.
    searchResults.style.setProperty('--search-results-room', `${Math.max(0, Math.min(360, available))}px`);
  }


  // Übernimmt einen Suchtreffer und fokussiert danach dessen Kachel.
  function activateSearchResult(tile) {
    search.value = '';
    // Suchtreffer aktivieren Unterstützt den Abschnitt «Suchtreffer aktivieren»; Details ergeben sich aus dem Ausdruck links.
    updateSearch();
    // Suchtreffer aktivieren Unterstützt den Abschnitt «Suchtreffer aktivieren»; Details ergeben sich aus dem Ausdruck links.
    selectTile(tile);
    // Suchtreffer aktivieren Legt die Variable `button` an oder aktualisiert sie im Abschnitt «Suchtreffer aktivieren».
    const button = tileButtons.get(tile.id);
    // Setzt den Tastaturfokus auf die Zielkachel, ohne sofortiges automatisches Scrollen.
    button.focus({ preventScroll: true });
    // Scrollt die gewählte Kachel anschliessend kontrolliert in die Mitte.
    button.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' });
  }


  // Erzeugt die Optionen der aktuellen Trefferliste neu.
  function showSearchResults(matches) {
    // Entfernt alte Treffer, damit nur Ergebnisse der aktuellen Eingabe stehen.
    searchResultList.replaceChildren();
    // Erstellt für jeden Treffer eine bedienbare Option.
    matches.forEach((tile, index) => {
      // Suchtreffer anzeigen Legt die Variable `option` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const option = document.createElement('button');
      option.type = 'button';
      // Vergibt eine stabile ID, die der aktive Suchtreffer referenzieren kann.
      option.id = `search-option-${tile.id}`;
      option.className = `search-result${tile.purple ? ' search-result--purple' : ''}`;
      // Kennzeichnet die Schaltfläche als Option der Suchliste.
      option.setAttribute('role', 'option');
      // Suchtreffer anzeigen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Suchtreffer anzeigen».
      option.setAttribute('aria-selected', 'false');
      // Nimmt die Option aus der normalen Tab-Reihenfolge; die Liste wird per Pfeiltasten bedient.
      option.tabIndex = -1;
      // Suchtreffer anzeigen Legt die Variable `icon` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const icon = document.createElement('span');
      icon.className = 'search-result-icon';
      // Suchtreffer anzeigen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Suchtreffer anzeigen».
      icon.setAttribute('aria-hidden', 'true');
      // Suchtreffer anzeigen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Suchtreffer anzeigen»).
      icon.append(makeIcon(tile.icon));
      // Suchtreffer anzeigen Legt die Variable `copy` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const copy = document.createElement('span');
      copy.className = 'search-result-copy';
      // Suchtreffer anzeigen Legt die Variable `title` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = tile.title;
      // Suchtreffer anzeigen Legt die Variable `description` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const description = document.createElement('span');
      description.className = 'search-result-description';
      description.textContent = tile.description;
      // Suchtreffer anzeigen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Suchtreffer anzeigen»).
      copy.append(title, description);
      // Suchtreffer anzeigen Legt die Variable `arrow` an oder aktualisiert sie im Abschnitt «Suchtreffer anzeigen».
      const arrow = makeIcon('chevron');
      // Fügt die Zustandsklasse für die folgende Darstellung hinzu.
      arrow.classList.add('search-result-chevron');
      // Suchtreffer anzeigen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Suchtreffer anzeigen»).
      option.append(icon, copy, arrow);
      // Öffnet bei Klick genau die Kachel dieses Treffers.
      option.addEventListener('click', () => activateSearchResult(tile));
      // Suchtreffer anzeigen Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Suchtreffer anzeigen».
      option.addEventListener('pointerenter', event => {
        // Ändert die aktive Option nur beim Maus-Hover, nicht bei Touch.
        if (event.pointerType === 'mouse') setActiveResult(index);
      });
      // Suchtreffer anzeigen Hängt erzeugte Elemente an ihr übergeordnetes HTML-Element an («Suchtreffer anzeigen»).
      searchResultList.append(option);
    });
    // Zeigt Anzahl der Treffer oder «Keine Treffer».
    document.getElementById('search-result-count').textContent = matches.length ? `${matches.length} Treffer` : 'Keine Treffer';
    // Schaltet die Leerzustandsmeldung nur bei null Treffern ein.
    document.getElementById('empty-search').hidden = matches.length > 0;
    searchResults.hidden = false;
    // Suchtreffer anzeigen Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Suchtreffer anzeigen».
    search.setAttribute('aria-expanded', 'true');
    // Suchtreffer anzeigen Unterstützt den Abschnitt «Suchtreffer anzeigen»; Details ergeben sich aus dem Ausdruck links.
    setActiveResult(-1);
    // Suchtreffer anzeigen Unterstützt den Abschnitt «Suchtreffer anzeigen»; Details ergeben sich aus dem Ausdruck links.
    resizeSearchResults();
  }


  // Synchronisiert Kacheldimmung, Suchliste und Statusansage mit der aktuellen Eingabe.
  function updateSearch() {
    // Suche aktualisieren Legt die Variable `query` an oder aktualisiert sie im Abschnitt «Suche aktualisieren».
    const query = search.value.trim();
    // Suche aktualisieren Legt die Variable `matches` an oder aktualisiert sie im Abschnitt «Suche aktualisieren».
    const matches = matchingTiles();
    // Erstellt ein Set der Treffer-IDs, damit Nichttreffer schnell erkannt werden.
    const matchIds = new Set(matches.map(tile => tile.id));
    // Dimmt Kacheln ausserhalb der Treffermenge; ohne Suchtext bleibt alles unverändert.
    tileButtons.forEach((button, id) => button.classList.toggle('is-dimmed', Boolean(query) && !matchIds.has(id)));
    // Suche aktualisieren Prüft eine Bedingung, bevor der Abschnitt «Suche aktualisieren» fortfährt.
    if (query && document.activeElement === search) showSearchResults(matches);
    // Suche aktualisieren Unterstützt den Abschnitt «Suche aktualisieren»; Details ergeben sich aus dem Ausdruck links.
    else closeSearchResults();
    // Bricht den noch ausstehenden Timer ab.
    window.clearTimeout(searchTimer);
    // Plant den angegebenen Ablauf zeitverzögert ein.
    searchTimer = window.setTimeout(() => {
      // Ansage an Hilfstechnologien unterscheidet null, einen oder mehrere Treffer.
      document.getElementById('search-status').textContent = query ? (matches.length === 1 ? '1 passender Arbeitsbereich.' : `${matches.length} passende Arbeitsbereiche.`) : '';
    // Suche aktualisieren Unterstützt den Abschnitt «Suche aktualisieren»; Details ergeben sich aus dem Ausdruck links.
    }, 220);
  }


  // Schaltet ein Popover um und stellt sicher, dass nie mehrere offen bleiben.
  function togglePanel(panel, button) {
    // Popover umschalten Legt die Variable `open` an oder aktualisiert sie im Abschnitt «Popover umschalten».
    const open = panel.hidden;
    // Popover umschalten Unterstützt den Abschnitt «Popover umschalten»; Details ergeben sich aus dem Ausdruck links.
    closePanels();
    panel.hidden = !open;
    // Popover umschalten Setzt ein HTML-Attribut für die zugängliche oder sichtbare Darstellung im Abschnitt «Popover umschalten».
    button.setAttribute('aria-expanded', String(open));
  }


  // Erzeugt beim Start die Kacheloberfläche.
  buildTiles();
  // Seite initialisieren Unterstützt den Abschnitt «Seite initialisieren»; Details ergeben sich aus dem Ausdruck links.
  fitReferenceCanvas();
  // Wendet das initiale Theme an, ohne es erneut in den Speicher zu schreiben.
  setTheme(root.dataset.theme, false);
  // Seite initialisieren Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Seite initialisieren».
  window.addEventListener('resize', fitReferenceCanvas);
  // Seite initialisieren Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Seite initialisieren».
  window.addEventListener('resize', resizeSearchResults);
  // Aktualisiert die Trefferliste beim Scrollen; `passive` lässt das Scrollen flüssig.
  window.addEventListener('scroll', resizeSearchResults, { passive: true });
  // Seite initialisieren Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Seite initialisieren».
  window.visualViewport?.addEventListener('resize', resizeSearchResults);
  // Seite initialisieren Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Seite initialisieren».
  window.visualViewport?.addEventListener('scroll', resizeSearchResults);
  // Korrigiert den Bühnenzoom nach dem Laden der Schriftarten.
  document.fonts?.ready.then(fitReferenceCanvas);
  // Seite initialisieren Greift auf ein Browser- oder Dokumentobjekt zu, um «Seite initialisieren» umzusetzen.
  document.fonts?.ready.then(resizeSearchResults);


  // Kopfzeilen-Schaltflächen verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Kopfzeilen-Schaltflächen verbinden».
  document.getElementById('theme-button').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  // Kopfzeilen-Schaltflächen verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Kopfzeilen-Schaltflächen verbinden».
  document.getElementById('arrange-button').addEventListener('click', event => setArrangeMode(event.currentTarget.getAttribute('aria-pressed') !== 'true'));
  // Kopfzeilen-Schaltflächen verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Kopfzeilen-Schaltflächen verbinden».
  document.getElementById('profile-theme-button').addEventListener('click', () => { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); closePanels(); });
  // Kopfzeilen-Schaltflächen verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Kopfzeilen-Schaltflächen verbinden».
  notificationsButton.addEventListener('click', () => {
    // Kopfzeilen-Schaltflächen verbinden Unterstützt den Abschnitt «Kopfzeilen-Schaltflächen verbinden»; Details ergeben sich aus dem Ausdruck links.
    togglePanel(panels[0], notificationsButton);
    // Holt `#notification-dot` aus dem HTML, um es im Abschnitt «Kopfzeilen-Aktionen» zu steuern.
    document.getElementById('notification-dot').hidden = true;
  });
  // Kopfzeilen-Schaltflächen verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Kopfzeilen-Schaltflächen verbinden».
  profileButton.addEventListener('click', () => togglePanel(panels[1], profileButton));

  // Behandelt Klicks ausserhalb der Header-Menüs und der Suche.
  document.addEventListener('click', event => {
    // Klicks und Fokus ausserhalb behandeln Prüft eine Bedingung, bevor der Abschnitt «Klicks und Fokus ausserhalb behandeln» fortfährt.
    if (!event.target.closest('.header-panel, .notification-button, .profile-button')) closePanels();
    // Klicks und Fokus ausserhalb behandeln Prüft eine Bedingung, bevor der Abschnitt «Klicks und Fokus ausserhalb behandeln» fortfährt.
    if (!event.target.closest('.global-search')) closeSearchResults();
  });
  // Klicks und Fokus ausserhalb behandeln Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Klicks und Fokus ausserhalb behandeln».
  document.addEventListener('focusin', event => {
    // Klicks und Fokus ausserhalb behandeln Prüft eine Bedingung, bevor der Abschnitt «Klicks und Fokus ausserhalb behandeln» fortfährt.
    if (!searchForm.contains(event.target)) closeSearchResults();
  });

  // Globaler Handler für Tastenkürzel und Escape.
  document.addEventListener('keydown', event => {
    // Erkennt sowohl Windows/Linux `Ctrl+K` als auch macOS `Cmd+K`.
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      // Unterbindet die Browser-Standardaktion, damit die App den Ablauf selbst steuern kann.
      event.preventDefault();
      // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
      search.focus();
      // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
      search.select();
      // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
      updateSearch();
    }
    // Behandelt Escape zum Schliessen von Suchliste, Popovers und Suchtext.
    if (event.key === 'Escape') {
      // Tastaturkürzel und Escape behandeln Prüft eine Bedingung, bevor der Abschnitt «Tastaturkürzel und Escape behandeln» fortfährt.
      if (!searchResults.hidden) {
        // Unterbindet die Browser-Standardaktion, damit die App den Ablauf selbst steuern kann.
        event.preventDefault();
        // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
        search.focus();
        // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
        closeSearchResults();
        // Tastaturkürzel und Escape behandeln Gibt einen Wert zurück oder beendet die aktuelle Funktion frühzeitig im Abschnitt «Tastaturkürzel und Escape behandeln».
        return;
      }
      // Ermittelt, ob und welches Popover geöffnet ist.
      const activePanel = panels.findIndex(panel => !panel.hidden);
      // Tastaturkürzel und Escape behandeln Unterstützt den Abschnitt «Tastaturkürzel und Escape behandeln»; Details ergeben sich aus dem Ausdruck links.
      closePanels();
      // Tastaturkürzel und Escape behandeln Prüft eine Bedingung, bevor der Abschnitt «Tastaturkürzel und Escape behandeln» fortfährt.
      if (activePanel >= 0) (activePanel === 0 ? notificationsButton : profileButton).focus();
      // Tastaturkürzel und Escape behandeln Prüft eine Bedingung, bevor der Abschnitt «Tastaturkürzel und Escape behandeln» fortfährt.
      if (search.value) { search.value = ''; updateSearch(); }
    }
  });

  // Aktualisiert Suchtreffer direkt nach jeder Eingabe.
  search.addEventListener('input', updateSearch);
  // Suchfeld-Ereignisse verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Suchfeld-Ereignisse verbinden».
  search.addEventListener('focus', () => { closePanels(); updateSearch(); });
  // Suchfeld-Ereignisse verbinden Verbindet ein Ereignis mit seiner Reaktion im Abschnitt «Suchfeld-Ereignisse verbinden».
  search.addEventListener('click', updateSearch);
  // Verhindert Fokusverlust beim Anklicken einer Option; so kann der Suchtreffer-Click sauber verarbeitet werden.
  searchResultList.addEventListener('mousedown', event => event.preventDefault());
  // Bedient die Trefferliste mit Auf- und Abwärtspfeilen.
  search.addEventListener('keydown', event => {
    // Suchtreffer mit Pfeiltasten wechseln Prüft eine Bedingung, bevor der Abschnitt «Suchtreffer mit Pfeiltasten wechseln» fortfährt.
    if (event.isComposing || !['ArrowDown', 'ArrowUp'].includes(event.key) || !search.value.trim()) return;
    // Suchtreffer mit Pfeiltasten wechseln Legt die Variable `matches` an oder aktualisiert sie im Abschnitt «Suchtreffer mit Pfeiltasten wechseln».
    const matches = matchingTiles();
    // Suchtreffer mit Pfeiltasten wechseln Prüft eine Bedingung, bevor der Abschnitt «Suchtreffer mit Pfeiltasten wechseln» fortfährt.
    if (!matches.length) return;
    // Unterbindet die Browser-Standardaktion, damit die App den Ablauf selbst steuern kann.
    event.preventDefault();
    // Suchtreffer mit Pfeiltasten wechseln Prüft eine Bedingung, bevor der Abschnitt «Suchtreffer mit Pfeiltasten wechseln» fortfährt.
    if (searchResults.hidden) showSearchResults(matches);
    // Berechnet den nächsten Treffer und lässt die Auswahl am Listenende zyklisch weiterlaufen.
    const next = event.key === 'ArrowDown' ? activeResultIndex + 1 : (activeResultIndex < 0 ? matches.length - 1 : activeResultIndex - 1);
    // Suchtreffer mit Pfeiltasten wechseln Unterstützt den Abschnitt «Suchtreffer mit Pfeiltasten wechseln»; Details ergeben sich aus dem Ausdruck links.
    setActiveResult((next + matches.length) % matches.length, true);
  });

  // Öffnet beim Absenden des Suchformulars den aktiven Treffer.
  searchForm.addEventListener('submit', event => {
    // Unterbindet die Browser-Standardaktion, damit die App den Ablauf selbst steuern kann.
    event.preventDefault();
    // Suchformular absenden Legt die Variable `matches` an oder aktualisiert sie im Abschnitt «Suchformular absenden».
    const matches = matchingTiles();
    // Suchformular absenden Prüft eine Bedingung, bevor der Abschnitt «Suchformular absenden» fortfährt.
    if (!matches.length) return;
    // Nimmt den markierten Treffer oder – falls keiner markiert ist – den ersten Treffer.
    activateSearchResult(matches[activeResultIndex] || matches[0]);
  });

  // Macht das Home-Logo zum Rücksprung auf den Startzustand.
  document.getElementById('home-button').addEventListener('click', () => {
    search.value = '';
    // Startseite zurücksetzen Unterstützt den Abschnitt «Startseite zurücksetzen»; Details ergeben sich aus dem Ausdruck links.
    updateSearch();
    // Startseite zurücksetzen Unterstützt den Abschnitt «Startseite zurücksetzen»; Details ergeben sich aus dem Ausdruck links.
    closePanels();
    // Setzt «Projekte» wieder als aktive Kachel.
    selectedTileId = 'projekte';
    // Startseite zurücksetzen Wiederholt die angehängte Aktion für jedes Element der Liste im Abschnitt «Startseite zurücksetzen».
    tileButtons.forEach((button, id) => button.setAttribute('aria-pressed', String(id === 'projekte')));
    // Startseite zurücksetzen Greift auf ein Browser- oder Dokumentobjekt zu, um «Startseite zurücksetzen» umzusetzen.
    window.scrollTo({ top: 0, behavior: 'auto' });
  });
// Datei-Umgebung schliessen Schliesst den Funktionsaufruf aus Zeile 1 und damit den privaten Gültigkeitsbereich.
})();

