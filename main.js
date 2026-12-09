// ============================================
// ループ・オブ・ザ・デッド — メインロジック
// ============================================

// === Audio System ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, type, dur, vol = 0.1) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type; osc.frequency.value = freq;
  osc.connect(gain); gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  osc.start(); osc.stop(audioCtx.currentTime + dur);
}

function playCorrect() {
  playTone(523, 'sine', 0.15, 0.12);
  setTimeout(() => playTone(659, 'sine', 0.15, 0.12), 100);
  setTimeout(() => playTone(784, 'sine', 0.25, 0.12), 200);
}

function playWrong() {
  playTone(200, 'sawtooth', 0.3, 0.15);
  setTimeout(() => playTone(150, 'sawtooth', 0.4, 0.15), 150);
}

function playPurify() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.3, 0.1), i * 120));
}

function playGameOver() {
  playTone(400, 'square', 0.3, 0.15);
  setTimeout(() => playTone(300, 'square', 0.3, 0.15), 200);
  setTimeout(() => playTone(200, 'square', 0.5, 0.2), 400);
  setTimeout(() => playTone(100, 'sawtooth', 1.0, 0.2), 700);
}

function playVictory() {
  const melody = [523, 659, 784, 1047, 784, 1047, 1319];
  melody.forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.2, 0.1), i * 150));
}

function playClick() { playTone(1200, 'sine', 0.08, 0.05); }
function playTick() { playTone(800, 'square', 0.03, 0.03); }
function playTimeUp() {
  playTone(600, 'square', 0.15, 0.15);
  setTimeout(() => playTone(400, 'square', 0.15, 0.15), 100);
  setTimeout(() => playTone(300, 'square', 0.3, 0.15), 200);
}

// === BGM System ===
let bgmAudio = null;
let currentBgmTrack = null;
let isBgmMuted = false;

const BGM_TRACKS = {
  title: './maou_bgm_8bit15（アジト）.mp3',
  beginner: './maou_bgm_8bit05（たたかい）.mp3',
  intermediate: './maou_bgm_8bit05（たたかい）.mp3',
  advanced: './maou_bgm_8bit07（けっせん）.mp3',
  survival: './maou_bgm_8bit07（けっせん）.mp3',
  result: '../魔王魂BGM/maou_bgm_8bit25（bravery heart ファミコン）.mp3'
};

function playBgm(trackKey) {
  const url = BGM_TRACKS[trackKey];
  if (!url) return;

  if (currentBgmTrack === trackKey && bgmAudio && !bgmAudio.paused) {
    return;
  }

  if (bgmAudio) {
    bgmAudio.pause();
    bgmAudio.currentTime = 0;
  }

  currentBgmTrack = trackKey;
  bgmAudio = new Audio(url);
  bgmAudio.loop = true;
  bgmAudio.volume = 0.35;

  if (!isBgmMuted) {
    bgmAudio.play().catch(err => {
      console.log('BGM Play prevented (waiting for user gesture):', err);
    });
  }
}

function toggleBgm() {
  playClick();
  isBgmMuted = !isBgmMuted;
  const btn = document.getElementById('bgm-toggle-btn');
  if (btn) {
    btn.textContent = isBgmMuted ? '🔇 BGM: OFF' : '🎵 BGM: ON';
    if (isBgmMuted) btn.classList.add('muted');
    else btn.classList.remove('muted');
  }

  if (isBgmMuted) {
    if (bgmAudio) bgmAudio.pause();
  } else {
    if (bgmAudio) bgmAudio.play().catch(() => {});
    else if (currentBgmTrack) playBgm(currentBgmTrack);
    else playBgm('title');
  }
}

document.addEventListener('click', function unlockAudio() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (bgmAudio && bgmAudio.paused && !isBgmMuted) {
    bgmAudio.play().catch(() => {});
  }
});

// === Game State ===
let currentDifficulty = 'beginner';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hp = 5;
let maxHp = 5;
let isAnswered = false;
let wrongAnswers = [];
let timer = null;
let timeLeft = 0;
let timerLimit = 0;
let zombies = [];
let zombieIdCounter = 0;

// サバイバル・アイテム・ヒント用変数
let isSurvivalMode = false;
let survivalQuestionCount = 0;
let currentCombo = 0;
let currentItem = null; // 'break' | 'continue' | null
let isHintUsedInCurrentQuestion = false;

const DIFFICULTY_CONFIG = {
  beginner: { hp: 5, timer: 0, label: '初級' },
  intermediate: { hp: 4, timer: 45, label: '中級' },
  advanced: { hp: 3, timer: 30, label: '上級' },
  survival: { hp: 3, timer: 30, label: 'サバイバル' }
};

// === Screen Navigation ===
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goToTitle() {
  playClick();
  playBgm('title');
  showScreen('screen-title');
}

