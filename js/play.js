/* =====================================================================
   PLAY — an arcade of silly games + a live, server-backed leaderboard.
   Pick a game card → it opens. API: GET /api/leaderboard · POST /api/score
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);

  const menu = $('#arcadeMenu');
  const view = $('#gameView');
  const backBtn = $('#arcadeBack');
  const stage = $('#gameStage');
  const elTitle = $('.game-title'), elDesc = $('.game-desc');
  const elTimer = $('.game-timer'), elScore = $('.game-score');
  const btnStart = $('.game-start'), submitRow = $('.submit-row');
  const nameInput = $('#playerName'), btnSubmit = $('.game-submit');
  const msg = $('.game-msg');
  const boardList = $('#boardList'), boardGame = $('.board-game');
  if (!menu || !stage) return;

  let current = null, lastScore = 0, canSubmit = false, activeGame = null;

  nameInput.value = localStorage.getItem('playerName') || '';
  nameInput.addEventListener('input', () => localStorage.setItem('playerName', nameInput.value));

  const setScore = (v) => { lastScore = v; elScore.textContent = v; };
  const setTimer = (v) => { elTimer.textContent = v; };
  const showMsg = (t) => { msg.textContent = t || ''; };
  const endGame = (score, gameId) => {
    setScore(score); canSubmit = true;
    submitRow.hidden = false;
    btnStart.textContent = 'Play again ▶'; btnStart.disabled = false;
    showMsg('You scored ' + score + ' — put your name on the board!');
    loadBoard(gameId);
  };

  /* ---------------- Leaderboard ----------------
     Uses the server API when it's available (node server.js / a Node host).
     On static hosting (e.g. GitHub Pages) it falls back to this browser's
     own local scores so the board still works. */
  let offline = false;                       // true once we know there's no API
  const LS_KEY = 'localScores';
  const lsAll = () => { try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch (e) { return {}; } };
  const lsTop = (game) => (lsAll()[game] || []).slice().sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, 10);
  function lsAdd(game, name, score) {
    const db = lsAll();
    if (!Array.isArray(db[game])) db[game] = [];
    const entry = { name: name, score: score, ts: Date.now() };
    db[game].push(entry);
    db[game].sort((a, b) => b.score - a.score || a.ts - b.ts);
    db[game] = db[game].slice(0, 50);
    try { localStorage.setItem(LS_KEY, JSON.stringify(db)); } catch (e) {}
    return db[game].indexOf(entry) + 1;
  }
  const setBoardNote = () => {
    const note = document.querySelector('.board-note');
    if (note) note.textContent = offline ? 'Top 10 · saved on this device' : 'Top 10 · saved on the server';
  };

  async function loadBoard(game) {
    boardGame.textContent = GAMES[game].name;
    boardList.innerHTML = '<li class="board-msg">Loading…</li>';
    if (!offline) {
      try {
        const r = await fetch('/api/leaderboard?game=' + encodeURIComponent(game) + '&limit=10');
        if (!r.ok) throw new Error('no api');
        const d = await r.json();
        setBoardNote();
        renderBoard(d.top || [], -1);
        return;
      } catch (e) { offline = true; }        // no backend here — go local
    }
    setBoardNote();
    renderBoard(lsTop(game), -1);
  }
  function renderBoard(list, hi) {
    if (!list.length) { boardList.innerHTML = '<li class="board-msg">No scores yet — be the first!</li>'; return; }
    boardList.innerHTML = '';
    list.forEach((e, i) => {
      const li = document.createElement('li');
      li.className = 'board-row' + (i < 3 ? ' top' : '') + (i === hi ? ' me' : '');
      li.innerHTML = '<span class="rk">' + (i + 1) + '</span><span class="nm"></span><span class="sc">' + e.score + '</span>';
      li.querySelector('.nm').textContent = e.name;
      boardList.appendChild(li);
    });
  }
  function saveLocal(name) {
    const rank = lsAdd(current, name, lastScore);
    setBoardNote();
    renderBoard(lsTop(current), rank <= 10 ? rank - 1 : -1);
    showMsg(rank ? ('You\'re #' + rank + ' on this device! 🎉') : 'Saved!');
    submitRow.hidden = true; canSubmit = false;
  }
  async function submitScore() {
    if (!canSubmit || !current) return;
    const name = (nameInput.value || '').trim() || 'Anonymous';
    btnSubmit.disabled = true; showMsg('Saving…');
    if (!offline) {
      try {
        const r = await fetch('/api/score', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, game: current, score: lastScore }),
        });
        if (!r.ok) throw new Error('no api');
        const d = await r.json();
        if (d.ok) {
          setBoardNote();
          renderBoard(d.top || [], (d.rank && d.rank <= 10) ? d.rank - 1 : -1);
          showMsg(d.rank ? ('You\'re #' + d.rank + ' on the board! 🎉') : 'Saved!');
          submitRow.hidden = true; canSubmit = false;
        } else { showMsg('Could not save: ' + (d.error || 'error')); }
        btnSubmit.disabled = false;
        return;
      } catch (e) { offline = true; }        // fall through to local save
    }
    saveLocal(name);
    btnSubmit.disabled = false;
  }

  /* ===================== 1 · BUG SMASH ===================== */
  let bugTick = null, bugTimers = [], bugTimeLeft = 0, bugActive = false;
  function bugStop() {
    bugActive = false;
    if (bugTick) clearInterval(bugTick); bugTick = null;
    bugTimers.forEach(clearTimeout); bugTimers = [];
    stage.querySelectorAll('.hole').forEach((h) => { h.className = 'hole'; h.dataset.type = ''; });
  }
  function bugSpawn() {
    if (!bugActive) return;
    const holes = Array.from(stage.querySelectorAll('.hole')).filter((h) => !h.classList.contains('up'));
    if (holes.length) {
      const h = holes[(Math.random() * holes.length) | 0];
      const roll = Math.random();
      const type = roll < 0.12 ? 'gold' : (roll < 0.20 ? 'bomb' : 'bug');
      h.dataset.type = type;
      h.querySelector('.critter').textContent = type === 'bug' ? '🐛' : (type === 'gold' ? '🐞' : '💣');
      h.classList.add('up', type);
      const life = Math.max(600, 1050 - (30 - bugTimeLeft) * 14);
      bugTimers.push(setTimeout(() => { h.className = 'hole'; h.dataset.type = ''; }, life));
    }
    bugTimers.push(setTimeout(bugSpawn, Math.max(360, 800 - (30 - bugTimeLeft) * 15)));
  }
  function bugSmash(h) {
    if (!bugActive || !h.classList.contains('up') || h.classList.contains('hit')) return;
    if (h.dataset.type === 'bomb') { setScore(Math.max(0, lastScore - 2)); h.classList.add('flash-bad'); }
    else { setScore(lastScore + (h.dataset.type === 'gold' ? 3 : 1)); h.classList.add('flash-good'); }
    h.classList.add('hit');
    setTimeout(() => { h.className = 'hole'; h.dataset.type = ''; }, 130);
  }
  function bugStart() {
    bugStop(); setScore(0); bugTimeLeft = 30; setTimer('30s'); bugActive = true;
    submitRow.hidden = true; canSubmit = false; showMsg('Smash! 🔨'); btnStart.disabled = true;
    bugTick = setInterval(() => {
      bugTimeLeft--; setTimer(Math.max(0, bugTimeLeft) + 's');
      if (bugTimeLeft <= 0) { bugStop(); endGame(lastScore, 'bug-smash'); }
    }, 1000);
    bugSpawn();
  }

  /* ===================== 2 · CLICK FRENZY ===================== */
  let cfTick = null, cfTime = 0, cfActive = false;
  function cfStop() { cfActive = false; if (cfTick) clearInterval(cfTick); cfTick = null; }
  function cfHit() {
    if (!cfActive) return;
    setScore(lastScore + 1);
    const b = stage.querySelector('.cf-btn');
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  }
  function cfStart() {
    cfStop(); setScore(0); cfTime = 8; setTimer('8s'); cfActive = true;
    submitRow.hidden = true; canSubmit = false; showMsg('MASH IT! 🍪'); btnStart.disabled = true;
    cfTick = setInterval(() => {
      cfTime--; setTimer(Math.max(0, cfTime) + 's');
      if (cfTime <= 0) { cfStop(); endGame(lastScore, 'click-frenzy'); }
    }, 1000);
  }

  /* ===================== 3 · ODD ONE OUT ===================== */
  const OO_PAIRS = [['😀','😃'],['🐶','🐕'],['🌝','🌚'],['😺','😸'],['🍊','🍋'],['😅','😄'],['🤔','🤨'],['🙈','🙉'],['⭐','🌟'],['🥔','🥥'],['😎','🤓'],['🐸','🐢'],['💛','🧡'],['😴','😪']];
  let ooTick = null, ooTime = 0, ooActive = false, ooLevel = 0;
  function ooStop() { ooActive = false; if (ooTick) clearInterval(ooTick); ooTick = null; }
  function ooRound() {
    if (!ooActive) return;
    const grid = stage.querySelector('.oo-grid'); if (!grid) return;
    const n = Math.min(3 + Math.floor(ooLevel / 2), 6);
    grid.style.gridTemplateColumns = 'repeat(' + n + ', 1fr)';
    const total = n * n;
    const pair = OO_PAIRS[(Math.random() * OO_PAIRS.length) | 0];
    const flip = Math.random() < 0.5;
    const base = pair[flip ? 1 : 0], odd = pair[flip ? 0 : 1];
    const oddIndex = (Math.random() * total) | 0;
    grid.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'oo-cell'; c.textContent = (i === oddIndex) ? odd : base;
      c.addEventListener('click', () => ooPick(i === oddIndex, c));
      grid.appendChild(c);
    }
  }
  function ooPick(correct, cell) {
    if (!ooActive) return;
    if (correct) { setScore(lastScore + 1); ooLevel++; cell.classList.add('oo-right'); setTimeout(ooRound, 130); }
    else { cell.classList.add('oo-wrong'); setTimeout(() => cell.classList.remove('oo-wrong'), 300); }
  }
  function ooStart() {
    ooStop(); setScore(0); ooLevel = 0; ooTime = 30; setTimer('30s'); ooActive = true;
    submitRow.hidden = true; canSubmit = false; showMsg('Spot the odd one! 🕵️'); btnStart.disabled = true;
    ooTick = setInterval(() => {
      ooTime--; setTimer(Math.max(0, ooTime) + 's');
      if (ooTime <= 0) { ooStop(); endGame(lastScore, 'odd-one-out'); }
    }, 1000);
    ooRound();
  }

  /* ===================== 4 · REACTION ===================== */
  let rxState = 'idle', rxRound = 0, rxTimes = [], rxGoAt = 0, rxTimeout = null;
  const rxPanel = () => stage.querySelector('.rx-panel');
  function rxStop() { if (rxTimeout) clearTimeout(rxTimeout); rxTimeout = null; rxState = 'idle'; }
  function rxSet(cls, big, sub) {
    const p = rxPanel(); if (!p) return;
    p.className = 'rx-panel ' + cls;
    p.innerHTML = '<span class="rx-big"></span>' + (sub ? '<span class="rx-sub"></span>' : '');
    p.querySelector('.rx-big').textContent = big;
    if (sub) p.querySelector('.rx-sub').textContent = sub;
  }
  function rxNext() {
    rxRound++;
    if (rxRound > 3) { rxFinish(); return; }
    setTimer('Round ' + rxRound + '/3'); rxState = 'wait';
    rxSet('rx-wait', 'Wait…', 'click when it turns orange');
    rxTimeout = setTimeout(() => { rxState = 'go'; rxGoAt = performance.now(); rxSet('rx-go', 'CLICK!'); }, 1200 + Math.random() * 2600);
  }
  function rxClick() {
    if (rxState === 'wait') { clearTimeout(rxTimeout); rxState = 'soon'; rxSet('rx-soon', 'Too soon 🐢', 'click to retry'); return; }
    if (rxState === 'soon') { rxRound--; rxNext(); return; }
    if (rxState === 'go') {
      const ms = Math.round(performance.now() - rxGoAt);
      rxTimes.push(ms); rxState = 'between';
      rxSet('rx-done', ms + ' ms', rxRound < 3 ? 'nice!' : 'last one done');
      rxTimeout = setTimeout(() => { if (rxRound >= 3) rxFinish(); else rxNext(); }, 850);
    }
  }
  function rxFinish() {
    const avg = Math.round(rxTimes.reduce((a, b) => a + b, 0) / rxTimes.length);
    const pts = Math.min(500, Math.round(rxTimes.reduce((a, b) => a + Math.max(0, 500 - b), 0) / rxTimes.length));
    setTimer(avg + 'ms avg'); rxState = 'idle'; rxSet('rx-final', pts + ' pts', 'avg ' + avg + ' ms');
    endGame(pts, 'reaction');
  }
  function rxStart() { rxStop(); rxRound = 0; rxTimes = []; setScore(0); submitRow.hidden = true; canSubmit = false; showMsg('Steady…'); btnStart.disabled = true; rxNext(); }

  /* ---------------- Game registry ---------------- */
  const GAMES = {
    'bug-smash': {
      emoji: '🐛', name: 'Bug Smash', short: 'Whack the bugs, dodge the bombs.',
      desc: 'Squash the bugs 🐛 before they escape (🐞 = +3). Dodge the bombs 💣 (−2). 30 seconds!',
      mount() {
        stage.className = 'game-stage bug-grid'; stage.innerHTML = '';
        for (let i = 0; i < 9; i++) {
          const h = document.createElement('button');
          h.type = 'button'; h.className = 'hole'; h.innerHTML = '<span class="critter"></span>';
          h.addEventListener('click', () => bugSmash(h));
          stage.appendChild(h);
        }
      }, start: bugStart, stop: bugStop,
    },
    'click-frenzy': {
      emoji: '🍪', name: 'Click Frenzy', short: 'Mash the cookie as fast as you can.',
      desc: 'Tap the cookie as many times as you can in 8 seconds. Warm up those fingers.',
      mount() {
        stage.className = 'game-stage cf-stage';
        stage.innerHTML = '<button type="button" class="cf-btn">🍪<span class="cf-hint">MASH ME</span></button>';
        stage.querySelector('.cf-btn').addEventListener('click', cfHit);
      }, start: cfStart, stop: cfStop,
    },
    'odd-one-out': {
      emoji: '🕵️', name: 'Odd One Out', short: 'Spot the emoji that doesn’t match.',
      desc: 'One emoji is slightly different — click it! Each find makes the grid bigger. 30 seconds.',
      mount() { stage.className = 'game-stage oo-stage'; stage.innerHTML = '<div class="oo-grid"></div>'; },
      start: ooStart, stop: ooStop,
    },
    'reaction': {
      emoji: '⚡', name: 'Reaction', short: 'Test your reflexes.',
      desc: 'Wait for the orange flash, then click as fast as you can. Best of 3 rounds — faster = more points.',
      mount() {
        stage.className = 'game-stage rx-stage';
        stage.innerHTML = '<div class="rx-panel rx-ready"><span class="rx-big">Ready?</span><span class="rx-sub">press Start</span></div>';
        rxPanel().addEventListener('click', rxClick);
      }, start: rxStart, stop: rxStop,
    },
  };

  function stopAll() { bugStop(); cfStop(); ooStop(); rxStop(); }

  /* ---------------- Menu → game flow ---------------- */
  function renderMenu() {
    menu.innerHTML = '';
    Object.keys(GAMES).forEach((id) => {
      const g = GAMES[id];
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'game-card'; b.dataset.game = id;
      b.innerHTML = '<span class="gc-emoji"></span><span class="gc-name"></span><span class="gc-desc"></span><span class="gc-play">Play ▶</span>';
      b.querySelector('.gc-emoji').textContent = g.emoji;
      b.querySelector('.gc-name').textContent = g.name;
      b.querySelector('.gc-desc').textContent = g.short;
      b.addEventListener('click', () => openGame(id));
      menu.appendChild(b);
    });
  }
  function openGame(id) {
    stopAll();
    current = id; activeGame = GAMES[id];
    menu.hidden = true; view.hidden = false;
    elTitle.textContent = activeGame.name; elDesc.textContent = activeGame.desc;
    setScore(0); setTimer('—'); submitRow.hidden = true; canSubmit = false;
    showMsg(''); btnStart.textContent = 'Start ▶'; btnStart.disabled = false;
    activeGame.mount();
    loadBoard(id);
    view.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function backToMenu() {
    stopAll();
    view.hidden = true; menu.hidden = false; current = null;
    menu.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  backBtn.addEventListener('click', backToMenu);
  btnStart.addEventListener('click', () => { if (activeGame && activeGame.start) activeGame.start(); });
  btnSubmit.addEventListener('click', submitScore);

  renderMenu();
})();
