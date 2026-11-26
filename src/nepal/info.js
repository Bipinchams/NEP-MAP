// Information panels for peaks, places and towns, in English and Japanese.
// Entries here are short, well-known facts. Anything not listed falls back to
// the basic data (elevation, range, coordinates) with a generic description.

const INFO = {
  everest: {
    en: 'Earth’s highest mountain. First climbed on 29 May 1953 by Edmund Hillary and Tenzing Norgay.',
    ja: '地球上で最も高い山。1953年5月29日、エドモンド・ヒラリーとテンジン・ノルゲイが初登頂。',
  },
  kangchenjunga: {
    en: 'The third-highest mountain in the world, on the Nepal–Sikkim border. First climbed on 25 May 1955 by George Band and Joe Brown.',
    ja: '世界第3位の高峰で、ネパールとシッキムの国境にある。1955年5月25日、ジョージ・バンドとジョー・ブラウンが初登頂。',
  },
  lhotse: {
    en: 'The fourth-highest mountain, joined to Everest by the South Col. First climbed on 18 May 1956 by a Swiss expedition.',
    ja: '世界第4位の高峰で、南コルでエベレストとつながっている。1956年5月18日、スイス隊が初登頂。',
  },
  makalu: {
    en: 'The fifth-highest mountain, a pyramid-shaped peak east of Everest. First climbed on 15 May 1955 by a French expedition.',
    ja: '世界第5位の高峰で、エベレストの東にあるピラミッド型の山。1955年5月15日、フランス隊が初登頂。',
  },
  'cho-oyu': {
    en: 'The sixth-highest mountain, on the Nepal–Tibet border west of Everest. First climbed on 19 October 1954 by an Austrian expedition.',
    ja: '世界第6位の高峰で、エベレストの西、ネパールとチベットの国境にある。1954年10月19日、オーストリア隊が初登頂。',
  },
  dhaulagiri: {
    en: 'The seventh-highest mountain, in western Nepal. First climbed on 13 May 1960 by a Swiss–Austrian team.',
    ja: '世界第7位の高峰で、ネパール西部にある。1960年5月13日、スイス・オーストリア合同隊が初登頂。',
  },
  manaslu: {
    en: 'The eighth-highest mountain. First climbed on 9 May 1956 by a Japanese expedition.',
    ja: '世界第8位の高峰。1956年5月9日、日本隊が初登頂。',
  },
  annapurna: {
    en: 'The tenth-highest mountain, and one of the first 8,000 m peaks ever climbed. First climbed on 3 June 1950 by Maurice Herzog and Louis Lachenal.',
    ja: '世界第10位の高峰で、初めて登頂された8,000m級の山の一つ。1950年6月3日、モーリス・エルゾーグとルイ・ラシュナルが初登頂。',
  },
  monastery: {
    en: 'An ancient hilltop stupa in Kathmandu, with the painted “eyes of Buddha”. Part of the UNESCO Kathmandu Valley World Heritage site.',
    ja: 'カトマンズにある古い丘の上の仏塔で、仏の目が描かれている。ユネスコ世界遺産「カトマンズ盆地」の一部。',
  },
  observatory: {
    en: 'A Sherpa trading town at about 3,440 m, the gateway to Everest, with views of Everest and Ama Dablam.',
    ja: '標高約3,440mのシェルパの交易の町。エベレストへの玄関口で、エベレストやアマダブラムが望める。',
  },
  coding: {
    en: 'A medieval Newar city with brick-paved squares and temples. A UNESCO World Heritage site.',
    ja: '中世ネワール人の都市で、レンガ敷きの広場や寺院が残る。ユネスコ世界遺産。',
  },
  lake: {
    en: 'Pokhara’s lake, reflecting the Annapurna range. A popular base for trekkers and boating.',
    ja: 'ポカラの湖で、アンナプルナ山群が湖面に映る。トレッカーやボート遊びに人気。',
  },
  research: {
    en: 'Nepal’s capital and largest city, in the Kathmandu Valley.',
    ja: 'ネパールの首都で最大の都市。カトマンズ盆地にある。',
  },
  pokhara: {
    en: 'Nepal’s second-largest city, and a gateway to the Annapurna trekking routes.',
    ja: 'ネパール第2の都市で、アンナプルナ・トレッキングの玄関口。',
  },
  lumbini: {
    en: 'Birthplace of Siddhartha Gautama, the Buddha. A UNESCO World Heritage site since 1997.',
    ja: '釈迦（ゴータマ・シッダールタ）の生誕地。1997年からユネスコ世界遺産。',
  },
  janakpur: {
    en: 'A historic town linked to the Ramayana, known for the Janaki Mandir temple.',
    ja: 'ラーマーヤナにゆかりのある歴史都市。ジャナキ寺院で知られる。',
  },
  lukla: {
    en: 'A mountain airstrip town, and the usual flight gateway for Everest Base Camp treks.',
    ja: '山岳の飛行場がある町で、エベレスト街道トレッキングへの定番の玄関口。',
  },
  'lo-manthang': {
    en: 'The walled capital of the old kingdom of Mustang, near the edge of the Tibetan plateau.',
    ja: '旧ムスタン王国の城壁に囲まれた首都。チベット高原の縁近くにある。',
  },
  jomsom: {
    en: 'A town in the Kali Gandaki valley, between Annapurna and Dhaulagiri.',
    ja: 'カリ・ガンダキ渓谷にある町で、アンナプルナとダウラギリの間に位置する。',
  },
  phidim: {
    en: 'The district headquarters of Panchthar, in the eastern hills of Nepal. It is the hometown of the developer of ORBIT OS.',
    ja: 'ネパール東部の丘陵地にある、パンチタール郡の郡庁所在地。ORBIT OSの開発者の故郷です。',
  },
  biratnagar: {
    en: 'Nepal’s largest industrial city, in the eastern Terai near the Indian border.',
    ja: '東部タライ平原にあるネパール最大の工業都市。インド国境に近い。',
  },
  ghandruk: {
    en: 'A Gurung village in the Annapurna Conservation Area, known for its stone houses.',
    ja: 'アンナプルナ保全区域にあるグルン族の村。石造りの家で知られる。',
  },
  tengboche: {
    en: 'A Sherpa village known for Tengboche Monastery, at about 3,860 m.',
    ja: 'テンボチェ僧院で知られるシェルパの村。標高約3,860m。',
  },
};