function goToDifficulty() {
  playClick();
  playBgm('title');
  showScreen('screen-difficulty');
}

function goToDifficultyFromGameover() {
  document.getElementById('gameover-overlay').classList.remove('visible');
  goToDifficulty();
}

function retryFromGameover() {
  document.getElementById('gameover-overlay').classList.remove('visible');
  startGame(currentDifficulty);
}

// === Game Init ===
function startGame(difficulty) {
  playClick();
  currentDifficulty = difficulty;
  const config = DIFFICULTY_CONFIG[difficulty];

  playBgm(difficulty);

  isSurvivalMode = (difficulty === 'survival');
  survivalQuestionCount = 0;
  currentCombo = 0;
  currentItem = null;
  updateItemUI();
  
  if (isSurvivalMode) {
    currentQuestions = [...QUESTIONS.beginner, ...QUESTIONS.intermediate, ...QUESTIONS.advanced];
  } else {
    currentQuestions = [...QUESTIONS[difficulty]];
  }
  shuffleArray(currentQuestions);

  currentQuestionIndex = 0;
  score = 0;
  hp = config.hp;
  maxHp = config.hp;
  timerLimit = config.timer;
  isAnswered = false;
  wrongAnswers = [];
  zombies = [];
  clearTrace();

  // HUD更新
  updateHUD();
  document.getElementById('timer-area').style.display = timerLimit > 0 ? 'flex' : 'none';

  // ゾンビエリアクリア
  document.getElementById('zombie-area').innerHTML = '';

  // ゾンビを出現させる
  spawnZombies();

  showScreen('screen-game');
  loadQuestion();
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// === Zombie Management ===
function spawnZombies() {
  const area = document.getElementById('zombie-area');
  const count = isSurvivalMode ? 10 : currentQuestions.length; 
  for (let i = 0; i < count; i++) {
    const leftPos = 40 + (50 / count) * i; 
    const isBoss = !isSurvivalMode && currentQuestions[i] && currentQuestions[i].isBoss;
    spawnSingleZombie(area, leftPos, isBoss);
  }
}

function spawnSingleZombie(area = document.getElementById('zombie-area'), leftPos = (80 + Math.random() * 20), isBoss = false) {
  const zombie = document.createElement('div');
  zombie.className = 'zombie-sprite' + (isBoss ? ' boss' : '');
  zombie.id = 'zombie-' + (zombieIdCounter++);
  zombie.textContent = ['🧟', '🧟‍♂️', '🧟‍♀️'][Math.floor(Math.random() * 3)];
  zombie.style.left = leftPos + '%';
  zombie.style.animationDelay = (Math.random() * 0.5) + 's';
  area.appendChild(zombie);
  zombies.push(zombie);
}

function purifyZombie() {
  if (zombies.length > 0) {
    const zombie = zombies.shift();
    zombie.classList.add('purified', 'divine-ascension');
    zombie.textContent = '👼';
    playPurify();
    setTimeout(() => zombie.remove(), 4000);
  }
}

function zombieLunge() {
  zombies.forEach(z => {
    z.classList.add('damaged');
    const currentLeft = parseFloat(z.style.left) || 70;
    z.style.left = Math.max(10, currentLeft - 5) + '%';
    setTimeout(() => z.classList.remove('damaged'), 500);
  });
}

// === HUD Update ===
function updateHUD() {
  const hpBar = document.getElementById('hp-bar');
  const hpPercent = (hp / maxHp) * 100;
  hpBar.style.width = hpPercent + '%';
  hpBar.className = 'hp-bar' + (hpPercent <= 30 ? ' danger' : '');
  document.getElementById('hp-text').textContent = hp + '/' + maxHp;
  document.getElementById('score-text').textContent = score;
  document.getElementById('q-progress').textContent =
    isSurvivalMode ? survivalQuestionCount : (currentQuestionIndex + 1) + '/' + currentQuestions.length;
}

// === Item Management ===
function updateItemUI() {
  const slot = document.getElementById('item-slot');
  const emoji = document.getElementById('item-emoji');
  if (currentItem) {
    slot.style.display = 'flex';
    emoji.textContent = currentItem === 'break' ? '💣' : '⏱️';
  } else {
    slot.style.display = 'none';
  }
}

function addCombo() {
  currentCombo++;
  if (currentCombo > 0 && currentCombo % 3 === 0 && !currentItem) {
    currentItem = Math.random() < 0.5 ? 'break' : 'continue';
    updateItemUI();
    playTone(600, 'sine', 0.1, 0.1);
    setTimeout(()=>playTone(800, 'sine', 0.1, 0.2), 100);
  }
}

function useItem() {
  if (!currentItem || isAnswered) return;
  if (currentItem === 'break') {
    currentItem = null;
    updateItemUI();
    playTone(100, 'square', 0.5, 0.5);
    handleCorrect(currentQuestions[currentQuestionIndex], true);
  } else if (currentItem === 'continue') {
    currentItem = null;
    updateItemUI();
    timeLeft += 10;
    updateTimerDisplay();
    playTone(500, 'sine', 0.1, 0.3);
  }
}

// === Timer ===
function startTimer() {
  if (timerLimit <= 0) return;
  timeLeft = timerLimit;
  updateTimerDisplay();
  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 5) playTick();
    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      handleTimeUp();
    }
  }, 1000);
}

