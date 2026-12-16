// The five deliveries of the Deep-Sea Post Office.
// Panel space is 580 x 490. Each scene lists its props once; a difference
// names one prop and how the right-hand picture quietly changes it.

const i = (kind, x, y, s, color, extra = {}) => ({ kind, x, y, s, color, ...extra });

export const PANEL_W = 580;
export const PANEL_H = 490;

export const SCENES = [
  {
    name: 'The Sorting Reef',
    note: 'Octavia sorted everything twice. Spot the disagreements.',
    par: 90,
    palette: { top: '#2e8fb8', mid: '#1668a0', bottom: '#0b4a78', sand: '#e8cf9a', ray: 'rgba(255,244,190,.16)' },
    items: [
      i('hut', 205, 300, 1.55, '#e4572e', { label: 'DEEP POST' }),          // 0
      i('octopus', 420, 320, 1.25, '#9b5de5'),                              // 1
      i('postbox', 92, 372, 1.05, '#d62828', { label: 'POST' }),            // 2
      i('signpost', 512, 330, 1.0, '#e76f51', { boards: ['REEF →', '← ABYSS'] }), // 3
      i('crab', 330, 428, 0.95, '#ef476f'),                                 // 4
      i('parcel', 452, 428, 1.0, '#d9a05b', { label: 'FRAGILE' }),          // 5
      i('lantern', 66, 150, 1.0, '#b5651d'),                                // 6
      i('coral', 540, 430, 1.15, '#ff7b9c', { lean: 0.12 }),                // 7
      i('kelp', 34, 420, 1.1, '#2a9d5f', { sway: 12 }),                     // 8
      i('fish', 150, 110, 0.9, '#ffb703'),                                  // 9
      i('fish', 452, 96, 0.7, '#4cc9f0', { flip: true }),                   // 10
      i('shell', 160, 448, 0.85, '#ffc8dd'),                                // 11
      i('starfish', 262, 452, 0.8, '#f4845f', { spin: 0.3 }),               // 12
      i('envelope', 322, 140, 0.95, '#fff3d6', { tilt: -0.14 }),           // 13
      i('clock', 205, 150, 0.9, '#7a4a22', { time: [9, 5] }),               // 14
      i('parcel', 96, 452, 0.8, '#c98f4e', { label: 'KELP' }),             // 15
      i('seahorse', 548, 190, 0.85, '#f2c14e'),                             // 16
    ],
    diffs: [
      { item: 2, type: 'color', value: '#2a9d8f', name: 'The postbox changed from red to teal.' },
      { item: 14, type: 'time', value: [9, 35], name: 'The office clock jumped half an hour.' },
      { item: 13, type: 'hide', name: 'A letter drifted away.' },
      { item: 4, type: 'grow', value: 1.38, name: 'The crab puffed up with pride.' },
      { item: 3, type: 'boards', value: ['REEF →', '← LAGOON'], name: 'The signpost now points to the lagoon.' },
    ],
  },
  {
    name: 'The Turtle Express',
    note: 'Check Tomas the turtle’s cargo against the manifest.',
    par: 105,
    palette: { top: '#3aa17e', mid: '#177a6b', bottom: '#0a4f52', sand: '#e3d29b', ray: 'rgba(230,255,210,.15)' },
    items: [
      i('turtle', 290, 268, 2.0, '#3d9970'),                                // 0
      i('kelp', 52, 400, 1.5, '#1f8a4c', { sway: 16 }),                     // 1
      i('kelp', 528, 396, 1.35, '#27ae60', { sway: -12 }),                  // 2
      i('signpost', 96, 300, 1.0, '#e76f51', { boards: ['EXPRESS →', '← SLOW'] }), // 3
      i('parcel', 470, 428, 1.05, '#d9a05b', { label: 'TEA' }),            // 4
      i('parcel', 150, 444, 0.85, '#c98f4e', { label: 'MAPS' }),           // 5
      i('fish', 120, 108, 0.8, '#ffd166'),                                  // 6
      i('fish', 196, 76, 0.62, '#ff8fa3'),                                  // 7
      i('fish', 470, 92, 0.85, '#4cc9f0', { flip: true }),                  // 8
      i('seahorse', 492, 210, 1.0, '#f2c14e'),                              // 9
      i('lantern', 290, 96, 0.95, '#b5651d'),                               // 10
      i('coral', 400, 442, 1.0, '#ff7b9c', { lean: -0.15 }),                // 11
      i('bottle', 330, 440, 0.9, '#57b8a2', { tilt: 0.3 }),                 // 12
      i('flag', 438, 300, 1.0, '#d62828', { label: '✉' }),                 // 13
      i('crab', 238, 446, 0.8, '#ef476f'),                                  // 14
      i('envelope', 392, 150, 0.85, '#fff3d6', { tilt: 0.18 }),            // 15
      i('shell', 60, 456, 0.75, '#ffc8dd'),                                 // 16
    ],
    diffs: [
      { item: 13, type: 'color', value: '#4361ee', name: 'The express flag turned blue.' },
      { item: 7, type: 'hide', name: 'One little fish left the school.' },
      { item: 12, type: 'flip', name: 'The message bottle tipped the other way.' },
      { item: 4, type: 'label', value: 'COFFEE', name: 'The parcel is suddenly labelled coffee.' },
      { item: 9, type: 'grow', value: 1.45, name: 'The seahorse grew rather grand.' },
      { item: 10, type: 'hide', name: 'The route lantern went out — and vanished.' },
    ],
  },
  {
    name: 'The Jellyfish Sorting Hall',
    note: 'Six misfiled parcels are hiding in the sorting hall.',
    par: 120,
    palette: { top: '#7b5ea7', mid: '#4a3a8a', bottom: '#241a52', sand: '#cbb8e8', ray: 'rgba(255,210,240,.14)' },
    items: [
      i('shelf', 290, 268, 1.7, '#6d4423', { label: 'SORTED · A–Z' }),     // 0
      i('jellyfish', 96, 150, 1.15, '#ff8fab'),                             // 1
      i('jellyfish', 484, 140, 1.3, '#7bd3f7'),                             // 2
      i('jellyfish', 290, 92, 0.8, '#cdb4f6'),                              // 3
      i('stamp', 92, 330, 1.0, '#4361ee', { label: '⚓', sub: 'DEEP POST · 5' }), // 4
      i('clock', 492, 320, 0.95, '#7a4a22', { time: [4, 20] }),             // 5
      i('teapot', 168, 444, 0.95, '#2a9d8f'),                               // 6
      i('crab', 420, 442, 0.9, '#ef476f'),                                  // 7
      i('parcel', 290, 448, 0.95, '#d9a05b', { label: 'INK' }),             // 8
      i('lantern', 44, 448, 0.9, '#b5651d'),                                // 9
      i('envelope', 176, 210, 0.8, '#fff3d6', { tilt: -0.2 }),              // 10
      i('envelope', 408, 216, 0.8, '#ffe5ec', { tilt: 0.16 }),              // 11
      i('hat', 492, 428, 0.9, '#14507a'),                                   // 12
      i('starfish', 58, 248, 0.7, '#f4845f', { spin: 0.2 }),                // 13
      i('badge', 176, 120, 0.85, '#ffd166', { label: '1st' }),              // 14
      i('fish', 408, 104, 0.65, '#ffd166', { flip: true }),                 // 15
    ],
    diffs: [
      { item: 4, type: 'label', value: '★', name: 'The big stamp swapped its anchor for a star.' },
      { item: 6, type: 'color', value: '#e4572e', name: 'The clerks’ teapot turned orange.' },
      { item: 11, type: 'hide', name: 'A pink letter is missing from the hall.' },
      { item: 5, type: 'time', value: [4, 50], name: 'The hall clock is running fast.' },
      { item: 12, type: 'color', value: '#d62828', name: 'The spare post cap turned postbox red.' },
      { item: 0, type: 'fillShift', value: 1, name: 'The pigeonholes were re-sorted.' },
    ],
  },
  {
    name: 'The Whale Parcel Ferry',
    note: 'Count Wanda the whale’s cargo before she sails.',
    par: 135,
    palette: { top: '#2a7fbe', mid: '#155e96', bottom: '#083a63', sand: '#e8cf9a', ray: 'rgba(255,244,190,.17)' },
    items: [
      i('whale', 282, 250, 1.9, '#5b8fd6'),                                 // 0
      i('crate', 196, 160, 1.0, '#b07d4f', { label: 'MAIL' }),              // 1
      i('crate', 282, 148, 0.9, '#a06a3c', { label: 'BOOKS' }),             // 2
      i('balloon', 448, 150, 1.0, '#ef476f'),                               // 3
      i('balloon', 96, 130, 0.85, '#ffd166'),                               // 4
      i('flag', 368, 172, 0.95, '#2a9d8f', { label: '✉' }),                // 5
      i('submarine', 452, 392, 0.95, '#f2c14e', { label: 'S.S. POST' }),   // 6
      i('fish', 110, 300, 0.8, '#ffb703'),                                  // 7
      i('fish', 500, 286, 0.7, '#ff8fa3', { flip: true }),                  // 8
      i('anchor', 84, 428, 1.0, '#5a6b7a'),                                 // 9
      i('umbrella', 196, 430, 1.0, '#e4572e'),                              // 10
      i('badge', 300, 440, 0.95, '#ffd166', { label: '1st' }),              // 11
      i('crab', 404, 452, 0.8, '#ef476f'),                                  // 12
      i('coral', 540, 438, 1.05, '#ff7b9c', { lean: 0.1 }),                 // 13
      i('kelp', 36, 424, 1.15, '#2a9d5f', { sway: 10 }),                    // 14
      i('envelope', 282, 392, 0.85, '#fff3d6', { tilt: -0.1 }),             // 15
      i('seahorse', 168, 330, 0.85, '#f2c14e'),                             // 16
    ],
    diffs: [
      { item: 3, type: 'color', value: '#4cc9f0', name: 'A parcel balloon turned sky blue.' },
      { item: 2, type: 'label', value: 'TOYS', name: 'The crate of books became a crate of toys.' },
      { item: 8, type: 'hide', name: 'The pink fish swam off.' },
      { item: 10, type: 'color', value: '#2a9d8f', name: 'The beach umbrella turned teal.' },
      { item: 11, type: 'label', value: '2nd', name: 'Wanda’s badge was demoted to second.' },
      { item: 6, type: 'label', value: 'S.S. LOST', name: 'The little submarine has lost its way.' },
      { item: 16, type: 'grow', value: 1.4, name: 'The seahorse escort grew.' },
    ],
  },
  {
    name: 'The Anglerfish Night Post',
    note: 'Ambrose guards the stamp vault. Seven things are amiss.',
    par: 150,
    palette: { top: '#1b2a5e', mid: '#101c44', bottom: '#060d28', sand: '#8d94c4', ray: 'rgba(180,200,255,.10)' },
    items: [
      i('angler', 240, 240, 1.85, '#4a5fa5'),                               // 0
      i('treasure', 452, 400, 1.25, '#ffd166'),                             // 1
      i('key', 452, 292, 1.0, '#ffd166', { tilt: -0.5 }),                   // 2
      i('stamp', 92, 140, 1.05, '#7b2cbf', { label: '☾', sub: 'NIGHT POST · 9' }), // 3
      i('lantern', 96, 330, 1.05, '#b5651d'),                               // 4
      i('lantern', 532, 150, 0.9, '#8f4f14'),                               // 5
      i('jellyfish', 420, 120, 0.95, '#7bd3f7'),                            // 6
      i('shell', 196, 446, 0.95, '#ffc8dd'),                                // 7
      i('hat', 320, 442, 0.95, '#14507a'),                                  // 8
      i('bottle', 84, 448, 0.9, '#57b8a2', { tilt: -0.28 }),                // 9
      i('badge', 300, 108, 0.9, '#ffd166', { label: '1st' }),               // 10
      i('fish', 150, 300, 0.7, '#8ecae6'),                                  // 11
      i('starfish', 540, 452, 0.85, '#f4845f', { spin: -0.2 }),             // 12
      i('coral', 36, 440, 1.0, '#c77dff', { lean: 0.14 }),                   // 13
      i('envelope', 540, 300, 0.8, '#fff3d6', { tilt: 0.2 }),               // 14
      i('clock', 196, 110, 0.85, '#7a4a22', { time: [11, 55] }),            // 15
    ],
    diffs: [
      { item: 3, type: 'sub', value: 'NIGHT POST · 3', name: 'The night stamp lost six cents of postage.' },
      { item: 2, type: 'flip', name: 'The vault key turned over.' },
      { item: 6, type: 'color', value: '#ff8fab', name: 'The jellyfish night-light turned pink.' },
      { item: 14, type: 'hide', name: 'A letter vanished into the dark.' },
      { item: 15, type: 'time', value: [12, 25], name: 'Midnight came and went on the vault clock.' },
      { item: 7, type: 'color', value: '#a2d2ff', name: 'The pearl shell turned blue.' },
      { item: 10, type: 'hide', name: 'Ambrose’s first-class badge is gone.' },
    ],
  },
];

// Apply one difference to a copy of its prop (the right-hand picture).
export function mutated(scene, diff) {
  const base = scene.items[diff.item];
  const it = { ...base };
  switch (diff.type) {
    case 'hide': return null;
    case 'color': it.color = diff.value; break;
    case 'flip': it.flip = !it.flip; if (it.tilt) it.tilt = -it.tilt; break;
    case 'grow': it.s = base.s * diff.value; break;
    case 'label': it.label = diff.value; break;
    case 'sub': it.sub = diff.value; break;
    case 'time': it.time = diff.value; break;
    case 'boards': it.boards = diff.value; break;
    case 'fillShift': it.fillShift = diff.value; break;
    default: break;
  }
  return it;
}

export function diffPoint(scene, diff) {
  const it = scene.items[diff.item];
  return { x: it.x, y: it.y, r: Math.max(38, 34 * it.s) };
}
