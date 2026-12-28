function leggiCsv(testo) {
  const righe = [];
  let riga = [], campo = '', traVirgolette = false;
  testo = testo.replace(/^\uFEFF/, '');
  for (let i = 0; i < testo.length; i++) {
    const c = testo[i];
    if (c === '"') {
      if (traVirgolette && testo[i + 1] === '"') { campo += '"'; i++; }
      else traVirgolette = !traVirgolette;
    } else if (c === ',' && !traVirgolette) {
      riga.push(campo); campo = '';
    } else if ((c === '\n' || c === '\r') && !traVirgolette) {
      if (c === '\r' && testo[i + 1] === '\n') i++;
      riga.push(campo); righe.push(riga); riga = []; campo = '';
    } else campo += c;
  }
  if (traVirgolette) throw new Error('CSV incompleto');
  if (campo || riga.length) { riga.push(campo); righe.push(riga); }
  return righe;
}

