/* Kana Typing Trainer - Pure JS */
(function () {
  'use strict';

  // ---------- Dataset ----------
  // Each entry: char -> array of acceptable romaji strings (lowercase)
  const HIRA = {
    // Basic
    あ: ['a'],
    い: ['i'],
    う: ['u'],
    え: ['e'],
    お: ['o'],
    か: ['ka'],
    き: ['ki'],
    く: ['ku'],
    け: ['ke'],
    こ: ['ko'],
    さ: ['sa'],
    し: ['shi', 'si'],
    す: ['su'],
    せ: ['se'],
    そ: ['so'],
    た: ['ta'],
    ち: ['chi', 'ti'],
    つ: ['tsu', 'tu'],
    て: ['te'],
    と: ['to'],
    な: ['na'],
    に: ['ni'],
    ぬ: ['nu'],
    ね: ['ne'],
    の: ['no'],
    は: ['ha'],
    ひ: ['hi'],
    ふ: ['fu', 'hu'],
    へ: ['he'],
    ほ: ['ho'],
    ま: ['ma'],
    み: ['mi'],
    む: ['mu'],
    め: ['me'],
    も: ['mo'],
    や: ['ya'],
    ゆ: ['yu'],
    よ: ['yo'],
    ら: ['ra'],
    り: ['ri'],
    る: ['ru'],
    れ: ['re'],
    ろ: ['ro'],
    わ: ['wa'],
    を: ['wo', 'o'],
    ん: ['n', 'nn'],
    // Dakuten
    が: ['ga'],
    ぎ: ['gi'],
    ぐ: ['gu'],
    げ: ['ge'],
    ご: ['go'],
    ざ: ['za'],
    じ: ['ji', 'zi'],
    ず: ['zu'],
    ぜ: ['ze'],
    ぞ: ['zo'],
    だ: ['da'],
    ぢ: ['di', 'ji'],
    づ: ['du', 'zu'],
    で: ['de'],
    ど: ['do'],
    ば: ['ba'],
    び: ['bi'],
    ぶ: ['bu'],
    べ: ['be'],
    ぼ: ['bo'],
    // Handakuten
    ぱ: ['pa'],
    ぴ: ['pi'],
    ぷ: ['pu'],
    ぺ: ['pe'],
    ぽ: ['po'],
    // Small vowels
    ぁ: ['xa', 'la'],
    ぃ: ['xi', 'li'],
    ぅ: ['xu', 'lu'],
    ぇ: ['xe', 'le'],
    ぉ: ['xo', 'lo'],
    // Small ya/yu/yo
    ゃ: ['xya', 'lya'],
    ゅ: ['xyu', 'lyu'],
    ょ: ['xyo', 'lyo'],
    // Small tsu
    っ: ['xtsu', 'ltsu'],
  };

  const KATA = {
    // Basic
    ア: ['a'],
    イ: ['i'],
    ウ: ['u'],
    エ: ['e'],
    オ: ['o'],
    カ: ['ka'],
    キ: ['ki'],
    ク: ['ku'],
    ケ: ['ke'],
    コ: ['ko'],
    サ: ['sa'],
    シ: ['shi', 'si'],
    ス: ['su'],
    セ: ['se'],
    ソ: ['so'],
    タ: ['ta'],
    チ: ['chi', 'ti'],
    ツ: ['tsu', 'tu'],
    テ: ['te'],
    ト: ['to'],
    ナ: ['na'],
    ニ: ['ni'],
    ヌ: ['nu'],
    ネ: ['ne'],
    ノ: ['no'],
    ハ: ['ha'],
    ヒ: ['hi'],
    フ: ['fu', 'hu'],
    ヘ: ['he'],
    ホ: ['ho'],
    マ: ['ma'],
    ミ: ['mi'],
    ム: ['mu'],
    メ: ['me'],
    モ: ['mo'],
    ヤ: ['ya'],
    ユ: ['yu'],
    ヨ: ['yo'],
    ラ: ['ra'],
    リ: ['ri'],
    ル: ['ru'],
    レ: ['re'],
    ロ: ['ro'],
    ワ: ['wa'],
    ヲ: ['wo', 'o'],
    ン: ['n', 'nn'],
    // Dakuten
    ガ: ['ga'],
    ギ: ['gi'],
    グ: ['gu'],
    ゲ: ['ge'],
    ゴ: ['go'],
    ザ: ['za'],
    ジ: ['ji', 'zi'],
    ズ: ['zu'],
    ゼ: ['ze'],
    ゾ: ['zo'],
    ダ: ['da'],
    ヂ: ['di', 'ji'],
    ヅ: ['du', 'zu'],
    デ: ['de'],
    ド: ['do'],
    バ: ['ba'],
    ビ: ['bi'],
    ブ: ['bu'],
    ベ: ['be'],
    ボ: ['bo'],
    // Handakuten
    パ: ['pa'],
    ピ: ['pi'],
    プ: ['pu'],
    ペ: ['pe'],
    ポ: ['po'],
    // Small vowels
    ァ: ['xa', 'la'],
    ィ: ['xi', 'li'],
    ゥ: ['xu', 'lu'],
    ェ: ['xe', 'le'],
    ォ: ['xo', 'lo'],
    // Small ya/yu/yo
    ャ: ['xya', 'lya'],
    ュ: ['xyu', 'lyu'],
    ョ: ['xyo', 'lyo'],
    // Small tsu
    ッ: ['xtsu', 'ltsu'],
  };

  // Group structure: { id, label, script, chars: [] }
  const GROUPS = [
    // Hiragana groups
    {
      id: 'h-vowels',
      label: 'Hiragana · Vowels',
      script: 'hira',
      chars: ['あ', 'い', 'う', 'え', 'お'],
    },
    {
      id: 'h-k',
      label: 'Hiragana · K-row',
      script: 'hira',
      chars: ['か', 'き', 'く', 'け', 'こ'],
    },
    {
      id: 'h-s',
      label: 'Hiragana · S-row',
      script: 'hira',
      chars: ['さ', 'し', 'す', 'せ', 'そ'],
    },
    {
      id: 'h-t',
      label: 'Hiragana · T-row',
      script: 'hira',
      chars: ['た', 'ち', 'つ', 'て', 'と'],
    },
    {
      id: 'h-n',
      label: 'Hiragana · N-row',
      script: 'hira',
      chars: ['な', 'に', 'ぬ', 'ね', 'の'],
    },
    {
      id: 'h-h',
      label: 'Hiragana · H-row',
      script: 'hira',
      chars: ['は', 'ひ', 'ふ', 'へ', 'ほ'],
    },
    {
      id: 'h-m',
      label: 'Hiragana · M-row',
      script: 'hira',
      chars: ['ま', 'み', 'む', 'め', 'も'],
    },
    {
      id: 'h-y',
      label: 'Hiragana · Y-row',
      script: 'hira',
      chars: ['や', 'ゆ', 'よ'],
    },
    {
      id: 'h-r',
      label: 'Hiragana · R-row',
      script: 'hira',
      chars: ['ら', 'り', 'る', 'れ', 'ろ'],
    },
    {
      id: 'h-w',
      label: 'Hiragana · W-row',
      script: 'hira',
      chars: ['わ', 'を', 'ん'],
    },
    {
      id: 'h-daku',
      label: 'Hiragana · Dakuten',
      script: 'hira',
      chars: [
        'が',
        'ぎ',
        'ぐ',
        'げ',
        'ご',
        'ざ',
        'じ',
        'ず',
        'ぜ',
        'ぞ',
        'だ',
        'ぢ',
        'づ',
        'で',
        'ど',
        'ば',
        'び',
        'ぶ',
        'べ',
        'ぼ',
      ],
    },
    {
      id: 'h-handaku',
      label: 'Hiragana · Handakuten',
      script: 'hira',
      chars: ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
    },
    {
      id: 'h-small',
      label: 'Hiragana · Small',
      script: 'hira',
      chars: ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゃ', 'ゅ', 'ょ', 'っ'],
    },

    // Katakana groups
    {
      id: 'k-vowels',
      label: 'Katakana · Vowels',
      script: 'kata',
      chars: ['ア', 'イ', 'ウ', 'エ', 'オ'],
    },
    {
      id: 'k-k',
      label: 'Katakana · K-row',
      script: 'kata',
      chars: ['カ', 'キ', 'ク', 'ケ', 'コ'],
    },
    {
      id: 'k-s',
      label: 'Katakana · S-row',
      script: 'kata',
      chars: ['サ', 'シ', 'ス', 'セ', 'ソ'],
    },
    {
      id: 'k-t',
      label: 'Katakana · T-row',
      script: 'kata',
      chars: ['タ', 'チ', 'ツ', 'テ', 'ト'],
    },
    {
      id: 'k-n',
      label: 'Katakana · N-row',
      script: 'kata',
      chars: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
    },
    {
      id: 'k-h',
      label: 'Katakana · H-row',
      script: 'kata',
      chars: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
    },
    {
      id: 'k-m',
      label: 'Katakana · M-row',
      script: 'kata',
      chars: ['マ', 'ミ', 'ム', 'メ', 'モ'],
    },
    {
      id: 'k-y',
      label: 'Katakana · Y-row',
      script: 'kata',
      chars: ['ヤ', 'ユ', 'ヨ'],
    },
    {
      id: 'k-r',
      label: 'Katakana · R-row',
      script: 'kata',
      chars: ['ラ', 'リ', 'ル', 'レ', 'ロ'],
    },
    {
      id: 'k-w',
      label: 'Katakana · W-row',
      script: 'kata',
      chars: ['ワ', 'ヲ', 'ン'],
    },
    {
      id: 'k-daku',
      label: 'Katakana · Dakuten',
      script: 'kata',
      chars: [
        'ガ',
        'ギ',
        'グ',
        'ゲ',
        'ゴ',
        'ザ',
        'ジ',
        'ズ',
        'ゼ',
        'ゾ',
        'ダ',
        'ヂ',
        'ヅ',
        'デ',
        'ド',
        'バ',
        'ビ',
        'ブ',
        'ベ',
        'ボ',
      ],
    },
    {
      id: 'k-handaku',
      label: 'Katakana · Handakuten',
      script: 'kata',
      chars: ['パ', 'ピ', 'プ', 'ペ', 'ポ'],
    },
    {
      id: 'k-small',
      label: 'Katakana · Small',
      script: 'kata',
      chars: ['ァ', 'ィ', 'ゥ', 'ェ', 'ォ', 'ャ', 'ュ', 'ョ', 'ッ'],
    },
  ];

  const MAP_BY_CHAR = new Map();
  Object.entries(HIRA).forEach(([k, v]) => MAP_BY_CHAR.set(k, v));
  Object.entries(KATA).forEach(([k, v]) => MAP_BY_CHAR.set(k, v));

  // ---------- State & Storage ----------
  const LS_KEY = 'kana-trainer-prefs.v1';
  const defaultPrefs = () => ({
    selectedChars: {},
    batchSize: 3,
    durationSec: 60,
  });

  let prefs = loadPrefs();
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const obj = raw ? JSON.parse(raw) : defaultPrefs();
      // If nothing selected yet, default to Hiragana vowels + k + s rows
      if (!obj.selectedChars || Object.keys(obj.selectedChars).length === 0) {
        const seedGroups = ['h-vowels', 'h-k', 'h-s'];
        obj.selectedChars = {};
        for (const gid of seedGroups) {
          const g = GROUPS.find((x) => x.id === gid);
          g && g.chars.forEach((c) => (obj.selectedChars[c] = true));
        }
      }
      if (!obj.batchSize) obj.batchSize = 3;
      if (!obj.durationSec) obj.durationSec = 60;
      return obj;
    } catch (e) {
      return defaultPrefs();
    }
  }
  function savePrefs() {
    localStorage.setItem(LS_KEY, JSON.stringify(prefs));
  }

  // ---------- Elements ----------
  const el = {
    openSettings: document.getElementById('openSettings'),
    settingsModal: document.getElementById('settingsModal'),
    resultsModal: document.getElementById('resultsModal'),
    groupsContainer: document.getElementById('groupsContainer'),
    selectAll: document.getElementById('selectAll'),
    deselectAll: document.getElementById('deselectAll'),
    batchSize: document.getElementById('batchSize'),
    durationSelect: document.getElementById('durationSelect'),
    customDuration: document.getElementById('customDuration'),
    startBtn: document.getElementById('startBtn'),
    restartBtn: document.getElementById('restartBtn'),
    kanaDisplay: document.getElementById('kanaDisplay'),
    typeInput: document.getElementById('typeInput'),
    timeLeft: document.getElementById('timeLeft'),
    correctCount: document.getElementById('correctCount'),
    attemptsCount: document.getElementById('attemptsCount'),
    accuracy: document.getElementById('accuracy'),
    cpm: document.getElementById('cpm'),
    // results
    resCorrect: document.getElementById('resCorrect'),
    resAttempts: document.getElementById('resAttempts'),
    resAccuracy: document.getElementById('resAccuracy'),
    resCpm: document.getElementById('resCpm'),
    resDuration: document.getElementById('resDuration'),
    resultsRestart: document.getElementById('resultsRestart'),
  };

  // ---------- Build Settings UI ----------
  function buildGroups() {
    el.groupsContainer.innerHTML = '';
    const frag = document.createDocumentFragment();

    for (const group of GROUPS) {
      const groupEl = document.createElement('div');
      groupEl.className = 'group';
      groupEl.setAttribute('aria-expanded', 'false');

      const header = document.createElement('div');
      header.className = 'group-header';
      const groupCheckbox = document.createElement('input');
      groupCheckbox.type = 'checkbox';
      groupCheckbox.className = 'group-checkbox';
      groupCheckbox.dataset.groupId = group.id;

      const title = document.createElement('div');
      title.className = 'group-title';
      title.textContent = group.label;

      const expander = document.createElement('div');
      expander.style.marginLeft = 'auto';
      expander.style.color = 'var(--muted)';
      expander.textContent = '▶';

      header.appendChild(groupCheckbox);
      header.appendChild(title);
      header.appendChild(expander);

      const body = document.createElement('div');
      body.className = 'group-body';

      const row = document.createElement('div');
      row.className = 'chars-grid';

      for (const ch of group.chars) {
        const item = document.createElement('div');
        item.className = 'char-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'char-checkbox';
        cb.dataset.char = ch;
        cb.checked = !!prefs.selectedChars[ch];
        const lab = document.createElement('label');
        lab.textContent = ch;
        item.appendChild(cb);
        item.appendChild(lab);
        row.appendChild(item);
      }

      body.appendChild(row);
      groupEl.appendChild(header);
      groupEl.appendChild(body);

      // Init group checkbox state
      const allOn = group.chars.every((c) => !!prefs.selectedChars[c]);
      const anyOn = group.chars.some((c) => !!prefs.selectedChars[c]);
      groupCheckbox.checked = allOn;
      groupCheckbox.indeterminate = anyOn && !allOn;

      header.addEventListener('click', (e) => {
        if (e.target === groupCheckbox) return; // checkbox click separate
        const expanded = groupEl.getAttribute('aria-expanded') === 'true';
        groupEl.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        expander.textContent = expanded ? '▶' : '▼';
      });

      // Group select/deselect
      groupCheckbox.addEventListener('change', () => {
        const on = groupCheckbox.checked;
        body.querySelectorAll('.char-checkbox').forEach((cb) => {
          cb.checked = on;
          prefs.selectedChars[cb.dataset.char] = on;
        });
        // update group states after change
        updateAllGroupCheckboxStates();
        savePrefs();
      });

      // Per char change
      body.addEventListener('change', (e) => {
        const target = e.target;
        if (
          !(target instanceof HTMLInputElement) ||
          target.className !== 'char-checkbox'
        )
          return;
        prefs.selectedChars[target.dataset.char] = target.checked;
        updateAllGroupCheckboxStates();
        savePrefs();
      });

      frag.appendChild(groupEl);
    }

    el.groupsContainer.appendChild(frag);
  }

  function updateAllGroupCheckboxStates() {
    // iterate through groups and set indeterminate
    const groupBoxes = el.groupsContainer.querySelectorAll('.group');
    groupBoxes.forEach((gEl, idx) => {
      const group = GROUPS[idx];
      const gc = gEl.querySelector('.group-checkbox');
      const chars = group.chars;
      const allOn = chars.every((c) => !!prefs.selectedChars[c]);
      const anyOn = chars.some((c) => !!prefs.selectedChars[c]);
      gc.checked = allOn;
      gc.indeterminate = anyOn && !allOn;
      // reflect individual char boxes to prefs if missing
      const body = gEl.querySelector('.group-body');
      body.querySelectorAll('.char-checkbox').forEach((cb) => {
        if (cb.checked && !prefs.selectedChars[cb.dataset.char])
          prefs.selectedChars[cb.dataset.char] = true;
        if (!cb.checked && prefs.selectedChars[cb.dataset.char])
          delete prefs.selectedChars[cb.dataset.char];
      });
    });
  }

  // ---------- Pool & Batch ----------
  function getSelectedPool() {
    return Object.keys(prefs.selectedChars).filter(
      (c) => prefs.selectedChars[c] && MAP_BY_CHAR.has(c)
    );
  }

  function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  let batch = [];
  let currentIndex = 0;

  function generateBatch() {
    const pool = getSelectedPool();
    if (pool.length === 0) return [];
    const size = prefs.batchSize || 3;
    const res = [];
    for (let i = 0; i < size; i++) {
      res.push(randomChoice(pool));
    }
    return res;
  }

  function renderBatch() {
    el.kanaDisplay.innerHTML = '';
    const frag = document.createDocumentFragment();
    batch.forEach((ch, idx) => {
      const d = document.createElement('div');
      d.className =
        'kana' +
        (idx === currentIndex ? ' current' : '') +
        (idx < currentIndex ? ' done' : '');
      d.textContent = ch;
      frag.appendChild(d);
    });
    el.kanaDisplay.appendChild(frag);
  }

  // ---------- Typing Logic ----------
  let running = false;
  let correct = 0;
  let attempts = 0;
  let startedAt = 0;
  let countdownTimer = null;
  let tickTimer = null;

  function resetStats() {
    correct = 0;
    attempts = 0;
    startedAt = 0;
    setText(el.correctCount, '0');
    setText(el.attemptsCount, '0');
    setText(el.accuracy, '100%');
    setText(el.cpm, '0');
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateLiveStats() {
    const elapsed = (Date.now() - startedAt) / 1000;
    const acc = attempts === 0 ? 100 : Math.round((correct / attempts) * 100);
    const cpm = elapsed > 0 ? Math.round(correct / (elapsed / 60)) : 0;
    setText(el.correctCount, String(correct));
    setText(el.attemptsCount, String(attempts));
    setText(el.accuracy, acc + '%');
    setText(el.cpm, String(cpm));
  }

  function setText(node, txt) {
    node.textContent = txt;
  }

  // input processing with buffer consumption to allow continuous typing
  function allowedFor(char) {
    return MAP_BY_CHAR.get(char) || [];
  }
  function isPrefixOfAllowed(buf, allowed) {
    return allowed.some((a) => a.startsWith(buf));
  }
  function isExactAllowed(buf, allowed) {
    return allowed.includes(buf);
  }

  function advanceChar() {
    correct += 1;
    attempts += 1;
    currentIndex += 1;
    if (currentIndex >= batch.length) {
      // New batch
      batch = generateBatch();
      currentIndex = 0;
    }
    renderBatch();
    updateLiveStats();
  }

  function processBuffer() {
    if (!running) return;
    let buf = el.typeInput.value.toLowerCase();
    let safety = 0;

    while (safety++ < 100) {
      const ch = batch[currentIndex];
      const allowed = allowedFor(ch);
      if (isExactAllowed(buf, allowed)) {
        // consume all
        el.typeInput.value = '';
        el.typeInput.classList.remove('error');
        advanceChar();
        buf = el.typeInput.value.toLowerCase();
        continue;
      }
      if (buf.length === 0) {
        el.typeInput.classList.remove('error');
        break;
      }
      // If buffer begins with a full allowed of current, consume only that part
      const fullMatch = allowed.find((a) => buf.startsWith(a));
      if (fullMatch) {
        // consume matched and continue to next char
        el.typeInput.value = buf.slice(fullMatch.length);
        el.typeInput.classList.remove('error');
        advanceChar();
        buf = el.typeInput.value.toLowerCase();
        continue;
      }
      // If still a valid prefix, wait
      if (isPrefixOfAllowed(buf, allowed)) {
        el.typeInput.classList.remove('error');
        break;
      }
      // Not a valid prefix
      el.typeInput.classList.add('error');
      break;
    }
  }

  el.typeInput.addEventListener('input', processBuffer);
  el.typeInput.addEventListener('keydown', (e) => {
    if (!running) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const ch = batch[currentIndex];
      const allowed = allowedFor(ch);
      const buf = el.typeInput.value.toLowerCase();
      if (isExactAllowed(buf, allowed)) {
        el.typeInput.value = '';
        el.typeInput.classList.remove('error');
        advanceChar();
      } else {
        // count an attempt and keep going
        attempts += 1;
        el.typeInput.classList.add('error');
        updateLiveStats();
      }
    } else if (e.key === 'Escape') {
      el.typeInput.value = '';
      el.typeInput.classList.remove('error');
    }
  });

  // ---------- Timer & Game Flow ----------
  function setControlsRunning(on) {
    el.startBtn.disabled = on;
    el.restartBtn.disabled = !on;
    el.restartBtn.textContent = on ? 'Stop' : 'Restart';
    el.openSettings.disabled = on;
    el.batchSize.disabled = on;
    el.durationSelect.disabled = on;
    el.customDuration.disabled = on || el.durationSelect.value !== 'custom';
    el.typeInput.disabled = !on;
  }

  function start() {
    const pool = getSelectedPool();
    if (pool.length === 0) {
      openModal('settingsModal');
      return;
    }
    running = true;
    resetStats();
    setControlsRunning(true);
    startedAt = Date.now();

    // Prepare batch
    batch = generateBatch();
    currentIndex = 0;
    renderBatch();

    // Input
    el.typeInput.value = '';
    el.typeInput.classList.remove('error');
    el.typeInput.focus();

    // Duration
    let total = prefs.durationSec;
    setText(el.timeLeft, fmtTime(total));
    if (countdownTimer) clearInterval(countdownTimer);
    if (tickTimer) clearInterval(tickTimer);

    const startMs = Date.now();
    countdownTimer = setInterval(() => {
      const elapsed = (Date.now() - startMs) / 1000;
      const remain = Math.max(0, total - elapsed);
      setText(el.timeLeft, fmtTime(remain));
      if (remain <= 0) {
        end();
      }
    }, 200);

    tickTimer = setInterval(updateLiveStats, 300);
  }

  function end(showResults = true) {
    if (!running) return;
    running = false;
    setControlsRunning(false);
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
    el.typeInput.blur();

    if (showResults) {
      // Final stats
      const duration = prefs.durationSec;
      const acc = attempts === 0 ? 100 : Math.round((correct / attempts) * 100);
      const cpm = Math.round(correct / (duration / 60));
      setText(el.resCorrect, String(correct));
      setText(el.resAttempts, String(attempts));
      setText(el.resAccuracy, acc + '%');
      setText(el.resCpm, String(cpm));
      setText(el.resDuration, duration + 's');

      openModal('resultsModal');
    } else {
      // Prepare for configuration changes (stopped state)
      setText(el.timeLeft, fmtTime(prefs.durationSec));
      el.typeInput.value = '';
      el.typeInput.classList.remove('error');
      resetStats();
      batch = generateBatch();
      currentIndex = 0;
      renderBatch();
    }
  }

  // ---------- Modals ----------
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.setAttribute('aria-hidden', 'false');
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.setAttribute('aria-hidden', 'true');
  }
  document.body.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const closeId = t.dataset && t.dataset.close;
    if (closeId) {
      closeModal(closeId);
    }
  });

  // ---------- Global actions ----------
  el.openSettings.addEventListener('click', () => openModal('settingsModal'));

  el.selectAll.addEventListener('click', () => {
    GROUPS.forEach((g) =>
      g.chars.forEach((c) => (prefs.selectedChars[c] = true))
    );
    savePrefs();
    buildGroups();
  });
  el.deselectAll.addEventListener('click', () => {
    prefs.selectedChars = {};
    savePrefs();
    buildGroups();
  });

  el.batchSize.addEventListener('change', () => {
    prefs.batchSize = parseInt(el.batchSize.value, 10) || 3;
    savePrefs();
    if (!running) {
      batch = generateBatch();
      currentIndex = 0;
      renderBatch();
    }
  });

  function updateDurationFromControls() {
    if (el.durationSelect.value === 'custom') {
      const v = parseInt(el.customDuration.value, 10);
      if (!isNaN(v) && v >= 5 && v <= 3600) {
        prefs.durationSec = v;
      }
    } else {
      prefs.durationSec = parseInt(el.durationSelect.value, 10);
    }
    savePrefs();
    if (!running) setText(el.timeLeft, fmtTime(prefs.durationSec));
  }

  el.durationSelect.addEventListener('change', () => {
    const isCustom = el.durationSelect.value === 'custom';
    el.customDuration.classList.toggle('hidden', !isCustom);
    el.customDuration.disabled = !isCustom;
    updateDurationFromControls();
  });
  el.customDuration.addEventListener('input', updateDurationFromControls);

  el.startBtn.addEventListener('click', start);
  el.restartBtn.addEventListener('click', () => {
    // Act as Stop: end current run and re-enable settings
    end(false);
  });
  el.resultsRestart.addEventListener('click', () => {
    closeModal('resultsModal');
    start();
  });

  // ---------- Init ----------
  function initControlsFromPrefs() {
    // batch
    el.batchSize.value = String(prefs.batchSize || 3);
    // duration
    const common = ['30', '60', '120'];
    const val = String(prefs.durationSec);
    if (common.includes(val)) {
      el.durationSelect.value = val;
      el.customDuration.classList.add('hidden');
      el.customDuration.disabled = true;
    } else {
      el.durationSelect.value = 'custom';
      el.customDuration.classList.remove('hidden');
      el.customDuration.disabled = false;
      el.customDuration.value = val;
    }
    setText(el.timeLeft, fmtTime(prefs.durationSec));
  }

  buildGroups();
  initControlsFromPrefs();
  batch = generateBatch();
  currentIndex = 0;
  renderBatch();
  setControlsRunning(false);
  el.typeInput.disabled = true;
})();
