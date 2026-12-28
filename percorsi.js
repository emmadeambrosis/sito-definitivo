const foglioPercorsi = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRhg9LqC6J04oPJyvgOFHcGdw03RyRuw06CGWZGPqP7vPDjb6TT51O6wDjSLQscq5um4wVYLN_JZx4E/pub?gid=0&single=true&output=csv';


function creaSchedaPercorso(dati) {
  const articolo = document.createElement('article');
  articolo.className = 'card-percorso';
  const spazio = document.createElement('div');
  spazio.className = 'immagine-vuota immagine-card';
  spazio.textContent = 'Immagine';
  const corpo = document.createElement('div');
  corpo.className = 'testo-card';
  const etichetta = document.createElement('span');
  etichetta.className = 'etichetta';
  etichetta.textContent = [dati.tipo, dati.distanza].filter(Boolean).join(' · ');
  const titolo = document.createElement('h3');
  titolo.textContent = dati.nome;
  const descrizione = document.createElement('p');
  descrizione.textContent = dati.descrizione;
  corpo.append(etichetta, titolo, descrizione);
  try {
    const url = new URL(dati.link);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = 'Dettagli ufficiali ↗';
      corpo.append(link);
    }
  } catch { /* Il collegamento è facoltativo. */ }
  articolo.append(spazio, corpo);
  return articolo;
}

async function caricaPercorsi() {
  const stato = document.querySelector('#stato-percorsi');
  try {
    const risposta = await fetch(foglioPercorsi, { cache: 'no-store' });
    if (!risposta.ok) throw new Error('Foglio non disponibile');
    const righe = leggiCsv(await risposta.text());
    const intestazioni = (righe.shift() || []).map(x => x.trim().toLowerCase());
    if (!['nome', 'paese', 'descrizione'].every(x => intestazioni.includes(x))) throw new Error('Intestazioni mancanti');
    const dati = righe.map(r => Object.fromEntries(intestazioni.map((k, i) => [k, (r[i] || '').trim()])))
      .filter(r => r.nome && ['argentina', 'brasile'].includes(r.paese.toLowerCase()));
    const sezioni = [...document.querySelectorAll('[data-paese]')];
    const gruppi = sezioni.map(sezione => dati.filter(r => r.paese.toLowerCase() === sezione.dataset.paese.toLowerCase()));
    sezioni.forEach((sezione, i) => {
      sezione.querySelector('.percorsi').replaceChildren(...gruppi[i].map(creaSchedaPercorso));
      if (!gruppi[i].length) {
        const messaggio = document.createElement('p');
        messaggio.textContent = 'Nessun percorso disponibile per questo paese.';
        sezione.querySelector('.percorsi').append(messaggio);
      }
    });
    stato.textContent = dati.length ? 'Percorsi aggiornati dal foglio Google.' : 'Il foglio non contiene percorsi disponibili.';
  } catch {
    stato.textContent = 'Impossibile caricare il foglio Google. Sono mostrati i percorsi della bozza locale. Riprova ricaricando la pagina.';
  }
}

caricaPercorsi();
