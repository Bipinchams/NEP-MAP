// Real photos and descriptions from Wikipedia (text CC BY-SA, images under their own licences).
// Uses the public REST summary endpoint, which allows browser requests.

// Article titles for each spot id. Japanese text is taken from English Wikipedia for now.
export const WIKI_TITLE = {
  everest: 'Mount_Everest', kangchenjunga: 'Kangchenjunga', lhotse: 'Lhotse', makalu: 'Makalu',
  'cho-oyu': 'Cho_Oyu', dhaulagiri: 'Dhaulagiri', manaslu: 'Manaslu', annapurna: 'Annapurna',
  'annapurna-ii': 'Annapurna_II', himalchuli: 'Himalchuli', nuptse: 'Nuptse',
  'langtang-lirung': 'Langtang_Lirung', pumori: 'Pumori', gaurisankar: 'Gauri_Sankar',
  machapuchare: 'Machapuchare', 'ama-dablam': 'Ama_Dablam', mera: 'Mera_Peak', saipal: 'Saipal',
  monastery: 'Swayambhunath', observatory: 'Namche_Bazaar', coding: 'Bhaktapur', lake: 'Phewa_Lake',
  research: 'Kathmandu',
  pokhara: 'Pokhara', lalitpur: 'Lalitpur,_Nepal', biratnagar: 'Biratnagar', birgunj: 'Birgunj',
  dharan: 'Dharan', butwal: 'Butwal', nepalgunj: 'Nepalgunj', dhangadhi: 'Dhangadhi',
  janakpur: 'Janakpur', hetauda: 'Hetauda', bharatpur: 'Bharatpur,_Nepal', lumbini: 'Lumbini',
  jomsom: 'Jomsom', lukla: 'Lukla', tansen: 'Tansen', gorkha: 'Gorkha,_Nepal', dhulikhel: 'Dhulikhel',
  jumla: 'Jumla', taplejung: 'Taplejung', phidim: 'Phidim_Municipality', ilam: 'Ilam',
  bhairahawa: 'Bhairahawa', itahari: 'Itahari', syangja: 'Syangja', bandipur: 'Bandipur,_Nepal',
  simikot: 'Simikot',
  ghandruk: 'Ghandruk', khumjung: 'Khumjung', tengboche: 'Tengboche', dingboche: 'Dingboche',
  manang: 'Manang,_Nepal', muktinath: 'Muktinath', jiri: 'Jiri', panauti: 'Panauti',
  sauraha: 'Sauraha', 'lo-manthang': 'Lo_Manthang',
  rara: 'Rara_Lake', phoksundo: 'Shey_Phoksundo_Lake', tilicho: 'Tilicho_Lake', gosaikunda: 'Gosaikunda',
  begnas: 'Begnas_Lake', 'davis-falls': 'Davis_Falls', 'ruru-falls': 'Ruru_Falls',
  chitwan: 'Chitwan_National_Park', bardia: 'Bardia_National_Park', sagarmatha: 'Sagarmatha_National_Park',
  langtang: 'Langtang_National_Park', 'koshi-tappu': 'Koshi_Tappu_Wildlife_Reserve',
  'makalu-barun': 'Makalu_Barun_National_Park',
};

const cache = new Map();

// Summary (text, photo, article link) for a spot. Cached per title.
export function fetchWiki(id) {
  const title = WIKI_TITLE[id];
  if (!title) return Promise.reject(new Error('no article'));
  if (cache.has(title)) return cache.get(title);
  const promise = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`, {
    headers: { Accept: 'application/json' },
  })
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then((j) => ({
      title: j.title,
      extract: j.extract || '',
      image: j.originalimage?.source || j.thumbnail?.source || null,
      url: j.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${title}`,
    }));
  cache.set(title, promise);
  promise.catch(() => cache.delete(title));
  return promise;
}
