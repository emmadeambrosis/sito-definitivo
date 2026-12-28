# Resoconto del lavoro con l’AI

## Sessione 1

- **Richieste e pianificazione.** Ho usato l’AI per avviare il sito d’esame sulle cascate dell’Iguazú e seguire il lavoro passo passo. Abbiamo letto le tre pagine del PDF delle consegne e individuato i requisiti relativi a pagine, navigazione, accessibilità, adattamento agli schermi, dati, API, libreria CDN, documentazione e pubblicazione. Per leggere il PDF, in assenza degli strumenti PDF previsti, abbiamo usato PDFKit tramite Swift.
- **Struttura e stile.** Ho usato una base HTML, CSS e JavaScript senza framework, con `index.html`, `cascate.html`, `percorsi.html` e `flora-e-fauna.html`. Il CSS condiviso contiene la palette #D1C0A6, #153b32 e #109391. Per il corpo abbiamo scelto Inter tramite Google Fonts e per i titoli Copasetic NF con un carattere di riserva, in attesa di un file con licenza web verificata. Abbiamo creato una testata sticky con menu hamburger e predisposto immagini ampie.
- **Contenuti e immagini.** Abbiamo inserito percorsi dei due lati con collegamenti alle fonti per i biglietti, tre animali e tre piante. Per l’introduzione delle cascate ho fornito una foto, copiata in `immagini/cascate-iguazu.jpeg` con un testo alternativo. Ho controllato formato JPEG, dimensioni 1200 × 800 e percorso nel markup. La fonte e la licenza della foto restano da indicare se proviene da terzi. Dopo una prima bozza basata su UNESCO, abbiamo inserito il testo che ho fornito, con corsivi e attribuzione a Wikipedia e CC BY-SA 4.0. Il testo lungo è in `cascate.html` e la home mantiene una breve introduzione. L’AI lo aveva inizialmente collocato nella home e abbiamo corretto la posizione.
- **Verifiche e accessibilità.** Abbiamo controllato le quattro pagine a 375, 768 e 1280 px tramite un server HTTP locale temporaneo, poi chiuso. Le larghezze del documento coincidevano con quelle della viewport. Abbiamo verificato lingua italiana, titoli distinti, un solo h1 per pagina, gerarchia dei titoli, testo alternativo e navigazione con Tab ed Enter. Il focus è visibile con un contorno di 3 px. Il contrasto del testo principale è 6,93:1. L’accento originale aveva contrasto insufficiente per testo piccolo e focus, quindi abbiamo mantenuto il colore decorativo e usato #005653 per gli elementi informativi. Abbiamo anche scurito il testo delle schede.
- **Moodboard e documentazione.** Ho usato l’AI per creare `progettazione/moodboard.pdf` con palette, font, composizione e navigazione motivate. Abbiamo renderizzato e controllato visivamente il PDF. Il README documenta il progetto e le fonti.
- **API degli avvistamenti.** Abbiamo aggiunto sotto gli animali un riquadro iNaturalist che mostra nome, nome scientifico, conteggio e collegamento ai risultati. La richiesta usa osservazioni di animali di qualità research degli ultimi 30 giorni entro 25 km, con licenza CC BY-NC. Il riquadro si aggiorna al caricamento o tramite pulsante e gestisce caricamento, risultati, assenza di dati ed errori. È un aggiornamento dei dati disponibili, senza garanzia di presenza attuale degli animali. Abbiamo documentato endpoint, parametri, campi e licenza in `dati/SCHEMA.md` e nel README. La verifica dell’API dal browser e da GitHub Pages resta da completare.

## Sessione 2

