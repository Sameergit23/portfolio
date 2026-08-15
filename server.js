// Portfolio server: serves the static site AND a small leaderboard API.
// Run:  node server.js   →  http://localhost:5177
//
// API:
//   GET  /api/leaderboard?game=<id>&limit=<n>   → { game, top: [{name, score, ts}] }
//   POST /api/score   body {name, game, score}  → { ok, rank, top: [...] }
// Scores persist to data/leaderboard.json (created automatically).
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = process.env.PORT || 5177;
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'leaderboard.json');

// allowed games + a sane max score to reject garbage
const GAMES = {
  'bug-smash':    { max: 2000 },
  'click-frenzy': { max: 500 },
  'odd-one-out':  { max: 500 },
  'reaction':     { max: 500 },
};

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, '{}', 'utf8');
}
function readDb() { try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { return {}; } }
function writeDb(db) { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8'); }

function cleanName(n) {
  return String(n == null ? '' : n)
    .replace(/[<>&"'`]/g, '')      // strip anything HTML-ish
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 18) || 'Anonymous';
}
function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const p = u.pathname;

  /* ---------------- API ---------------- */
  if (p === '/api/leaderboard' && req.method === 'GET') {
    const game = u.searchParams.get('game') || '';
    const limit = Math.min(Math.max(parseInt(u.searchParams.get('limit') || '10', 10) || 10, 1), 50);
    const db = readDb();
    const top = (db[game] || []).slice().sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, limit);
    return sendJson(res, 200, { game, top });
  }

  if (p === '/api/score' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 10000) req.destroy(); });
    req.on('end', () => {
      let data;
      try { data = JSON.parse(body || '{}'); } catch (e) { return sendJson(res, 400, { error: 'invalid json' }); }
      const game = String(data.game || '');
      if (!GAMES[game]) return sendJson(res, 400, { error: 'unknown game' });
      let score = Math.floor(Number(data.score));
      if (!Number.isFinite(score) || score < 0) return sendJson(res, 400, { error: 'invalid score' });
      score = Math.min(score, GAMES[game].max);
      const name = cleanName(data.name);

      const db = readDb();
      if (!Array.isArray(db[game])) db[game] = [];
      const entry = { name, score, ts: Date.now() };
      db[game].push(entry);
      db[game].sort((a, b) => b.score - a.score || a.ts - b.ts);
      const rank = db[game].indexOf(entry) + 1;
      db[game] = db[game].slice(0, 200); // cap stored entries per game
      writeDb(db);
      return sendJson(res, 200, { ok: true, rank, top: db[game].slice(0, 10) });
    });
    return;
  }

  if (p.startsWith('/api/')) return sendJson(res, 404, { error: 'not found' });

  /* ---------------- static files ---------------- */
  let urlPath = decodeURIComponent(p);
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(ROOT, urlPath);
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found: ' + urlPath); return; }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

ensureDb();
server.listen(PORT, () => console.log('Portfolio + leaderboard API on http://localhost:' + PORT));