function stopTimer() {
  if (timer) { clearInterval(timer); timer = null; }
}

function updateTimerDisplay() {
  const el = document.getElementById('timer-text');
  el.textContent = timeLeft;
  el.className = 'timer-display' + (timeLeft <= 5 ? ' urgent' : '');
}

function handleTimeUp() {
  if (isAnswered) return;
  isAnswered = true;
  playTimeUp();
  hp--;
  const q = currentQuestions[currentQuestionIndex];
  wrongAnswers.push({ question: q, userAnswer: 'タイムアップ' });

  flashScreen('damage');
  
  if (typeof spawnPhysicsZombieRain === 'function') spawnPhysicsZombieRain();
  else zombieLunge();
  
  updateHUD();

  if (q.type !== 'sort') {
    const btns = document.querySelectorAll('.choice-btn');
    btns.forEach(btn => {
      btn.classList.add('disabled');
      if (btn.dataset.correct === "true") btn.classList.add('show-answer');
    });
  } else {
    const submitBtn = document.querySelector('.sort-submit-btn');
    if (submitBtn) submitBtn.style.display = 'none';
    showSortAnswerCode(q);
  }

  showExplanation(q.explanation + '\n\n⏰ 時間切れです！ゾンビに追いつかれた！');
  if (q.traceSteps) {
    const traceBtn = document.getElementById('trace-btn');
    if (traceBtn) traceBtn.style.display = 'block';
  }

  if (hp <= 0) {
    setTimeout(() => showGameOver(), 1000);
    return;
  }
  showNextButton();
}

// === Question Loading ===
function loadQuestion() {
  isAnswered = false;
  isHintUsedInCurrentQuestion = false;
  stopTimer();
  const q = currentQuestions[currentQuestionIndex];

  // ヘッダー
  document.getElementById('q-number').textContent =
    'QUESTION ' + String(currentQuestionIndex + 1).padStart(2, '0');
  document.getElementById('q-title').textContent = q.title;

  // ヒントボタン有効化
  const btnHint = document.getElementById('btn-hint');
  if (btnHint) {
    btnHint.disabled = false;
    btnHint.style.display = 'inline-block';
  }

  // コード表示
  const codeEl = document.getElementById('code-display');
  codeEl.innerHTML = ''; // 前問の残骸を確実にクリア
  if (q.code) {
    codeEl.innerHTML = highlightDNCL(q.code);
    codeEl.parentElement.style.display = 'block';
  } else {
    codeEl.parentElement.style.display = 'none';
  }

  // 問題文
  document.getElementById('q-text').textContent = q.question;

  // 解説・次へボタン・トレースボタン非表示
  document.getElementById('explanation-box').classList.remove('visible');
  document.getElementById('next-btn').classList.remove('visible');
  document.getElementById('trace-btn').style.display = 'none';
  clearTrace();

  // 問題タイプ別レンダリング
  const choicesArea = document.getElementById('choices-area');
  const sortArea = document.getElementById('sort-area');

  if (q.type === 'sort') {
    choicesArea.style.display = 'none';
    sortArea.style.display = 'flex';
    renderSortQuestion(q);
  } else {
    choicesArea.style.display = 'flex';
    sortArea.style.display = 'none';
    renderChoiceQuestion(q);
  }

  updateHUD();
  startTimer();
}

// === DNCL Syntax Highlighting ===
function highlightDNCL(code) {
  let processed = escapeHtml(code);
  const regex = /(&quot;.*?&quot;)|(表示する|を|から|まで|ずつ増やしながら繰り返す：|ずつ減らしながら繰り返す：|の間繰り返す：|繰り返しを抜ける|もし|ならば：|そうでなければ：|かつ|または)|(\d+)|(&lt;=|&gt;=|==|!=|&lt;&gt;|&lt;|&gt;|[=+\-*/%!]+)/g;
  
  processed = processed.replace(regex, (match, p1, p2, p3, p4) => {
    if (p1) return `<span class="string">${p1.replace(/&quot;/g, '"')}</span>`;
    if (p2) return `<span class="keyword">${p2}</span>`;
    if (p3) return `<span class="number">${p3}</span>`;
    if (p4) return `<span class="operator">${p4}</span>`;
    return match;
  });

  processed = processed.replace(/【？】/g, '<span class="blank">【？】</span>');
  const lines = processed.split('\n');
  return lines.map(l => `<span class="code-line">${l || ' '}</span>`).join('');
}

