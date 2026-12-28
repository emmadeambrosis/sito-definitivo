# Iguazú — guida alle cascate

## Idea e pubblico

Una guida introduttiva per chi vuole conoscere le cascate dell’Iguazú e orientarsi tra i percorsi dei lati argentino e brasiliano, insieme alla flora e alla fauna della foresta. La bozza è pensata per chi sta organizzando una visita o vuole esplorare il luogo online.

## Pagine

- `index.html` — breve presentazione delle cascate e accesso alle sezioni.
- `cascate.html` — il paesaggio, i salti d’acqua e l’approfondimento descrittivo.
- `percorsi.html` — selezione provvisoria di percorsi e collegamenti ai siti ufficiali dei parchi e dei biglietti.
- `flora-e-fauna.html` — tre animali e tre piante della regione.

## Direzione visiva provvisoria

- Moodboard: [progettazione/moodboard.pdf](progettazione/moodboard.pdf).
- Sfondo: `#D1C0A6`.
- Testo: `#153b32`.
- Colore secondario: `#109391`; per i testi piccoli il CSS usa una variante più scura, così resta leggibile sullo sfondo.
- Corpo: Inter, caricato da Google Fonts.
- Titoli: Copasetic NF. Il CSS usa quel nome con un carattere sostitutivo se il font non è installato. Per vederlo anche online servirà aggiungere al progetto un file webfont con licenza adatta.
- Le aree bianche sono segnaposto per immagini da scegliere e attribuire.

## Dati e servizi

Le schede dei percorsi sono contenuti provvisori inseriti direttamente nell’HTML per valutare la composizione. La sorgente strutturata definitiva è ancora da scegliere; la bozza di schema è in `dati/SCHEMA.md`.

La sezione “Avvistamenti recenti” in `flora-e-fauna.html` interroga l’API pubblica di [iNaturalist](https://api.inaturalist.org/v2/docs/), senza chiave, quando si apre la pagina o si preme “Aggiorna”. Mostra le specie animali con osservazioni verificate degli ultimi 30 giorni entro 25 km dalle cascate; usa soltanto dati con licenza [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.it), non mostra nomi degli osservatori o coordinate precise e collega alla ricerca iNaturalist. Il riquadro gestisce caricamento, dati, nessun risultato ed errore.

## Libreria da CDN

Da scegliere in una fase successiva in base a una funzione reale del sito.

## Fonti e licenze

- Dati descrittivi sulle cascate: [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/303/).
- Testo di approfondimento in `cascate.html`: [Wikipedia, “Cascate dell’Iguazú”](https://it.wikipedia.org/wiki/Cascate_dell%27Iguaz%C3%BA), licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it).
- Percorsi e biglietti in Argentina: [Parque Nacional Iguazú](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades) e [tariffe ufficiali](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/tarifas).
- Percorsi e biglietti in Brasile: [Cataratas do Iguaçu](https://cataratasdoiguacu.com.br/o-passeio/) e [biglietteria ufficiale](https://tickets.cataratasdoiguacu.com.br/).
- Biodiversità: [Parque Nacional Iguazú](https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/biodiversidad) e [ICMBio](https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/parna-do-iguacu/pagina/biodiversidade). I testi sono riassunti e le fonti sono indicate anche nella pagina.
- Immagine introduttiva della pagina `cascate.html`: file fornito dall’autrice del progetto. Se proviene da terzi, aggiungere autore/fonte e licenza prima della consegna. Le altre immagini non sono ancora inserite.
- Font Copasetic NF: verificare la licenza web prima di distribuire il file del font. Inter è caricato tramite Google Fonts.

## Strumenti AI

- ChatGPT/Codex: supporto alla progettazione, stesura e revisione del codice. Il resoconto è in `progettazione/resoconto-ai.md`.

## Pubblicazione

Il sito sarà pubblicato su GitHub Pages dopo aver completato i requisiti e verificato le pagine ai viewport richiesti.
