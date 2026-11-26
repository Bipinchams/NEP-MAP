// Real places and peaks of Nepal.
import { CITIES, VILLAGES } from './towns.js';
import { FEATURES } from './features.js';

// Peak elevations are the published heights. Coordinates are approximate
// (rounded from published survey positions) and should be checked against a
// gazetteer before any official use.

export const PEAKS = [
  { id: 'everest', name: 'Mount Everest', lat: 27.9881, lon: 86.925, elev: 8849, range: 'Khumbu Himal' },
  { id: 'kangchenjunga', name: 'Kangchenjunga', lat: 27.7025, lon: 88.1475, elev: 8586, range: 'Kangchenjunga Himal' },
  { id: 'lhotse', name: 'Lhotse', lat: 27.9617, lon: 86.9334, elev: 8516, range: 'Khumbu Himal' },
  { id: 'makalu', name: 'Makalu', lat: 27.8895, lon: 87.0889, elev: 8485, range: 'Makalu Barun' },
  { id: 'cho-oyu', name: 'Cho Oyu', lat: 28.0943, lon: 86.6608, elev: 8188, range: 'Khumbu Himal' },
  { id: 'dhaulagiri', name: 'Dhaulagiri I', lat: 28.6967, lon: 83.4932, elev: 8167, range: 'Dhaulagiri Range' },
  { id: 'manaslu', name: 'Manaslu', lat: 28.5497, lon: 84.5598, elev: 8163, range: 'Manaslu Himal' },
  { id: 'annapurna', name: 'Annapurna I', lat: 28.5961, lon: 83.8203, elev: 8091, range: 'Annapurna Range' },
  { id: 'annapurna-ii', name: 'Annapurna II', lat: 28.5333, lon: 84.1167, elev: 7937, range: 'Annapurna Range' },
  { id: 'himalchuli', name: 'Himalchuli', lat: 28.3596, lon: 84.7609, elev: 7893, range: 'Manaslu Himal' },
  { id: 'nuptse', name: 'Nuptse', lat: 27.9731, lon: 86.853, elev: 7861, range: 'Khumbu Himal' },
  { id: 'langtang-lirung', name: 'Langtang Lirung', lat: 28.2308, lon: 85.5167, elev: 7227, range: 'Langtang Himal' },
  { id: 'pumori', name: 'Pumori', lat: 27.9833, lon: 86.8667, elev: 7161, range: 'Khumbu Himal' },
  { id: 'gaurisankar', name: 'Gauri Sankar', lat: 27.8, lon: 86.6, elev: 7134, range: 'Rolwaling Himal' },
  { id: 'machapuchare', name: 'Machapuchare', lat: 28.3761, lon: 83.9323, elev: 6993, range: 'Annapurna Range' },
  { id: 'ama-dablam', name: 'Ama Dablam', lat: 27.8603, lon: 86.8639, elev: 6812, range: 'Khumbu Himal' },
  { id: 'mera', name: 'Mera Peak', lat: 27.7015, lon: 86.876, elev: 6476, range: 'Khumbu Himal' },
  { id: 'saipal', name: 'Saipal', lat: 29.5833, lon: 81.1, elev: 7031, range: 'Far-western Himalaya' },
];

// Sites that stand in for the app locations, in real towns.
export const PLACES = [
  {
    id: 'monastery',
    name: 'Swayambhunath',
    short: 'Monastery',
    lat: 27.7149,
    lon: 85.2904,
    purpose: 'Knowledge Monastery: opens the file explorer and research library.',
    app: 'Files & library',
    flags: true,
  },
  {
    id: 'observatory',
    name: 'Namche Bazaar',
    short: 'Observatory',
    lat: 27.8069,
    lon: 86.714,
    purpose: 'Glass Observatory: opens the AI assistant. Everest views from here.',
    app: 'AI assistant',
    flags: true,
  },
  {
    id: 'coding',
    name: 'Bhaktapur',
    short: 'Coding',
    lat: 27.671,
    lon: 85.4298,
    purpose: 'Coding Station: opens the coding workspace.',
    app: 'Coding workspace',
    flags: false,
  },
  {
    id: 'lake',
    name: 'Phewa Tal, Pokhara',
    short: 'Lake',
    lat: 28.2096,
    lon: 83.958,
    purpose: 'Reflection Lake: opens notes, music and your personal workspace.',
    app: 'Notes, music & personal',
    flags: false,
  },
  {
    id: 'research',
    name: 'Kathmandu',
    short: 'Research',
    lat: 27.7172,
    lon: 85.324,
    purpose: 'Research Center: opens papers, projects and knowledge graphs.',
    app: 'Papers, projects & graphs',
    flags: false,
  },
];

// Mountain range labels (approximate label positions).
export const RANGES = [
  { name: 'Great Himalaya', lat: 28.25, lon: 85.2 },
  { name: 'Mahabharat Lekh', lat: 27.75, lon: 84.6 },
  { name: 'Siwaliks', lat: 27.35, lon: 84.1 },
  { name: 'Dhaulagiri Range', lat: 28.85, lon: 83.2 },
  { name: 'Annapurna Range', lat: 28.7, lon: 84.1 },
  { name: 'Manaslu Himal', lat: 28.75, lon: 84.9 },
  { name: 'Langtang Himal', lat: 28.35, lon: 85.6 },
  { name: 'Khumbu Himal', lat: 28.05, lon: 86.7 },
  { name: 'Makalu Barun', lat: 27.85, lon: 87.25 },
  { name: 'Kangchenjunga Himal', lat: 27.8, lon: 88.0 },
  { name: 'Far-western Himalaya', lat: 29.55, lon: 81.1 },
];

// Everything the HUD map, search and commands can fly to.
export function findSpot(id) {
  return (
    PEAKS.find((p) => p.id === id) ||
    PLACES.find((p) => p.id === id) ||
    CITIES.find((c) => c.id === id) ||
    FEATURES.find((f) => f.id === id) ||
    VILLAGES.find((v) => v.id === id) ||
    null
  );
}
