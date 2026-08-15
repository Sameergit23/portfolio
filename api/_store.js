/**
 * Shared leaderboard storage for the Vercel serverless API.
 *
 * Uses Upstash Redis (free) over its REST API — no npm packages needed.
 * Vercel injects the credentials automatically when you add the Upstash
 * integration (KV_REST_API_URL / KV_REST_API_TOKEN).
 *
 * If no database is configured it falls back to in-memory storage so the
 * endpoints still work — scores just won't survive a cold start.
 */
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const hasRedis = Boolean(REDIS_URL && REDIS_TOKEN);

// allowed games + max sane score (rejects tampered submissions)
const GAMES = {
  'bug-smash': { max: 2000 },
  'click-frenzy': { max: 500 },
  'odd-one-out': { max: 500 },
  'reaction': { max: 500 },
};

const memory = new Map(); // fallback store
const key = (game) => 'lb:' + game;

async function redis(command) {
  const r = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + REDIS_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!r.ok) throw new Error('redis http ' + r.status);
  return (await r.json()).result;
}

// members are stored as "<timestamp>|<name>" so each entry is unique
const encode = (ts, name) => ts + '|' + name;
function decode(member) {
  const i = String(member).indexOf('|');
  return { ts: Number(String(member).slice(0, i)) || 0, name: String(member).slice(i + 1) };
}

function cleanName(n) {
  return String(n == null ? '' : n)
    .replace(/[<>&"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 18) || 'Anonymous';
}

async function getTop(game, limit) {
  if (!hasRedis) {
    return (memory.get(game) || [])
      .slice()
      .sort((a, b) => b.score - a.score || a.ts - b.ts)
      .slice(0, limit);
  }
  const raw = (await redis(['ZREVRANGE', key(game), 0, limit - 1, 'WITHSCORES'])) || [];
  const out = [];
  for (let i = 0; i < raw.length; i += 2) {
    const { ts, name } = decode(raw[i]);
    out.push({ name: name, score: Number(raw[i + 1]), ts: ts });
  }
  return out;
}

async function addScore(game, name, score) {
  const ts = Date.now();
  if (!hasRedis) {
    const arr = memory.get(game) || [];
    arr.push({ name: name, score: score, ts: ts });
    memory.set(game, arr);
    const sorted = arr.slice().sort((a, b) => b.score - a.score || a.ts - b.ts);
    return sorted.findIndex((e) => e.ts === ts && e.name === name) + 1;
  }
  const member = encode(ts, name);
  await redis(['ZADD', key(game), score, member]);
  await redis(['ZREMRANGEBYRANK', key(game), 0, -201]); // keep only the top 200
  const rank = await redis(['ZREVRANK', key(game), member]);
  return rank === null || rank === undefined ? null : Number(rank) + 1;
}

module.exports = { GAMES, cleanName, getTop, addScore, hasRedis };
