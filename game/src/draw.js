// Painters for every creature and prop in the Deep-Sea Post Office.
// Each painter draws centred on (0,0) inside a box roughly 64*s wide,
// using the item's colour; `alt` items arrive already recoloured/flipped.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function ellipse(c, x, y, rx, ry, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
function circle(c, x, y, r) { ellipse(c, x, y, r, r); }
function tri(c, x1, y1, x2, y2, x3, y3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function eye(c, x, y, r = 3.2) {
  c.fillStyle = '#fff'; circle(c, x, y, r + 1.6);
  c.fillStyle = '#12303f'; circle(c, x + 0.8, y, r);
  c.fillStyle = '#fff'; circle(c, x + 1.8, y - 1.2, 1.1);
}
function smile(c, x, y, r) {
  c.strokeStyle = 'rgba(18,48,63,.75)'; c.lineWidth = 2; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, r, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
}
function shade(hex, f) { // multiply a #rrggbb colour by f
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
}

const painters = {
  postbox(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.72); rr(c, -5 * s, 8 * s, 10 * s, 26 * s, 3 * s); c.fill();
    c.fillStyle = it.color; rr(c, -24 * s, -26 * s, 48 * s, 40 * s, 9 * s); c.fill();
    c.fillStyle = shade(it.color, 1.18); rr(c, -24 * s, -26 * s, 48 * s, 13 * s, 9 * s); c.fill();
    c.fillStyle = '#12303f'; rr(c, -15 * s, -19 * s, 30 * s, 6 * s, 3 * s); c.fill();
    c.fillStyle = '#fff7e0'; rr(c, -11 * s, -24 * s, 22 * s, 8 * s, 1.5 * s); c.fill();
    c.fillStyle = '#c0392b'; tri(c, -11 * s, -24 * s, 11 * s, -24 * s, 0, -18 * s);
    c.fillStyle = '#ffe9a8';
    c.font = `bold ${11 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || 'POST', 0, 6 * s);
    c.strokeStyle = '#ffd166'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.moveTo(24 * s, -20 * s); c.lineTo(33 * s, -30 * s); c.stroke();
    c.fillStyle = '#ffd166'; tri(c, 33 * s, -30 * s, 33 * s, -19 * s, 43 * s, -24.5 * s);
  },
  parcel(c, it) {
    const s = it.s;
    c.fillStyle = it.color; rr(c, -26 * s, -18 * s, 52 * s, 38 * s, 4 * s); c.fill();
    c.fillStyle = shade(it.color, 1.14); rr(c, -26 * s, -18 * s, 52 * s, 11 * s, 4 * s); c.fill();
    c.strokeStyle = 'rgba(90,55,20,.65)'; c.lineWidth = 3 * s;
    c.beginPath();
    c.moveTo(0, -18 * s); c.lineTo(0, 20 * s);
    c.moveTo(-26 * s, 1 * s); c.lineTo(26 * s, 1 * s); c.stroke();
    c.fillStyle = '#fff7e0'; rr(c, 6 * s, -14 * s, 16 * s, 12 * s, 1.5 * s); c.fill();
    c.fillStyle = '#e4572e'; rr(c, 17 * s, -13 * s, 4.4 * s, 5.4 * s, 0.8 * s); c.fill();
    c.strokeStyle = 'rgba(18,48,63,.55)'; c.lineWidth = 1.4 * s;
    c.beginPath();
    c.moveTo(8.5 * s, -8 * s); c.lineTo(15 * s, -8 * s);
    c.moveTo(8.5 * s, -4.6 * s); c.lineTo(13.4 * s, -4.6 * s); c.stroke();
    if (it.label) {
      c.fillStyle = '#7a3b12'; c.font = `bold ${10 * s}px Georgia, serif`; c.textAlign = 'center';
      c.fillText(it.label, -13 * s, 14 * s);
    }
  },
  envelope(c, it) {
    const s = it.s;
    c.save(); c.rotate(it.tilt || 0);
    c.fillStyle = it.color; rr(c, -27 * s, -17 * s, 54 * s, 34 * s, 3 * s); c.fill();
    c.strokeStyle = 'rgba(18,48,63,.35)'; c.lineWidth = 1.6 * s; rr(c, -27 * s, -17 * s, 54 * s, 34 * s, 3 * s); c.stroke();
    c.fillStyle = shade(it.color, 0.92);
    tri(c, -27 * s, -17 * s, 27 * s, -17 * s, 0, 4 * s);
    c.fillStyle = '#e4572e'; circle(c, 0, 3 * s, 6 * s);
    c.fillStyle = '#ffd166'; c.font = `${9 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText('✉', 0, 6.4 * s);
    c.fillStyle = '#2a9d8f'; rr(c, 16 * s, -14 * s, 8 * s, 10 * s, 1 * s); c.fill();
    c.restore();
  },
  stamp(c, it) {
    const s = it.s;
    c.fillStyle = '#fff7e0';
    c.beginPath(); // perforated edge
    const w = 30 * s, h = 38 * s, step = 6 * s;
    for (let x = -w; x <= w; x += step) { c.moveTo(x, -h); c.arc(x, -h, 2.6 * s, 0, 7); }
    for (let x = -w; x <= w; x += step) { c.moveTo(x, h); c.arc(x, h, 2.6 * s, 0, 7); }
    for (let y = -h; y <= h; y += step) { c.moveTo(-w, y); c.arc(-w, y, 2.6 * s, 0, 7); }
    for (let y = -h; y <= h; y += step) { c.moveTo(w, y); c.arc(w, y, 2.6 * s, 0, 7); }
    c.fill();
    rr(c, -w, -h, 2 * w, 2 * h, 2 * s); c.fill();
    c.fillStyle = it.color; rr(c, -w + 5 * s, -h + 5 * s, 2 * w - 10 * s, 2 * h - 10 * s, 2 * s); c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)';
    c.font = `${30 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || '🐚', 0, 8 * s);
    c.font = `bold ${9.5 * s}px Georgia, serif`;
    c.fillText(it.sub || 'DEEP POST · 5', 0, h - 9 * s);
  },
  octopus(c, it) {
    const s = it.s;
    c.strokeStyle = it.color; c.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      c.lineWidth = 8.5 * s;
      c.beginPath();
      c.moveTo(i * 7 * s, 16 * s);
      c.quadraticCurveTo(i * 10 * s, 30 * s, i * 12 * s + (i % 2 ? 6 : -6) * s, 36 * s);
      c.stroke();
    }
    c.fillStyle = it.color; ellipse(c, 0, -4 * s, 27 * s, 30 * s);
    c.fillStyle = shade(it.color, 1.16); ellipse(c, -8 * s, -16 * s, 12 * s, 15 * s, -0.4);
    c.fillStyle = 'rgba(255,255,255,.35)';
    circle(c, -16 * s, -22 * s, 3 * s); circle(c, 14 * s, -26 * s, 2.4 * s); circle(c, 20 * s, -10 * s, 2 * s);
    eye(c, -10 * s, -6 * s, 3.6 * s); eye(c, 10 * s, -6 * s, 3.6 * s);
    smile(c, 0, 4 * s, 7 * s);
    c.fillStyle = 'rgba(255,140,160,.55)';
    ellipse(c, -17 * s, 3 * s, 5 * s, 3.4 * s); ellipse(c, 17 * s, 3 * s, 5 * s, 3.4 * s);
    // post cap
    c.fillStyle = '#14507a'; ellipse(c, 0, -30 * s, 20 * s, 9 * s);
    c.fillStyle = '#0d3a5c'; ellipse(c, 0, -27 * s, 24 * s, 5.5 * s);
    c.fillStyle = '#ffd166'; circle(c, 0, -31 * s, 4.4 * s);
    c.fillStyle = '#14507a'; c.font = `${7 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText('✉', 0, -28.6 * s);
  },
  crab(c, it) {
    const s = it.s;
    c.strokeStyle = shade(it.color, 0.85); c.lineCap = 'round'; c.lineWidth = 4.6 * s;
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(d * 20 * s, (2 + i * 7) * s);
      c.quadraticCurveTo(d * 34 * s, (6 + i * 8) * s, d * 38 * s, (18 + i * 7) * s);
      c.stroke();
    }
    for (const d of [-1, 1]) { // claws
      c.strokeStyle = it.color; c.lineWidth = 7 * s;
      c.beginPath(); c.moveTo(d * 18 * s, -4 * s);
      c.quadraticCurveTo(d * 32 * s, -14 * s, d * 34 * s, -24 * s); c.stroke();
      c.fillStyle = it.color;
      ellipse(c, d * 36 * s, -28 * s, 10 * s, 12 * s, d * 0.5);
      c.fillStyle = shade(it.color, 1.25);
      tri(c, d * 30 * s, -36 * s, d * 44 * s, -40 * s, d * 40 * s, -28 * s);
    }
    c.fillStyle = it.color; ellipse(c, 0, 2 * s, 27 * s, 19 * s);
    c.fillStyle = shade(it.color, 1.18); ellipse(c, -7 * s, -5 * s, 14 * s, 9 * s, -0.3);
    c.strokeStyle = shade(it.color, 0.8); c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(-8 * s, -14 * s); c.lineTo(-9 * s, -24 * s);
    c.moveTo(8 * s, -14 * s); c.lineTo(9 * s, -24 * s); c.stroke();
    eye(c, -9 * s, -27 * s, 3.4 * s); eye(c, 9 * s, -27 * s, 3.4 * s);
    smile(c, 0, 4 * s, 6 * s);
  },
  turtle(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.8);
    ellipse(c, -26 * s, 16 * s, 13 * s, 7 * s, 0.6); ellipse(c, 24 * s, 18 * s, 13 * s, 7 * s, -0.5);
    ellipse(c, 30 * s, -12 * s, 12 * s, 6.5 * s, -0.7);
    c.fillStyle = '#7fbf7a'; ellipse(c, 38 * s, -6 * s, 13 * s, 11 * s);
    eye(c, 43 * s, -10 * s, 3.2 * s); smile(c, 43 * s, -2 * s, 5 * s);
    c.fillStyle = it.color; ellipse(c, -2 * s, 0, 38 * s, 27 * s);
    c.fillStyle = shade(it.color, 1.15); ellipse(c, -2 * s, -3 * s, 31 * s, 21 * s);
    c.strokeStyle = shade(it.color, 0.62); c.lineWidth = 2.2 * s;
    for (const [x, y, r] of [[-16, -8, 9], [4, -12, 10], [18, 2, 8], [-8, 8, 9], [-24, 6, 7]]) {
      c.beginPath(); c.arc(x * s, y * s, r * s, 0, 7); c.stroke();
    }
    // mail satchel on the shell
    c.fillStyle = '#b5651d'; rr(c, -14 * s, -34 * s, 30 * s, 20 * s, 4 * s); c.fill();
    c.fillStyle = '#8f4f14'; rr(c, -14 * s, -34 * s, 30 * s, 8 * s, 4 * s); c.fill();
    c.fillStyle = '#ffd166'; circle(c, 1 * s, -25 * s, 3.4 * s);
  },
  seahorse(c, it) {
    const s = it.s;
    c.strokeStyle = it.color; c.lineCap = 'round'; c.lineWidth = 13 * s;
    c.beginPath();
    c.moveTo(2 * s, -26 * s);
    c.bezierCurveTo(-16 * s, -10 * s, 14 * s, 2 * s, 2 * s, 16 * s);
    c.bezierCurveTo(-8 * s, 27 * s, 4 * s, 34 * s, 12 * s, 29 * s);
    c.stroke();
    c.strokeStyle = shade(it.color, 0.75); c.lineWidth = 2 * s;
    for (let i = 0; i < 5; i++) {
      c.beginPath(); c.arc((i % 2 ? 3 : -3) * s, (-14 + i * 9) * s, 8 * s, 0.4, 2.4); c.stroke();
    }
    c.fillStyle = it.color; ellipse(c, 6 * s, -30 * s, 11 * s, 10 * s, 0.4);
    rr(c, 12 * s, -30 * s, 17 * s, 6.5 * s, 3 * s); c.fill(); // snout
    c.fillStyle = shade(it.color, 1.2);
    tri(c, -2 * s, -38 * s, 4 * s, -48 * s, 9 * s, -37 * s); // coronet
    ellipse(c, -13 * s, -16 * s, 6 * s, 11 * s, 0.7); // fin
    eye(c, 8 * s, -33 * s, 2.8 * s);
  },
  jellyfish(c, it) {
    const s = it.s;
    c.strokeStyle = shade(it.color, 1.05); c.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      c.lineWidth = (i % 2 ? 3.4 : 4.6) * s;
      c.globalAlpha = 0.75;
      c.beginPath();
      c.moveTo(i * 8 * s, 4 * s);
      c.bezierCurveTo(i * 12 * s, 16 * s, i * 4 * s, 26 * s, i * 9 * s, 40 * s);
      c.stroke();
    }
    c.globalAlpha = 1;
    const g = c.createLinearGradient(0, -34 * s, 0, 8 * s);
    g.addColorStop(0, shade(it.color, 1.3)); g.addColorStop(1, it.color);
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 2 * s, 29 * s, Math.PI, 0);
    c.quadraticCurveTo(20 * s, 12 * s, 10 * s, 6 * s);
    c.quadraticCurveTo(0, 13 * s, -10 * s, 6 * s);
    c.quadraticCurveTo(-20 * s, 12 * s, -29 * s, 2 * s);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)';
    ellipse(c, -12 * s, -18 * s, 8 * s, 12 * s, -0.4);
    circle(c, 13 * s, -12 * s, 3 * s); circle(c, 5 * s, -24 * s, 2.2 * s);
    eye(c, -9 * s, -8 * s, 3 * s); eye(c, 9 * s, -8 * s, 3 * s);
    smile(c, 0, -2 * s, 5.5 * s);
    c.fillStyle = 'rgba(255,140,180,.6)';
    ellipse(c, -16 * s, -2 * s, 4.6 * s, 3 * s); ellipse(c, 16 * s, -2 * s, 4.6 * s, 3 * s);
  },
  fish(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.82);
    tri(c, -22 * s, 0, -40 * s, -16 * s, -40 * s, 16 * s); // tail
    tri(c, -4 * s, -14 * s, 8 * s, -26 * s, 14 * s, -12 * s); // dorsal
    c.fillStyle = it.color; ellipse(c, 0, 0, 30 * s, 17 * s);
    c.fillStyle = shade(it.color, 1.22); ellipse(c, 4 * s, -5 * s, 20 * s, 10 * s, -0.15);
    c.fillStyle = 'rgba(255,255,255,.75)';
    ellipse(c, -12 * s, 0, 5 * s, 15 * s); ellipse(c, 2 * s, 0, 4 * s, 16 * s);
    c.fillStyle = shade(it.color, 0.85); ellipse(c, 6 * s, 8 * s, 10 * s, 5.5 * s, 0.7);
    eye(c, 19 * s, -4 * s, 3.4 * s);
    c.strokeStyle = 'rgba(18,48,63,.7)'; c.lineWidth = 2 * s; c.lineCap = 'round';
    c.beginPath(); c.arc(25 * s, 3 * s, 4.4 * s, 0.3, 2.2); c.stroke();
  },
  whale(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.85);
    tri(c, -52 * s, -6 * s, -76 * s, -26 * s, -70 * s, 2 * s);
    tri(c, -52 * s, -2 * s, -74 * s, 16 * s, -64 * s, -8 * s);
    c.fillStyle = it.color; ellipse(c, 0, 0, 62 * s, 34 * s);
    c.fillStyle = '#eaf6fb'; ellipse(c, 8 * s, 16 * s, 46 * s, 19 * s);
    c.strokeStyle = 'rgba(70,130,165,.5)'; c.lineWidth = 1.8 * s;
    for (let i = 0; i < 4; i++) {
      c.beginPath(); c.arc((26 - i * 14) * s, 26 * s, 12 * s, 0.2, 2.6); c.stroke();
    }
    c.fillStyle = shade(it.color, 0.88); ellipse(c, 6 * s, 24 * s, 17 * s, 8 * s, 0.55);
    eye(c, 40 * s, -8 * s, 3.6 * s); smile(c, 44 * s, 2 * s, 8 * s);
    c.fillStyle = 'rgba(255,150,170,.5)'; ellipse(c, 30 * s, 2 * s, 6 * s, 4 * s);
    // spout of bubble-letters
    c.strokeStyle = 'rgba(190,235,250,.9)'; c.lineWidth = 2.6 * s; c.lineCap = 'round';
    for (const d of [-1, 0, 1]) {
      c.beginPath(); c.moveTo(26 * s, -30 * s);
      c.quadraticCurveTo((26 + d * 12) * s, -46 * s, (26 + d * 20) * s, -40 * s); c.stroke();
    }
  },
  angler(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.8);
    tri(c, -30 * s, 0, -50 * s, -18 * s, -50 * s, 18 * s);
    c.fillStyle = it.color; ellipse(c, 0, 2 * s, 40 * s, 30 * s);
    c.fillStyle = shade(it.color, 1.15); ellipse(c, 8 * s, -8 * s, 26 * s, 18 * s, -0.2);
    c.fillStyle = '#0d2436'; ellipse(c, 26 * s, 12 * s, 17 * s, 11 * s, 0.25);
    c.fillStyle = '#fff';
    for (let i = 0; i < 5; i++) tri(c, (14 + i * 6.4) * s, 4 * s, (17 + i * 6.4) * s, 4 * s, (15.6 + i * 6.4) * s, 11 * s);
    for (let i = 0; i < 4; i++) tri(c, (17 + i * 6.4) * s, 20 * s, (20 + i * 6.4) * s, 20 * s, (18.6 + i * 6.4) * s, 13.5 * s);
    eye(c, 18 * s, -12 * s, 4 * s);
    c.strokeStyle = shade(it.color, 0.7); c.lineWidth = 3.4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(2 * s, -26 * s);
    c.quadraticCurveTo(14 * s, -48 * s, 34 * s, -44 * s); c.stroke();
    const g = c.createRadialGradient(38 * s, -42 * s, 1, 38 * s, -42 * s, 26 * s);
    g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(1, 'rgba(255,240,170,0)');
    c.fillStyle = g; circle(c, 38 * s, -42 * s, 26 * s);
    c.fillStyle = '#ffe98a'; circle(c, 38 * s, -42 * s, 7 * s);
  },
  hut(c, it) { // the post-office hut itself
    const s = it.s;
    c.fillStyle = '#8a5a33'; rr(c, -52 * s, -6 * s, 104 * s, 58 * s, 5 * s); c.fill();
    c.strokeStyle = 'rgba(70,40,15,.55)'; c.lineWidth = 2 * s;
    for (let i = 1; i < 5; i++) {
      c.beginPath(); c.moveTo(-52 * s, (-6 + i * 12) * s); c.lineTo(52 * s, (-6 + i * 12) * s); c.stroke();
    }
    c.fillStyle = it.color; // shell roof
    c.beginPath();
    c.moveTo(-62 * s, -4 * s);
    c.quadraticCurveTo(0, -58 * s, 62 * s, -4 * s);
    c.quadraticCurveTo(30 * s, -16 * s, 0, -13 * s);
    c.quadraticCurveTo(-30 * s, -16 * s, -62 * s, -4 * s);
    c.closePath(); c.fill();
    c.strokeStyle = shade(it.color, 0.7); c.lineWidth = 2.4 * s;
    for (const d of [-38, -19, 0, 19, 38]) {
      c.beginPath(); c.moveTo(d * s, -13 * s);
      c.quadraticCurveTo(d * 0.7 * s, -34 * s, d * 0.35 * s, -44 * s); c.stroke();
    }
    c.fillStyle = '#5d3a1a'; rr(c, -14 * s, 12 * s, 28 * s, 40 * s, 12 * s); c.fill();
    c.fillStyle = '#ffd166'; circle(c, 8 * s, 33 * s, 3 * s);
    for (const d of [-1, 1]) { // round windows, warm light
      c.fillStyle = '#ffe9a8'; circle(c, d * 34 * s, 16 * s, 11 * s);
      c.strokeStyle = '#5d3a1a'; c.lineWidth = 3 * s;
      c.beginPath(); c.arc(d * 34 * s, 16 * s, 11 * s, 0, 7); c.stroke();
      c.beginPath();
      c.moveTo(d * 34 * s - 11 * s, 16 * s); c.lineTo(d * 34 * s + 11 * s, 16 * s);
      c.moveTo(d * 34 * s, 5 * s); c.lineTo(d * 34 * s, 27 * s); c.stroke();
    }
    c.fillStyle = '#fff7e0'; rr(c, -34 * s, -24 * s, 68 * s, 17 * s, 3 * s); c.fill();
    c.strokeStyle = '#8a5a33'; c.lineWidth = 2 * s; rr(c, -34 * s, -24 * s, 68 * s, 17 * s, 3 * s); c.stroke();
    c.fillStyle = '#14507a'; c.font = `bold ${12.5 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || 'DEEP POST', 0, -11.5 * s);
  },
  signpost(c, it) {
    const s = it.s;
    c.fillStyle = '#7a4a22'; rr(c, -4 * s, -34 * s, 8 * s, 74 * s, 3 * s); c.fill();
    c.fillStyle = '#ffd166'; circle(c, 0, -38 * s, 6 * s);
    const boards = it.boards || ['REEF →', '← ABYSS'];
    boards.forEach((text, i) => {
      const y = (-26 + i * 20) * s, dir = i % 2 ? -1 : 1;
      c.fillStyle = i ? '#2a9d8f' : it.color;
      c.beginPath();
      c.moveTo(-6 * s, y); c.lineTo(dir * 34 * s, y); c.lineTo(dir * 44 * s, y + 8 * s);
      c.lineTo(dir * 34 * s, y + 16 * s); c.lineTo(-6 * s, y + 16 * s);
      c.closePath(); c.fill();
      c.fillStyle = '#fff7e0'; c.font = `bold ${10.5 * s}px Georgia, serif`;
      c.textAlign = 'center';
      c.fillText(text, dir * 16 * s, y + 12 * s);
    });
  },
  lantern(c, it) {
    const s = it.s;
    const g = c.createRadialGradient(0, 0, 2, 0, 0, 44 * s);
    g.addColorStop(0, 'rgba(255,225,140,.85)'); g.addColorStop(1, 'rgba(255,225,140,0)');
    c.fillStyle = g; circle(c, 0, 0, 44 * s);
    c.strokeStyle = '#3d2c14'; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(0, -34 * s); c.lineTo(0, -22 * s); c.stroke();
    c.beginPath(); c.arc(0, -27 * s, 6 * s, 0, 7); c.stroke();
    c.fillStyle = it.color; rr(c, -15 * s, -22 * s, 30 * s, 8 * s, 3 * s); c.fill();
    rr(c, -15 * s, 16 * s, 30 * s, 7 * s, 3 * s); c.fill();
    c.fillStyle = '#ffedb0'; rr(c, -12 * s, -14 * s, 24 * s, 30 * s, 5 * s); c.fill();
    c.fillStyle = '#ffb703'; ellipse(c, 0, 3 * s, 6 * s, 10 * s);
    c.fillStyle = '#fff3c4'; ellipse(c, 0, 6 * s, 3 * s, 6 * s);
    c.strokeStyle = 'rgba(61,44,20,.8)'; c.lineWidth = 2.4 * s;
    for (const x of [-12, -4, 4, 12]) {
      c.beginPath(); c.moveTo(x * s, -14 * s); c.lineTo(x * s, 16 * s); c.stroke();
    }
  },
  coral(c, it) {
    const s = it.s;
    c.strokeStyle = it.color; c.lineCap = 'round';
    const branch = (x, y, len, ang, w, depth) => {
      if (depth === 0 || len < 4) { c.fillStyle = shade(it.color, 1.35); circle(c, x, y, w * 0.85); return; }
      const nx = x + Math.sin(ang) * len, ny = y - Math.cos(ang) * len;
      c.lineWidth = w;
      c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke();
      branch(nx, ny, len * 0.74, ang - 0.42, w * 0.72, depth - 1);
      branch(nx, ny, len * 0.78, ang + 0.36, w * 0.72, depth - 1);
      if (depth > 2) branch(nx, ny, len * 0.6, ang + 0.05, w * 0.6, depth - 2);
    };
    branch(0, 30 * s, 26 * s, it.lean || 0, 9 * s, 4);
  },
  kelp(c, it) {
    const s = it.s;
    for (let i = -1; i <= 1; i++) {
      const h = (64 - Math.abs(i) * 14) * s, sway = (it.sway || 10) * s;
      c.fillStyle = i ? shade(it.color, 0.85) : it.color;
      c.beginPath();
      c.moveTo(i * 12 * s - 5 * s, 34 * s);
      c.bezierCurveTo(i * 12 * s - 9 * s, 34 * s - h * 0.4, i * 12 * s + sway, 34 * s - h * 0.7, i * 12 * s + sway * 1.3, 34 * s - h);
      c.bezierCurveTo(i * 12 * s + sway + 7 * s, 34 * s - h * 0.66, i * 12 * s + 6 * s, 34 * s - h * 0.35, i * 12 * s + 5 * s, 34 * s);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.28)';
      for (let j = 1; j <= 3; j++) circle(c, i * 12 * s + sway * j * 0.32, 34 * s - h * j * 0.26, 2.2 * s);
    }
  },
  shell(c, it) {
    const s = it.s;
    c.fillStyle = it.color;
    c.beginPath();
    c.moveTo(0, 22 * s);
    c.bezierCurveTo(-34 * s, 8 * s, -30 * s, -26 * s, 0, -28 * s);
    c.bezierCurveTo(30 * s, -26 * s, 34 * s, 8 * s, 0, 22 * s);
    c.closePath(); c.fill();
    c.strokeStyle = shade(it.color, 0.72); c.lineWidth = 2.2 * s;
    for (const d of [-24, -12, 0, 12, 24]) {
      c.beginPath(); c.moveTo(0, 20 * s);
      c.quadraticCurveTo(d * 0.9 * s, -6 * s, d * s, -22 * s); c.stroke();
    }
    c.fillStyle = shade(it.color, 1.2); ellipse(c, 0, 20 * s, 12 * s, 6 * s);
    c.fillStyle = '#fff'; circle(c, 0, 12 * s, 6.5 * s);
    c.fillStyle = 'rgba(190,220,255,.8)'; circle(c, -2 * s, 9.5 * s, 2.2 * s);
  },
  starfish(c, it) {
    const s = it.s;
    c.fillStyle = it.color;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5 + (it.spin || 0);
      const r = (i % 2 ? 13 : 30) * s;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.65)';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5 + (it.spin || 0);
      circle(c, Math.cos(a) * 17 * s, Math.sin(a) * 17 * s, 2.6 * s);
      circle(c, Math.cos(a) * 8 * s, Math.sin(a) * 8 * s, 2 * s);
    }
    eye(c, -5 * s, -2 * s, 2.4 * s); eye(c, 5 * s, -2 * s, 2.4 * s);
    smile(c, 0, 3 * s, 4.5 * s);
  },
  bottle(c, it) {
    const s = it.s;
    c.save(); c.rotate(it.tilt || 0.25);
    c.fillStyle = it.color;
    rr(c, -13 * s, -8 * s, 26 * s, 42 * s, 9 * s); c.fill();
    rr(c, -6 * s, -30 * s, 12 * s, 26 * s, 4 * s); c.fill();
    c.fillStyle = '#c98f4e'; rr(c, -6.5 * s, -38 * s, 13 * s, 11 * s, 3 * s); c.fill();
    c.fillStyle = '#fff7e0'; rr(c, -8 * s, 2 * s, 16 * s, 24 * s, 3 * s); c.fill();
    c.strokeStyle = 'rgba(18,48,63,.5)'; c.lineWidth = 1.6 * s;
    c.beginPath();
    c.moveTo(-5 * s, 9 * s); c.lineTo(5 * s, 9 * s);
    c.moveTo(-5 * s, 15 * s); c.lineTo(3 * s, 15 * s);
    c.moveTo(-5 * s, 21 * s); c.lineTo(5 * s, 21 * s); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; rr(c, -10 * s, -4 * s, 5 * s, 32 * s, 2.5 * s); c.fill();
    c.restore();
  },
  anchor(c, it) {
    const s = it.s;
    c.strokeStyle = it.color; c.lineCap = 'round'; c.lineWidth = 7 * s;
    c.beginPath(); c.arc(0, -26 * s, 8 * s, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(0, -18 * s); c.lineTo(0, 28 * s); c.stroke();
    c.lineWidth = 6 * s;
    c.beginPath(); c.moveTo(-20 * s, -8 * s); c.lineTo(20 * s, -8 * s); c.stroke();
    c.beginPath(); c.arc(0, 2 * s, 27 * s, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke();
    c.fillStyle = it.color;
    tri(c, -27 * s, 12 * s, -38 * s, 26 * s, -18 * s, 27 * s);
    tri(c, 27 * s, 12 * s, 38 * s, 26 * s, 18 * s, 27 * s);
  },
  clock(c, it) {
    const s = it.s;
    c.fillStyle = '#7a4a22'; circle(c, 0, 0, 30 * s);
    c.fillStyle = '#fff7e0'; circle(c, 0, 0, 25 * s);
    c.fillStyle = '#14507a';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circle(c, Math.sin(a) * 20 * s, -Math.cos(a) * 20 * s, i % 3 ? 1.6 * s : 2.6 * s);
    }
    const [hh, mm] = it.time || [10, 10];
    const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
    c.strokeStyle = '#12303f'; c.lineCap = 'round';
    c.lineWidth = 4.4 * s;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * 13 * s, -Math.cos(ha) * 13 * s); c.stroke();
    c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * 19 * s, -Math.cos(ma) * 19 * s); c.stroke();
    c.fillStyle = '#e4572e'; circle(c, 0, 0, 3.4 * s);
  },
  flag(c, it) {
    const s = it.s;
    c.fillStyle = '#7a4a22'; rr(c, -3 * s, -36 * s, 6 * s, 74 * s, 3 * s); c.fill();
    c.fillStyle = '#ffd166'; circle(c, 0, -39 * s, 5 * s);
    c.fillStyle = it.color;
    c.beginPath();
    c.moveTo(3 * s, -34 * s);
    c.quadraticCurveTo(24 * s, -40 * s, 44 * s, -32 * s);
    c.quadraticCurveTo(24 * s, -24 * s, 3 * s, -16 * s);
    c.closePath(); c.fill();
    c.fillStyle = '#fff7e0'; c.font = `${15 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || '✉', 22 * s, -20 * s);
  },
  crate(c, it) {
    const s = it.s;
    c.fillStyle = it.color; rr(c, -30 * s, -24 * s, 60 * s, 48 * s, 3 * s); c.fill();
    c.strokeStyle = shade(it.color, 0.66); c.lineWidth = 4 * s;
    rr(c, -30 * s, -24 * s, 60 * s, 48 * s, 3 * s); c.stroke();
    c.beginPath();
    c.moveTo(-30 * s, -24 * s); c.lineTo(30 * s, 24 * s);
    c.moveTo(30 * s, -24 * s); c.lineTo(-30 * s, 24 * s); c.stroke();
    c.fillStyle = '#fff7e0'; rr(c, -17 * s, -9 * s, 34 * s, 18 * s, 2 * s); c.fill();
    c.fillStyle = '#7a3b12'; c.font = `bold ${11 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || 'MAIL', 0, 4 * s);
  },
  shelf(c, it) { // sorting shelves with pigeonholes
    const s = it.s;
    c.fillStyle = '#6d4423'; rr(c, -46 * s, -42 * s, 92 * s, 84 * s, 4 * s); c.fill();
    const cols = ['#ffd166', '#8ecae6', '#ffb4a2', '#b7e4c7', '#ffc8dd', '#caf0f8'];
    for (let rI = 0; rI < 3; rI++) for (let cI = 0; cI < 3; cI++) {
      const x = (-40 + cI * 29) * s, y = (-36 + rI * 26) * s;
      c.fillStyle = '#3d2712'; rr(c, x, y, 24 * s, 20 * s, 2 * s); c.fill();
      if ((rI * 3 + cI + (it.fillShift || 0)) % 4 !== 3) {
        c.fillStyle = cols[(rI * 3 + cI) % cols.length];
        rr(c, x + 3 * s, y + 6 * s, 18 * s, 12 * s, 1.5 * s); c.fill();
        c.fillStyle = 'rgba(18,48,63,.4)';
        tri(c, x + 3 * s, y + 6 * s, x + 21 * s, y + 6 * s, x + 12 * s, y + 13 * s);
      }
    }
    c.fillStyle = '#fff7e0'; c.font = `bold ${10 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || 'SORTED', 0, 52 * s);
  },
  submarine(c, it) {
    const s = it.s;
    c.fillStyle = shade(it.color, 0.85);
    tri(c, -44 * s, 0, -62 * s, -18 * s, -62 * s, 18 * s);
    c.fillStyle = it.color; ellipse(c, 0, 0, 52 * s, 26 * s);
    c.fillStyle = shade(it.color, 1.15); ellipse(c, 4 * s, -9 * s, 38 * s, 15 * s);
    rr(c, -12 * s, -40 * s, 30 * s, 18 * s, 7 * s); c.fill();
    c.strokeStyle = shade(it.color, 0.7); c.lineWidth = 4.5 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(2 * s, -40 * s); c.lineTo(2 * s, -52 * s); c.lineTo(14 * s, -52 * s); c.stroke();
    for (const x of [-26, -4, 18, 36]) {
      c.fillStyle = '#ffe9a8'; circle(c, x * s, 2 * s, 8 * s);
      c.strokeStyle = shade(it.color, 0.62); c.lineWidth = 3 * s;
      c.beginPath(); c.arc(x * s, 2 * s, 8 * s, 0, 7); c.stroke();
    }
    c.fillStyle = '#14507a'; c.font = `bold ${11 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || 'S.S. POST', 2 * s, 20 * s);
  },
  treasure(c, it) {
    const s = it.s;
    c.fillStyle = '#7a4a22'; rr(c, -34 * s, -4 * s, 68 * s, 34 * s, 4 * s); c.fill();
    c.beginPath(); c.arc(0, -4 * s, 34 * s, Math.PI, 0); c.closePath();
    c.fillStyle = '#8f5a2b'; c.fill();
    c.strokeStyle = '#ffd166'; c.lineWidth = 5 * s;
    for (const x of [-22, 0, 22]) {
      c.beginPath(); c.moveTo(x * s, -30 * s); c.lineTo(x * s, 30 * s); c.stroke();
    }
    c.fillStyle = '#ffd166'; rr(c, -8 * s, -10 * s, 16 * s, 18 * s, 3 * s); c.fill();
    c.fillStyle = '#7a4a22'; circle(c, 0, -3 * s, 3.6 * s);
    rr(c, -1.8 * s, -3 * s, 3.6 * s, 7 * s, 1.6 * s); c.fill();
    c.fillStyle = it.color;
    circle(c, -26 * s, -34 * s, 5 * s); circle(c, 24 * s, -36 * s, 4.4 * s); circle(c, 6 * s, -40 * s, 3.6 * s);
  },
  balloon(c, it) { // a parcel lifted by a bubble-balloon
    const s = it.s;
    const g = c.createRadialGradient(-8 * s, -30 * s, 3, 0, -18 * s, 34 * s);
    g.addColorStop(0, shade(it.color, 1.45)); g.addColorStop(1, it.color);
    c.fillStyle = g; ellipse(c, 0, -18 * s, 25 * s, 29 * s);
    c.fillStyle = 'rgba(255,255,255,.65)'; ellipse(c, -9 * s, -30 * s, 7 * s, 11 * s, -0.4);
    c.fillStyle = shade(it.color, 0.8); tri(c, -5 * s, 10 * s, 5 * s, 10 * s, 0, 17 * s);
    c.strokeStyle = 'rgba(255,247,224,.85)'; c.lineWidth = 1.8 * s;
    c.beginPath();
    c.moveTo(-3 * s, 14 * s); c.lineTo(-10 * s, 28 * s);
    c.moveTo(3 * s, 14 * s); c.lineTo(10 * s, 28 * s); c.stroke();
    c.fillStyle = '#d9a05b'; rr(c, -14 * s, 28 * s, 28 * s, 20 * s, 3 * s); c.fill();
    c.strokeStyle = 'rgba(90,55,20,.6)'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.moveTo(0, 28 * s); c.lineTo(0, 48 * s); c.stroke();
  },
  key(c, it) {
    const s = it.s;
    c.save(); c.rotate(it.tilt || -0.5);
    c.strokeStyle = it.color; c.lineWidth = 7 * s; c.lineCap = 'round';
    c.beginPath(); c.arc(-20 * s, 0, 13 * s, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-8 * s, 0); c.lineTo(34 * s, 0); c.stroke();
    c.lineWidth = 6 * s;
    c.beginPath();
    c.moveTo(24 * s, 0); c.lineTo(24 * s, 13 * s);
    c.moveTo(34 * s, 0); c.lineTo(34 * s, 17 * s); c.stroke();
    c.fillStyle = '#fff3c4'; circle(c, -24 * s, -5 * s, 3 * s);
    c.restore();
  },
  hat(c, it) { // a spare post cap on a stand / floating
    const s = it.s;
    c.fillStyle = it.color; ellipse(c, 0, 2 * s, 30 * s, 15 * s);
    c.fillStyle = shade(it.color, 0.78); ellipse(c, 0, 8 * s, 36 * s, 8 * s);
    c.fillStyle = '#ffd166'; circle(c, 0, 0, 7 * s);
    c.fillStyle = '#14507a'; c.font = `${10 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText('✉', 0, 3.6 * s);
  },
  umbrella(c, it) {
    const s = it.s;
    c.fillStyle = it.color;
    c.beginPath(); c.arc(0, 4 * s, 38 * s, Math.PI, 0);
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo((-38 + i * 19 + 9.5) * s, -6 * s, (-38 + (i + 1) * 19) * s, 4 * s);
    }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)';
    c.beginPath(); c.moveTo(0, -34 * s); c.quadraticCurveTo(-14 * s, -16 * s, -19 * s, 2 * s);
    c.quadraticCurveTo(-8 * s, -6 * s, 0, 2 * s); c.closePath(); c.fill();
    c.strokeStyle = '#5d3a1a'; c.lineWidth = 4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -34 * s); c.lineTo(0, -42 * s); c.stroke();
    c.beginPath(); c.moveTo(0, 4 * s); c.lineTo(0, 34 * s);
    c.quadraticCurveTo(0, 44 * s, 10 * s, 42 * s); c.stroke();
  },
  teapot(c, it) {
    const s = it.s;
    c.fillStyle = it.color; ellipse(c, 0, 6 * s, 28 * s, 22 * s);
    c.fillStyle = shade(it.color, 1.18); ellipse(c, -6 * s, -2 * s, 16 * s, 12 * s, -0.3);
    tri(c, 24 * s, -2 * s, 42 * s, -16 * s, 30 * s, 8 * s);
    c.strokeStyle = it.color; c.lineWidth = 6.5 * s; c.lineCap = 'round';
    c.beginPath(); c.arc(-28 * s, 4 * s, 13 * s, Math.PI * 0.55, Math.PI * 1.5); c.stroke();
    c.fillStyle = shade(it.color, 0.8); ellipse(c, 0, -15 * s, 13 * s, 6 * s);
    c.fillStyle = '#ffd166'; circle(c, 0, -21 * s, 5 * s);
    c.fillStyle = 'rgba(255,255,255,.8)';
    circle(c, 44 * s, -24 * s, 3.4 * s); circle(c, 50 * s, -33 * s, 2.6 * s);
  },
  badge(c, it) { // a gold star badge (also used as an "extra" difference)
    const s = it.s;
    c.fillStyle = it.color;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const r = (i % 2 ? 11 : 24) * s;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
    c.strokeStyle = shade(it.color, 0.72); c.lineWidth = 2.4 * s; c.stroke();
    c.fillStyle = '#7a4a00'; c.font = `bold ${11 * s}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(it.label || '1st', 0, 4 * s);
  },
};

export function drawItem(c, it) {
  const painter = painters[it.kind];
  if (!painter) return;
  c.save();
  c.translate(it.x, it.y);
  if (it.flip) c.scale(-1, 1);
  if (it.rot) c.rotate(it.rot);
  painter(c, it);
  c.restore();
}

// Deterministic scatter so both panels share identical scenery.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
