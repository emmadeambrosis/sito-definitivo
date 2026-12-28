const foglioSpecie = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZhFP0qFyXLGpx-8XTLUOxwKrwHj7_Dnw9gmOP8gKZD56gSRNIrRstYAoiifHYwRNxOnNzq2LMdQK-/pub?gid=0&single=true&output=csv';

function creaSchedaSpecie(dati) {
  if (dati.categoria.toLowerCase() === 'fauna' && dati.nome.toLowerCase() === 'tucano') {
    dati = { ...dati, nome: 'Mariposa 88', tipo: 'INSETTO', descrizione: 'Questa farfalla deve il suo nome al disegno sulle ali, che ricorda il numero 88.' };
  }
  if (dati.categoria.toLowerCase() === 'fauna' && dati.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() === 'scimmia cai') {
    dati = { ...dati, nome: 'Urraca', tipo: 'UCCELLO', descrizione: 'L’urraca (Cyanocorax chrysops) è un uccello della famiglia dei corvidi, presente nella foresta di Iguazú.' };
  }
  const articolo = document.createElement('article');
  articolo.className = 'specie';
  let spazio;
  if (dati.categoria.toLowerCase() === 'flora' && dati.nome.toLowerCase() === 'palmito') {
    spazio = document.createElement('img');
    spazio.className = 'foto-specie';
    spazio.src = 'immagini/palmito.jpg';
    spazio.alt = 'Palma davanti alle cascate dell’Iguazú';
    spazio.width = 1600;
    spazio.height = 1200;
  } else if (dati.categoria.toLowerCase() === 'flora' && dati.nome.toLowerCase() === 'palo rosa') {
    spazio = document.createElement('img');
    spazio.className = 'foto-specie';
    spazio.src = 'immagini/palo-rosa.jpg';
    spazio.alt = 'Palo rosa con la chioma contro il cielo';
    spazio.width = 447;
    spazio.height = 447;
  } else if (dati.categoria.toLowerCase() === 'fauna' && dati.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() === 'coati') {
    spazio = document.createElement('img');
    spazio.className = 'foto-specie';
    spazio.src = 'immagini/coati.jpg';
    spazio.alt = 'Coatì sulla ringhiera di una passerella';
    spazio.width = 1280;
    spazio.height = 960;
  } else if (dati.categoria.toLowerCase() === 'fauna' && dati.nome.toLowerCase() === 'mariposa 88') {
    spazio = document.createElement('img');
    spazio.className = 'foto-specie foto-mariposa';
    spazio.src = 'immagini/mariposa-88.jpg';
    spazio.alt = 'Mariposa 88 posata su un dito';
    spazio.width = 900;
    spazio.height = 1600;
  } else if (dati.categoria.toLowerCase() === 'fauna' && dati.nome.toLowerCase() === 'urraca') {
    spazio = document.createElement('img');
    spazio.className = 'foto-specie foto-urraca';
    spazio.src = 'immagini/urraca.jpg';
    spazio.alt = 'Urraca dal piumaggio blu e chiaro su un ramo';
    spazio.width = 1200;
    spazio.height = 1600;
  } else {
    spazio = document.createElement('div');
    spazio.className = 'immagine-vuota immagine-specie';
    spazio.textContent = 'Immagine';
  }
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
    stato.textContent = dati.length ? '' : 'Il foglio non contiene specie disponibili.';
  } catch {
    stato.textContent = 'Impossibile caricare il foglio Google. Sono mostrate le schede locali. Riprova ricaricando la pagina.';
  }
}

caricaSpecie();
