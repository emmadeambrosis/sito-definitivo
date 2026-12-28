# Scheda dei dati

> Bozza: la sorgente verrà scelta dopo la ricerca delle fonti. I campi seguenti sono un’ipotesi da validare, non dati pubblicati.

## Entità: percorso

| Campo | Tipo | Esempio | Note |
|---|---|---|---|
| `id` | stringa | `sentiero-esempio` | Chiave univoca |
| `nome` | stringa | `Nome da verificare` | Nome ufficiale del percorso |
| `lato` | stringa | `Argentina` | Area geografica |
| `distanza_km` | numero | `2.5` | Unità in chilometri |
| `difficolta` | stringa | `facile` | Valore controllato |
| `descrizione` | stringa | `Descrizione da verificare` | Testo breve |

## Relazioni e quantità

Per la prima versione si prevede un elenco di percorsi indipendenti, ciascuno identificato da `id`. Quantità e campi saranno confermati con la fonte dati.

## Aggiornamento e visualizzazione

- **Chi aggiorna:** da definire in base alla sorgente scelta.
- **Come:** da definire; preferibilmente CSV pubblicato da un foglio Google.
- **Che cosa mostra la pagina:** elenco di percorsi con distanza, difficoltà e descrizione.
- **Stati richiesti:** caricamento, dati disponibili, nessun dato, errore.
- **Fonte e licenza:** da individuare e citare nella pagina.

## Schema

```mermaid
erDiagram
  PERCORSO {
    string id PK
    string nome
    string lato
    number distanza_km
    string difficolta
    string descrizione
  }
```

## API esterna: osservazioni iNaturalist

- **Endpoint:** `GET https://api.inaturalist.org/v2/observations/species_counts`.
- **Autenticazione:** nessuna chiave per la lettura delle osservazioni pubbliche.
- **Filtri:** coordinate approssimative delle cascate (`lat=-25.6953`, `lng=-54.4367`), raggio di 25 km, ultimi 30 giorni, sole specie del regno animale, qualità `research`, licenza `CC-BY-NC`.
- **Campi usati:** `results[].taxon.id`, `results[].taxon.name`, `results[].taxon.preferred_common_name`, `results[].count`.
- **Aggiornamento:** alla visita della pagina e con il pulsante “Aggiorna”; il conteggio è una fotografia dei dati iNaturalist disponibili al momento della richiesta, non un flusso continuo.
- **Visualizzazione:** nome comune (se disponibile), nome scientifico, numero di osservazioni e collegamento ai risultati iNaturalist per la specie nell’area.
- **Privacy:** il sito non mostra nomi degli osservatori né coordinate precise.
- **Fonte e licenza:** [iNaturalist API](https://api.inaturalist.org/v2/docs/); sono richiesti solo record con licenza [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.it). L’attribuzione e le note di licenza compaiono accanto alla sezione.
- **Stati della sezione:** caricamento, risultati, nessun risultato e errore; il problema dell’API resta confinato al riquadro.