// === Hint System ===
function openHintModal() {
  playClick();
  const q = currentQuestions[currentQuestionIndex];
  if (!q) return;

  const overlay = document.getElementById('hint-modal-overlay');
  const textBox = document.getElementById('hint-text-box');
  const traceContainer = document.getElementById('hint-trace-table-container');
  const eliminateBtn = document.getElementById('btn-eliminate-choice');

  let hintHtml = q.hint || "💡 コードの行ごとに変数がどう変化するか追ってみよう！";
  if (currentDifficulty !== 'beginner' && hp <= 1) {
    hintHtml += "<br><br><span style='color:var(--danger-red); font-size:0.85rem;'>⚠️ HPが1のため、これ以上ヒントによるHP消費はできません。</span>";
  } else if (currentDifficulty !== 'beginner' && !isHintUsedInCurrentQuestion) {
    hintHtml += "<br><br><span style='color:var(--warning-orange); font-size:0.85rem;'>※ ヒント閲覧により HP を 1 消費します。</span>";
  }
  textBox.innerHTML = hintHtml;

  // 途中トレース表のプレビュー表示
  if (q.traceSteps && q.traceSteps.length > 0) {
    const previewSteps = q.traceSteps.slice(0, Math.min(3, q.traceSteps.length));
    const varKeys = [];
    q.traceSteps.forEach(step => {
      Object.keys(step.vars).forEach(k => { if (!varKeys.includes(k)) varKeys.push(k); });
    });

    let tableHtml = `<table class="trace-table" style="font-size:0.8rem;"><thead><tr><th>Step</th>`;
    varKeys.forEach(k => { tableHtml += `<th>${k}</th>`; });
    tableHtml += `</tr></thead><tbody>`;

    previewSteps.forEach((step, idx) => {
      tableHtml += `<tr><td>${idx + 1}</td>`;
      varKeys.forEach(k => {
        tableHtml += `<td>${step.vars[k] !== undefined ? step.vars[k] : ''}</td>`;
      });
      tableHtml += `</tr>`;
    });
    tableHtml += `</tbody></table>`;
    traceContainer.innerHTML = tableHtml;
  } else {
    traceContainer.innerHTML = "<div style='color:var(--text-dim); font-size:0.85rem;'>※ この問題に途中トレースはありません。</div>";
  }

  // 選択肢削減ボタンの状態
  if (q.type === 'sort' || isAnswered) {
    eliminateBtn.style.display = 'none';
  } else {
    eliminateBtn.style.display = 'inline-block';
    const remainingBtns = Array.from(document.querySelectorAll('.choice-btn')).filter(b => b.style.display !== 'none');
    if (remainingBtns.length <= 2) {
      eliminateBtn.disabled = true;
      eliminateBtn.textContent = '✂️ 削減済み';
    } else {
      eliminateBtn.disabled = false;
      eliminateBtn.textContent = '✂️ 不正解の選択肢を1つ除外する';
    }
  }

  // ペナルティの適用
  if (currentDifficulty !== 'beginner' && !isHintUsedInCurrentQuestion) {
    if (hp > 1) {
      hp--;
      updateHUD();
      flashScreen('damage');
      isHintUsedInCurrentQuestion = true;
    }
  }

  overlay.classList.add('active');
}

