// GET /api/leaderboard?game=<id>&limit=<n>  →  { game, top: [{name, score, ts}] }
const { GAMES, getTop } = require('./_store');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const game = String((req.query && req.query.game) || '');
  if (!GAMES[game]) return res.status(400).json({ error: 'unknown game' });

  const n = parseInt((req.query && req.query.limit) || '10', 10);
  const limit = Math.min(Math.max(Number.isFinite(n) ? n : 10, 1), 50);

  try {
    const top = await getTop(game, limit);
    return res.status(200).json({ game: game, top: top });
  } catch (e) {
    return res.status(500).json({ error: 'storage unavailable' });
  }
};
