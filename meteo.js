function descriviMeteo(codice) {
  if (codice === 0) return 'Sereno';
  if ([1, 2].includes(codice)) return 'Parzialmente nuvoloso';
  if (codice === 3) return 'Coperto';
  if ([45, 48].includes(codice)) return 'Nebbia';
  if ([51, 53, 55, 56, 57].includes(codice)) return 'Pioviggine';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(codice)) return 'Pioggia';
  if ([71, 73, 75, 77, 85, 86].includes(codice)) return 'Neve';
  if ([95, 96, 99].includes(codice)) return 'Temporale';
  return 'Condizioni non disponibili';
}

async function caricaMeteo(scheda) {
  const risultato = scheda.querySelector('.risultato-meteo');
  const [latitude, longitude] = scheda.dataset.meteo.split(',');
  const parametri = new URLSearchParams({
    latitude, longitude, timezone: 'auto',
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
  });
  const controllo = new AbortController();
  const timeout = setTimeout(() => controllo.abort(), 15000);
  try {
    const risposta = await fetch('https://api.open-meteo.com/v1/forecast?' + parametri, { signal: controllo.signal });
    if (!risposta.ok) throw new Error('Meteo non disponibile');
    const dati = (await risposta.json()).current;
    if (!dati || !Number.isFinite(dati.temperature_2m)) throw new Error('Dati mancanti');
    risultato.textContent = Math.round(dati.temperature_2m) + ' °C · ' + descriviMeteo(dati.weather_code)
      + ' · Umidità ' + (dati.relative_humidity_2m ?? '—') + '% · Vento ' + (dati.wind_speed_10m ?? '—') + ' km/h';
  } catch {
    risultato.textContent = 'Meteo non disponibile. Ricarica la pagina per riprovare.';
  } finally {
    clearTimeout(timeout);
  }
}

document.querySelectorAll('[data-meteo]').forEach(caricaMeteo);
