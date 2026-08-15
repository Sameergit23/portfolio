// POST /api/score  body {name, game, score}  →  { ok, rank, top }
const { GAMES, cleanName, getTop, addScore } = require('./_store');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'use POST' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'invalid body' });

  const game = String(body.game || '');
  if (!GAMES[game]) return res.status(400).json({ error: 'unknown game' });

  let score = Math.floor(Number(body.score));
  if (!Number.isFinite(score) || score < 0) return res.status(400).json({ error: 'invalid score' });
  score = Math.min(score, GAMES[game].max);

  const name = cleanName(body.name);

  try {
    const rank = await addScore(game, name, score);
    const top = await getTop(game, 10);
    return res.status(200).json({ ok: true, rank: rank, top: top });
  } catch (e) {
    return res.status(500).json({ error: 'storage unavailable' });
  }
};