const GENERIC = {
  en: { peak: 'A high Himalayan peak in Nepal.', place: 'A place on the Orbit map.', town: 'A town in Nepal.', village: 'A village in Nepal’s hills and mountains.' },
  ja: { peak: 'ネパールの高いヒマラヤの山。', place: 'Orbitマップ上の地点。', town: 'ネパールの町。', village: 'ネパールの丘陵・山岳地帯にある村。' },
};

// Returns { summary, facts: [{ label, value }] } for the given spot and language.
export function infoFor(spot, lang, labels) {
  const kind = spot.elev && spot.range ? 'peak' : spot.short ? 'place' : spot.name && spot.id && isVillage(spot) ? 'village' : 'town';
  const entry = INFO[spot.id];
  const summary = entry ? entry[lang] : spot.desc || GENERIC[lang][kind];

  const facts = [];
  if (spot.elev) facts.push({ label: labels.elevation, value: `${spot.elev.toLocaleString()} m` });
  if (spot.range) facts.push({ label: labels.range, value: spot.range });
  facts.push({ label: labels.coords, value: `${spot.lat.toFixed(3)}°N, ${spot.lon.toFixed(3)}°E` });
  return { summary, facts };
}

// Villages are the ones that are not cities or places; detected by a flag set in towns.js order.
import { VILLAGES } from './towns.js';
function isVillage(spot) {
  return VILLAGES.some((v) => v.id === spot.id);
}
