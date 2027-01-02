/* Ankunft ueber einen Pinterest-Pin: zeigt das Bild des Pins zuoberst und nimmt die utm-Angaben auf interne Seiten mit.
   Speichert nichts und sendet nichts. */
(function () {
  var q = new URLSearchParams(location.search), keep = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
    var v = q.get(k); if (v && /^[\w.-]{1,60}$/.test(v)) keep.push([k, v]);
  });
  var A = {
    en: ['Infinity pool by the sea', 'Bedroom', 'Bathroom', 'Freestanding bathtub', 'Kitchen', 'Dining table', 'Living room', 'Terrace', 'Boats on the Indian Ocean', 'Villa and timber deck', 'Pool from above', 'The two bedrooms'],
    de: ['Infinity-Pool am Meer', 'Schlafzimmer', 'Bad', 'Freistehende Wanne', 'Küche', 'Esstisch', 'Wohnzimmer', 'Terrasse', 'Boote auf dem Indischen Ozean', 'Villa und Holzdeck', 'Pool von oben', 'Die zwei Schlafzimmer'],
    fr: ['Piscine à débordement face à la mer', 'Chambre', 'Salle de bains', 'Baignoire îlot', 'Cuisine', 'Table à manger', 'Salon', 'Terrasse', 'Pirogues à balancier sur l’océan Indien', 'Villa et terrasse en bois', 'Piscine vue du dessus', 'Les deux chambres'],
    it: ['Piscina a sfioro sul mare', 'Camera da letto', 'Bagno', 'Vasca freestanding', 'Cucina', 'Tavolo da pranzo', 'Soggiorno', 'Terrazza', 'Barche sull’Oceano Indiano', 'Villa e deck in legno', 'Piscina vista dall’alto', 'Le due camere'],
    es: ['Piscina infinita frente al mar', 'Dormitorio', 'Baño', 'Bañera exenta', 'Cocina', 'Mesa de comedor', 'Salón', 'Terraza', 'Barcos en el océano Índico', 'Villa y terraza de madera', 'Piscina desde arriba', 'Los dos dormitorios']
  };
  /* Pin-Nummer -> Motiv (Index in A); Stelle 1 = Pin 01 */
  var M = [0, 0, 0, 9, 10, 8, 1, 1, 1, 3, 3, 2, 2, 5, 4, 4, 5, 5, 6, 7, 0, 9, 8, 10, 0, 11, 0, 0];
  window.zcArrival = function () {
    var i = document.getElementById('arrivalImg'), m = /^pin(\d\d)$/.exec(q.get('utm_content') || ''), n = m ? +m[1] : 0;
    if (!i || !n || M[n - 1] === undefined || q.has('zc')) return;  /* zc=1: weitere Seite, dort das eigene Bild */
    i.src = '/img/pin/pin' + m[1] + '.webp';
    i.alt = (A[(document.documentElement.lang || 'en').slice(0, 2)] || A.en)[M[n - 1]] + ', Zuri Cliff';
  };
  /* Reise-Pins: direkt zur Stelle, die der Pin verspricht */
  var J = { pin22: 'coasts', pin23: 'nearby' }[q.get('utm_content')];
  if (J && !location.hash && !q.has('zc')) addEventListener('load', function () {
    var e = document.getElementById(J); if (e && scrollY < 50) e.scrollIntoView();
  });
  if (!keep.length) return;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'), u;
    if (!a || a.closest('.lang-switch')) return;
    try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || u.searchParams.has('utm_source')) return;
    if (u.pathname === location.pathname && u.hash) return;
    keep.forEach(function (p) { u.searchParams.set(p[0], p[1]); });
    u.searchParams.set('zc', '1');
    a.href = u.pathname + u.search + u.hash;
  }, true);
})();
