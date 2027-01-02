/* Ankunft ueber einen Pinterest-Pin: zeigt das Bild des Pins zuoberst und nimmt die utm-Angaben auf interne Seiten mit.
   Speichert nichts und sendet nichts. */
(function () {
  var q = new URLSearchParams(location.search), keep = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
    var v = q.get(k); if (v && /^[\w.-]{1,60}$/.test(v)) keep.push([k, v]);
  });
  var A = {
    en: ['Infinity pool by the sea', 'Bedroom', 'Bathroom', 'Freestanding bathtub', 'Kitchen', 'Dining table', 'Living room', 'Terrace', 'Boats on the Indian Ocean', 'Villa and timber deck', 'Pool from above', 'The two bedrooms', 'Coral cliff at low tide, Makunduchi', 'Palm trees under a blue sky', 'Breakfast table by the pool', 'Mtende Beach', 'Red colobus monkey', 'The villa above the beach at nightfall', 'Dhow under sail', 'Banana plants by the pool', 'Wave on the beach', 'Outrigger boat at sunrise, Makunduchi', 'Office with a sea view', 'Timber deck in the evening sun', 'Hands of a fisherman with a woven trap', 'Sunrise near Kizimkazi', 'Wooden boat at low tide, Paje', 'Outdoor lounge', 'Fresh fruit for breakfast', 'Shakshuka for breakfast', 'The coast near the villa from above', 'Entrance hall', 'Beach and palms at sunset, Makunduchi', 'Three woven lamps', 'Fishermen on outrigger boats, South Zanzibar'],
    de: ['Infinity-Pool am Meer', 'Schlafzimmer', 'Bad', 'Freistehende Wanne', 'Küche', 'Esstisch', 'Wohnzimmer', 'Terrasse', 'Boote auf dem Indischen Ozean', 'Villa und Holzdeck', 'Pool von oben', 'Die zwei Schlafzimmer', 'Korallenklippe bei Ebbe, Makunduchi', 'Palmen unter blauem Himmel', 'Frühstückstisch am Pool', 'Mtende Beach', 'Rotstummelaffe', 'Die Villa über dem Strand bei Einbruch der Nacht', 'Dhau unter Segel', 'Bananenstauden am Pool', 'Welle am Strand', 'Auslegerboot bei Sonnenaufgang, Makunduchi', 'Büro mit Blick aufs Meer', 'Holzdeck in der Abendsonne', 'Hände eines Fischers mit geflochtener Reuse', 'Sonnenaufgang bei Kizimkazi', 'Holzboot bei Ebbe, Paje', 'Lounge im Freien', 'Frische Früchte zum Frühstück', 'Shakshuka zum Frühstück', 'Die Küste bei der Villa von oben', 'Eingangshalle', 'Strand und Palmen bei Sonnenuntergang, Makunduchi', 'Drei geflochtene Lampen', 'Fischer auf Auslegerbooten, Süden Sansibars'],
    fr: ['Piscine à débordement face à la mer', 'Chambre', 'Salle de bains', 'Baignoire îlot', 'Cuisine', 'Table à manger', 'Salon', 'Terrasse', 'Pirogues à balancier sur l’océan Indien', 'Villa et terrasse en bois', 'Piscine vue du dessus', 'Les deux chambres', 'Falaise de corail à marée basse, Makunduchi', 'Palmiers sous un ciel bleu', 'Table du petit-déjeuner près de la piscine', 'Plage de Mtende', 'Colobe rouge', 'La villa au-dessus de la plage à la tombée de la nuit', 'Boutre sous voile', 'Bananiers près de la piscine', 'Vague sur la plage', 'Pirogue à balancier au lever du soleil, Makunduchi', 'Bureau avec vue sur la mer', 'Terrasse en bois au soleil du soir', 'Mains d’un pêcheur tenant une nasse tressée', 'Lever du soleil près de Kizimkazi', 'Bateau en bois à marée basse, Paje', 'Salon extérieur', 'Fruits frais au petit-déjeuner', 'Chakchouka au petit-déjeuner', 'La côte près de la villa vue du ciel', 'Hall d’entrée', 'Plage et palmiers au coucher du soleil, Makunduchi', 'Trois lampes tressées', 'Pêcheurs sur des pirogues à balancier, sud de Zanzibar'],
    it: ['Piscina a sfioro sul mare', 'Camera da letto', 'Bagno', 'Vasca freestanding', 'Cucina', 'Tavolo da pranzo', 'Soggiorno', 'Terrazza', 'Barche sull’Oceano Indiano', 'Villa e deck in legno', 'Piscina vista dall’alto', 'Le due camere', 'Falesia corallina con la bassa marea, Makunduchi', 'Palme sotto un cielo azzurro', 'Tavolo della colazione a bordo piscina', 'Spiaggia di Mtende', 'Colobo rosso', 'La villa sopra la spiaggia al calar della notte', 'Dhow a vela', 'Banani a bordo piscina', 'Onda sulla spiaggia', 'Barca a bilanciere all’alba, Makunduchi', 'Studio con vista sul mare', 'Deck in legno al sole della sera', 'Mani di un pescatore con una nassa intrecciata', 'Alba vicino a Kizimkazi', 'Barca in legno con la bassa marea, Paje', 'Salotto all’aperto', 'Frutta fresca a colazione', 'Shakshuka a colazione', 'La costa vicino alla villa dall’alto', 'Ingresso', 'Spiaggia e palme al tramonto, Makunduchi', 'Tre lampade intrecciate', 'Pescatori su barche a bilanciere, sud di Zanzibar'],
    es: ['Piscina infinita frente al mar', 'Dormitorio', 'Baño', 'Bañera exenta', 'Cocina', 'Mesa de comedor', 'Salón', 'Terraza', 'Barcos en el océano Índico', 'Villa y terraza de madera', 'Piscina desde arriba', 'Los dos dormitorios', 'Acantilado de coral con marea baja, Makunduchi', 'Palmeras bajo un cielo azul', 'Mesa del desayuno junto a la piscina', 'Playa de Mtende', 'Colobo rojo', 'La villa sobre la playa al anochecer', 'Dhow a vela', 'Plataneras junto a la piscina', 'Ola en la playa', 'Barca con balancín al amanecer, Makunduchi', 'Despacho con vistas al mar', 'Terraza de madera al sol de la tarde', 'Manos de un pescador con una nasa trenzada', 'Amanecer cerca de Kizimkazi', 'Barca de madera con marea baja, Paje', 'Salón exterior', 'Fruta fresca en el desayuno', 'Shakshuka en el desayuno', 'La costa cerca de la villa desde el aire', 'Vestíbulo', 'Playa y palmeras al atardecer, Makunduchi', 'Tres lámparas trenzadas', 'Pescadores en barcas con balancín, sur de Zanzíbar']
  };
  /* Pin-Nummer -> Motiv (Index in A); Stelle 1 = Pin 01 */
  var M = [0, 0, 0, 9, 10, 8, 1, 1, 1, 3, 3, 2, 2, 5, 4, 4, 5, 5, 6, 7, 0, 9, 8, 10, 0, 11, 0, 0,
    , ,
    0, 12, 8, 13, 14, 3, 15, 16, 6, 17, 18, 20, 19, 21, 0];  /* dritte Zeile: Pin 31 bis 45 (Neustart) */
  var M2 = {46: 0, 48: 2, 49: 4, 50: 5, 52: 1, 53: 16, 55: 14, 56: 23, 59: 7, 60: 6, 61: 17, 62: 6, 63: 0, 77: 7, 80: 31, 86: 4, 88: 7, 90: 0, 92: 17, 95: 4, 105: 34, 107: 1};
  for (var k2 in M2) M[k2 - 1] = M2[k2];
  window.zcArrival = function () {
    var i = document.getElementById('arrivalImg'), m = /^pin(\d\d\d?)$/.exec(q.get('utm_content') || ''), n = m ? +m[1] : 0;
    if (!i || !n || M[n - 1] === undefined || q.has('zc')) return;  /* zc=1: weitere Seite, dort das eigene Bild */
    i.src = '/img/pin/pin' + m[1] + '.webp';
    i.alt = (A[(document.documentElement.lang || 'en').slice(0, 2)] || A.en)[M[n - 1]] + (/^(8|12|13|15|16|18|20|21|24|25|26|30|32|34)$/.test(M[n - 1]) ? '' : ', Zuri Cliff');  /* ausserhalb der Villa ohne Namen */
  };
  /* Reise-Pins: direkt zur Stelle, die der Pin verspricht */
  var J = { pin35: 'breakfast', pin22: 'coasts', pin23: 'nearby', pin33: 'coasts', pin34: 'when-to-come', pin37: 'mtende', pin38: 'jozani', pin41: 'before-you-fly', pin42: 'tides', pin43: 'garden' }[q.get('utm_content')];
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
