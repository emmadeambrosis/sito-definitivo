const foglioSpecie = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZhFP0qFyXLGpx-8XTLUOxwKrwHj7_Dnw9gmOP8gKZD56gSRNIrRstYAoiifHYwRNxOnNzq2LMdQK-/pub?gid=0&single=true&output=csv';

function creaSchedaSpecie(dati) {
  const articolo = document.createElement('article');
  articolo.className = 'specie';
  const spazio = document.createElement('div');
  spazio.className = 'immagine-vuota immagine-specie';
  spazio.textContent = 'Immagine';
  const corpo = document.createElement('div');
  corpo.className = 'testo-specie';
  const tipo = document.createElement('span');
  tipo.textContent = [dati.categoria, dati.tipo].filter(Boolean).join(' / ');
  const titolo = document.createElement('h3');
  titolo.textContent = dati.nome;
  const descrizione = document.createElement('p');
  descrizione.textContent = dati.descrizione;
  corpo.append(tipo, titolo, descrizione);
  articolo.append(spazio, corpo);
  return articolo;
}

async function caricaSpecie() {
  const stato = document.querySelector('#stato-specie');
  try {
    const risposta = await fetch(foglioSpecie, { cache: 'no-store' });
    if (!risposta.ok) throw new Error('Foglio non disponibile');
    const righe = leggiCsv(await risposta.text());
    const intestazioni = (righe.shift() || []).map(x => x.trim().toLowerCase());
    if (!['nome', 'categoria', 'tipo', 'descrizione'].every(x => intestazioni.includes(x))) {
      throw new Error('Intestazioni mancanti');
    }
    const dati = righe.map(r => Object.fromEntries(intestazioni.map((k, i) => [k, (r[i] || '').trim()])))
      .filter(r => r.nome && ['flora', 'fauna'].includes(r.categoria.toLowerCase()));
    const sezioni = [...document.querySelectorAll('[data-categoria]')];
    const gruppi = sezioni.map(s => dati.filter(r => r.categoria.toLowerCase() === s.dataset.categoria.toLowerCase()));
    sezioni.forEach((s, i) => {
      const elenco = s.querySelector('.schede-specie');
      elenco.replaceChildren(...gruppi[i].map(creaSchedaSpecie));
      if (!gruppi[i].length) {
        const messaggio = document.createElement('p');
        messaggio.textContent = 'Nessuna specie disponibile per questa categoria.';
        elenco.append(messaggio);
      }
    });
    stato.textContent = dati.length ? 'Specie aggiornate dal foglio Google.' : 'Il foglio non contiene specie disponibili.';
  } catch {
    stato.textContent = 'Impossibile caricare il foglio Google. Sono mostrate le schede locali. Riprova ricaricando la pagina.';
  }
}

caricaSpecie();
