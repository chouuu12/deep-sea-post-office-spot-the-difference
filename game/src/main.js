// The Deep-Sea Post Office — a spot-the-difference game in five deliveries.
// Two near-identical pictures side by side; click (or keyboard-mark) every
// difference before the mail boat leaves. Fully offline, no assets.

import { drawItem, rng, rr } from './draw.js';
import { SCENES, PANEL_W, PANEL_H, mutated, diffPoint } from './scenes.js';
import { PostAudio } from './audio.js';

const W = 1280, H = 720;
const PANELS = [{ x: 36, y: 150 }, { x: 664, y: 150 }];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const audio = new PostAudio();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const game = {
  state: 'title',          // title | play | clear | win
  level: 0,
  found: new Set(),
  foundAt: new Map(),
  score: 0,
  mistakes: 0,
  hintsLeft: 3,
  hint: null,              // {diff, until}
  wrongMarks: [],          // {side, x, y, at}
  elapsed: 0,              // seconds on this level
  totalTime: 0,
  streak: 0,
  paused: false,
  message: '',
  cursor: { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, shown: false },
  buttons: [],
  clearBonus: 0,
  startedAt: 0,
};

function scene() { return SCENES[game.level]; }
function remaining() { return scene().diffs.length - game.found.size; }
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function startLevel(level, keepScore = true) {
  game.level = level;
  game.found = new Set();
  game.foundAt = new Map();
  game.hintsLeft = 3;
  game.hint = null;
  game.wrongMarks = [];
  game.elapsed = 0;
  game.streak = 0;
  game.paused = false;
  game.state = 'play';
  if (!keepScore) { game.score = 0; game.mistakes = 0; game.totalTime = 0; }
  game.message = scene().note;
  game.cursor = { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, shown: false };
}

function mark(side, px, py, now) {
  if (game.state !== 'play' || game.paused) return;
  const sc = scene();
  let best = -1, bestDist = Infinity;
  sc.diffs.forEach((diff, idx) => {
    if (game.found.has(idx)) return;
    const p = diffPoint(sc, diff);
    const d = Math.hypot(px - p.x, py - p.y);
    if (d < p.r && d < bestDist) { best = idx; bestDist = d; }
  });
  if (best >= 0) {
    game.found.add(best);
    game.foundAt.set(best, now);
    game.streak += 1;
    const gained = 100 + (game.streak > 2 ? 25 : 0);
    game.score += gained;
    game.message = `Found it! ${sc.diffs[best].name} (+${gained})`;
    audio.found(game.streak);
    if (remaining() === 0) levelCleared();
  } else {
    game.mistakes += 1;
    game.streak = 0;
    game.score = Math.max(0, game.score - 25);
    game.wrongMarks.push({ side, x: px, y: py, at: now });
    game.message = 'No difference there — the clerks shake their heads. (−25)';
    audio.wrong();
  }
}

function levelCleared() {
  game.clearBonus = Math.max(0, Math.round((scene().par - game.elapsed) * 5));
  game.score += game.clearBonus;
  game.totalTime += game.elapsed;
  game.state = game.level === SCENES.length - 1 ? 'win' : 'clear';
  audio.stamp();
  setTimeout(() => audio.fanfare(), 220);
}

function useHint(now) {
  if (game.state !== 'play' || game.paused || game.hintsLeft <= 0) return;
  const open = scene().diffs.map((d, i) => i).filter((i) => !game.found.has(i));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  game.hint = { diff: pick, until: now + 2200 };
  game.message = 'A jellyfish clerk glows beside one difference… (−50)';
  audio.hint();
}

