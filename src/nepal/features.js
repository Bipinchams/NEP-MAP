// Big lakes, waterfalls and national parks / wildlife reserves of Nepal.
// Positions are approximate (rounded from published park and lake coordinates).
// `radius` (km) sizes the lake or reserve area drawn on the map.

export const LAKES = [
  {
    id: 'rara', name: 'Rara Lake', kind: 'lake', lat: 29.5233, lon: 82.0833, elev: 2990, radius: 3,
    desc: 'Nepal’s largest lake, in Rara National Park in the far west.',
  },
  {
    id: 'phoksundo', name: 'Shey Phoksundo Lake', kind: 'lake', lat: 29.0956, lon: 82.9069, elev: 3611, radius: 2.5,
    desc: 'A deep, turquoise glacial lake in Dolpa, inside Shey Phoksundo National Park.',
  },
  {
    id: 'tilicho', name: 'Tilicho Lake', kind: 'lake', lat: 28.6833, lon: 83.8667, elev: 4919, radius: 2,
    desc: 'One of the highest lakes in the world, above the Annapurna circuit.',
  },
  {
    id: 'gosaikunda', name: 'Gosaikunda', kind: 'lake', lat: 28.2500, lon: 85.4000, elev: 4380, radius: 2,
    desc: 'A sacred group of high-altitude lakes in the Langtang region.',
  },
  {
    id: 'begnas', name: 'Begnas Lake', kind: 'lake', lat: 28.1900, lon: 84.0800, elev: 650, radius: 3,
    desc: 'A large lake in the hills east of Pokhara.',
  },
];

export const FALLS = [
  {
    id: 'davis-falls', name: 'Davis Falls (Patale Chhango)', kind: 'falls', lat: 28.2145, lon: 83.9856,
    desc: 'A waterfall in Pokhara where a stream plunges into a deep gorge.',
  },
  {
    id: 'ruru-falls', name: 'Ruru Falls', kind: 'falls', lat: 28.5500, lon: 83.9500,
    desc: 'A powerful waterfall in the Annapurna foothills, known for its spray.',
  },
];

export const RESERVES = [
  {
    id: 'chitwan', name: 'Chitwan National Park', kind: 'reserve', lat: 27.5291, lon: 84.3542, radius: 20,
    desc: 'Nepal’s first national park and a UNESCO World Heritage site, known for rhinos, tigers and jungle wildlife.',
  },
  {
    id: 'bardia', name: 'Bardia National Park', kind: 'reserve', lat: 28.3500, lon: 81.4500, radius: 18,
    desc: 'A large lowland park in the west, home to tigers, rhinos and wild elephants.',
  },
  {
    id: 'sagarmatha', name: 'Sagarmatha National Park', kind: 'reserve', lat: 27.9500, lon: 86.7500, radius: 22,
    desc: 'The park around Mount Everest, a UNESCO World Heritage site in the Khumbu region.',
  },
  {
    id: 'langtang', name: 'Langtang National Park', kind: 'reserve', lat: 28.2000, lon: 85.5500, radius: 22,
    desc: 'A mountain park north of Kathmandu, with forests, glaciers and red panda habitat.',
  },
  {
    id: 'koshi-tappu', name: 'Koshi Tappu Wildlife Reserve', kind: 'reserve', lat: 26.6000, lon: 87.0000, radius: 12,
    desc: 'A wetland reserve on the Koshi River, a key place for wild water birds.',
  },
  {
    id: 'makalu-barun', name: 'Makalu Barun National Park', kind: 'reserve', lat: 27.8500, lon: 87.1500, radius: 22,
    desc: 'A remote park in eastern Nepal, with one of the widest altitude ranges of any protected area.',
  },
];

export const FEATURES = [...LAKES, ...FALLS, ...RESERVES];
