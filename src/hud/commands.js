import { PEAKS, PLACES } from '../nepal/data.js';
import { CITIES, VILLAGES } from '../nepal/towns.js';

// Local command handling. No AI model is connected: this is a keyword matcher.
// Replace `parseCommand` with an AI API call later; keep the result shape.

// Place keywords (the app-style names) come first so "research" beats generic words.
const PLACE_WORDS = {
  monastery: ['monastery', 'files', 'file', 'library', 'explorer', 'swayambhunath'],
  observatory: ['observatory', 'ai', 'assistant', 'namche'],
  coding: ['coding', 'code', 'workspace', 'station', 'bhaktapur'],
  lake: ['lake', 'reflection', 'notes', 'music', 'pokhara', 'phewa'],
  research: ['research', 'papers', 'paper', 'projects', 'project', 'graph', 'graphs', 'kathmandu'],
};

const OVERVIEW_WORDS = ['overview', 'nepal', 'home', 'return', 'back', 'sanctuary'];

export const HELP_TEXT =
  'Try: "Show Everest", "Take me to the observatory", "Open my research", "Show my projects", "Return to overview".';

function matches(text, words) {
  return words.some((w) => new RegExp(`\\b${w}\\b`).test(text));
}

export function parseCommand(input) {
  const text = input.trim().toLowerCase();
  if (!text) return null;
  if (text === 'help' || text === '?') return { type: 'help' };

  if (matches(text, OVERVIEW_WORDS)) return { type: 'goto', id: 'overview' };

  for (const [id, words] of Object.entries(PLACE_WORDS)) {
    if (matches(text, words)) return { type: 'goto', id };
  }

  // Peaks: match on the full name or its first word (e.g. "annapurna", "cho oyu").
  const peak = PEAKS.find((p) => text.includes(p.name.toLowerCase()) || matches(text, [p.id.replace('-', ' ')]));
  if (peak) return { type: 'goto', id: peak.id };

  const place = PLACES.find((p) => text.includes(p.name.split(',')[0].toLowerCase()));
  if (place) return { type: 'goto', id: place.id };

  // Towns and villages by their first word (e.g. "pokhara", "lukla", "ghandruk").
  const town = [...CITIES, ...VILLAGES].find((c) => matches(text, [c.name.split(/[ (]/)[0].toLowerCase()]));
  if (town) return { type: 'goto', id: town.id };

  return { type: 'unknown' };
}