- Ho aggiunto al menu un collegamento alla pagina iniziale. È stato inserito come prima voce del menu nelle quattro pagine HTML, con `aria-current="page"` nella home.
- Ho controllato i collegamenti nel markup. Non ho eseguito una prova visiva nel browser.
- Ho chiamato “Home” il collegamento alla pagina iniziale nel menu. L’AI ha aggiornato le quattro pagine HTML, mantenendo il collegamento a `index.html`.
- Ho verificato la presenza della nuova etichetta nei file. Non sono emersi problemi.
- Ho allaragato il testo nella pagina delle cascate a tutto schermo. L’AI ha aggiunto una regola CSS specifica per schermi da 1000 px in su, con testo fino a 1050 px. Le altre pagine e il layout mobile mantengono le larghezze precedenti.
- La modifica è stata controllata nel codice. La verifica visiva nel browser resta da fare.
- Ho eliminato i numeri iniziali delle pagine. L’AI ha rimosso i prefissi 01, 02 e 03 dalle intestazioni e dalle schede della home.
- Ho verificato nel codice che i prefissi non fossero più presenti.
- Ho creato il foglio Google seguendo le indicazioni dell’AI e fornito il link CSV pubblicato.
- con l’AI ho collegato `percorsi.html` al foglio tramite `percorsi.js`, mantenendo le schede locali come riserva in caso di errore. Ha documentato i campi in `dati/SCHEMA.md`.
- Ho verificato la sintassi JavaScript con `node --check`. Il caricamento effettivo del CSV nel browser resta da verificare.
- Ho fornito all’AI il CSV pubblicato per flora e fauna.
- L’AI ha condiviso il lettore CSV tra le due pagine e previsto le schede locali in caso di errore. Ha aggiornato lo schema dei dati.
- La sintassi dei file JavaScript viene controllata con `node --check`. Il caricamento effettivo del foglio nel browser resta da verificare.

- Ho aggiunto in fondo alla home il meteo dei lati argentino e brasiliano. L’AI ha scelto Open-Meteo e creato due richieste per Puerto Iguazú e Foz do Iguaçu.
- Abbiamo aggiunto temperatura, condizioni, umidità e vento con messaggi di caricamento ed errore, attribuzione e layout adattabile. Il servizio gratuito è destinato a usi non commerciali.
- Ho verificato la sintassi JavaScript e due risposte effettive dell’API per le località. La visualizzazione nel browser resta da verificare.

## Sessione 3

- Ho fornito all'Ai le immagini da inserire all'interno del sito.
- Ho sistemato alcuni dati all'interno dei Fogli Google e mi sono assicurata che il collegamento funzionasse.
- Ho aggiornato alcuni titoli che non mi convincevano.
- Durante le modifiche ho controllato la sintassi dei file JavaScript e verificato i percorsi delle immagini nel codice.

## Sessione 4

- Ho aggiornato con l’AI [dati/SCHEMA.md](../dati/SCHEMA.md). Abbiamo letto i due CSV pubblicati e documentato campi, tipi, esempi, chiavi, relazioni, aggiornamenti e schema Mermaid. Al momento della verifica erano presenti 5 percorsi e 5 record di flora e fauna.
- Ho aggiornato il [README](../README.md) con l’indirizzo pubblico, la descrizione delle quattro pagine, i Fogli Google e i servizi integrati. L’AI ha verificato che l’indirizzo GitHub Pages restituisse la home.
- Ho specificato che tutte le fotografie sono state scattate da me. L’AI ha aggiunto l’attribuzione al README e ai footer delle quattro pagine e rimosso la nota sulle future attribuzioni.
- Ho chiesto di eliminare le sostituzioni automatiche di “Tucano” e “Scimmia cai” in `flora-fauna.js`. Il CSV pubblico conteneva già “Mariposa 88” e “Urraca”, con tipi e descrizioni corrispondenti. L’AI ha rimosso le sostituzioni e verificato la sintassi con `node --check flora-fauna.js`. Non è stato necessario modificare il foglio.
- Ho verificato con l’AI che `git diff --check` non segnalasse errori di spaziatura. In questa sessione non è stata eseguita una prova visiva delle pagine nel browser.

