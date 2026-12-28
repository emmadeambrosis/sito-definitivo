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

- **Endpoint:** `GET https://api.inaturalist.org/v1/observations/species_counts`.
- **Autenticazione:** nessuna chiave per la lettura delle osservazioni pubbliche.
- **Filtri:** coordinate approssimative delle cascate (`lat=-25.6953`, `lng=-54.4367`), raggio di 25 km, ultimi 30 giorni, sole specie del regno animale, qualità `research`.
- **Campi usati:** `results[].taxon.id`, `results[].taxon.name`, `results[].taxon.preferred_common_name`, `results[].count`.
- **Aggiornamento:** alla visita della pagina e con il pulsante “Aggiorna”; il conteggio è una fotografia dei dati iNaturalist disponibili al momento della richiesta, non un flusso continuo.
- **Visualizzazione:** nome comune (se disponibile), nome scientifico, numero di osservazioni e collegamento ai risultati iNaturalist per la specie nell’area.
- **Privacy:** il sito non mostra nomi degli osservatori né coordinate precise.
- **Fonte e licenza:** [iNaturalist API](https://api.inaturalist.org/v1/docs/); si mostrano conteggi aggregati senza immagini. Le licenze dei singoli record sono indicate su iNaturalist.
- **Stati della sezione:** caricamento, risultati, nessun risultato e errore; il problema dell’API resta confinato al riquadro.

## Percorsi da Google Fogli

La pagina `percorsi.html` legge il CSV pubblicato dal foglio Google tramite `percorsi.js`.

Le intestazioni previste sono `nome`, `paese`, `parco`, `tipo`, `distanza`, `descrizione`, `link`. Sono necessari `nome`, `paese` e `descrizione`. I paesi visualizzati sono Argentina e Brasile.

I dati sono richiesti a ogni caricamento della pagina. In caso di errore rimangono visibili le schede della bozza HTML con un messaggio di avviso. Il nome del parco è riportato nelle intestazioni delle due sezioni.

## Flora e fauna da Google Fogli

La pagina `flora-e-fauna.html` usa `flora-fauna.js` e il lettore condiviso `csv.js` per richiedere il CSV pubblicato a ogni apertura.

Le colonne sono `nome`, `categoria`, `tipo`, `descrizione`. La categoria deve essere Flora o Fauna. Le schede locali restano disponibili in caso di errore. Il riquadro iNaturalist è indipendente dal foglio.

## Meteo Open-Meteo

La home usa `meteo.js` per richiedere condizioni attuali stimate da [Open-Meteo](https://open-meteo.com/en/docs) per Puerto Iguazú e Foz do Iguaçu.

L’endpoint `https://api.open-meteo.com/v1/forecast` riceve coordinate, fuso automatico e campi `temperature_2m`, `relative_humidity_2m`, `weather_code`, `wind_speed_10m`. Le schede gestiscono separatamente gli errori. I dati sono attribuiti a Open-Meteo con licenza CC BY 4.0. Il servizio gratuito è destinato a usi non commerciali secondo i [termini](https://open-meteo.com/en/terms).