// ---------- scenery ----------
function drawBackdrop(c, sc, levelIdx, t) {
  const p = sc.palette;
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, p.top); g.addColorStop(0.55, p.mid); g.addColorStop(1, p.bottom);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);

  // god-rays from the surface
  c.fillStyle = p.ray;
  for (let i = 0; i < 4; i++) {
    const x = 70 + i * 150 + Math.sin(t / 2600 + i) * 9;
    c.beginPath();
    c.moveTo(x, 0); c.lineTo(x + 46, 0); c.lineTo(x + 108, PANEL_H * 0.72); c.lineTo(x + 30, PANEL_H * 0.72);
    c.closePath(); c.fill();
  }
  // distant reef silhouettes (seeded: identical in both pictures)
  const rand = rng(1000 + levelIdx * 77);
  c.fillStyle = 'rgba(6,32,54,.35)';
  c.beginPath(); c.moveTo(0, 400);
  for (let x = 0; x <= PANEL_W; x += 58) c.lineTo(x, 356 + rand() * 52);
  c.lineTo(PANEL_W, PANEL_H); c.lineTo(0, PANEL_H); c.closePath(); c.fill();

  // sandy floor with ripples and pebbles
  c.fillStyle = p.sand;
  c.beginPath(); c.moveTo(0, 428);
  c.quadraticCurveTo(PANEL_W * 0.3, 408, PANEL_W * 0.55, 426);
  c.quadraticCurveTo(PANEL_W * 0.8, 442, PANEL_W, 424);
  c.lineTo(PANEL_W, PANEL_H); c.lineTo(0, PANEL_H); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,120,60,.35)'; c.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const y = 442 + i * 7;
    c.beginPath();
    for (let x = 0; x <= PANEL_W; x += 24) {
      const yy = y + Math.sin(x / 34 + i * 1.7) * 2.4;
      x ? c.lineTo(x, yy) : c.moveTo(x, yy);
    }
    c.stroke();
  }
  const peb = rng(5000 + levelIdx * 131);
  for (let i = 0; i < 46; i++) {
    c.fillStyle = `rgba(${120 + peb() * 80},${95 + peb() * 60},${60 + peb() * 40},.55)`;
    c.beginPath();
    c.ellipse(peb() * PANEL_W, 436 + peb() * 48, 2 + peb() * 5, 1.6 + peb() * 3, 0, 0, 7);
    c.fill();
  }
  // plankton sparkle + rising bubbles (same clock in both panels)
  const motes = rng(9000 + levelIdx * 57);
  c.fillStyle = 'rgba(255,255,255,.5)';
  for (let i = 0; i < 60; i++) {
    c.beginPath(); c.arc(motes() * PANEL_W, motes() * 400, 0.8 + motes() * 1.5, 0, 7); c.fill();
  }
  const bub = rng(3000 + levelIdx * 91);
  for (let i = 0; i < 26; i++) {
    const bx = bub() * PANEL_W, speed = 14 + bub() * 26, r = 2 + bub() * 5;
    const by = PANEL_H - ((bub() * PANEL_H + (t / 1000) * speed) % PANEL_H);
    c.strokeStyle = 'rgba(220,245,255,.65)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(bx + Math.sin(t / 500 + i) * 3, by, r, 0, 7); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.75)';
    c.beginPath(); c.arc(bx - r * 0.35, by - r * 0.35, r * 0.28, 0, 7); c.fill();
  }
}

