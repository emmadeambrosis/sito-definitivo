# Scheda dei dati

I dati delle schede provengono da due Fogli Google pubblicati in formato CSV. Le quantità seguenti si riferiscono alle righe dati dei CSV verificati, esclusa l’intestazione, e possono cambiare con gli aggiornamenti.

## Percorsi

Fonte [CSV dei percorsi](https://docs.google.com/spreadsheets/d/e/2PACX-1vRhg9LqC6J04oPJyvgOFHcGdw03RyRuw06CGWZGPqP7vPDjb6TT51O6wDjSLQscq5um4wVYLN_JZx4E/pub?gid=0&single=true&output=csv), letto da `percorsi.js` tramite `csv.js` per `percorsi.html`.

| Campo | Tipo nel CSV | Esempio | Uso |
|---|---|---|---|
| `nome` | stringa | `Paseo Superior` | Titolo della scheda |
| `paese` | stringa | `Argentina` | Raggruppamento in Argentina o Brasile |
| `parco` | stringa | `Parque Nacional Iguazú` | Nome del parco |
| `tipo` | stringa | `Passeggiata` | Etichetta del percorso |
| `distanza` | stringa, anche vuota | `1,85 km` | Valore con unità; assente per Trilha das Cataratas |
| `descrizione` | stringa | `Passerelle e scale avvicinano ad alcuni salti.` | Testo della scheda |
| `link` | stringa URL, facoltativa | `https://cataratasdoiguacu.com.br/o-passeio/` | Collegamento ai dettagli ufficiali |

Sono presenti **5 record**, di cui 3 per l’Argentina e 2 per il Brasile. Il codice richiede le intestazioni `nome`, `paese` e `descrizione` e mostra le righe con nome e paese riconosciuto. La distanza resta testo, anche quando contiene una virgola decimale.

## Flora e fauna

Fonte [CSV di flora e fauna](https://docs.google.com/spreadsheets/d/e/2PACX-1vSZhFP0qFyXLGpx-8XTLUOxwKrwHj7_Dnw9gmOP8gKZD56gSRNIrRstYAoiifHYwRNxOnNzq2LMdQK-/pub?gid=0&single=true&output=csv), letto da `flora-fauna.js` tramite `csv.js` per `flora-e-fauna.html`.

| Campo | Tipo nel CSV | Esempio | Uso |
|---|---|---|---|
| `nome` | stringa | `Coatì` | Titolo della scheda |
| `categoria` | stringa | `Fauna` | Raggruppamento Flora o Fauna |
| `tipo` | stringa | `Mammifero` | Etichetta descrittiva |
| `descrizione` | stringa | `Un grande albero della selva paranaense, che può raggiungere circa 40 metri d’altezza.` | Testo della scheda |

Sono presenti **5 record**, di cui 2 di flora e 3 di fauna. Il codice richiede tutte e quattro le intestazioni e mostra le righe con nome e categoria riconosciuta. Il riquadro iNaturalist usa una fonte separata.

## Chiavi e relazioni

I CSV non contengono identificatori univoci espliciti. `nome` è un’etichetta e non ha un vincolo di unicità. Non sono presenti chiavi esterne o relazioni tra i due fogli. `paese` e `categoria` sono usati per raggruppare le schede.

## Aggiornamento e visualizzazione

- **Responsabile** L’autrice del progetto ha creato e modificato i fogli Google.
- **Come** Le modifiche si effettuano nei fogli Google. Le pagine richiedono i CSV pubblicati a ogni caricamento, senza cache del browser. La pubblicazione deve restare attiva perché le modifiche siano disponibili al sito.
- **Stati** Durante la richiesta è mostrato il messaggio iniziale. Il codice gestisce anche dati vuoti ed errori. In caso di errore restano visibili le schede locali dell’HTML.
- **Fonti dei contenuti** I riferimenti ai parchi e alla biodiversità sono riportati nelle pagine e nel `README.md`. I CSV non dichiarano una licenza nei campi pubblicati.

## Schema

```mermaid
erDiagram
  PERCORSO {
    string nome
    string paese
    string parco
    string tipo
    string distanza
    string descrizione
    string link
  }
  FLORA_FAUNA {
    string nome
    string categoria
    string tipo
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

## Meteo Open-Meteo

La home usa `meteo.js` per richiedere condizioni attuali stimate da [Open-Meteo](https://open-meteo.com/en/docs) per Puerto Iguazú e Foz do Iguaçu.

L’endpoint `https://api.open-meteo.com/v1/forecast` riceve coordinate, fuso automatico e campi `temperature_2m`, `relative_humidity_2m`, `weather_code`, `wind_speed_10m`. Le schede gestiscono separatamente gli errori. I dati sono attribuiti a Open-Meteo con licenza CC BY 4.0. Il servizio gratuito è destinato a usi non commerciali secondo i [termini](https://open-meteo.com/en/terms).
