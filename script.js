document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu-principale');

if (menuButton && menu) {
  const setMenu = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
    menu.classList.toggle('menu-aperto', isOpen);
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
}

const sightingsSection = document.querySelector('[data-avvistamenti]');

if (sightingsSection) {
  const sightingsList = document.querySelector('#elenco-avvistamenti');
  const sightingsStatus = document.querySelector('#stato-avvistamenti');
  const refreshButton = document.querySelector('#aggiorna-avvistamenti');
  const apiEndpoint = 'https://api.inaturalist.org/v2/observations/species_counts';
  const park = { latitude: '-25.6953', longitude: '-54.4367', radiusKm: '25' };
  let lastRequestAt = 0;

  const dateOnly = (date) => date.toISOString().slice(0, 10);

  const buildObservationsUrl = () => {
    const today = new Date();
    const firstDay = new Date(today);
    firstDay.setUTCDate(firstDay.getUTCDate() - 30);
    const params = new URLSearchParams({
      lat: park.latitude,
      lng: park.longitude,
      radius: park.radiusKm,
      d1: dateOnly(firstDay),
      d2: dateOnly(today),
      quality_grade: 'research',
      license: 'CC-BY-NC',
      rank: 'species',
      locale: 'it',
      per_page: '6',
      page: '1'
    });
    params.append('iconic_taxa[]', 'Animalia');
    return `${apiEndpoint}?${params.toString()}`;
  };

  const formatCount = (count) => new Intl.NumberFormat('it-IT').format(count);

  const renderSpecies = (results) => {
    sightingsList.replaceChildren();
    results.forEach((result) => {
      const taxon = result.taxon;
      if (!taxon || !taxon.id || !taxon.name) return;

      const item = document.createElement('li');
      const card = document.createElement('article');
      card.className = 'scheda-avvistamento';

      const category = document.createElement('p');
      category.className = 'etichetta';
      category.textContent = 'ANIMALE · SPECIE';

      const heading = document.createElement('h3');
      heading.textContent = taxon.preferred_common_name || taxon.name;

      const scientificName = document.createElement('p');
      scientificName.className = 'nome-scientifico';
      scientificName.textContent = taxon.name;

      const observations = document.createElement('p');
      observations.className = 'conteggio-osservazioni';
      observations.textContent = `${formatCount(result.count)} ${result.count === 1 ? 'osservazione' : 'osservazioni'} negli ultimi 30 giorni`;

      const link = document.createElement('a');
      link.className = 'link-specie';
      link.href = `https://www.inaturalist.org/observations?taxon_id=${encodeURIComponent(taxon.id)}&lat=${park.latitude}&lng=${park.longitude}&radius=${park.radiusKm}`;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = 'Vedi su iNaturalist';

      card.append(category, heading, scientificName, observations, link);
      item.append(card);
      sightingsList.append(item);
    });
  };

  const loadRecentSpecies = async () => {
    if (!sightingsList || !sightingsStatus || !refreshButton) return;
    const wait = Math.max(0, 1100 - (Date.now() - lastRequestAt));
    refreshButton.disabled = true;
    sightingsList.setAttribute('aria-busy', 'true');
    sightingsStatus.textContent = 'Caricamento degli avvistamenti…';
    sightingsList.replaceChildren();
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
    lastRequestAt = Date.now();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(buildObservationsUrl(), { signal: controller.signal, credentials: 'omit' });
      if (!response.ok) throw new Error(`Risposta API ${response.status}`);
      const data = await response.json();
      const results = Array.isArray(data.results) ? data.results : [];
      renderSpecies(results);

      if (sightingsList.children.length === 0) {
        sightingsStatus.textContent = 'Nessuna specie animale con osservazioni verificate risulta registrata nell’area negli ultimi 30 giorni.';
      } else {
        const updated = new Intl.DateTimeFormat('it-IT', { dateStyle: 'short', timeStyle: 'short' }).format(new Date());
        sightingsStatus.textContent = `Elenco aggiornato il ${updated}.`;
      }
    } catch (error) {
      sightingsList.replaceChildren();
      sightingsStatus.textContent = error.name === 'AbortError'
        ? 'L’API sta impiegando troppo tempo per rispondere. Riprova tra poco.'
        : 'Non riesco a caricare gli avvistamenti in questo momento. Riprova tra poco.';
    } finally {
      clearTimeout(timeout);
      sightingsList.setAttribute('aria-busy', 'false');
      refreshButton.disabled = false;
    }
  };

  refreshButton?.addEventListener('click', loadRecentSpecies);
  loadRecentSpecies();
}