function drawPanel(c, side, t) {
  const sc = scene();
  const { x, y } = PANELS[side];
  c.save();
  rr(c, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 18);
  c.fillStyle = '#0d3a5c'; c.fill();
  c.strokeStyle = '#ffd166'; c.lineWidth = 2.5; c.stroke();
  rr(c, x, y, PANEL_W, PANEL_H, 14); c.clip();
  c.translate(x, y);
  drawBackdrop(c, sc, game.level, t);

  const changed = new Map(sc.diffs.map((d) => [d.item, d]));
  sc.items.forEach((it, idx) => {
    if (side === 1 && changed.has(idx)) {
      const alt = mutated(sc, changed.get(idx));
      if (alt) drawItem(c, alt);
    } else {
      drawItem(c, it);
    }
  });

  // rings on found differences, in both pictures
  game.found.forEach((idx) => {
    const p = diffPoint(sc, sc.diffs[idx]);
    const age = Math.min(1, (t - (game.foundAt.get(idx) ?? t)) / 320);
    const pop = 1 + (1 - age) * 0.55;
    c.strokeStyle = '#37e08b'; c.lineWidth = 4.5;
    c.beginPath(); c.arc(p.x, p.y, p.r * 0.82 * pop, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,209,102,.95)'; c.lineWidth = 2;
    c.beginPath(); c.arc(p.x, p.y, p.r * 0.82 * pop + 5, 0, 7); c.stroke();
    // tick badge
    c.fillStyle = '#37e08b';
    c.beginPath(); c.arc(p.x + p.r * 0.58, p.y - p.r * 0.58, 11, 0, 7); c.fill();
    c.strokeStyle = '#06351f'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(p.x + p.r * 0.58 - 5, p.y - p.r * 0.58);
    c.lineTo(p.x + p.r * 0.58 - 1.4, p.y - p.r * 0.58 + 4);
    c.lineTo(p.x + p.r * 0.58 + 5.4, p.y - p.r * 0.58 - 4.4);
    c.stroke();
  });

  if (game.hint && t < game.hint.until) {
    const p = diffPoint(sc, sc.diffs[game.hint.diff]);
    const pulse = 0.75 + Math.sin(t / 130) * 0.25;
    c.strokeStyle = `rgba(255,209,102,${pulse})`; c.lineWidth = 4;
    c.setLineDash([10, 8]);
    c.beginPath(); c.arc(p.x, p.y, p.r + 14, t / 700, t / 700 + Math.PI * 2); c.stroke();
    c.setLineDash([]);
  }

  game.wrongMarks.filter((m) => m.side === side && t - m.at < 900).forEach((m) => {
    const a = 1 - (t - m.at) / 900;
    c.strokeStyle = `rgba(255,90,90,${a})`; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 11, m.y - 11); c.lineTo(m.x + 11, m.y + 11);
    c.moveTo(m.x + 11, m.y - 11); c.lineTo(m.x - 11, m.y + 11);
    c.stroke();
  });

  if (game.cursor.shown && game.cursor.side === side && game.state === 'play') {
    const { x: cx, y: cy } = game.cursor;
    c.strokeStyle = '#ffd166'; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, 20, 0, 7); c.stroke();
    c.beginPath();
    c.moveTo(cx - 28, cy); c.lineTo(cx - 12, cy);
    c.moveTo(cx + 12, cy); c.lineTo(cx + 28, cy);
    c.moveTo(cx, cy - 28); c.lineTo(cx, cy - 12);
    c.moveTo(cx, cy + 12); c.lineTo(cx, cy + 28);
    c.stroke();
    c.fillStyle = '#ffd166'; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
  }
  c.restore();

  // panel caption
  c.fillStyle = 'rgba(207,238,247,.92)';
  c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center';
  c.fillText(side === 0 ? '— the original —' : '— the copy —', x + PANEL_W / 2, y + PANEL_H + 26);
}

// ---------- chrome ----------
function pageBackground(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0a3d5c'); g.addColorStop(0.6, '#062a44'); g.addColorStop(1, '#03182b');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rand = rng(4242);
  c.fillStyle = 'rgba(255,255,255,.35)';
  for (let i = 0; i < 90; i++) {
    c.beginPath(); c.arc(rand() * W, rand() * H, 0.7 + rand() * 1.6, 0, 7); c.fill();
  }
  for (let i = 0; i < 18; i++) {
    const bx = (i * 173) % W, by = H - (((i * 211) + t / 22) % (H + 60)) + 30;
    c.strokeStyle = 'rgba(190,235,250,.35)'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(bx, by, 3 + (i % 4) * 2.2, 0, 7); c.stroke();
  }
}