function closeHintModal() {
  playClick();
  const overlay = document.getElementById('hint-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

function handleModalOverlayClick(e) {
  if (e.target && e.target.id === 'hint-modal-overlay') {
    closeHintModal();
  }
}

function eliminateWrongChoice() {
  playClick();
  const q = currentQuestions[currentQuestionIndex];
  if (!q || isAnswered || q.type === 'sort') return;

  const choiceBtns = Array.from(document.querySelectorAll('.choice-btn')).filter(btn => btn.style.display !== 'none');
  const wrongBtns = choiceBtns.filter(btn => btn.dataset.correct !== "true");

  if (wrongBtns.length > 0) {
    const targetBtn = wrongBtns[Math.floor(Math.random() * wrongBtns.length)];
    targetBtn.style.display = 'none';
    playTone(300, 'sawtooth', 0.2, 0.1);
  }

  const eliminateBtn = document.getElementById('btn-eliminate-choice');
  if (eliminateBtn) {
    eliminateBtn.disabled = true;
    eliminateBtn.textContent = '✂️ 削減済み';
  }
}

// === Trace Replay (Trace Table) ===
let currentTraceStepIndex = 0;
let traceVarKeys = [];

function showSortAnswerCode(q) {
  if (q && q.type === 'sort' && q.sortLines) {
    const codeEl = document.getElementById('code-display');
    if (codeEl) {
      codeEl.innerHTML = highlightDNCL(q.sortLines.join('\n'));
      codeEl.parentElement.style.display = 'block';
    }
  }
}

function startTraceReplay() {
  const q = currentQuestions[currentQuestionIndex];
  if (!q || !q.traceSteps) return;
  
  // 並び替え問題の場合、正解コードをコードモニターに表示してトレース行と連動させる
  if (q.type === 'sort') {
    showSortAnswerCode(q);
  }
  
  document.getElementById('trace-btn').style.display = 'none';
  
  const container = document.getElementById('trace-table-container');
  container.style.display = 'block';
  
  traceVarKeys = [];
  q.traceSteps.forEach(step => {
    Object.keys(step.vars).forEach(k => {
      if (!traceVarKeys.includes(k)) traceVarKeys.push(k);
    });
  });
  
  const table = document.getElementById('trace-table');
  let thead = `<tr><th>ステップ</th>`;
  traceVarKeys.forEach(k => { thead += `<th>${k}</th>`; });
  thead += `<th>処理内容</th></tr>`;
  table.innerHTML = thead;
  
  currentTraceStepIndex = 0;
  renderTraceStep();
}

function renderTraceStep() {
  const q = currentQuestions[currentQuestionIndex];
  const table = document.getElementById('trace-table');
  const stepData = q.traceSteps[currentTraceStepIndex];
  
  const tr = document.createElement('tr');
  tr.className = 'active-row';
  
  let tdHtml = `<td>${currentTraceStepIndex + 1}</td>`;
  traceVarKeys.forEach(k => {
    tdHtml += `<td>${stepData.vars[k] !== undefined ? stepData.vars[k] : ''}</td>`;
  });
  
  const lines = document.querySelectorAll('#code-display .code-line');
  let lineText = '';
  // 並び替え問題の場合は q.sortLines から直接、通常問題は lines または q.code から安全に取得
  if (q.sortLines && q.sortLines[stepData.line] !== undefined) {
    lineText = q.sortLines[stepData.line].replace(/｜/g, '').trim();
  } else if (lines[stepData.line]) {
    lineText = lines[stepData.line].textContent.replace(/｜/g, '').trim();
  } else if (q.code) {
    const rawLines = q.code.split('\n');
    if (rawLines[stepData.line]) lineText = rawLines[stepData.line].replace(/｜/g, '').trim();
  }
  tdHtml += `<td class="td-action">${lineText}</td>`;
  
  tr.innerHTML = tdHtml;
  
  table.querySelectorAll('tr').forEach(r => r.classList.remove('active-row'));
  table.appendChild(tr);
  
  const wrapper = document.querySelector('.trace-table-wrapper');
  if (wrapper) wrapper.scrollTop = wrapper.scrollHeight;
  
  lines.forEach(l => l.classList.remove('active-trace'));
  if (lines[stepData.line]) lines[stepData.line].classList.add('active-trace');
  
  playTone(400 + stepData.line * 30, 'sine', 0.05, 0.1);
  
  document.getElementById('trace-step-text').textContent = `Step: ${currentTraceStepIndex + 1} / ${q.traceSteps.length}`;
  document.getElementById('trace-prev-btn').disabled = (currentTraceStepIndex === 0);
  
  const nextBtn = document.getElementById('trace-next-btn');
  if (currentTraceStepIndex >= q.traceSteps.length - 1) {
    nextBtn.disabled = true;
    nextBtn.textContent = '完了';
  } else {
    nextBtn.disabled = false;
    nextBtn.textContent = '次へ ▶';
  }
}

function nextTraceStep() {
  const q = currentQuestions[currentQuestionIndex];
  if (currentTraceStepIndex < q.traceSteps.length - 1) {
    currentTraceStepIndex++;
    renderTraceStep();
  }
}

function prevTraceStep() {
  if (currentTraceStepIndex > 0) {
    currentTraceStepIndex--;
    const q = currentQuestions[currentQuestionIndex];
    
    const table = document.getElementById('trace-table');
    table.removeChild(table.lastChild);
    
    const newLast = table.lastChild;
    if (newLast && newLast.tagName === 'TR' && newLast.rowIndex > 0) {
      newLast.classList.add('active-row');
    }
    
    const stepData = q.traceSteps[currentTraceStepIndex];
    const lines = document.querySelectorAll('#code-display .code-line');
    lines.forEach(l => l.classList.remove('active-trace'));
    if (lines[stepData.line]) lines[stepData.line].classList.add('active-trace');
    
    playTone(300, 'sine', 0.05, 0.1);
    
    document.getElementById('trace-step-text').textContent = `Step: ${currentTraceStepIndex + 1} / ${q.traceSteps.length}`;
    document.getElementById('trace-prev-btn').disabled = (currentTraceStepIndex === 0);
    const nextBtn = document.getElementById('trace-next-btn');
    nextBtn.disabled = false;
    nextBtn.textContent = '次へ ▶';
  }
}

function clearTrace() {
  document.getElementById('trace-table-container').style.display = 'none';
  const traceBtn = document.getElementById('trace-btn');
  const q = currentQuestions[currentQuestionIndex];
  if (traceBtn && q && q.traceSteps && isAnswered) {
    traceBtn.style.display = 'inline-block';
  } else if (traceBtn) {
    traceBtn.style.display = 'none';
  }
  document.querySelectorAll('#code-display .code-line').forEach(l => l.classList.remove('active-trace'));
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// === Choice Question Rendering ===
function renderChoiceQuestion(q) {
  const area = document.getElementById('choices-area');
  area.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  const shuffledChoices = q.choices.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  shuffleArray(shuffledChoices);

  shuffledChoices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-label">${labels[i]}</span><span>${escapeHtml(c.text)}</span>`;
    if (c.isCorrect) btn.dataset.correct = "true";
    btn.dataset.text = c.text;
    btn.onclick = () => handleChoiceAnswer(btn, q);
    area.appendChild(btn);
  });
}

function handleChoiceAnswer(clickedBtn, q) {
  if (isAnswered) return;
  isAnswered = true;
  stopTimer();

  const btns = document.querySelectorAll('.choice-btn');
  const isCorrect = clickedBtn.dataset.correct === "true";

  btns.forEach(btn => {
    btn.classList.add('disabled');
    if (btn.dataset.correct === "true") btn.classList.add('correct');
    if (btn === clickedBtn && !isCorrect) btn.classList.add('wrong');
  });

  if (isCorrect) {
    handleCorrect(q);
  } else {
    handleWrong(q, clickedBtn.dataset.text);
  }
}

// === Sort Question Rendering ===
function renderSortQuestion(q) {
  const area = document.getElementById('sort-area');
  area.innerHTML = '';

  const indices = q.sortLines.map((_, i) => i);
  shuffleArray(indices);

  indices.forEach(origIdx => {
    const item = document.createElement('div');
    item.className = 'sort-item';
    item.draggable = true;
    item.dataset.origIndex = origIdx;
    item.innerHTML = `<span class="grip">⠿</span><span>${escapeHtml(q.sortLines[origIdx])}</span>`;

    item.addEventListener('dragstart', handleDragStart);
    item.addEventListener('dragover', handleDragOver);
    item.addEventListener('dragenter', handleDragEnter);
    item.addEventListener('dragleave', handleDragLeave);
    item.addEventListener('drop', handleDrop);
    item.addEventListener('dragend', handleDragEnd);

    item.addEventListener('touchstart', handleTouchStart, { passive: false });
    item.addEventListener('touchmove', handleTouchMove, { passive: false });
    item.addEventListener('touchend', handleTouchEnd);

    area.appendChild(item);
  });

  const submitBtn = document.createElement('button');
  submitBtn.className = 'sort-submit-btn';
  submitBtn.textContent = '✔️ 回答を確定';
  submitBtn.onclick = () => handleSortAnswer(q);
  area.appendChild(submitBtn);
}

// Drag & Drop handlers
let draggedItem = null;

function handleDragStart(e) {
  draggedItem = this;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function handleDragEnter(e) {
  e.preventDefault();
  if (this !== draggedItem && this.classList.contains('sort-item')) {
    this.classList.add('drag-over');
  }
}

function handleDragLeave() {
  this.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  this.classList.remove('drag-over');
  if (draggedItem && this !== draggedItem && this.classList.contains('sort-item')) {
    const area = document.getElementById('sort-area');
    const items = [...area.querySelectorAll('.sort-item')];
    const fromIdx = items.indexOf(draggedItem);
    const toIdx = items.indexOf(this);
    if (fromIdx < toIdx) {
      area.insertBefore(draggedItem, this.nextSibling);
    } else {
      area.insertBefore(draggedItem, this);
    }
    playClick();
  }
}

function handleDragEnd() {
  this.classList.remove('dragging');
  document.querySelectorAll('.sort-item').forEach(i => i.classList.remove('drag-over'));
  draggedItem = null;
}

// Touch handlers
let touchStartY = 0;
let touchDragItem = null;

function handleTouchStart(e) {
  touchDragItem = this;
  touchStartY = e.touches[0].clientY;
  this.classList.add('dragging');
}

function handleTouchMove(e) {
  e.preventDefault();
  if (!touchDragItem) return;
  const touch = e.touches[0];
  const area = document.getElementById('sort-area');
  const items = [...area.querySelectorAll('.sort-item')];

  items.forEach(item => {
    if (item === touchDragItem) return;
    const rect = item.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    item.classList.remove('drag-over');
    if (Math.abs(touch.clientY - midY) < rect.height / 2) {
      item.classList.add('drag-over');
    }
  });
}

function handleTouchEnd(e) {
  if (!touchDragItem) return;
  touchDragItem.classList.remove('dragging');

  const area = document.getElementById('sort-area');
  const items = [...area.querySelectorAll('.sort-item')];
  const targetItem = items.find(i => i.classList.contains('drag-over'));

  if (targetItem && targetItem !== touchDragItem) {
    const fromIdx = items.indexOf(touchDragItem);
    const toIdx = items.indexOf(targetItem);
    if (fromIdx < toIdx) {
      area.insertBefore(touchDragItem, targetItem.nextSibling);
    } else {
      area.insertBefore(touchDragItem, targetItem);
    }
    playClick();
  }

  items.forEach(i => i.classList.remove('drag-over'));
  touchDragItem = null;
}

function handleSortAnswer(q) {
  if (isAnswered) return;
  isAnswered = true;
  stopTimer();

  const area = document.getElementById('sort-area');
  const items = [...area.querySelectorAll('.sort-item')];
  const userOrder = items.map(item => parseInt(item.dataset.origIndex));

  const normalizedCorrectOrders = Array.isArray(q.correctOrder[0])
    ? q.correctOrder
    : [q.correctOrder];

  let isCorrect = false;
  let matchedOrder = normalizedCorrectOrders[0];

  for (const order of normalizedCorrectOrders) {
    if (userOrder.every((val, idx) => val === order[idx])) {
      isCorrect = true;
      matchedOrder = order;
      break;
    }
  }

  items.forEach((item, idx) => {
    if (parseInt(item.dataset.origIndex) === matchedOrder[idx]) {
      item.classList.add('correct-pos');
    } else {
      item.classList.add('wrong-pos');
    }
  });

  const submitBtn = area.querySelector('.sort-submit-btn');
  if (submitBtn) submitBtn.style.display = 'none';

  // 正解の完成コードをコードモニターに表示
  showSortAnswerCode(q);

  if (isCorrect) {
    handleCorrect(q);
  } else {
    handleWrong(q, '並び順が違います');
  }
}

// === Answer Handlers ===
function handleCorrect(q, usedItem = false) {
  let bonus = 0;
  if (timerLimit > 0) {
    bonus = Math.floor((timeLeft / timerLimit) * 50);
  }
  score += 100 + bonus;
  if (!usedItem) addCombo();

  flashScreen('correct');
  playCorrect();
  purifyZombie();
  updateHUD();

  const divineLayer = document.getElementById('divine-light-layer');
  if (divineLayer) {
    divineLayer.classList.remove('fade-in-divine');
    void divineLayer.offsetWidth;
    divineLayer.classList.add('fade-in-divine');
  }

  const prefix = usedItem ? '💣 アイテムで爆破！ ゾンビが成仏した！' : '✅ 正解！ ゾンビが成仏した！ 👼';
  showExplanation(prefix + '\n\n' + q.explanation);
  
  if (q.traceSteps) {
    const traceBtn = document.getElementById('trace-btn');
    if (traceBtn) traceBtn.style.display = 'block';
  }
  showNextButton();
}

function handleWrong(q, userAnswer) {
  hp--;
  score = Math.max(0, score - 20);
  currentCombo = 0;
  wrongAnswers.push({ question: q, userAnswer: userAnswer });

  flashScreen('damage');
  playWrong();
  
  if (zombies.length > 0) {
    const zombie = zombies.shift();
    const block = document.createElement('div');
    block.className = 'error-block';
    block.textContent = ['Syntax Error', 'Bug', 'Exception'][Math.floor(Math.random()*3)];
    const rect = zombie.getBoundingClientRect();
    block.style.left = rect.left + 'px';
    document.body.appendChild(block);
    
    setTimeout(() => {
      block.classList.add('dropping');
      setTimeout(() => {
        playTone(100, 'square', 0.2, 0.2);
        zombie.classList.add('squished');
        setTimeout(() => {
          block.remove();
          zombie.remove();
        }, 1000);
      }, 500);
    }, 100);
  } else {
    zombieLunge();
  }

  updateHUD();

  if (q.type !== 'sort') {
    const btns = document.querySelectorAll('.choice-btn');
    btns.forEach(btn => {
      btn.classList.add('disabled');
      if (btn.dataset.correct === "true") btn.classList.add('show-answer');
    });
  }

  showExplanation('❌ 残念！ 不正解です。\n\n' + q.explanation);

  if (q.traceSteps) {
    const traceBtn = document.getElementById('trace-btn');
    if (traceBtn) traceBtn.style.display = 'block';
  }

  if (hp <= 0) {
    setTimeout(() => showGameOver(), 1500);
    return;
  }

  showNextButton();
}

function showExplanation(text) {
  const box = document.getElementById('explanation-box');
  const el = document.getElementById('explanation-text');
  el.textContent = text;
  box.classList.add('visible');
}

function showNextButton() {
  document.getElementById('next-btn').classList.add('visible');
}

function nextQuestion() {
  playClick();
  if (isSurvivalMode) {
    survivalQuestionCount++;
    if (timerLimit > 10) timerLimit -= 1;
    currentQuestionIndex = Math.floor(Math.random() * currentQuestions.length);
    spawnSingleZombie();
    updateHUD();
    loadQuestion();
  } else {
    currentQuestionIndex++;
    if (currentQuestionIndex >= currentQuestions.length) {
      showResult();
    } else {
      loadQuestion();
    }
  }
}

// === Flash Screen Effect ===
function flashScreen(type) {
  const div = document.createElement('div');
  div.style.position = 'fixed';
  div.style.top = '0'; div.style.left = '0';
  div.style.width = '100vw'; div.style.height = '100vh';
  div.style.pointerEvents = 'none'; div.style.zIndex = '999';
  div.style.transition = 'opacity 0.4s ease';

  if (type === 'correct') {
    div.style.background = 'radial-gradient(circle, rgba(0,255,102,0.3) 0%, transparent 70%)';
  } else if (type === 'damage') {
    div.style.background = 'radial-gradient(circle, rgba(255,0,0,0.4) 0%, transparent 70%)';
  }

  document.body.appendChild(div);
  setTimeout(() => {
    div.style.opacity = '0';
    setTimeout(() => div.remove(), 400);
  }, 100);
}

// === GameOver & Result ===
function showGameOver() {
  stopTimer();
  playGameOver();
  document.getElementById('gameover-overlay').classList.add('visible');
  const hintEl = document.getElementById('gameover-hint');
  if (wrongAnswers.length > 0) {
    const lastWrong = wrongAnswers[wrongAnswers.length - 1];
    hintEl.textContent = '💡 ヒント: ' + lastWrong.question.title + ' をもう一度復習しよう！';
  } else {
    hintEl.textContent = '';
  }
}

function showResult() {
  stopTimer();
  playVictory();
  playBgm('result');
  showScreen('screen-result');

  const rankEl = document.getElementById('rank-display');
  const titleEl = document.getElementById('result-title');
  const statsEl = document.getElementById('result-stats');
  const reviewSection = document.getElementById('review-section');
  const passwordSection = document.getElementById('password-section');

  const accuracy = Math.round(((currentQuestions.length - wrongAnswers.length) / currentQuestions.length) * 100);

  let rank = 'C';
  if (accuracy >= 100) rank = 'S';
  else if (accuracy >= 80) rank = 'A';
  else if (accuracy >= 60) rank = 'B';

  rankEl.textContent = rank;

  if (rank === 'S') titleEl.textContent = '🎉 PERFECT PURIFICATION! 🎉';
  else if (rank === 'A') titleEl.textContent = '✨ WORLD SAVED! ✨';
  else if (rank === 'B') titleEl.textContent = '🧟 SURVIVED... 🧟';
  else titleEl.textContent = '💀 LOOP CONTINUES... 💀';

  statsEl.innerHTML = `
    <div>難易度: <strong>${DIFFICULTY_CONFIG[currentDifficulty].label}</strong></div>
    <div>最終スコア: <strong>${score}</strong></div>
    <div>正答率: <strong>${accuracy}%</strong> (${currentQuestions.length - wrongAnswers.length}/${currentQuestions.length})</div>
    <div>残りHP: <strong>${hp}/${maxHp}</strong></div>
  `;

  if (wrongAnswers.length > 0) {
    reviewSection.style.display = 'block';
    let reviewHtml = '<div style="font-weight:bold; color:var(--warning-orange); margin-bottom:8px;">📝 間違えた問題の復習</div>';
    wrongAnswers.forEach(w => {
      reviewHtml += `<div style="margin-bottom:6px; font-size:0.85rem; background:rgba(255,255,255,0.05); padding:6px; border-radius:4px;">
        📌 ${w.question.title}: ${w.question.question.substring(0, 30)}...
      </div>`;
    });
    reviewSection.innerHTML = reviewHtml;
  } else {
    reviewSection.style.display = 'none';
  }

  // あいことばの表示
  passwordSection.style.display = 'block';
  const dateStr = new Date().toISOString().slice(2,10).replace(/-/g,'');
  document.getElementById('password-text').textContent = `[LOD-${currentDifficulty.toUpperCase()}-${rank}-${score}-${dateStr}]`;
}

function copyPassword() {
  const text = document.getElementById('password-text').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-pw-btn');
    btn.textContent = '✅ コピー完了';
    setTimeout(() => { btn.textContent = '📋 コピー'; }, 2000);
  });
}

// 初期化時にタイトルBGMを開始準備
window.addEventListener('DOMContentLoaded', () => {
  playBgm('title');
});
