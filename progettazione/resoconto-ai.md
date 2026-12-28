# Resoconto del lavoro con l’AI

## Sessione 1

- **Richieste e pianificazione.** Ho usato l’AI per avviare il sito d’esame sulle cascate dell’Iguazú e seguire il lavoro passo passo. Abbiamo letto le tre pagine del PDF delle consegne e individuato i requisiti relativi a pagine, navigazione, accessibilità, adattamento agli schermi, dati, API, libreria CDN, documentazione e pubblicazione. Per leggere il PDF, in assenza degli strumenti PDF previsti, abbiamo usato PDFKit tramite Swift.
- **Struttura e stile.** Ho usato una base HTML, CSS e JavaScript senza framework, con `index.html`, `cascate.html`, `percorsi.html` e `flora-e-fauna.html`. Il CSS condiviso contiene la palette #D1C0A6, #153b32 e #109391. Per il corpo abbiamo scelto Inter tramite Google Fonts e per i titoli Copasetic NF con un carattere di riserva, in attesa di un file con licenza web verificata. Abbiamo creato una testata sticky con menu hamburger e predisposto immagini ampie.
- **Contenuti e immagini.** Abbiamo inserito percorsi dei due lati con collegamenti alle fonti per i biglietti, tre animali e tre piante. Per l’introduzione delle cascate ho fornito una foto, copiata in `immagini/cascate-iguazu.jpeg` con un testo alternativo. Ho controllato formato JPEG, dimensioni 1200 × 800 e percorso nel markup. La fonte e la licenza della foto restano da indicare se proviene da terzi. Dopo una prima bozza basata su UNESCO, abbiamo inserito il testo che ho fornito, con corsivi e attribuzione a Wikipedia e CC BY-SA 4.0. Il testo lungo è in `cascate.html` e la home mantiene una breve introduzione. L’AI lo aveva inizialmente collocato nella home e abbiamo corretto la posizione.
- **Verifiche e accessibilità.** Abbiamo controllato le quattro pagine a 375, 768 e 1280 px tramite un server HTTP locale temporaneo, poi chiuso. Le larghezze del documento coincidevano con quelle della viewport. Abbiamo verificato lingua italiana, titoli distinti, un solo h1 per pagina, gerarchia dei titoli, testo alternativo e navigazione con Tab ed Enter. Il focus è visibile con un contorno di 3 px. Il contrasto del testo principale è 6,93:1. L’accento originale aveva contrasto insufficiente per testo piccolo e focus, quindi abbiamo mantenuto il colore decorativo e usato #005653 per gli elementi informativi. Abbiamo anche scurito il testo delle schede.
- **Moodboard e documentazione.** Ho usato l’AI per creare `progettazione/moodboard.pdf` con palette, font, composizione e navigazione motivate. Abbiamo renderizzato e controllato visivamente il PDF. Il README documenta il progetto e le fonti.
- **API degli avvistamenti.** Abbiamo aggiunto sotto gli animali un riquadro iNaturalist che mostra nome, nome scientifico, conteggio e collegamento ai risultati. La richiesta usa osservazioni di animali di qualità research degli ultimi 30 giorni entro 25 km, con licenza CC BY-NC. Il riquadro si aggiorna al caricamento o tramite pulsante e gestisce caricamento, risultati, assenza di dati ed errori. È un aggiornamento dei dati disponibili, senza garanzia di presenza attuale degli animali. Abbiamo documentato endpoint, parametri, campi e licenza in `dati/SCHEMA.md` e nel README. La verifica dell’API dal browser e da GitHub Pages resta da completare.

## Sessione 2

- Ho chiesto all’AI di visualizzare sempre in maiuscolo il font Copasetic NF. L’AI ha controllato i selettori che usano il font e aggiunto `text-transform: uppercase` nel CSS condiviso per marchio, titoli e altri elementi che lo utilizzano. Il testo nel markup resta invariato.
- Ho verificato tramite ricerca nel CSS gli elementi associati al font. Non ho eseguito una verifica visiva nel browser.

## Sessione 3

- Ho chiesto all’AI di aggiungere al menu un collegamento alla pagina iniziale. È stato inserito come prima voce del menu nelle quattro pagine HTML, con `aria-current="page"` nella home.
- Ho controllato i collegamenti nel markup. Non ho eseguito una prova visiva nel browser.

## Sessione 3

- Ho chiesto all’AI di chiamare “Home” il collegamento alla pagina iniziale nel menu. L’AI ha aggiornato le quattro pagine HTML, mantenendo il collegamento a `index.html`.
- Ho verificato la presenza della nuova etichetta nei file. Non sono emersi problemi.