function button(c, x, y, w, h, label, action, opts = {}) {
  const { fill = '#14507a', text = '#fff7e0', font = 17 } = opts;
  rr(c, x, y, w, h, h / 2);
  c.fillStyle = fill; c.fill();
  c.strokeStyle = 'rgba(255,209,102,.8)'; c.lineWidth = 2; c.stroke();
  c.fillStyle = text;
  c.font = `bold ${font}px Georgia, serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(label, x + w / 2, y + h / 2 + 1);
  c.textBaseline = 'alphabetic';
  game.buttons.push({ x, y, w, h, action });
}

function pill(c, x, y, w, h, label, value, accent = '#ffd166') {
  rr(c, x, y, w, h, h / 2);
  c.fillStyle = 'rgba(6,34,56,.85)'; c.fill();
  c.strokeStyle = 'rgba(140,210,240,.45)'; c.lineWidth = 1.6; c.stroke();
  c.textAlign = 'center';
  c.fillStyle = 'rgba(207,238,247,.85)';
  c.font = 'bold 11px Georgia, serif';
  c.fillText(label, x + w / 2, y + 17);
  c.fillStyle = accent;
  c.font = 'bold 21px Georgia, serif';
  c.fillText(value, x + w / 2, y + 40);
}

function drawHud(c) {
  const sc = scene();
  c.textAlign = 'left';
  c.fillStyle = '#ffd166';
  c.font = 'bold 15px Georgia, serif';
  c.fillText(`LEVEL ${game.level + 1} OF ${SCENES.length}`, 38, 40);
  c.fillStyle = '#fff7e0';
  c.font = 'bold 31px Georgia, serif';
  c.fillText(sc.name, 36, 76);
  c.fillStyle = 'rgba(207,238,247,.9)';
  c.font = 'italic 15.5px Georgia, serif';
  c.fillText(sc.note, 38, 102);

  const left = remaining();
  pill(c, 492, 18, 296, 52, 'DIFFERENCES STILL TO FIND',
    `${left} of ${sc.diffs.length}`, left ? '#ffd166' : '#37e08b');
  // stamp dots for progress
  for (let i = 0; i < sc.diffs.length; i++) {
    const x = 640 - (sc.diffs.length - 1) * 17 + i * 34;
    c.beginPath(); c.arc(x, 92, 11, 0, 7);
    c.fillStyle = i < game.found.size ? '#37e08b' : 'rgba(255,247,224,.18)';
    c.fill();
    c.strokeStyle = 'rgba(255,209,102,.75)'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = i < game.found.size ? '#06351f' : 'rgba(255,247,224,.8)';
    c.font = 'bold 12px Georgia, serif'; c.textAlign = 'center';
    c.fillText(i < game.found.size ? '✓' : '✉', x, 96);
  }

  pill(c, 828, 18, 128, 52, 'SCORE', String(game.score));
  pill(c, 968, 18, 104, 52, 'TIME', fmtTime(game.elapsed));
  pill(c, 1084, 18, 160, 52, 'MISTAKES', String(game.mistakes), '#ffb4a2');

  button(c, 828, 84, 150, 40, `✦ Hint (${game.hintsLeft})`, 'hint',
    { fill: game.hintsLeft ? '#7b2cbf' : '#3a3a55' });
  button(c, 990, 84, 118, 40, audio.muted ? '♪ Sound off' : '♪ Sound on', 'mute');
  button(c, 1120, 84, 124, 40, game.paused ? '▶ Resume' : '❚❚ Pause', 'pause');

  c.textAlign = 'center';
  c.fillStyle = '#fff7e0';
  c.font = 'italic 17px Georgia, serif';
  c.fillText(game.message, W / 2, 690);
  c.fillStyle = 'rgba(160,205,230,.75)';
  c.font = '13.5px Georgia, serif';
  c.fillText('Click a difference in either picture · Arrow keys + Enter work too · H hint · M sound · P pause · R restart level · Esc title',
    W / 2, 712);
}

function drawTitle(c, t) {
  c.textAlign = 'center';
  c.fillStyle = '#ffd166';
  c.font = 'bold 19px Georgia, serif';
  c.fillText('✉  EST. 1897 · FATHOMS BELOW THE SURFACE POST  ✉', W / 2, 64);
  c.fillStyle = '#fff7e0';
  c.font = 'bold 64px Georgia, serif';
  c.fillText('The Deep-Sea Post Office', W / 2, 128);
  c.fillStyle = 'rgba(207,238,247,.95)';
  c.font = 'italic 20px Georgia, serif';
  c.fillText('Five deliveries, two pictures each — find every difference before the mail boat leaves.', W / 2, 162);

  // live sample: level 1, two differences already ringed
  const save = { level: game.level, found: game.found, foundAt: game.foundAt, hint: game.hint };
  game.level = 0;
  game.found = new Set([0, 2]);
  game.foundAt = new Map([[0, t - 9999], [2, t - 9999]]);
  game.hint = null;
  c.save();
  c.translate(150, 196); c.scale(0.66, 0.66); c.translate(-PANELS[0].x, -PANELS[0].y);
  drawPanel(c, 0, t);
  c.restore();
  c.save();
  c.translate(700, 196); c.scale(0.66, 0.66); c.translate(-PANELS[1].x, -PANELS[1].y);
  drawPanel(c, 1, t);
  c.restore();
  game.level = save.level; game.found = save.found; game.foundAt = save.foundAt; game.hint = save.hint;

  c.fillStyle = 'rgba(207,238,247,.92)';
  c.font = '16.5px Georgia, serif';
  c.fillText('Click a difference in either picture. Wrong guesses cost 25, hints cost 50, speed earns a bonus.', W / 2, 566);
  button(c, W / 2 - 150, 578, 300, 56, '▶  Start the route', 'play',
    { fill: '#d62828', font: 23 });
  // level stamps
  SCENES.forEach((sc, i) => {
    const x = W / 2 - 260 + i * 110;
    button(c, x, 646, 96, 38, `✉ ${i + 1}`, `level${i}`, { fill: '#14507a', font: 16 });
  });
  c.fillStyle = 'rgba(160,205,230,.8)';
  c.font = '13.5px Georgia, serif';
  c.fillText('or pick a delivery above · keyboard: arrows + Enter · H hint · M sound', W / 2, 704);
}

function overlayCard(c, title, lines) {
  c.fillStyle = 'rgba(3,20,38,.72)';
  c.fillRect(0, 0, W, H);
  const w = 620, h = 404, x = (W - w) / 2, y = (H - h) / 2 - 10;
  rr(c, x, y, w, h, 20);
  c.fillStyle = '#fff7e0'; c.fill();
  c.strokeStyle = '#d62828'; c.lineWidth = 3;
  c.setLineDash([12, 8]); rr(c, x + 12, y + 12, w - 24, h - 24, 14); c.stroke(); c.setLineDash([]);
  c.textAlign = 'center';
  c.fillStyle = '#14507a';
  c.font = 'bold 40px Georgia, serif';
  c.fillText(title, W / 2, y + 78);
  c.fillStyle = '#33475b';
  c.font = '19px Georgia, serif';
  lines.forEach((line, i) => c.fillText(line, W / 2, y + 126 + i * 32));
  return { x, y, w, h };
}

function drawClear(c) {
  const sc = scene();
  const card = overlayCard(c, 'Delivery complete! ✉', [
    `${sc.name} — all ${sc.diffs.length} differences found.`,
    `Time ${fmtTime(game.elapsed)} · speed bonus +${game.clearBonus}`,
    `Score so far: ${game.score}`,
    '',
    `Next stop: ${SCENES[game.level + 1].name}`,
  ]);
  button(c, W / 2 - 140, card.y + card.h - 86, 280, 54, '▶  Next delivery', 'next',
    { fill: '#d62828', font: 21 });
}

function rankFor(score) {
  if (score >= 3000) return 'Postmaster First Class';
  if (score >= 2500) return 'Senior Sorting Octopus';
  if (score >= 1900) return 'Turtle Express Courier';
  if (score >= 1200) return 'Jellyfish Clerk, Second Glow';
  return 'Honorary Plankton Postie';
}

function drawWin(c) {
  const card = overlayCard(c, 'Route complete! ★', [
    'Every delivery checked, every difference found.',
    `Final score: ${game.score} · total time ${fmtTime(game.totalTime)}`,
    `Mistakes along the way: ${game.mistakes}`,
    '',
    `The office awards you the rank of`,
    `“${rankFor(game.score)}”`,
  ]);
  button(c, W / 2 - 150, card.y + card.h - 86, 300, 54, '↻  Run the route again', 'again',
    { fill: '#d62828', font: 20 });
}

function drawPaused(c) {
  c.fillStyle = 'rgba(3,20,38,.66)';
  c.fillRect(0, 0, W, H);
  c.textAlign = 'center';
  c.fillStyle = '#fff7e0';
  c.font = 'bold 46px Georgia, serif';
  c.fillText('Paused — tea break at the sorting table', W / 2, H / 2 - 10);
  c.font = 'italic 19px Georgia, serif';
  c.fillStyle = 'rgba(207,238,247,.95)';
  c.fillText('Press P or the Resume button to keep sorting.', W / 2, H / 2 + 34);
}

// ---------- input ----------
function doAction(action, now) {
  audio.wake();
  if (action === 'play' || action === 'again') { audio.click(); startLevel(0, false); }
  else if (action.startsWith('level')) { audio.click(); startLevel(Number(action.slice(5)), false); }
  else if (action === 'next') { audio.click(); startLevel(game.level + 1, true); }
  else if (action === 'hint') useHint(now);
  else if (action === 'mute') { audio.muted = !audio.muted; if (!audio.muted) audio.click(); }
  else if (action === 'pause') { game.paused = !game.paused; audio.click(); }
}

canvas.addEventListener('pointerdown', (ev) => {
  audio.wake();
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * (W / rect.width);
  const y = (ev.clientY - rect.top) * (H / rect.height);
  const now = performance.now();
  const btn = [...game.buttons].reverse().find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  if (btn) { doAction(btn.action, now); return; }
  if (game.state !== 'play' || game.paused) return;
  PANELS.forEach((p, side) => {
    const px = x - p.x, py = y - p.y;
    if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) mark(side, px, py, now);
  });
});

window.addEventListener('keydown', (ev) => {
  const now = performance.now();
  const key = ev.key;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) ev.preventDefault();
  audio.wake();
  if (key === 'Escape') { game.state = 'title'; game.paused = false; return; }
  if (key === 'm' || key === 'M') { audio.muted = !audio.muted; return; }
  if (game.state === 'title' && (key === 'Enter' || key === ' ')) { startLevel(0, false); return; }
  if (game.state === 'clear' && (key === 'Enter' || key === ' ')) { startLevel(game.level + 1, true); return; }
  if (game.state === 'win' && (key === 'Enter' || key === ' ')) { startLevel(0, false); return; }
  if (game.state !== 'play') return;
  if (key === 'p' || key === 'P') { game.paused = !game.paused; return; }
  if (key === 'h' || key === 'H') { useHint(now); return; }
  if (key === 'r' || key === 'R') { startLevel(game.level, true); return; }
  if (game.paused) return;
  const step = ev.shiftKey ? 48 : 18;
  const cur = game.cursor;
  if (key.startsWith('Arrow')) {
    cur.shown = true;
    if (key === 'ArrowLeft') cur.x -= step;
    if (key === 'ArrowRight') cur.x += step;
    if (key === 'ArrowUp') cur.y -= step;
    if (key === 'ArrowDown') cur.y += step;
    cur.x = Math.max(8, Math.min(PANEL_W - 8, cur.x));
    cur.y = Math.max(8, Math.min(PANEL_H - 8, cur.y));
  } else if (key === 'Tab') {
    ev.preventDefault();
    cur.side = 1 - cur.side; cur.shown = true;
  } else if (key === 'Enter' || key === ' ') {
    cur.shown = true;
    mark(cur.side, cur.x, cur.y, now);
  }
});

// ---------- screenshot staging (real game states, frozen clocks) ----------
if (shot) {
  const t = performance.now();
  if (shot === 'title') {
    game.state = 'title';
  } else if (shot === 'play') {
    startLevel(0, false);
    [0, 2].forEach((idx) => { game.found.add(idx); game.foundAt.set(idx, t - 9999); });
    game.score = 225; game.elapsed = 34; game.hintsLeft = 2;
    game.message = 'Found it! A letter drifted away. (+100)';
  } else if (shot === 'play2') {
    startLevel(3, false);
    [0, 1, 4].forEach((idx) => { game.found.add(idx); game.foundAt.set(idx, t - 9999); });
    game.score = 1180; game.elapsed = 71; game.mistakes = 1;
    game.message = 'Found it! The crate of books became a crate of toys. (+100)';
  } else if (shot === 'play3') {
    startLevel(4, false);
    [0, 2, 5].forEach((idx) => { game.found.add(idx); game.foundAt.set(idx, t - 9999); });
    game.score = 2040; game.elapsed = 58;
    game.message = 'Found it! The jellyfish night-light turned pink. (+100)';
  } else if (shot === 'win') {
    startLevel(4, false);
    scene().diffs.forEach((d, idx) => { game.found.add(idx); game.foundAt.set(idx, t - 9999); });
    game.score = 3125; game.mistakes = 2; game.elapsed = 96; game.totalTime = 402;
    game.state = 'win';
  }
}

// ---------- main loop ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (game.state === 'play' && !game.paused && !shot) game.elapsed += dt;
  audio.ambience(dt, game.state === 'play' && !game.paused);

  game.buttons = [];
  pageBackground(ctx, now);
  if (game.state === 'title') {
    drawTitle(ctx, now);
  } else {
    drawHud(ctx);
    drawPanel(ctx, 0, now);
    drawPanel(ctx, 1, now);
    if (game.state === 'clear') drawClear(ctx);
    if (game.state === 'win') drawWin(ctx);
    if (game.paused) drawPaused(ctx);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.focus();
