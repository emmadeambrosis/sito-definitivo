# Iguazú — guida alle cascate

## Idea e pubblico

Una guida introduttiva per chi vuole conoscere le cascate dell’Iguazú e orientarsi tra i percorsi dei lati argentino e brasiliano, insieme alla flora e alla fauna della foresta. La guida è pensata per chi sta organizzando una visita o vuole esplorare il luogo online.

Il sito è online su [GitHub Pages](https://emmadeambrosis.github.io/sito-definitivo/).

## Pagine

- `index.html` — presentazione delle cascate, accesso alle sezioni e meteo stimato per Puerto Iguazú e Foz do Iguaçu.
- `cascate.html` — paesaggio e salti d’acqua, con fonti UNESCO e Wikipedia.
- `percorsi.html` — schede dei percorsi argentini e brasiliani dal foglio Google, con collegamenti ai dettagli e alle biglietterie ufficiali.
- `flora-e-fauna.html` — schede di animali e piante dal foglio Google e riquadro degli avvistamenti recenti da iNaturalist.

## Direzione visiva

- Moodboard: [progettazione/moodboard.pdf](progettazione/moodboard.pdf).
- Sfondo: `#D1C0A6`.
- Testo: `#153b32`.
- Colore secondario: `#109391`; per i testi piccoli il CSS usa una variante più scura, così resta leggibile sullo sfondo.
- Corpo: Inter, caricato da Google Fonts.
- Titoli: Copasetic NF. Il CSS usa quel nome con un carattere sostitutivo se il font non è installato. Per vederlo anche online servirà aggiungere al progetto un file webfont con licenza adatta.
- Le schede usano immagini locali quando disponibili e un segnaposto negli altri casi.

## Dati e servizi

Le schede provengono da due Fogli Google pubblicati come CSV, uno per i [percorsi](https://docs.google.com/spreadsheets/d/e/2PACX-1vRhg9LqC6J04oPJyvgOFHcGdw03RyRuw06CGWZGPqP7vPDjb6TT51O6wDjSLQscq5um4wVYLN_JZx4E/pub?gid=0&single=true&output=csv) e uno per [flora e fauna](https://docs.google.com/spreadsheets/d/e/2PACX-1vSZhFP0qFyXLGpx-8XTLUOxwKrwHj7_Dnw9gmOP8gKZD56gSRNIrRstYAoiifHYwRNxOnNzq2LMdQK-/pub?gid=0&single=true&output=csv). Le pagine li leggono a ogni apertura tramite `csv.js`, `percorsi.js` e `flora-fauna.js`. In caso di errore restano visibili le schede locali nell’HTML. Campi, quantità e modalità di aggiornamento sono descritti in [dati/SCHEMA.md](dati/SCHEMA.md).

La sezione “Avvistamenti recenti” in `flora-e-fauna.html` interroga l’API pubblica di [iNaturalist](https://api.inaturalist.org/v1/docs/), senza chiave, quando si apre la pagina o si preme “Aggiorna”. Mostra le specie animali con osservazioni verificate degli ultimi 30 giorni entro 25 km dalle cascate; riporta conteggi aggregati senza riprodurre immagini, non mostra nomi degli osservatori o coordinate precise e collega alla ricerca iNaturalist. Il riquadro gestisce caricamento, dati, nessun risultato ed errore.

La home usa [Open-Meteo](https://open-meteo.com/en/docs) per temperatura, condizioni, umidità e vento delle due città. I dati sono stime da modelli meteorologici, attribuite con licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it).

## Fonti e licenze

- Dati descrittivi sulle cascate: [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/303/).
- Testo di approfondimento in `cascate.html`: [Wikipedia, “Cascate dell’Iguazú”](https://it.wikipedia.org/wiki/Cascate_dell%27Iguaz%C3%BA), licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it).
- Percorsi e biglietti in Argentina: [Parque Nacional Iguazú](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades) e [tariffe ufficiali](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/tarifas).
- Percorsi e biglietti in Brasile: [Cataratas do Iguaçu](https://cataratasdoiguacu.com.br/o-passeio/) e [biglietteria ufficiale](https://tickets.cataratasdoiguacu.com.br/).
- Biodiversità: [Parque Nacional Iguazú](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/biodiversidad) e [ICMBio](https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/parna-do-iguacu/pagina/biodiversidade). I testi sono riassunti e le fonti sono indicate anche nella pagina.
- Tutte le fotografie presenti nel sito sono state scattate dall’autrice del progetto e si trovano in `immagini/`.
- Font Copasetic NF: verificare la licenza web prima di distribuire il file del font. Inter è caricato tramite Google Fonts.

## Strumenti AI

- ChatGPT/Codex: supporto alla progettazione, stesura e revisione del codice. Il resoconto è in `progettazione/resoconto-ai.md`.

## Pubblicazione

Il sito è pubblicato su [GitHub Pages](https://emmadeambrosis.github.io/sito-definitivo/) dal repository [sito-definitivo](https://github.com/emmadeambrosis/sito-definitivo). Le pagine sono in HTML, CSS e JavaScript e non richiedono un processo di compilazione.
