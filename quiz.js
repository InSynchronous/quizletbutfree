let currentQuizId = typeof QUIZZES !== "undefined" ? Object.keys(QUIZZES)[0] : "";
try {
  const saved = localStorage.getItem("quiz-selected-id");
  if (saved && typeof QUIZZES !== "undefined" && QUIZZES[saved]) {
    currentQuizId = saved;
  }
} catch (_) {}

function getCurrentQuiz() {
  if (typeof QUIZZES !== "undefined" && QUIZZES[currentQuizId]) {
    return QUIZZES[currentQuizId];
  }
  return {
    id: currentQuizId,
    title: "Quiz",
    type: "notebooklm",
    questions: []
  };
}

let sessionItems = [];
let lastSessionItems = [];
let sessionMeta = { title: "Quiz", quizIds: [], bestKey: null, duel: false };
let selectedQuizIds = new Set();
let order = [];
let index = 0;
let score = 0;
let missed = [];
let currentOptions = [];
let mode = "forward"; // "forward" = term -> definition, "reverse" = definition -> term
let streak = 0;
let maxStreak = 0;
let selectedIndices = new Set();
let autoTimer = null;

// --- flashcards ---
let cardModeActive = false;
let cardDeckId = "";
let cardOrder = [];
let cardPos = 0;
let cardFlipped = false;
let knownCards = new Set();
const QUIZ_TIP_TEXT = "Try to answer before reading the choices. Check the explanation after each answer.";
const CARD_TIP_TEXT = "Say the definition before you flip. Mark the cards you miss as still learning.";

// --- coins ---
let coins = 0;
let coinsEarnedRun = 0;
try {
  const saved = Number(localStorage.getItem("odyssey-coins"));
  coins = Number.isFinite(saved) && saved >= 0 ? Math.floor(saved) : 50;
  if (localStorage.getItem("odyssey-coins") === null) coins = 50; // starter bankroll
} catch (_) {
  coins = 50;
}

const quizSelectEl = document.getElementById("quiz-select");
const quizTitleEl = document.getElementById("quiz-title");
const promptMetaEl = document.getElementById("prompt-meta");
const questionBadgeEl = document.getElementById("question-badge");
const hintBtnEl = document.getElementById("hint-btn");
const hintBoxEl = document.getElementById("hint-box");
const termEl = document.getElementById("term");
const optionsEl = document.getElementById("options");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");
const barEl = document.getElementById("bar");
const feedbackEl = document.getElementById("feedback");
const submitBtn = document.getElementById("submit");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const finalEl = document.getElementById("final");
const gradeEl = document.getElementById("grade");
const bestEl = document.getElementById("best");
const resultRingEl = document.getElementById("result-ring");
const resultPercentEl = document.getElementById("result-percent");
const resultMasteryDetailEl = document.getElementById("result-mastery-detail");
const resultBestEl = document.getElementById("result-best");
const resultBestDetailEl = document.getElementById("result-best-detail");
const resultLastEl = document.getElementById("result-last");
const resultLastDetailEl = document.getElementById("result-last-detail");
const missedEl = document.getElementById("missed");
const restartBtn = document.getElementById("restart");
const retryMissedBtn = document.getElementById("retry-missed");
const modesEl = document.getElementById("modes");
const modeForwardBtn = document.getElementById("mode-forward");
const modeReverseBtn = document.getElementById("mode-reverse");
const motionToggle = document.getElementById("motion-toggle");
const soundToggle = document.getElementById("sound-toggle");
const themeSelect = document.getElementById("theme-select");
const coinsEl = document.getElementById("coins");
const shopEl = document.getElementById("shop");
const shopOpenBtn = document.getElementById("shop-open");
const shopCloseBtn = document.getElementById("shop-close");
const shopCoinsEl = document.getElementById("shop-coins");
const finalsModalEl = document.getElementById("finals-modal");
const finalsCardEl = document.getElementById("finals-card");
const finalsReopenBtn = document.getElementById("finals-reopen");
const homeViewEl = document.getElementById("home-view");
const studyViewEl = document.getElementById("study-view");
const quizGridEl = document.getElementById("quiz-grid");
const quizSearchEl = document.getElementById("quiz-search");
const quizFiltersEl = document.getElementById("quiz-filters");
const libraryEmptyEl = document.getElementById("library-empty");
const libraryCountEl = document.getElementById("library-count");
const sessionStreakEl = document.getElementById("session-streak");
const toastEl = document.getElementById("toast");
const countdownEl = document.getElementById("study-countdown");
const countdownTitleEl = document.getElementById("countdown-title");
const countdownDeadlineEl = document.getElementById("countdown-deadline");
const countdownDaysEl = document.getElementById("countdown-days");
const countdownHoursEl = document.getElementById("countdown-hours");
const countdownMinutesEl = document.getElementById("countdown-minutes");
const countdownSecondsEl = document.getElementById("countdown-seconds");
const quizPickerRowEl = document.getElementById("quiz-picker-row");
const selectionBarEl = document.getElementById("selection-bar");
const selectionCountEl = document.getElementById("selection-count");
const selectionQuestionsEl = document.getElementById("selection-questions");
const duelBarEl = document.getElementById("duel-bar");
const duelResultEl = document.getElementById("duel-result");
const gameBreakEl = document.getElementById("game-break");
const breakRoundEl = document.getElementById("break-round");
const breakMessageEl = document.getElementById("break-message");
const breakNextBtn = document.getElementById("break-next");
const breakTimerEl = document.getElementById("break-timer");
const breakBoardEl = document.getElementById("break-board");
const breakCopyEl = document.getElementById("break-copy");
const breakTurnLabelEl = document.getElementById("break-turn-label");
const breakCells = breakBoardEl ? [...breakBoardEl.querySelectorAll(".ttt-cell")] : [];
const flashcardsSectionEl = document.getElementById("flashcards");
const flashcardEl = document.getElementById("flashcard");
const flashcardTermEl = document.getElementById("flashcard-term");
const flashcardDefinitionEl = document.getElementById("flashcard-definition");
const flashcardBackTermEl = document.getElementById("flashcard-back-term");
const flashcardCountEl = document.getElementById("flashcard-count");
const flashcardKnownBadgeEl = document.getElementById("flashcard-known-badge");
const flashcardLiveEl = document.getElementById("flashcard-live");
const flashcardPrevBtn = document.getElementById("flashcard-prev");
const flashcardNextBtn = document.getElementById("flashcard-next");
const flashcardFlipBtn = document.getElementById("flashcard-flip");
const flashcardAgainBtn = document.getElementById("flashcard-again");
const flashcardKnownBtn = document.getElementById("flashcard-known");
const flashcardShuffleBtn = document.getElementById("flashcard-shuffle");
const flashcardResetBtn = document.getElementById("flashcard-reset");
const flashcardKnownLabelEl = document.getElementById("flashcard-known-label");
const flashcardKnownBarEl = document.getElementById("flashcard-known-bar");
const flashcardNoteEl = document.getElementById("flashcard-note");
const modeCardsBtn = document.getElementById("mode-cards");
const quizShortcutsEl = document.getElementById("quiz-shortcuts");
const flashcardShortcutsEl = document.getElementById("flashcard-shortcuts");
const studyTipTextEl = document.getElementById("study-tip-text");
const sessionScoreLabelEl = document.getElementById("session-score-label");
const sessionKickerEl = document.getElementById("session-kicker");

let activeFilter = "all";
let toastTimer = null;
let breakActive = false;
let breakRound = 0;
let breakTimerId = null;
let tttBoard = Array(9).fill("");
let tttPlaying = false;
let tttDeadline = 0;
let duelRoundStartedAt = 0;
let duelBreakMode = false;
let duelBreakRole = null;
let duelBreakMyMark = "X";
let duelBreakTurn = "X";
let duelBreakFinished = false;
let duelBreakDoneTimer = null;

let buttonMode = "submit"; // "submit" | "next"
let graded = false;

function resetActionButton(label = "Check answer", next = false) {
  buttonMode = next ? "next" : "submit";
  submitBtn.textContent = label;
  submitBtn.classList.toggle("is-next", next);
}

function shakeRails() {
  document.body.classList.remove("shake-rails");
  void document.body.offsetWidth;
  document.body.classList.add("shake-rails");
}

function setToggleState(button, on, title) {
  if (!button) return;
  button.setAttribute("aria-pressed", String(on));
  if (title) {
    button.title = title;
  }
  const label = button.querySelector(".toggle-state");
  if (label) label.textContent = on ? "On" : "Off";
}

function applyMotion(off) {
  document.body.classList.toggle("no-motion", off);
  setToggleState(motionToggle, !off, off ? "Turn animation on" : "Turn animation off");
  try {
    localStorage.setItem("odyssey-motion", off ? "off" : "on");
  } catch (_) {}
}

function initMotion() {
  let off = false;
  try {
    off = localStorage.getItem("odyssey-motion") === "off";
  } catch (_) {}
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) off = true;
  applyMotion(off);
  if (motionToggle) motionToggle.addEventListener("click", () => applyMotion(!document.body.classList.contains("no-motion")));
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setMode(newMode) {
  if (newMode === "cards") {
    if (cardModeActive) return;
    const quiz = QUIZZES[currentQuizId];
    if (quiz && quiz.type === "flashcards") enterFlashcards(quiz.id);
    return;
  }
  if (cardModeActive) {
    mode = newMode;
    syncModeButtons();
    startQuiz(cardDeckId || currentQuizId);
    return;
  }
  if (mode === newMode) return;
  mode = newMode;
  syncModeButtons();
  start();
}

function syncModeButtons() {
  const states = [
    [modeCardsBtn, cardModeActive],
    [modeForwardBtn, !cardModeActive && mode === "forward"],
    [modeReverseBtn, !cardModeActive && mode === "reverse"]
  ];
  states.forEach(([button, active]) => {
    if (!button) return;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const Sound = (() => {
  let ctx = null;
  let master = null;
  let reverb = null;
  let noiseBuffer = null;
  let enabled = true;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      ctx = new AudioContextClass();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -20;
      compressor.knee.value = 24;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.24;
      master = ctx.createGain();
      master.gain.value = 0.3;
      master.connect(compressor).connect(ctx.destination);

      const length = Math.floor(ctx.sampleRate * 1.3);
      const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
      for (let channel = 0; channel < 2; channel++) {
        const data = impulse.getChannelData(channel);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
        }
      }
      reverb = ctx.createConvolver();
      reverb.buffer = impulse;
      const wet = ctx.createGain();
      wet.gain.value = 0.17;
      reverb.connect(wet).connect(master);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function note(freq, start = 0, duration = 0.2, options = {}) {
    const audio = ensure();
    if (!audio) return;
    const when = audio.currentTime + start;
    const oscillator = audio.createOscillator();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    const peak = options.gain ?? 0.12;
    oscillator.type = options.type || "triangle";
    oscillator.frequency.setValueAtTime(freq, when);
    if (options.glide) oscillator.frequency.exponentialRampToValueAtTime(options.glide, when + duration * 0.9);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(options.cutoff || 2600, when);
    filter.Q.value = 0.7;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(peak, when + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    oscillator.connect(filter).connect(gain).connect(master);
    if (reverb && options.wet !== 0) {
      const send = audio.createGain();
      send.gain.value = options.wet ?? 0.16;
      gain.connect(send).connect(reverb);
    }
    oscillator.start(when);
    oscillator.stop(when + duration + 0.05);
  }

  function noise(start = 0, duration = 0.14, options = {}) {
    const audio = ensure();
    if (!audio) return;
    if (!noiseBuffer) {
      noiseBuffer = audio.createBuffer(1, Math.floor(audio.sampleRate * 0.5), audio.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const when = audio.currentTime + start;
    const source = audio.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(options.cutoff || 900, when);
    const gain = audio.createGain();
    gain.gain.setValueAtTime(options.gain ?? 0.035, when);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    source.connect(filter).connect(gain).connect(master);
    source.start(when);
    source.stop(when + duration + 0.02);
  }

  function correct(level = 1) {
    const patterns = [
      [659.25, 987.77],
      [783.99, 1174.66],
      [880, 1318.51],
      [1046.5, 1567.98]
    ];
    const notes = patterns[Math.min(Math.max(level, 1), patterns.length) - 1];
    note(notes[0], 0, 0.2, { gain: 0.1, wet: 0.24, cutoff: 3000 });
    note(notes[1], 0.075, 0.3, { gain: 0.085, wet: 0.3, cutoff: 3400 });
    if (level >= 3) note(notes[1] * 1.5, 0.16, 0.35, { gain: 0.05, wet: 0.34, cutoff: 3600 });
  }

  function wrong() {
    note(146.83, 0, 0.2, { type: "sine", glide: 92.5, gain: 0.09, cutoff: 780, wet: 0.1 });
    noise(0.015, 0.13, { gain: 0.028, cutoff: 600 });
  }

  function select() {
    note(987.77, 0, 0.035, { type: "sine", gain: 0.025, wet: 0.02, cutoff: 3200 });
  }

  function place(mark) {
    note(mark === "X" ? 540 : 380, 0, 0.07, { type: "triangle", gain: 0.06, cutoff: 1500, wet: 0.08 });
  }

  function win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      note(freq, index * 0.085, index === 3 ? 0.55 : 0.24, { gain: index === 3 ? 0.1 : 0.08, wet: 0.28, cutoff: 3200 });
    });
  }

  function lose() {
    note(329.63, 0, 0.22, { gain: 0.07, wet: 0.12, cutoff: 1200 });
    note(246.94, 0.16, 0.42, { gain: 0.065, wet: 0.18, cutoff: 1100 });
  }

  function draw() {
    note(440, 0, 0.16, { gain: 0.055, wet: 0.12 });
    note(466.16, 0.1, 0.24, { gain: 0.05, wet: 0.15 });
  }

  function goal() {
    [392, 523.25, 659.25, 783.99].forEach((freq, index) => {
      note(freq, index * 0.09, index === 3 ? 0.6 : 0.28, { gain: 0.095, wet: 0.32, cutoff: 3400 });
    });
  }

  function notify() {
    note(783.99, 0, 0.16, { gain: 0.07, wet: 0.2, cutoff: 3000 });
    note(1046.5, 0.11, 0.28, { gain: 0.065, wet: 0.26, cutoff: 3400 });
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    if (master && ctx) {
      master.gain.setTargetAtTime(enabled ? 0.3 : 0, ctx.currentTime, 0.02);
      if (enabled && ctx.state === "suspended") ctx.resume().catch(() => {});
    }
  }

  function unlock() {
    ensure();
  }

  return { correct, wrong, select, place, win, lose, draw, goal, notify, setEnabled, unlock };
})();

window.QuizzySound = Sound;

function correctSound() {
  const level = streak >= 4 ? 4 : streak >= 3 ? 3 : streak >= 2 ? 2 : 1;
  Sound.correct(level);
}

function wrongSound() {
  Sound.wrong();
}

function applySound(on) {
  Sound.setEnabled(on);
  soundToggle?.classList.toggle("sound-off", !on);
  setToggleState(soundToggle, on, on ? "Mute sound effects" : "Enable sound effects");
  try {
    localStorage.setItem("quizzy-sound", on ? "on" : "off");
  } catch (_) {}
}

function initSound() {
  let on = true;
  try {
    on = localStorage.getItem("quizzy-sound") !== "off";
  } catch (_) {}
  applySound(on);
  soundToggle?.addEventListener("click", () => applySound(soundToggle.classList.contains("sound-off")));
  const unlock = () => Sound.unlock();
  document.addEventListener("pointerdown", unlock, { once: true, capture: true });
  document.addEventListener("keydown", unlock, { once: true, capture: true });
}

/* ----- Theme selection ----- */

const THEMES = [
  { id: "light", name: "Light", swatch: ["#f5f7f5", "#1a7a4f", "#16201a"] },
  { id: "dark", name: "Dark", swatch: ["#0f1512", "#7ad3a2", "#edf3ee"] }
];
const THEME_KEY = "quizzy-theme";

function currentThemeId() {
  const applied = document.documentElement.dataset.theme || "light";
  return THEMES.some((theme) => theme.id === applied) ? applied : "light";
}

function applyTheme(id, persist = true) {
  const theme = THEMES.find((item) => item.id === id) || THEMES[0];
  document.documentElement.dataset.theme = theme.id;
  document.documentElement.style.colorScheme = theme.id === "dark" ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.swatch[0]);
  if (themeSelect) {
    if (themeSelect.value !== theme.id) themeSelect.value = theme.id;
    themeSelect.title = `Theme: ${theme.name}`;
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme.id);
    } catch (_) {}
  }
}

function initTheme() {
  if (themeSelect) {
    themeSelect.replaceChildren();
    THEMES.forEach((theme) => {
      const option = document.createElement("option");
      option.value = theme.id;
      option.textContent = theme.name;
      themeSelect.appendChild(option);
    });
    themeSelect.addEventListener("change", () => applyTheme(themeSelect.value));
  }
  applyTheme(currentThemeId(), false);
}

function initSettings() {
  const openButton = document.getElementById("settings-open");
  const panel = document.getElementById("settings-panel");
  if (!openButton || !panel) return;
  const setOpen = (open) => {
    panel.hidden = !open;
    openButton.setAttribute("aria-expanded", String(open));
    if (open) themeSelect?.focus();
  };
  openButton.addEventListener("click", () => setOpen(panel.hidden));
  document.addEventListener("click", (event) => {
    if (panel.hidden) return;
    if (event.target.closest(".settings-wrap")) return;
    setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || panel.hidden) return;
    setOpen(false);
    openButton.focus();
  });
}

function updateStatus() {
  const streakBit = streak >= 2 ? ` · ${streak} in a row` : "";
  statusEl.textContent = `${Math.min(index + 1, order.length)} / ${order.length} · Score ${score}${streakBit}`;  statusEl.classList.remove("bump");
  void statusEl.offsetWidth;
  statusEl.classList.add("bump");
  const completedPct = order.length ? ((index + (graded ? 1 : 0)) / order.length) * 100 : 0;
  barEl.style.width = `${completedPct}%`;
  if (progressEl) progressEl.setAttribute("aria-valuenow", String(Math.round(completedPct)));
  if (sessionStreakEl) {
    sessionStreakEl.hidden = streak < 2;
    sessionStreakEl.textContent = `${streak} correct in a row`;
  }
}

function saveCoins() {
  try {
    localStorage.setItem("odyssey-coins", String(coins));
  } catch (_) {}
}

function updateCoinsUI() {
  if (coinsEl) {
    coinsEl.textContent = `${coins} coins`;
    coinsEl.classList.remove("bump");
    void coinsEl.offsetWidth;
    coinsEl.classList.add("bump");
  }
  if (shopCoinsEl) shopCoinsEl.textContent = `${coins} coins`;
  if (typeof refreshBJ === "function") refreshBJ();
  if (typeof refreshRO === "function") refreshRO();
}

function addCoins(n) {
  coins += n;
  coinsEarnedRun += n;
  saveCoins();
  updateCoinsUI();
}

function coinReward() {
  // base 10, streak bonuses: x3+ => 15, x5+ => 20
  if (streak >= 5) return 20;
  if (streak >= 3) return 15;
  return 10;
}

// --- daily goals, streaks, and library ---
const ACTIVITY_KEY = "quizzy-activity-v1";

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDateKey(key, amount) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  date.setDate(date.getDate() + amount);
  return localDateKey(date);
}

function daysBetween(fromKey, toKey) {
  if (!fromKey) return Infinity;
  const from = new Date(`${fromKey}T12:00:00`);
  const to = new Date(`${toKey}T12:00:00`);
  return Math.round((to - from) / 86400000);
}

function loadActivity() {
  const fallback = { goal: 10, days: {}, totalAnswered: 0, streak: 0, bestStreak: 0, lastGoalDate: null };
  try {
    const parsed = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return fallback;
    return {
      goal: [5, 10, 20].includes(Number(parsed.goal)) ? Number(parsed.goal) : 10,
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
      totalAnswered: Math.max(0, Number(parsed.totalAnswered) || 0),
      streak: Math.max(0, Number(parsed.streak) || 0),
      bestStreak: Math.max(0, Number(parsed.bestStreak) || 0),
      lastGoalDate: typeof parsed.lastGoalDate === "string" ? parsed.lastGoalDate : null
    };
  } catch (_) {
    return fallback;
  }
}

let activity = loadActivity();

function saveActivity() {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
  } catch (_) {}
}

function getDayActivity(key = localDateKey()) {
  const day = activity.days[key];
  return {
    answered: Math.max(0, Number(day?.answered) || 0),
    correct: Math.max(0, Number(day?.correct) || 0)
  };
}

function getVisibleStreak() {
  const gap = daysBetween(activity.lastGoalDate, localDateKey());
  return gap <= 1 ? activity.streak : 0;
}

function showToast(message) {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 4500);
}

function completeDailyGoal(celebrate = true) {
  const today = localDateKey();
  if (activity.lastGoalDate === today) return;
  activity.streak = activity.lastGoalDate === shiftDateKey(today, -1) ? activity.streak + 1 : 1;
  activity.bestStreak = Math.max(activity.bestStreak, activity.streak);
  activity.lastGoalDate = today;
  if (celebrate) {
    showToast(`Daily goal complete. Current streak: ${activity.streak} ${activity.streak === 1 ? "day" : "days"}.`);
    Sound.goal();
    launchConfetti(45);
  }
}

function updateDailyUI() {
  const today = getDayActivity();
  const goal = activity.goal;
  const count = today.answered;
  const remaining = Math.max(0, goal - count);
  const pct = Math.min(100, Math.round((count / goal) * 100));
  const complete = remaining === 0;
  const visibleStreak = getVisibleStreak();
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("streak-count", String(visibleStreak));
  setText("daily-progress-count", String(Math.min(count, goal)));
  setText("daily-progress-goal", String(goal));
  setText("daily-goal-heading", complete ? "Daily goal complete" : count ? "In progress" : "Not started");
  setText(
    "daily-goal-text",
    complete
      ? `You have answered ${count} ${count === 1 ? "question" : "questions"} today.`
      : `${remaining} ${remaining === 1 ? "answer" : "answers"} left to reach today’s goal.`
  );
  setText("home-streak", `${visibleStreak} ${visibleStreak === 1 ? "day" : "days"}`);
  setText("home-today", `${count} ${count === 1 ? "answer" : "answers"}`);
  setText("study-goal-text", complete ? `${count} answers · goal met` : `${count} of ${goal} answers`);
  setText(
    "study-goal-detail",
    complete ? "You can start another round or stop here." : `${remaining} ${remaining === 1 ? "answer" : "answers"} left today.`
  );
  setText(
    "streak-note",
    complete
      ? `${visibleStreak}-day streak · best ${activity.bestStreak} ${activity.bestStreak === 1 ? "day" : "days"}`
      : visibleStreak
        ? `Finish today’s goal to keep a ${visibleStreak}-day streak.`
        : "Finish the daily goal to start a streak."
  );

  const completedQuizzes = Object.keys(QUIZZES).filter(hasQuizResult).length;
  setText("home-completed", `${completedQuizzes} ${completedQuizzes === 1 ? "set" : "sets"}`);

  const ring = document.getElementById("daily-progress-ring");
  if (ring) {
    ring.style.setProperty("--progress", `${pct * 3.6}deg`);
    ring.setAttribute("aria-label", complete ? `Daily goal complete with ${count} answers` : `${count} of ${goal} daily answers complete`);
  }
  const dailyBar = document.getElementById("daily-goal-bar");
  const studyBar = document.getElementById("study-goal-bar");
  if (dailyBar) dailyBar.style.width = `${pct}%`;
  if (studyBar) studyBar.style.width = `${pct}%`;
  const dailyTrack = dailyBar?.parentElement;
  if (dailyTrack) {
    dailyTrack.setAttribute("aria-valuenow", String(Math.min(count, goal)));
    dailyTrack.setAttribute("aria-valuemax", String(goal));
    dailyTrack.setAttribute("aria-label", complete ? "Daily goal complete" : `${count} of ${goal} daily answers`);
  }
  const goalSelect = document.getElementById("daily-goal-select");
  if (goalSelect) goalSelect.value = String(goal);
}

function recordDailyAnswer(isCorrect) {
  const key = localDateKey();
  const day = getDayActivity(key);
  const wasComplete = day.answered >= activity.goal;
  day.answered += 1;
  if (isCorrect) day.correct += 1;
  activity.days[key] = day;
  activity.totalAnswered += 1;
  if (!wasComplete && day.answered >= activity.goal) completeDailyGoal();
  saveActivity();
  updateDailyUI();
}

function getQuizItemCount(quiz, seen = new Set()) {
  if (!quiz || seen.has(quiz.id)) return 0;
  if (Array.isArray(quiz.composeFrom)) {
    const nextSeen = new Set(seen).add(quiz.id);
    return quiz.composeFrom.reduce((total, id) => total + getQuizItemCount(QUIZZES[id], nextSeen), 0);
  }
  return quiz.type === "flashcards"
    ? (quiz.cards || (typeof CARDS !== "undefined" ? CARDS : [])).length
    : (quiz.questions || []).length;
}

function getQuizGroup(quiz) {
  if (quiz.id === "odyssey" || quiz.id.startsWith("odyssey-")) return "The Odyssey";
  if (quiz.title.includes("—")) return quiz.title.split("—")[0].trim();
  return quiz.title;
}

function getQuizDisplayTitle(quiz) {
  if (quiz.type === "flashcards") {
    return quiz.title.includes("—")
      ? quiz.title.replace(/^.*?—\s*/, "")
      : quiz.title.replace(/^Odyssey\s*/, "Vocabulary ");
  }
  return quiz.title.replace(/^.*?—\s*/, "");
}

function getSortedQuizzes() {
  const insertionOrder = new Map(Object.keys(QUIZZES).map((id, index) => [id, index]));
  const rank = (id) => {
    if (id === "christmas-carol-vocab") return 0;
    if (id === "christmas-carol-vocab-blanks") return 1;
    if (id === "christmas-carol-all") return 2;
    if (id.startsWith("christmas-carol-")) return 3;
    return 4;
  };
  return Object.values(QUIZZES).sort((a, b) => {
    const rankDiff = rank(a.id) - rank(b.id);
    return rankDiff || insertionOrder.get(a.id) - insertionOrder.get(b.id);
  });
}

function getBestScore(id) {
  try {
    return Math.max(0, Number(localStorage.getItem(`quiz-best-${id}`)) || 0);
  } catch (_) {
    return 0;
  }
}

function hasQuizResult(id) {
  try {
    return localStorage.getItem(`quiz-best-pct-${id}`) !== null || localStorage.getItem(`quiz-best-${id}`) !== null;
  } catch (_) {
    return false;
  }
}

function getBestPercent(id, count) {
  try {
    const saved = localStorage.getItem(`quiz-best-pct-${id}`);
    if (saved !== null && Number.isFinite(Number(saved))) return Math.max(0, Math.min(100, Number(saved)));
  } catch (_) {}
  const best = getBestScore(id);
  return count ? Math.round((best / count) * 100) : 0;
}

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function createQuizRow(quiz) {
  const count = getQuizItemCount(quiz);
  const isCardDeck = quiz.type === "flashcards";
  const knownCount = isCardDeck ? loadKnownCards(quiz.id).size : 0;
  const knownPct = isCardDeck && count ? Math.round((knownCount / count) * 100) : 0;
  const started = hasQuizResult(quiz.id);
  const bestPct = getBestPercent(quiz.id, count);
  const minutes = Math.max(1, Math.ceil((count * (isCardDeck ? 12 : 25)) / 60));
  const isSelected = selectedQuizIds.has(quiz.id);
  const isBundle = Boolean(QUIZ_BUNDLES[quiz.id]);

  const row = makeEl("article", `set-row${isSelected ? " is-selected" : ""}`);
  row.dataset.quizId = quiz.id;

  const pick = makeEl("label", "set-check");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isSelected;
  checkbox.setAttribute("aria-label", `Add ${quiz.title} to the current set`);
  checkbox.addEventListener("change", () => toggleQuizSelection(quiz.id));
  pick.append(checkbox);

  const main = makeEl("div", "set-main");
  const titleLine = makeEl("div", "set-title-line");
  titleLine.append(makeEl("h3", "set-title", getQuizDisplayTitle(quiz)));
  titleLine.append(makeEl("span", `set-tag${isBundle ? " tag-bundle" : ""}`, isBundle ? "Bundle" : isCardDeck ? "Cards" : "Quiz"));
  main.append(titleLine);
  const metaBits = [`${count} ${isCardDeck ? "cards" : "questions"}`, `~${minutes} min`];
  if (isCardDeck) metaBits.push(`${knownCount} of ${count} known`);
  else if (started) metaBits.push(`best ${bestPct}%`);
  main.append(makeEl("p", "set-meta", metaBits.join(" · ")));

  const actionText = isCardDeck ? (knownCount ? "Review" : "Study") : started ? "Again" : "Start";
  const actionName = isCardDeck
    ? (knownCount ? "Review cards" : "Study cards")
    : started ? "Practice again" : "Start";
  const startButton = makeEl("button", "button set-start", actionText);
  startButton.type = "button";
  startButton.setAttribute("aria-label", `${actionName}: ${quiz.title}`);
  startButton.addEventListener("click", () => navigateToQuiz(quiz.id));

  row.addEventListener("click", (event) => {
    if (event.target.closest("button, a, input, label")) return;
    navigateToQuiz(quiz.id);
  });

  row.append(pick, main, startButton);
  return row;
}

function renderQuizLibrary() {
  if (!quizGridEl) return;
  const query = (quizSearchEl?.value || "").trim().toLowerCase();
  const quizzes = getSortedQuizzes();
  const filtered = quizzes.filter((quiz) => {
    const group = getQuizGroup(quiz);
    const matchesFilter = activeFilter === "all" || group === activeFilter;
    const haystack = `${quiz.title} ${group} ${quiz.type}`.toLowerCase();
    return matchesFilter && (!query || haystack.includes(query));
  });

  const groups = new Map();
  filtered.forEach((quiz) => {
    const group = getQuizGroup(quiz);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(quiz);
  });

  const sections = [];
  let groupIndex = 0;
  groups.forEach((items, name) => {
    groupIndex += 1;
    const section = makeEl("section", "set-group");
    section.dataset.book = name;
    const head = makeEl("div", "set-group-head");
    head.id = `set-group-${groupIndex}`;
    head.append(makeEl("h3", "set-group-title", name));
    head.append(makeEl("span", "set-group-meta", `${items.length} ${items.length === 1 ? "set" : "sets"}`));
    section.setAttribute("aria-labelledby", head.id);
    section.append(head, ...items.map(createQuizRow));
    sections.push(section);
  });

  const grammar = window.QuizzyGrammar;
  const grammarSets = grammar ? grammar.filterSets(activeFilter, query) : [];
  const grammarSection = grammarSets.length ? grammar.createGroup(grammarSets) : null;
  const allSections = grammarSection ? [grammarSection, ...sections] : sections;
  const filteredCount = filtered.length + grammarSets.length;
  const totalCount = quizzes.length + (grammar?.sets?.length || 0);

  quizGridEl.replaceChildren(...allSections);
  if (libraryEmptyEl) libraryEmptyEl.hidden = filteredCount > 0;
  if (libraryCountEl) libraryCountEl.textContent = `${filteredCount} of ${totalCount} sets`;
  syncSelectionUI();
}

function populateQuizSelect() {
  if (!quizSelectEl) return;
  const groups = new Map();
  getSortedQuizzes().forEach((quiz) => {
    const groupName = getQuizGroup(quiz);
    if (!groups.has(groupName)) groups.set(groupName, []);
    groups.get(groupName).push(quiz);
  });
  const groupEls = [...groups.entries()].map(([name, quizzes]) => {
    const group = document.createElement("optgroup");
    group.label = name;
    quizzes.forEach((quiz) => {
      const option = document.createElement("option");
      option.value = quiz.id;
      option.textContent = quiz.title;
      group.appendChild(option);
    });
    return group;
  });
  quizSelectEl.replaceChildren(...groupEls);
  quizSelectEl.value = currentQuizId;
}

function navigateToQuiz(id) {
  if (!QUIZZES[id]) return;
  const target = `#quiz/${encodeURIComponent(id)}`;
  if (window.location.hash === target) activateQuiz(id);
  else window.location.hash = target;
}

function activateQuiz(id) {
  if (!QUIZZES[id]) return;
  if (homeViewEl) homeViewEl.hidden = true;
  if (studyViewEl) studyViewEl.hidden = false;
  if (QUIZZES[id].type === "flashcards") enterFlashcards(id);
  else startQuiz(id);
  updateDailyUI();
  if (QUIZZES[id].type !== "flashcards") {
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
    termEl.focus({ preventScroll: true });
  }
}

function showHome() {
  clearAuto();
  cardModeActive = false;
  window.QuizzyGrammar?.hide();
  if (studyViewEl) studyViewEl.hidden = true;
  if (homeViewEl) homeViewEl.hidden = false;
  document.title = "quizzy · study sets";
  renderQuizLibrary();
  syncSelectionUI();
  updateDailyUI();
}

function goHome() {
  window.QuizzyOnline?.leaveDuel();
  if (window.location.hash.startsWith("#quiz/") || window.location.hash.startsWith("#set/") || window.location.hash.startsWith("#grammar")) window.location.hash = "";
  else showHome();
}

function startCombinedFromHash(ids) {
  buildSessionFromIds(ids);
}

function routeFromHash() {
  const grammarMatch = window.location.hash.match(/^#grammar\/(.+)$/);
  const singleMatch = window.location.hash.match(/^#quiz\/(.+)$/);
  const setMatch = window.location.hash.match(/^#set\/(.+)$/);
  if (grammarMatch) {
    let id = "";
    try {
      id = decodeURIComponent(grammarMatch[1]);
    } catch (_) {}
    if (window.QuizzyGrammar?.open(id)) return;
    window.location.hash = "";
    showHome();
    return;
  }
  if (singleMatch) {
    let id = "";
    try {
      id = decodeURIComponent(singleMatch[1]);
    } catch (_) {}
    if (QUIZZES[id]) activateQuiz(id);
    else goHome();
    return;
  }
  if (setMatch) {
    let ids = [];
    try {
      ids = setMatch[1].split(",").map(decodeURIComponent).filter((id) => QUIZZES[id]);
    } catch (_) {}
    if (ids.length) startCombinedFromHash(ids);
    else goHome();
    return;
  }
  showHome();
}

const QUIZ_BUNDLES = {
  "manzanar-all": ["manzanar-1-5", "manzanar-6-10", "manzanar-11-15", "manzanar-16-20", "manzanar-21-22"],
  "christmas-carol-all": ["christmas-carol-1", "christmas-carol-2", "christmas-carol-3", "christmas-carol-4", "christmas-carol-5"]
};
const SELECTION_KEY = "quizzy-selected-quizzes-v1";

function loadSelection() {
  try {
    const ids = JSON.parse(localStorage.getItem(SELECTION_KEY) || "[]");
    if (Array.isArray(ids)) selectedQuizIds = new Set(ids.filter((id) => QUIZZES[id]));
  } catch (_) {
    selectedQuizIds = new Set();
  }
}

function saveSelection() {
  try {
    localStorage.setItem(SELECTION_KEY, JSON.stringify([...selectedQuizIds]));
  } catch (_) {}
}

function getSessionQuizIds() {
  const ids = [...selectedQuizIds];
  let result = ids.filter((id) => QUIZZES[id]);
  for (const [bundleId, children] of Object.entries(QUIZ_BUNDLES)) {
    if (selectedQuizIds.has(bundleId)) result = result.filter((id) => id === bundleId || !children.includes(id));
  }
  return result;
}

function getSelectionItemCount() {
  return getSessionQuizIds().reduce((sum, id) => sum + getQuizItemCount(QUIZZES[id]), 0);
}

function itemsLabel(count, ids) {
  const hasCards = ids.some((id) => QUIZZES[id]?.type === "flashcards");
  const hasQuestions = ids.some((id) => QUIZZES[id] && QUIZZES[id].type !== "flashcards");
  const noun = hasCards && hasQuestions ? "items" : hasCards ? "cards" : "questions";
  return `${count} ${count === 1 ? noun.slice(0, -1) : noun}`;
}

function toggleQuizSelection(id) {
  if (!QUIZZES[id]) return;
  const children = QUIZ_BUNDLES[id] || [];
  const isRemoving = selectedQuizIds.has(id);
  if (isRemoving) {
    selectedQuizIds.delete(id);
    children.forEach((childId) => selectedQuizIds.delete(childId));
  } else {
    selectedQuizIds.add(id);
    children.forEach((childId) => selectedQuizIds.add(childId));
  }

  for (const [bundleId, bundleChildren] of Object.entries(QUIZ_BUNDLES)) {
    if (bundleId === id) continue;
    if (bundleChildren.includes(id)) {
      if (isRemoving || !bundleChildren.every((childId) => selectedQuizIds.has(childId))) {
        selectedQuizIds.delete(bundleId);
      } else {
        selectedQuizIds.add(bundleId);
      }
    }
  }
  saveSelection();
  syncSelectionUI();
}

function syncSelectionUI() {
  quizGridEl?.querySelectorAll(".set-row").forEach((row) => {
    const active = selectedQuizIds.has(row.dataset.quizId);
    row.classList.toggle("is-selected", active);
    const checkbox = row.querySelector(".set-check input");
    if (checkbox) checkbox.checked = active;
  });
  const ids = getSessionQuizIds();
  const itemCount = getSelectionItemCount();
  if (selectionBarEl) selectionBarEl.hidden = selectedQuizIds.size === 0;
  if (selectionCountEl) {
    selectionCountEl.textContent = selectedQuizIds.size > ids.length
      ? `${selectedQuizIds.size} selected`
      : `${ids.length} ${ids.length === 1 ? "set" : "sets"}`;
  }
  if (selectionQuestionsEl) selectionQuestionsEl.textContent = itemsLabel(itemCount, ids);
  const startBtn = document.getElementById("start-selected");
  if (startBtn) startBtn.disabled = ids.length === 0;
}

function buildSessionFromIds(ids) {
  const validIds = ids.filter((id) => QUIZZES[id]);
  const items = validIds.flatMap((id) => itemsForQuiz(id));
  if (!items.length) return;
  const title = validIds.length === 1
    ? QUIZZES[validIds[0]].title
    : `${validIds.length} sets · ${itemsLabel(items.length, validIds)}`;
  if (homeViewEl) homeViewEl.hidden = true;
  if (studyViewEl) studyViewEl.hidden = false;
  beginSession(items, {
    title,
    quizIds: validIds,
    bestKey: validIds.length === 1 ? validIds[0] : null,
    duel: false
  });
  if (validIds.length === 1) currentQuizId = validIds[0];
  updateDailyUI();
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  termEl.focus({ preventScroll: true });
}

function startSelectedSession() {
  const ids = getSessionQuizIds();
  if (!ids.length) return;
  if (ids.length === 1) {
    navigateToQuiz(ids[0]);
    return;
  }
  const target = `#set/${ids.map(encodeURIComponent).join(",")}`;
  if (window.location.hash === target) startCombinedFromHash(ids);
  else window.location.hash = target;
}

function instantPlay() {
  const selected = getSessionQuizIds();
  if (selected.length) {
    startSelectedSession();
    return;
  }
  const candidates = Object.keys(QUIZZES).filter((id) => !QUIZ_BUNDLES[id] && QUIZZES[id].type !== "flashcards");
  if (!candidates.length) return;
  const unseen = candidates.filter((id) => !hasQuizResult(id));
  navigateToQuiz(pick(unseen.length ? unseen : candidates));
}

// Wednesday, December 16, 2026 · 9:33 AM PST
const STUDY_DEADLINE_UTC = Date.UTC(2026, 11, 16, 17, 33, 0);

function studyDeadlineTimestamp() {
  return STUDY_DEADLINE_UTC;
}

function updateStudyCountdown() {
  if (!countdownDaysEl) return;
  const now = new Date();
  const deadline = studyDeadlineTimestamp();
  const remaining = Math.max(0, deadline - now.getTime());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  countdownDaysEl.textContent = String(days).padStart(2, "0");
  countdownHoursEl.textContent = String(hours).padStart(2, "0");
  countdownMinutesEl.textContent = String(minutes).padStart(2, "0");
  countdownSecondsEl.textContent = String(seconds).padStart(2, "0");
  const passed = remaining <= 0;
  countdownEl?.classList.toggle("urgent", !passed && remaining <= 24 * 60 * 60 * 1000);
  const titleText = passed ? "Deadline passed" : "Time left to study";
  if (countdownTitleEl && countdownTitleEl.textContent !== titleText) {
    countdownTitleEl.textContent = titleText;
  }

  const deadlinePst = new Date(deadline - 8 * 60 * 60 * 1000);
  if (countdownDeadlineEl) {
    const dateText = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(deadlinePst);
    countdownDeadlineEl.textContent = `${dateText} · 9:33 AM PST`;
  }
}

function initStudyCountdown() {
  updateStudyCountdown();
  setInterval(updateStudyCountdown, 1000);
}

function initLibrary() {
  loadSelection();
  populateQuizSelect();
  renderQuizLibrary();
  syncSelectionUI();
  updateDailyUI();

  quizSearchEl?.addEventListener("input", renderQuizLibrary);
  quizFiltersEl?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    quizFiltersEl.querySelectorAll("button").forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderQuizLibrary();
  });
  document.getElementById("clear-filters")?.addEventListener("click", () => {
    activeFilter = "all";
    if (quizSearchEl) quizSearchEl.value = "";
    quizFiltersEl?.querySelectorAll("button").forEach((chip) => {
      const active = chip.dataset.filter === "all";
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderQuizLibrary();
  });
  document.getElementById("instant-play")?.addEventListener("click", instantPlay);
  document.getElementById("start-grammar-cta")?.addEventListener("click", () => {
    window.QuizzyGrammar?.navigate("grammar-joining-ideas");
  });
  document.getElementById("browse-quizzes")?.addEventListener("click", () => {
    document.getElementById("library")?.scrollIntoView({ behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
    document.getElementById("library-title")?.focus({ preventScroll: true });
  });
  document.getElementById("start-selected")?.addEventListener("click", startSelectedSession);
  document.getElementById("clear-selection")?.addEventListener("click", () => {
    selectedQuizIds.clear();
    saveSelection();
    syncSelectionUI();
  });
  ["brand-home", "back-to-library", "result-home"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", goHome);
  });
  document.getElementById("daily-goal-select")?.addEventListener("change", (event) => {
    activity.goal = Number(event.target.value) || 10;
    if (getDayActivity().answered >= activity.goal) completeDailyGoal(false);
    saveActivity();
    updateDailyUI();
    showToast(`Daily goal set to ${activity.goal} answers.`);
  });
  document.addEventListener("keydown", (event) => {
    const overlayOpen = ["finals-modal", "shop", "duel", "online-panel", "settings-panel"].some((id) => {
      const el = document.getElementById(id);
      return el && !el.hidden;
    });
    if (overlayOpen) return;
    const typing = event.target.matches("input, textarea, select, [contenteditable='true']");
    if (event.key === "/" && !typing && homeViewEl && !homeViewEl.hidden) {
      event.preventDefault();
      quizSearchEl?.focus();
    }
  });
  window.addEventListener("hashchange", routeFromHash);
}

function setFeedback(text, cls) {
  feedbackEl.textContent = text;
  feedbackEl.className = cls || "";
}

function clearAuto() {
  if (autoTimer) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }
}

function itemsForQuiz(quizId, seen = new Set()) {
  const quiz = QUIZZES[quizId];
  if (!quiz || seen.has(quizId)) return [];
  if (Array.isArray(quiz.composeFrom)) {
    const nextSeen = new Set(seen).add(quizId);
    return quiz.composeFrom.flatMap((id) => itemsForQuiz(id, nextSeen));
  }
  return Array.from({ length: getQuizItemCount(quiz) }, (_, itemIndex) => ({ quizId, itemIndex }));
}

function beginSession(items, meta = {}, forcedOrder = null) {
  clearAuto();
  cardModeActive = false;
  document.querySelectorAll(".confetti").forEach((n) => n.remove());
  sessionItems = items.map((item) => ({ quizId: item.quizId, itemIndex: item.itemIndex }));
  lastSessionItems = sessionItems.map((item) => ({ ...item }));
  sessionMeta = {
    title: meta.title || "Quiz",
    quizIds: [...(meta.quizIds || [])],
    bestKey: meta.bestKey ?? null,
    duel: Boolean(meta.duel)
  };

  const singleQuiz = sessionMeta.quizIds.length === 1 ? QUIZZES[sessionMeta.quizIds[0]] : null;
  const isFlashcard = singleQuiz?.type === "flashcards";
  if (modesEl) modesEl.hidden = !isFlashcard;
  if (modeCardsBtn) modeCardsBtn.hidden = Boolean(sessionMeta.duel);
  syncModeButtons();
  if (flashcardsSectionEl) flashcardsSectionEl.hidden = true;
  if (quizSection) quizSection.hidden = false;
  if (quizShortcutsEl) quizShortcutsEl.hidden = false;
  if (flashcardShortcutsEl) flashcardShortcutsEl.hidden = true;
  if (studyTipTextEl) studyTipTextEl.textContent = QUIZ_TIP_TEXT;
  if (sessionScoreLabelEl) sessionScoreLabelEl.textContent = "Session progress";
  if (sessionKickerEl) sessionKickerEl.textContent = "Study session";
  if (quizTitleEl) quizTitleEl.textContent = sessionMeta.title;
  document.title = `${sessionMeta.title} · quizzy`;
  if (quizSelectEl && singleQuiz && quizSelectEl.value !== singleQuiz.id) quizSelectEl.value = singleQuiz.id;
  if (quizPickerRowEl) quizPickerRowEl.hidden = sessionMeta.duel || !singleQuiz;
  if (duelBarEl) duelBarEl.hidden = !sessionMeta.duel;
  if (duelResultEl) {
    duelResultEl.hidden = true;
    duelResultEl.textContent = "";
  }
  if (gameBreakEl) gameBreakEl.hidden = true;
  breakActive = false;
  tttPlaying = false;
  tttBoard = Array(9).fill("");
  duelBreakMode = false;
  duelBreakFinished = false;
  clearTimeout(duelBreakDoneTimer);
  stopBreakTimer();

  order = forcedOrder && forcedOrder.length
    ? [...forcedOrder]
    : shuffle([...Array(sessionItems.length).keys()]);

  index = 0;
  score = 0;
  missed = [];
  streak = 0;
  maxStreak = 0;
  coinsEarnedRun = 0;
  selectedIndices = new Set();
  graded = false;
  document.body.classList.remove("shake-rails");
  resultSection.hidden = true;
  quizSection.hidden = false;
  render();
}

function start(customItems = null) {
  const items = customItems && customItems.length ? customItems : lastSessionItems;
  if (!items.length) {
    startQuiz(currentQuizId);
    return;
  }
  beginSession(items, { ...sessionMeta, bestKey: customItems ? null : sessionMeta.bestKey });
}

function startQuiz(quizId) {
  const quiz = QUIZZES[quizId];
  if (!quiz) return;
  currentQuizId = quizId;
  try {
    localStorage.setItem("quiz-selected-id", quizId);
  } catch (_) {}
  beginSession(itemsForQuiz(quizId), {
    title: quiz.title,
    quizIds: [quizId],
    bestKey: quizId,
    duel: false
  });
}

// --- flashcards ---

function getCardList(quiz) {
  return quiz?.cards || (typeof CARDS !== "undefined" ? CARDS : []);
}

function cardKnownStorageKey(quizId) {
  return `quizzy-cards-known-${quizId}`;
}

function loadKnownCards(quizId) {
  const total = getQuizItemCount(QUIZZES[quizId]);
  try {
    const saved = JSON.parse(localStorage.getItem(cardKnownStorageKey(quizId)) || "[]");
    if (!Array.isArray(saved)) return new Set();
    return new Set(saved.filter((n) => Number.isInteger(n) && n >= 0 && n < total));
  } catch (_) {
    return new Set();
  }
}

function saveKnownCards() {
  try {
    localStorage.setItem(cardKnownStorageKey(cardDeckId), JSON.stringify([...knownCards]));
  } catch (_) {}
}

function enterFlashcards(quizId) {
  const quiz = QUIZZES[quizId];
  if (!quiz || quiz.type !== "flashcards") return;
  clearAuto();
  const previousDeckId = cardDeckId;
  cardModeActive = true;
  cardDeckId = quizId;
  currentQuizId = quizId;
  try {
    localStorage.setItem("quiz-selected-id", quizId);
  } catch (_) {}
  knownCards = loadKnownCards(quizId);
  const totalCards = getQuizItemCount(quiz);
  const sameDeck = previousDeckId === quizId && cardOrder.length === totalCards;
  if (!sameDeck) {
    cardOrder = shuffle([...Array(totalCards).keys()]);
    const firstUnknown = cardOrder.findIndex((cardIndex) => !knownCards.has(cardIndex));
    cardPos = firstUnknown >= 0 ? firstUnknown : 0;
  }
  if (cardPos >= cardOrder.length) cardPos = 0;
  cardFlipped = false;

  sessionMeta = { title: quiz.title, quizIds: [quizId], bestKey: quizId, duel: false };
  breakActive = false;
  tttPlaying = false;
  stopBreakTimer();
  if (homeViewEl) homeViewEl.hidden = true;
  if (studyViewEl) studyViewEl.hidden = false;
  if (quizTitleEl) quizTitleEl.textContent = quiz.title;
  document.title = `${quiz.title} · quizzy`;
  if (quizPickerRowEl) quizPickerRowEl.hidden = false;
  if (quizSelectEl && quizSelectEl.value !== quizId) quizSelectEl.value = quizId;
  if (duelBarEl) duelBarEl.hidden = true;
  if (duelResultEl) {
    duelResultEl.hidden = true;
    duelResultEl.textContent = "";
  }
  if (quizSection) quizSection.hidden = true;
  if (gameBreakEl) gameBreakEl.hidden = true;
  if (resultSection) resultSection.hidden = true;
  if (flashcardsSectionEl) flashcardsSectionEl.hidden = false;
  if (modesEl) modesEl.hidden = false;
  if (modeCardsBtn) modeCardsBtn.hidden = false;
  syncModeButtons();
  if (quizShortcutsEl) quizShortcutsEl.hidden = true;
  if (flashcardShortcutsEl) flashcardShortcutsEl.hidden = false;
  if (studyTipTextEl) studyTipTextEl.textContent = CARD_TIP_TEXT;
  if (sessionScoreLabelEl) sessionScoreLabelEl.textContent = "Card progress";
  if (sessionKickerEl) sessionKickerEl.textContent = "Flashcard review";
  renderFlashcard();
  updateDailyUI();
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  flashcardEl?.focus({ preventScroll: true });
}

function setFlashcardAccessibility(flipped) {
  if (flashcardEl) flashcardEl.setAttribute("aria-pressed", String(flipped));
  const front = flashcardEl?.querySelector(".flashcard-front");
  const back = flashcardEl?.querySelector(".flashcard-back");
  if (front) front.setAttribute("aria-hidden", flipped ? "true" : "false");
  if (back) back.setAttribute("aria-hidden", flipped ? "false" : "true");
}

function updateCardStatus() {
  const total = cardOrder.length;
  if (statusEl) {
    statusEl.textContent = `Card ${total ? cardPos + 1 : 0} of ${total} · ${knownCards.size} known`;
    statusEl.classList.remove("bump");
    void statusEl.offsetWidth;
    statusEl.classList.add("bump");
  }
  const pct = total ? ((cardPos + 1) / total) * 100 : 0;
  if (barEl) barEl.style.width = `${pct}%`;
  if (progressEl) progressEl.setAttribute("aria-valuenow", String(Math.round(pct)));
  if (sessionStreakEl) sessionStreakEl.hidden = true;
}

function renderFlashcard() {
  if (!flashcardsSectionEl || flashcardsSectionEl.hidden) return;
  const quiz = QUIZZES[cardDeckId];
  const cards = getCardList(quiz);
  const total = cards.length;
  cardFlipped = false;
  if (flashcardLiveEl) flashcardLiveEl.textContent = "";
  if (flashcardFlipBtn) flashcardFlipBtn.textContent = "Flip card";

  const cardControls = [flashcardFlipBtn, flashcardPrevBtn, flashcardNextBtn, flashcardKnownBtn, flashcardAgainBtn, flashcardShuffleBtn, flashcardResetBtn];
  if (!total) {
    if (flashcardTermEl) flashcardTermEl.textContent = "No cards yet";
    if (flashcardDefinitionEl) flashcardDefinitionEl.textContent = "Add vocabulary cards to this deck.";
    if (flashcardBackTermEl) flashcardBackTermEl.textContent = "";
    if (flashcardCountEl) flashcardCountEl.textContent = "0 cards";
    if (flashcardKnownBadgeEl) flashcardKnownBadgeEl.hidden = true;
    if (flashcardKnownLabelEl) flashcardKnownLabelEl.textContent = "0 of 0 marked known";
    if (flashcardKnownBarEl) flashcardKnownBarEl.style.width = "0%";
    if (flashcardEl) {
      flashcardEl.classList.remove("flipped", "is-known");
      flashcardEl.disabled = true;
      flashcardEl.setAttribute("aria-pressed", "false");
    }
    cardControls.forEach((btn) => {
      if (btn) btn.disabled = true;
    });
    if (flashcardNoteEl) flashcardNoteEl.textContent = "This deck has no cards yet.";
    updateCardStatus();
    return;
  }

  if (cardPos >= total) cardPos = 0;
  const cardIndex = cardOrder[cardPos];
  const card = cards[cardIndex];
  const known = knownCards.has(cardIndex);
  cardControls.forEach((btn) => {
    if (btn) btn.disabled = false;
  });
  if (flashcardResetBtn) flashcardResetBtn.hidden = knownCards.size === 0;
  if (flashcardPrevBtn) flashcardPrevBtn.disabled = total < 2;
  if (flashcardNextBtn) flashcardNextBtn.disabled = total < 2;
  if (flashcardEl) {
    flashcardEl.classList.remove("flipped");
    flashcardEl.classList.toggle("is-known", known);
    flashcardEl.disabled = false;
  }
  if (flashcardTermEl) flashcardTermEl.textContent = card.term;
  if (flashcardDefinitionEl) flashcardDefinitionEl.textContent = card.definition;
  if (flashcardBackTermEl) flashcardBackTermEl.textContent = card.term;
  if (flashcardCountEl) flashcardCountEl.textContent = `${total} ${total === 1 ? "card" : "cards"}`;
  if (flashcardKnownBadgeEl) flashcardKnownBadgeEl.hidden = !known;
  if (flashcardKnownLabelEl) flashcardKnownLabelEl.textContent = `${knownCards.size} of ${total} marked known`;
  if (flashcardKnownBarEl) flashcardKnownBarEl.style.width = `${(knownCards.size / total) * 100}%`;
  if (flashcardKnownBtn) flashcardKnownBtn.textContent = known ? "Got it again" : "Got it";
  if (flashcardNoteEl) {
    flashcardNoteEl.textContent = knownCards.size >= total
      ? `All ${total} cards marked known. Reset whenever you want another pass.`
      : "";
  }
  setFlashcardAccessibility(false);
  updateCardStatus();
}

function toggleFlashcard() {
  if (!cardModeActive) return;
  const quiz = QUIZZES[cardDeckId];
  const cards = getCardList(quiz);
  const card = cards[cardOrder[cardPos]];
  if (!card) return;
  cardFlipped = !cardFlipped;
  if (flashcardEl) flashcardEl.classList.toggle("flipped", cardFlipped);
  setFlashcardAccessibility(cardFlipped);
  if (flashcardFlipBtn) flashcardFlipBtn.textContent = cardFlipped ? "Show term" : "Flip card";
  if (flashcardLiveEl) {
    flashcardLiveEl.textContent = cardFlipped ? `Definition: ${card.definition}` : `Term: ${card.term}`;
  }
  Sound.select();
}

function moveFlashcard(delta) {
  if (!cardModeActive || cardOrder.length === 0) return;
  cardPos = (cardPos + delta + cardOrder.length) % cardOrder.length;
  renderFlashcard();
  const card = getCardList(QUIZZES[cardDeckId])[cardOrder[cardPos]];
  if (card && flashcardLiveEl) {
    flashcardLiveEl.textContent = `Card ${cardPos + 1} of ${cardOrder.length}. Term: ${card.term}`;
  }
  Sound.select();
}

function markFlashcard(known) {
  if (!cardModeActive || cardOrder.length === 0) return;
  const total = cardOrder.length;
  const cardIndex = cardOrder[cardPos];
  const wasKnown = knownCards.has(cardIndex);
  if (known) knownCards.add(cardIndex);
  else knownCards.delete(cardIndex);
  if (known !== wasKnown) {
    saveKnownCards();
    recordDailyAnswer(known);
  }
  const allKnown = knownCards.size >= total;
  if (!allKnown) {
    let next = -1;
    for (let step = 1; step <= total; step++) {
      const pos = (cardPos + step) % total;
      if (!knownCards.has(cardOrder[pos])) {
        next = pos;
        break;
      }
    }
    cardPos = next >= 0 ? next : (cardPos + 1) % total;
  } else if (total > 1) {
    cardPos = (cardPos + 1) % total;
  }
  Sound.select();
  renderFlashcard();
  if (!allKnown && flashcardNoteEl) {
    flashcardNoteEl.textContent = known ? "Marked known. On to the next one." : "Kept in review. It will come back around.";
  }
  if (flashcardLiveEl) {
    flashcardLiveEl.textContent = allKnown
      ? `All ${total} cards marked known.`
      : known
        ? "Marked known."
        : "Kept in review.";
  }
}

function shuffleFlashcards() {
  if (!cardModeActive || cardOrder.length === 0) return;
  shuffle(cardOrder);
  const firstUnknown = cardOrder.findIndex((cardIndex) => !knownCards.has(cardIndex));
  cardPos = firstUnknown >= 0 ? firstUnknown : 0;
  renderFlashcard();
  showToast("Cards shuffled.");
}

function resetKnownCards() {
  if (!knownCards.size) return;
  knownCards = new Set();
  saveKnownCards();
  cardPos = 0;
  renderFlashcard();
  showToast("Known marks cleared.");
}

function render() {
  clearAuto();
  const item = sessionItems[order[index]];
  if (!item) {
    showResult();
    return;
  }
  const quiz = QUIZZES[item.quizId] || getCurrentQuiz();
  const isFlashcard = quiz.type === "flashcards";
  const itemIndex = item.itemIndex;

  updateStatus();
  duelRoundStartedAt = performance.now();

  // Reset hint & badge
  if (hintBoxEl) {
    hintBoxEl.hidden = true;
    hintBoxEl.textContent = "";
  }
  if (hintBtnEl) {
    hintBtnEl.hidden = true;
  }
  if (promptMetaEl) {
    promptMetaEl.hidden = true;
  }

  // Restart entrance animation
  termEl.style.animation = "none";
  void termEl.offsetWidth;
  termEl.style.animation = "";

  setFeedback("", "");
  selectedIndices = new Set();
  graded = false;
  resetActionButton("Check answer", false);
  submitBtn.disabled = true;

  if (isFlashcard) {
    const cards = quiz.cards || (typeof CARDS !== "undefined" ? CARDS : []);
    const card = cards[itemIndex];
    const isReverse = mode === "reverse";

    termEl.textContent = isReverse ? card.definition : card.term;
    termEl.className = isReverse ? "definition-prompt" : "";

    const others = cards.filter((_, i) => i !== itemIndex);
    currentOptions = shuffle([
      { text: isReverse ? card.term : card.definition, isCorrect: true, card },
      ...shuffle(others).slice(0, 3).map((c) => ({
        text: isReverse ? c.term : c.definition,
        isCorrect: false,
        card: c
      }))
    ]);
  } else {
    const q = quiz.questions[itemIndex];
    termEl.textContent = q.question;
    termEl.className = "question-prompt";

    const isMulti = q.type === "multiple_select";
    if (promptMetaEl) {
      promptMetaEl.hidden = false;
      if (questionBadgeEl) {
        questionBadgeEl.textContent = isMulti ? "Multiple answers" : "Single answer";
        questionBadgeEl.className = isMulti ? "badge badge-multi" : "badge badge-single";
      }
      if (hintBtnEl && q.hint) {
        hintBtnEl.hidden = false;
        hintBtnEl.textContent = "Hint";
        hintBtnEl.onclick = () => {
          if (hintBoxEl) {
            const isHidden = !hintBoxEl.hidden;
            hintBoxEl.hidden = isHidden;
            hintBoxEl.textContent = q.hint;
            hintBtnEl.textContent = isHidden ? "Hint" : "Hide hint";
          }
        };
      }
    }

    currentOptions = shuffle(
      q.answerOptions.map((opt) => ({
        text: opt.text,
        isCorrect: Boolean(opt.isCorrect),
        rationale: opt.rationale || ""
      }))
    );
  }

  optionsEl.innerHTML = "";
  const isMulti = !isFlashcard && quiz.questions[itemIndex]?.type === "multiple_select";

  currentOptions.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.setAttribute("aria-pressed", "false");

    const row = document.createElement("div");
    row.className = "option-row";

    const kbd = document.createElement("kbd");
    kbd.textContent = i + 1;
    row.appendChild(kbd);

    if (isMulti) {
      const cb = document.createElement("span");
      cb.className = "option-checkbox";
      row.appendChild(cb);
    }

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = opt.text;
    row.appendChild(textSpan);

    btn.appendChild(row);

    if (opt.rationale) {
      const rat = document.createElement("div");
      rat.className = "option-rationale";
      rat.hidden = true;
      rat.textContent = opt.rationale;
      btn.appendChild(rat);
    }

    btn.addEventListener("click", () => select(i));
    optionsEl.appendChild(btn);
  });

  if (quizSection && !quizSection.hidden) {
    termEl.focus({ preventScroll: false });
  }
}

function select(choiceIndex) {
  if (graded || buttonMode === "next") return;
  const item = sessionItems[order[index]];
  const quiz = QUIZZES[item.quizId] || getCurrentQuiz();
  const isFlashcard = quiz.type === "flashcards";
  const itemIndex = item.itemIndex;
  const isMulti = !isFlashcard && quiz.questions[itemIndex]?.type === "multiple_select";

  if (isMulti) {
    if (selectedIndices.has(choiceIndex)) {
      selectedIndices.delete(choiceIndex);
    } else {
      selectedIndices.add(choiceIndex);
    }
  } else {
    selectedIndices.clear();
    selectedIndices.add(choiceIndex);
  }

  const buttons = [...optionsEl.children];
  buttons.forEach((b, i) => {
    const isSel = selectedIndices.has(i);
    b.classList.toggle("selected", isSel);
    b.setAttribute("aria-pressed", String(isSel));
    const cb = b.querySelector(".option-checkbox");
    if (cb) cb.classList.toggle("checked", isSel);
  });

  Sound.select();
  setFeedback("", "");
  submitBtn.disabled = selectedIndices.size === 0;
  if (!isMulti && selectedIndices.size > 0) {
    submitBtn.focus();
  }
}

function submitAnswer() {
  if (buttonMode === "next") {
    advance();
    return;
  }
  if (graded || selectedIndices.size === 0 || submitBtn.disabled) return;
  const item = sessionItems[order[index]];
  const quiz = QUIZZES[item.quizId] || getCurrentQuiz();
  const isFlashcard = quiz.type === "flashcards";
  const itemIndex = item.itemIndex;
  const buttons = [...optionsEl.children];
  buttons.forEach((b) => b.setAttribute("aria-disabled", "true"));
  submitBtn.disabled = true;
  graded = true;

  let isCorrect = false;
  let pickedText = "";

  if (isFlashcard) {
    const pickedIdx = [...selectedIndices][0];
    const picked = currentOptions[pickedIdx];
    isCorrect = picked.isCorrect;
    pickedText = picked.text;
  } else {
    const q = quiz.questions[itemIndex];
    if (q.type === "multiple_select") {
      isCorrect = currentOptions.every((opt, i) => opt.isCorrect === selectedIndices.has(i));
    } else {
      const pickedIdx = [...selectedIndices][0];
      const picked = currentOptions[pickedIdx];
      isCorrect = picked.isCorrect;
    }
  }

  currentOptions.forEach((opt, i) => {
    const btn = buttons[i];
    const isSelected = selectedIndices.has(i);
    const rat = btn.querySelector(".option-rationale");

    if (opt.isCorrect) {
      btn.classList.add("correct");
      if (rat) rat.hidden = false;
    } else if (isSelected) {
      btn.classList.add("wrong");
      if (rat) rat.hidden = false;
    }

    if (!isSelected && opt.isCorrect && !isFlashcard && quiz.questions[itemIndex]?.type === "multiple_select") {
      btn.classList.add("missed-answer");
    }
  });

  recordDailyAnswer(isCorrect);
  const elapsed = Math.max(0, Math.round(performance.now() - duelRoundStartedAt));

  if (sessionMeta.duel) {
    if (isCorrect) {
      correctSound();
      setFeedback("Correct. Waiting for the round result.", "good");
    } else {
      wrongSound();
      quizSection.classList.remove("shake");
      void quizSection.offsetWidth;
      quizSection.classList.add("shake");
      if (isFlashcard) {
        const cards = quiz.cards || (typeof CARDS !== "undefined" ? CARDS : []);
        const card = cards[itemIndex];
        missed.push({ quizId: item.quizId, itemIndex, card, picked: pickedText });
      } else {
        missed.push({ quizId: item.quizId, itemIndex, question: quiz.questions[itemIndex] });
      }
      setFeedback("Incorrect. Waiting for the round result.", "bad");
    }
    clearAuto();
    resetActionButton("Waiting for result", false);
    submitBtn.disabled = true;
    updateStatus();
    window.QuizzyOnline?.onLocalAnswer({
      correct: isCorrect,
      elapsed,
      answered: index + 1,
      total: order.length
    });
    return;
  }

  if (isCorrect) {
    score++;
    streak++;
    maxStreak = Math.max(maxStreak, streak);
    correctSound();
    const reward = coinReward();
    addCoins(reward);

    const streakText = streak >= 2 ? ` · ${streak} in a row` : "";
    setFeedback(`Correct${streakText} · +${reward} coins`, streak >= 4 ? "fire" : "good");

    clearAuto();
    if (isFlashcard) {
      resetActionButton("Check answer", false);
      autoTimer = setTimeout(() => advance(), 750);
    } else {
      resetActionButton("Next question", true);
      submitBtn.disabled = false;
      submitBtn.focus();
    }
  } else {
    streak = 0;
    wrongSound();
    shakeRails();
    quizSection.classList.remove("shake");
    void quizSection.offsetWidth;
    quizSection.classList.add("shake");

    if (isFlashcard) {
      const cards = quiz.cards || (typeof CARDS !== "undefined" ? CARDS : []);
      const card = cards[itemIndex];
      setFeedback(
        `Not quite. "${card.term}" means "${card.definition}". You picked: "${pickedText}".`,
        "bad"
      );
      missed.push({ quizId: item.quizId, itemIndex, card, picked: pickedText });
    } else {
      const q = quiz.questions[itemIndex];
      const correctTexts = q.answerOptions.filter((o) => o.isCorrect).map((o) => o.text);
      if (q.type === "multiple_select") {
        setFeedback("Not quite. The correct selections are marked below.", "bad");
      } else {
        setFeedback(`Not quite. Correct answer: "${correctTexts[0]}"`, "bad");
      }
      missed.push({ quizId: item.quizId, itemIndex, question: q });
    }

    clearAuto();
    resetActionButton("Next question", true);
    submitBtn.disabled = false;
    submitBtn.focus();
  }

  updateStatus();
  window.QuizzyOnline?.onLocalAnswer({ correct: isCorrect, score, total: order.length, answered: index + 1 });
}

function advance() {
  clearAuto();
  index++;
  if (index < order.length) {
    if (index % 7 === 0) {
      if (sessionMeta.duel) window.QuizzyOnline?.requestDuelBreak(index);
      else beginGameBreak();
    } else {
      render();
    }
  } else {
    showResult();
  }
}

function getGrade(pct) {
  if (pct >= 90) return "Strong round. Skim the misses below, then close the book.";
  if (pct >= 70) return "Solid. The misses below are worth one more pass.";
  if (pct >= 50) return "Half landed. Retry the missed ones while they’re fresh.";
  return "Rough round. Retry the misses first, then run the set again.";
}

function launchConfetti(n = 80, palette = null) {
  if (document.body.classList.contains("no-motion")) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rootStyle = getComputedStyle(document.documentElement);
  const colors = palette || ["--primary", "--primary-bright", "--green", "--blue", "--text-soft"]
    .map((token) => rootStyle.getPropertyValue(token).trim())
    .filter(Boolean);
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = `${Math.random() * 100}vw`;
    c.style.background = pick(colors);
    c.style.animationDuration = `${2 + Math.random() * 2}s`;
    c.style.animationDelay = `${Math.random() * 0.6}s`;
    c.style.width = `${6 + Math.random() * 6}px`;
    c.style.height = `${10 + Math.random() * 8}px`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

const FINALS_CONFETTI_COLORS = ["#ffd166", "#ff7369", "#7ae0a8", "#fff1cf", "#79c9ff", "#ff9f43"];

function launchFinalsBurst(n = 84) {
  if (document.body.classList.contains("no-motion")) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    const cannon = i % 3 === 0;
    c.className = cannon ? "confetti festive cannon" : "confetti festive";
    c.style.background = pick(FINALS_CONFETTI_COLORS);
    const size = 5 + Math.random() * 6;
    c.style.width = `${size.toFixed(1)}px`;
    c.style.height = `${(size * (0.7 + Math.random() * 1.1)).toFixed(1)}px`;
    if (Math.random() < 0.28) c.style.borderRadius = "50%";
    const spin = (Math.random() < 0.5 ? -1 : 1) * (220 + Math.random() * 640);
    c.style.setProperty("--spin", `${spin.toFixed(0)}deg`);
    c.style.setProperty("--s", (0.8 + Math.random() * 0.7).toFixed(2));
    if (cannon) {
      const leftSide = i % 2 === 0;
      const dir = leftSide ? 1 : -1;
      c.style.left = `${leftSide ? -14 : vw + 14}px`;
      c.style.top = `${(vh * (0.88 + Math.random() * 0.08)).toFixed(1)}px`;
      const targetX = dir * vw * (0.28 + Math.random() * 0.32);
      const peakY = -vh * (0.42 + Math.random() * 0.3);
      c.style.setProperty("--mx", `${(targetX * 0.62).toFixed(1)}px`);
      c.style.setProperty("--my", `${peakY.toFixed(1)}px`);
      c.style.setProperty("--ex", `${targetX.toFixed(1)}px`);
      c.style.setProperty("--ey", `${(Math.abs(peakY) * 0.35 + vh * 0.16).toFixed(1)}px`);
      c.style.setProperty("--mspin", `${(spin * 0.55).toFixed(0)}deg`);
    } else {
      c.style.left = `${(vw * (0.22 + Math.random() * 0.56)).toFixed(1)}px`;
      c.style.top = `${(vh * (0.3 + Math.random() * 0.3)).toFixed(1)}px`;
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.min(vw, vh) * (0.16 + Math.random() * 0.34);
      c.style.setProperty("--ex", `${(Math.cos(angle) * radius * 1.35).toFixed(1)}px`);
      c.style.setProperty("--ey", `${(Math.sin(angle) * radius * 0.9 + Math.min(vh * 0.18, 150)).toFixed(1)}px`);
    }
    const duration = 1.8 + Math.random() * 1.9;
    const delay = Math.random() * 0.35;
    c.style.animationDuration = `${duration.toFixed(2)}s`;
    c.style.animationDelay = `${delay.toFixed(2)}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), (duration + delay + 0.2) * 1000);
  }
}

const TTT_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function beginGameBreak() {
  breakActive = true;
  breakRound = 1;
  duelBreakMode = false;
  duelBreakFinished = false;
  clearAuto();
  quizSection.hidden = true;
  resultSection.hidden = true;
  gameBreakEl.hidden = false;
  if (breakCopyEl) breakCopyEl.textContent = "You’re X, with five seconds per move. Stop whenever you want and go back to the quiz.";
  startBreakRound();
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
}

function beginDuelBreak(role, atIndex = null) {
  if (!sessionMeta.duel || breakActive) return;
  if (Number.isInteger(atIndex) && atIndex >= 0 && atIndex < order.length) index = atIndex;
  breakActive = true;
  duelBreakMode = true;
  duelBreakRole = role;
  duelBreakMyMark = role === "host" ? "X" : "O";
  duelBreakTurn = "X";
  duelBreakFinished = false;
  breakRound = 1;
  clearTimeout(duelBreakDoneTimer);
  clearAuto();
  quizSection.hidden = true;
  resultSection.hidden = true;
  gameBreakEl.hidden = false;
  breakRoundEl.textContent = "1v1 · one game";
  breakCopyEl.textContent = `You’re ${duelBreakMyMark}. Host is X and moves first; each move has five seconds.`;
  breakNextBtn.hidden = true;
  tttBoard = Array(9).fill("");
  tttPlaying = true;
  renderTttBoard();
  if (role === "host") {
    startDuelTurnTimer();
    breakMessageEl.textContent = "Your move, X.";
  } else {
    stopBreakTimer();
    breakTimerEl.textContent = "—";
    breakTurnLabelEl.textContent = "Opponent’s move";
    breakMessageEl.textContent = "Waiting for the host’s first move.";
  }
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
}

function stopBreakTimer() {
  if (breakTimerId) {
    clearInterval(breakTimerId);
    breakTimerId = null;
  }
}

function renderTttBoard(winningCells = []) {
  const myTurn = !duelBreakMode || duelBreakTurn === duelBreakMyMark;
  breakCells.forEach((cell, i) => {
    const value = tttBoard[i];
    cell.textContent = value;
    cell.disabled = !tttPlaying || Boolean(value) || (duelBreakMode && !myTurn);
    cell.classList.toggle("x", value === "X");
    cell.classList.toggle("o", value === "O");
    cell.classList.toggle("win", winningCells.includes(i));
    cell.setAttribute("aria-label", `${cell.getAttribute("aria-label").split(":")[0]}${value ? `: ${value}` : ""}`);
  });
}

function startMoveTimer() {
  stopBreakTimer();
  tttDeadline = Date.now() + 5000;
  const tick = () => {
    const left = Math.max(0, tttDeadline - Date.now());
    if (breakTimerEl) breakTimerEl.textContent = `${(left / 1000).toFixed(1)}s`;
    if (left <= 0 && tttPlaying) {
      stopBreakTimer();
      if (duelBreakMode) {
        if (duelBreakTurn === duelBreakMyMark) {
          window.QuizzyOnline?.sendDuelBreakTimeout();
          duelBreakTurn = duelBreakMyMark === "X" ? "O" : "X";
          renderTttBoard();
          breakTimerEl.textContent = "—";
          breakTurnLabelEl.textContent = "Opponent’s move";
          breakMessageEl.textContent = "Time ran out, so the turn passed.";
        }
      } else {
        finishBreakRound("Time ran out. Round lost.");
      }
    }
  };
  tick();
  breakTimerId = setInterval(tick, 100);
}

function startDuelTurnTimer() {
  stopBreakTimer();
  if (!tttPlaying || duelBreakTurn !== duelBreakMyMark) {
    breakTimerEl.textContent = "—";
    breakTurnLabelEl.textContent = "Opponent’s move";
    return;
  }
  breakTurnLabelEl.textContent = "Your move";
  breakMessageEl.textContent = `Your move, ${duelBreakMyMark}.`;
  startMoveTimer();
}

function finishBreakRound(message, winningCells = []) {
  tttPlaying = false;
  stopBreakTimer();
  if (breakTimerEl) breakTimerEl.textContent = "0.0s";
  if (breakMessageEl) breakMessageEl.textContent = message;
  renderTttBoard(winningCells);
  breakNextBtn.hidden = false;
  breakNextBtn.textContent = breakRound >= 3 ? "Continue quiz" : "Next round";
  breakNextBtn.focus();
}

function checkBreakResult() {
  for (const line of TTT_LINES) {
    const [a, b, c] = line;
    if (tttBoard[a] && tttBoard[a] === tttBoard[b] && tttBoard[a] === tttBoard[c]) {
      if (duelBreakMode) {
        finishDuelBreak(tttBoard[a], line);
      } else if (tttBoard[a] === "X") {
        addCoins(10);
        Sound.win();
        finishBreakRound("You won the round. +10 coins", line);
      } else {
        Sound.lose();
        finishBreakRound("Computer won the round.", line);
      }
      return true;
    }
  }
  if (tttBoard.every(Boolean)) {
    if (duelBreakMode) {
      finishDuelBreak("draw", []);
    } else {
      addCoins(3);
      Sound.draw();
      finishBreakRound("Draw. +3 coins");
    }
    return true;
  }
  return false;
}

function finishDuelBreak(winnerMark, winningCells) {
  tttPlaying = false;
  duelBreakFinished = true;
  stopBreakTimer();
  breakTimerEl.textContent = "—";
  renderTttBoard(winningCells);
  let message = "Draw. No game point.";
  if (winnerMark === duelBreakMyMark) {
    addCoins(10);
    Sound.win();
    message = "You won the game break. +10 coins";
  } else if (winnerMark !== "draw") {
    Sound.lose();
    message = "Opponent won the game break.";
  } else {
    Sound.draw();
  }
  breakMessageEl.textContent = message;
  breakNextBtn.hidden = false;
  breakNextBtn.textContent = "Continue quiz";
  breakNextBtn.focus();
  clearTimeout(duelBreakDoneTimer);
  duelBreakDoneTimer = setTimeout(() => {
    if (breakActive && duelBreakMode) requestFinishDuelBreak();
  }, 5000);
}

function requestFinishDuelBreak() {
  if (!breakActive || !duelBreakMode) return;
  clearTimeout(duelBreakDoneTimer);
  window.QuizzyOnline?.notifyDuelBreakDone();
  resumeAfterBreak();
}

function applyDuelBreakMove(cell) {
  if (!breakActive || !duelBreakMode || duelBreakFinished) return;
  if (!Number.isInteger(cell) || cell < 0 || cell > 8 || tttBoard[cell]) return;
  const opponentMark = duelBreakMyMark === "X" ? "O" : "X";
  if (duelBreakTurn !== opponentMark) return;
  tttBoard[cell] = opponentMark;
  Sound.place(opponentMark);
  breakMessageEl.textContent = "Opponent moved.";
  renderTttBoard();
  if (checkBreakResult()) return;
  duelBreakTurn = duelBreakMyMark;
  renderTttBoard();
  startDuelTurnTimer();
}

function applyDuelBreakTimeout() {
  if (!breakActive || !duelBreakMode || duelBreakFinished) return;
  duelBreakTurn = duelBreakMyMark;
  renderTttBoard();
  breakMessageEl.textContent = "Opponent’s time ran out. Your move.";
  startDuelTurnTimer();
}

function computerTttMove() {
  if (!tttPlaying) return;
  const empty = tttBoard.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  let choice = -1;
  for (const line of TTT_LINES) {
    const values = line.map((i) => tttBoard[i]);
    if (values.filter((v) => v === "O").length === 2 && values.includes("")) {
      choice = line[values.indexOf("")];
      break;
    }
  }
  if (choice < 0) {
    for (const line of TTT_LINES) {
      const values = line.map((i) => tttBoard[i]);
      if (values.filter((v) => v === "X").length === 2 && values.includes("")) {
        choice = line[values.indexOf("")];
        break;
      }
    }
  }
  if (choice < 0 && !tttBoard[4]) choice = 4;
  if (choice < 0 && empty.length) choice = empty[Math.floor(Math.random() * empty.length)];
  if (choice < 0) return;
  tttBoard[choice] = "O";
  Sound.place("O");
  renderTttBoard();
  if (!checkBreakResult()) startMoveTimer();
}

function playTttCell(cellIndex) {
  if (!tttPlaying || !Number.isInteger(cellIndex) || tttBoard[cellIndex]) return;
  if (duelBreakMode) {
    if (duelBreakTurn !== duelBreakMyMark || duelBreakFinished) return;
    tttBoard[cellIndex] = duelBreakMyMark;
    Sound.place(duelBreakMyMark);
    stopBreakTimer();
    window.QuizzyOnline?.sendDuelBreakMove(cellIndex);
    renderTttBoard();
    if (checkBreakResult()) return;
    duelBreakTurn = duelBreakMyMark === "X" ? "O" : "X";
    renderTttBoard();
    breakTimerEl.textContent = "—";
    breakTurnLabelEl.textContent = "Opponent’s move";
    breakMessageEl.textContent = "Waiting for the opponent.";
    return;
  }
  tttBoard[cellIndex] = "X";
  Sound.place("X");
  stopBreakTimer();
  renderTttBoard();
  if (checkBreakResult()) return;
  setTimeout(computerTttMove, 220);
}

function startBreakRound() {
  if (breakRoundEl) breakRoundEl.textContent = `Round ${breakRound} of 3`;
  if (breakCopyEl) breakCopyEl.textContent = "You’re X, with five seconds per move. Stop whenever you want and go back to the quiz.";
  if (breakTurnLabelEl) breakTurnLabelEl.textContent = "Your move";
  if (breakMessageEl) breakMessageEl.textContent = "Your move, X.";
  if (breakNextBtn) breakNextBtn.hidden = true;
  tttBoard = Array(9).fill("");
  tttPlaying = true;
  renderTttBoard();
  startMoveTimer();
  breakCells[0]?.focus({ preventScroll: true });
}

function resumeAfterBreak() {
  if (!breakActive) return;
  clearTimeout(duelBreakDoneTimer);
  tttPlaying = false;
  stopBreakTimer();
  breakActive = false;
  duelBreakMode = false;
  duelBreakFinished = false;
  gameBreakEl.hidden = true;
  quizSection.hidden = false;
  render();
  termEl.focus({ preventScroll: true });
}

function continueGameBreak() {
  if (duelBreakMode) {
    requestFinishDuelBreak();
    return;
  }
  if (breakRound >= 3) {
    resumeAfterBreak();
    return;
  }
  breakRound++;
  startBreakRound();
}

function applyDuelRoundResult(result = {}) {
  clearAuto();
  graded = true;
  [...optionsEl.children].forEach((button, i) => {
    button.setAttribute("aria-disabled", "true");
    if (currentOptions[i]?.isCorrect) button.classList.add("correct");
  });
  if (Number.isFinite(Number(result.score))) score = Number(result.score);
  if (result.youWon) setFeedback("You answered first. +1 point", "good");
  else if (result.tie) setFeedback("No point this round.", "fire");
  else setFeedback("Opponent answered first.", "bad");
  resetActionButton(result.youWon ? "Point won" : "Round over", false);
  submitBtn.disabled = true;
  updateStatus();
  autoTimer = setTimeout(() => {
    autoTimer = null;
    advance();
  }, 1600);
}

function showResult() {
  clearAuto();
  quizSection.hidden = true;
  gameBreakEl.hidden = true;
  breakActive = false;
  tttPlaying = false;
  stopBreakTimer();
  resultSection.hidden = false;
  barEl.style.width = "100%";
  if (progressEl) progressEl.setAttribute("aria-valuenow", "100");
  const total = order.length;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const resultHeading = document.getElementById("result-heading");
  if (resultRingEl) {
    resultRingEl.style.setProperty("--score", `${pct * 3.6}deg`);
    resultRingEl.setAttribute("aria-valuenow", String(pct));
  }
  if (resultPercentEl) resultPercentEl.textContent = `${pct}%`;
  if (resultMasteryDetailEl) {
    resultMasteryDetailEl.textContent = total
      ? `${score} of ${total} correct`
      : "No questions answered";
  }
  if (resultLastEl) resultLastEl.textContent = `${pct}%`;
  if (resultLastDetailEl) resultLastDetailEl.textContent = "Most recent attempt";
  if (resultHeading) resultHeading.textContent = pct === 100 ? "Clean sweep" : "Round complete";
  finalEl.textContent = `${score} of ${total} correct · best streak ${maxStreak} · ${coinsEarnedRun} coins earned`;
  gradeEl.textContent = getGrade(pct);

  if (sessionMeta.bestKey) {
    try {
      const key = `quiz-best-${sessionMeta.bestKey}`;
      const previousBestPct = getBestPercent(sessionMeta.bestKey, total);
      const hadBest = hasQuizResult(sessionMeta.bestKey);
      const prev = Number(localStorage.getItem(key) || 0);
      const best = Math.max(prev, score);
      const bestPct = Math.max(previousBestPct, pct);
      const isNewBest = !hadBest || pct > previousBestPct;
      localStorage.setItem(key, String(best));
      localStorage.setItem(`quiz-best-pct-${sessionMeta.bestKey}`, String(bestPct));
      localStorage.setItem(`quiz-last-${sessionMeta.bestKey}`, String(score));
      localStorage.setItem(`quiz-last-pct-${sessionMeta.bestKey}`, String(pct));
      if (resultBestEl) resultBestEl.textContent = `${bestPct}%`;
      if (resultBestDetailEl) {
        resultBestDetailEl.textContent = isNewBest
          ? "New best · saved on this device"
          : pct === bestPct
            ? "Matched your best"
            : "Saved on this device";
      }
      bestEl.textContent = `Personal best ${bestPct}% · saved in this browser`;
    } catch (_) {
      if (resultBestEl) resultBestEl.textContent = `${pct}%`;
      if (resultBestDetailEl) resultBestDetailEl.textContent = "This session";
      bestEl.textContent = "";
    }
  } else {
    if (resultBestEl) resultBestEl.textContent = "—";
    if (resultBestDetailEl) {
      resultBestDetailEl.textContent = sessionMeta.duel ? "1v1 match" : "Combined session";
    }
    bestEl.textContent = sessionMeta.duel ? "" : "Combined session · no individual best changed";
  }
  updateDailyUI();

  missedEl.replaceChildren();
  if (missed.length > 0) {
    missed.forEach((m) => {
      const item = makeEl("div", "missed-item");
      if (m.card) {
        item.append(makeEl("p", "missed-q", m.card.term));
        item.append(makeEl("p", "missed-a", m.card.definition));
        if (m.picked) item.append(makeEl("p", "missed-picked", `You picked: ${m.picked}`));
      } else if (m.question) {
        item.append(makeEl("p", "missed-q", m.question.question));
        const correctAnswers = m.question.answerOptions
          .filter((o) => o.isCorrect)
          .map((o) => o.text)
          .join(" · ");
        const answer = makeEl("p", "missed-a");
        answer.append(makeEl("b", null, "Answer"), document.createTextNode(` ${correctAnswers}`));
        item.append(answer);
        const rationales = m.question.answerOptions
          .filter((o) => o.isCorrect && o.rationale)
          .map((o) => o.rationale)
          .join(" ");
        if (rationales) item.append(makeEl("p", "missed-r", rationales));
      }
      missedEl.appendChild(item);
    });
  } else {
    const p = document.createElement("p");
    p.textContent = "Nothing missed. Try a harder set or come back tomorrow.";
    missedEl.appendChild(p);
  }

  retryMissedBtn.disabled = missed.length === 0;
  retryMissedBtn.hidden = sessionMeta.duel;
  restartBtn.hidden = sessionMeta.duel;
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
  resultHeading?.focus({ preventScroll: true });
  if (pct >= 70 && !sessionMeta.duel) {
    Sound.win();
    launchConfetti();
  } else if (pct >= 50) {
    Sound.draw();
  } else {
    Sound.lose();
  }
  window.QuizzyOnline?.onLocalFinish({ score, total: order.length });
}

submitBtn.addEventListener("click", submitAnswer);

restartBtn.addEventListener("click", () => start());

retryMissedBtn.addEventListener("click", () => {
  if (!missed.length) return;
  const retryItems = missed.map((m) => ({ quizId: m.quizId, itemIndex: m.itemIndex }));
  start(retryItems);
});

breakBoardEl?.addEventListener("click", (event) => {
  const cell = event.target.closest(".ttt-cell");
  if (cell) playTttCell(Number(cell.dataset.cell));
});
breakNextBtn?.addEventListener("click", continueGameBreak);
document.getElementById("skip-break")?.addEventListener("click", () => {
  if (duelBreakMode) requestFinishDuelBreak();
  else resumeAfterBreak();
});

if (quizSelectEl) {
  quizSelectEl.addEventListener("change", (e) => {
    const newQuizId = e.target.value;
    if (newQuizId && QUIZZES[newQuizId]) navigateToQuiz(newQuizId);
  });
}

document.addEventListener("keydown", (e) => {
  const overlayOpen = ["finals-modal", "shop", "duel", "online-panel", "settings-panel", "grammar-view"].some((id) => {
    const el = document.getElementById(id);
    return el && !el.hidden;
  });
  if (overlayOpen) return;
  if (homeViewEl && !homeViewEl.hidden) return;
  if (e.target.matches("input, textarea, select, [contenteditable='true']")) return;
  if (cardModeActive && flashcardsSectionEl && !flashcardsSectionEl.hidden) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const onCard = e.target === flashcardEl;
    const onOtherControl = !onCard && Boolean(e.target.closest("button, a, input, select, textarea"));
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveFlashcard(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      moveFlashcard(1);
    } else if (!onOtherControl && (e.key === " " || e.key === "Enter")) {
      if (!onCard) {
        e.preventDefault();
        toggleFlashcard();
      }
    } else if (e.key.toLowerCase() === "k") {
      e.preventDefault();
      markFlashcard(true);
    } else if (e.key.toLowerCase() === "r") {
      e.preventDefault();
      markFlashcard(false);
    }
    return;
  }
  if (quizSection.hidden) {
    if (e.key === "Enter" && !resultSection.hidden) {
      if (e.target.closest("button")) return;
      if (!retryMissedBtn.disabled) retryMissedBtn.click();
      else restartBtn.click();
    }
    return;
  }
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= currentOptions.length) {
    select(n - 1);
  } else if (e.key === "Enter") {
    if (e.target === submitBtn) return;
    if (!submitBtn.disabled) {
      e.preventDefault();
      submitAnswer();
    }
  }
});

if (modeCardsBtn) modeCardsBtn.addEventListener("click", () => setMode("cards"));
if (modeForwardBtn) modeForwardBtn.addEventListener("click", () => setMode("forward"));
if (modeReverseBtn) modeReverseBtn.addEventListener("click", () => setMode("reverse"));

if (flashcardEl) flashcardEl.addEventListener("click", toggleFlashcard);
if (flashcardFlipBtn) flashcardFlipBtn.addEventListener("click", toggleFlashcard);
if (flashcardPrevBtn) flashcardPrevBtn.addEventListener("click", () => moveFlashcard(-1));
if (flashcardNextBtn) flashcardNextBtn.addEventListener("click", () => moveFlashcard(1));
if (flashcardKnownBtn) flashcardKnownBtn.addEventListener("click", () => markFlashcard(true));
if (flashcardAgainBtn) flashcardAgainBtn.addEventListener("click", () => markFlashcard(false));
if (flashcardShuffleBtn) flashcardShuffleBtn.addEventListener("click", shuffleFlashcards);
if (flashcardResetBtn) flashcardResetBtn.addEventListener("click", resetKnownCards);

/* --- shop --- */
let shopReturnFocus = null;
function openShop() {
  if (shopEl) {
    shopReturnFocus = document.activeElement;
    const onlinePanel = document.getElementById("online-panel");
    const duelPanel = document.getElementById("duel");
    if (onlinePanel) onlinePanel.hidden = true;
    if (duelPanel) duelPanel.hidden = true;
    shopEl.hidden = false;
    updateCoinsUI();
    document.getElementById("shop-card")?.focus({ preventScroll: true });
  }
}
function closeShop() {
  if (shopEl) shopEl.hidden = true;
  if (shopReturnFocus && document.contains(shopReturnFocus)) {
    shopReturnFocus.focus({ preventScroll: true });
  }
  shopReturnFocus = null;
}
if (shopOpenBtn) shopOpenBtn.addEventListener("click", openShop);
if (shopCloseBtn) shopCloseBtn.addEventListener("click", closeShop);
if (shopEl) {
  shopEl.addEventListener("click", (e) => {
    if (e.target === shopEl) closeShop();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !shopEl.hidden) closeShop();
  });
}

function initDialogFocusTrap() {
  const overlays = ["finals-modal", "shop", "duel", "online-panel"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const open = overlays.find((overlay) => !overlay.hidden);
    if (!open) return;
    const focusable = [...open.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((el) => el.offsetParent !== null);
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeIndex = focusable.indexOf(document.activeElement);
    if (activeIndex === -1) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }
    if (event.shiftKey && activeIndex === 0) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeIndex === focusable.length - 1) {
      event.preventDefault();
      first.focus();
    }
  });
}

// --- blackjack ---
const bjMsgEl = document.getElementById("bj-msg");
const bjDealerEl = document.getElementById("bj-dealer");
const bjPlayerEl = document.getElementById("bj-player");
const bjDealerValEl = document.getElementById("bj-dealer-val");
const bjPlayerValEl = document.getElementById("bj-player-val");
const bjBetEl = document.getElementById("bj-bet");
const bjDealBtn = document.getElementById("bj-deal");
const bjHitBtn = document.getElementById("bj-hit");
const bjStandBtn = document.getElementById("bj-stand");
const bjFreeBtn = document.getElementById("bj-free");
const bjChipsEl = document.getElementById("bj-chips");

let bjBet = 10;
let bjDeck = [];
let bjPlayer = [];
let bjDealer = [];
let bjPhase = "betting"; // "betting" | "player" | "done"
let bjHoleHidden = true;

const BJ_SUITS = ["♠", "♥", "♦", "♣"];
const BJ_RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

function bjNewDeck() {
  const d = [];
  for (const s of BJ_SUITS) for (const r of BJ_RANKS) d.push({ r, s });
  return shuffle(d);
}

function bjValue(hand) {
  let total = 0;
  let aces = 0;
  for (const c of hand) {
    if (c.r === "A") {
      aces++;
      total += 11;
    } else if (["K", "Q", "J"].includes(c.r)) {
      total += 10;
    } else {
      total += Number(c.r);
    }
  }
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }
  return total;
}

function bjIsBlackjack(hand) {
  return hand.length === 2 && bjValue(hand) === 21;
}

function bjCardEl(card, faceDown) {
  const div = document.createElement("div");
  div.className = "bj-card" + (faceDown ? " face-down" : "") + (card && (card.s === "♥" || card.s === "♦") ? " red" : "");
  div.textContent = faceDown ? "" : `${card.r}${card.s}`;
  return div;
}

function bjSetMsg(text) {
  if (bjMsgEl) bjMsgEl.textContent = text;
}

function renderBJ() {
  if (!bjDealerEl || !bjPlayerEl) return;
  bjDealerEl.innerHTML = "";
  bjPlayerEl.innerHTML = "";
  bjDealer.forEach((c, i) => {
    bjDealerEl.appendChild(bjCardEl(c, bjHoleHidden && i === 1 && bjPhase === "player"));
  });
  bjPlayer.forEach((c) => bjPlayerEl.appendChild(bjCardEl(c, false)));
  if (bjDealerValEl) {
    bjDealerValEl.textContent =
      bjDealer.length === 0 ? "" : bjHoleHidden && bjPhase === "player" ? `${bjValue([bjDealer[0]])} + ?` : `${bjValue(bjDealer)}`;
  }
  if (bjPlayerValEl) bjPlayerValEl.textContent = bjPlayer.length === 0 ? "" : `${bjValue(bjPlayer)}`;
  if (bjBetEl) bjBetEl.textContent = `${bjBet}`;
}

function refreshBJ() {
  if (!bjDealBtn) return;
  if (bjFreeBtn) bjFreeBtn.hidden = coins >= 10;
  if (bjPhase === "betting") {
    bjDealBtn.disabled = coins < bjBet || bjBet <= 0;
    bjHitBtn.disabled = true;
    bjStandBtn.disabled = true;
    if (coins < bjBet) {
      bjSetMsg(coins < 10 ? "Out of coins. Answer questions or take 25 below." : "Bet too high for your balance. Lower it or earn more in the quiz.");
    } else if (bjDealer.length === 0 && bjPlayer.length === 0) {
      if (!bjMsgEl.textContent) bjSetMsg("Place a bet to start.");
    }
  } else if (bjPhase === "player") {
    bjDealBtn.disabled = true;
    bjHitBtn.disabled = false;
    bjStandBtn.disabled = false;
  } else {
    bjDealBtn.disabled = coins < bjBet || bjBet <= 0;
    bjHitBtn.disabled = true;
    bjStandBtn.disabled = true;
  }
  renderBJ();
}

function bjDeal() {
  if (bjPhase !== "betting" && bjPhase !== "done") return;
  if (coins < bjBet || bjBet <= 0) {
    refreshBJ();
    return;
  }
  coins -= bjBet;
  saveCoins();
  updateCoinsUI();
  bjDeck = bjNewDeck();
  bjPlayer = [bjDeck.pop(), bjDeck.pop()];
  bjDealer = [bjDeck.pop(), bjDeck.pop()];
  bjPhase = "player";
  bjHoleHidden = true;

  const pBJ = bjIsBlackjack(bjPlayer);
  const dBJ = bjIsBlackjack(bjDealer);
  renderBJ();
  if (pBJ || dBJ) {
    bjHoleHidden = false;
    bjPhase = "done";
    if (pBJ && dBJ) {
      coins += bjBet; // push
      saveCoins();
      bjSetMsg("Both blackjack. Bet returned.");
    } else if (pBJ) {
      const payout = Math.floor(bjBet * 2.5);
      coins += payout;
      saveCoins();
      bjSetMsg(`Blackjack. +${payout - bjBet} coins.`);
      correctSound();
      launchConfetti(30);
    } else {
      bjSetMsg(`Dealer blackjack. You lose ${bjBet} coins.`);
      wrongSound();
    }
    updateCoinsUI();
    refreshBJ();
    return;
  }
  bjSetMsg(`Your move: hit or stand? ${bjBet} coins in play.`);
  refreshBJ();
}

function bjHit() {
  if (bjPhase !== "player") return;
  bjPlayer.push(bjDeck.pop());
  const v = bjValue(bjPlayer);
  if (v > 21) {
    bjHoleHidden = false;
    bjPhase = "done";
    bjSetMsg(`Bust at ${v}. You lose ${bjBet} coins.`);
    wrongSound();
    shakeRails();
  } else if (v === 21) {
    bjStand();
    return;
  } else {
    bjSetMsg(`You have ${v}. Hit or Stand?`);
  }
  updateCoinsUI();
  refreshBJ();
}

function bjStand() {
  if (bjPhase !== "player") return;
  bjHoleHidden = false;
  while (bjValue(bjDealer) < 17) bjDealer.push(bjDeck.pop());
  const p = bjValue(bjPlayer);
  const d = bjValue(bjDealer);
  bjPhase = "done";
  if (d > 21) {
    coins += bjBet * 2;
    saveCoins();
    bjSetMsg(`Dealer busts at ${d}. +${bjBet} coins.`);
    correctSound();
    launchConfetti(30);
  } else if (d > p) {
    bjSetMsg(`Dealer ${d} beats ${p}. You lose ${bjBet} coins.`);
    wrongSound();
  } else if (p > d) {
    coins += bjBet * 2;
    saveCoins();
    bjSetMsg(`You ${p} beat dealer ${d}. +${bjBet} coins.`);
    correctSound();
    launchConfetti(30);
  } else {
    coins += bjBet;
    saveCoins();
    bjSetMsg(`Push at ${p}. Bet returned.`);
  }
  updateCoinsUI();
  refreshBJ();
}

if (bjChipsEl) {
  bjChipsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || bjPhase === "player") return;
    if (btn.id === "bj-max") {
      bjBet = Math.max(10, Math.min(coins, 500));
    } else {
      bjBet = Number(btn.dataset.bet) || 10;
    }
    [...bjChipsEl.querySelectorAll("button")].forEach((b) => b.classList.toggle("active", b === btn));
    refreshBJ();
  });
}
if (bjDealBtn) bjDealBtn.addEventListener("click", bjDeal);
if (bjHitBtn) bjHitBtn.addEventListener("click", bjHit);
if (bjStandBtn) bjStandBtn.addEventListener("click", bjStand);
if (bjFreeBtn) {
  bjFreeBtn.addEventListener("click", () => {
    if (coins >= 10) return;
    coins += 25;
    saveCoins();
    updateCoinsUI();
    bjSetMsg("Took 25 coins. Good luck.");
    refreshBJ();
  });
}

// --- roulette (red / black 1:1, green 14x) ---
const roMsgEl = document.getElementById("ro-msg");
const roWheelEl = document.getElementById("ro-wheel");
const roDotEl = document.getElementById("ro-dot");
const roLabelEl = document.getElementById("ro-label");
const roBetEl = document.getElementById("ro-bet");
const roSpinBtn = document.getElementById("ro-spin");
const roFreeBtn = document.getElementById("ro-free");
const roChipsEl = document.getElementById("ro-chips");
const roColorBtns = {
  red: document.getElementById("ro-red"),
  black: document.getElementById("ro-black"),
  green: document.getElementById("ro-green"),
};

// 15 slots, matches the conic-gradient order: 1 green + 7 red + 7 black
const RO_SLOTS = ["green", "red", "black", "red", "black", "red", "black", "red", "black", "red", "black", "red", "black", "red", "black"];

let roBet = 10;
let roColor = "red";
let roPhase = "idle"; // "idle" | "spinning"
let roRotation = 0;

function roSetMsg(text) {
  if (roMsgEl) roMsgEl.textContent = text;
}

function roShowResult(color) {
  if (roDotEl) roDotEl.className = color;
  if (roLabelEl) roLabelEl.textContent = color.toUpperCase();
}

function roMotionOK() {
  try {
    if (document.body.classList.contains("no-motion")) return false;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  } catch (_) {}
  return true;
}

function refreshRO() {
  if (!roSpinBtn) return;
  const spinning = roPhase === "spinning";
  if (roFreeBtn) roFreeBtn.hidden = coins >= 10;
  if (roBetEl) roBetEl.textContent = `${roBet}`;
  for (const [c, btn] of Object.entries(roColorBtns)) {
    if (!btn) continue;
    btn.classList.toggle("active", c === roColor);
    btn.setAttribute("aria-pressed", String(c === roColor));
    btn.disabled = spinning;
  }
  if (roChipsEl) {
    [...roChipsEl.querySelectorAll("button")].forEach((b) => {
      b.disabled = spinning;
      if (b.id !== "ro-max") b.classList.toggle("active", Number(b.dataset.bet) === roBet);
      else b.classList.remove("active");
    });
  }
  if (spinning) {
    roSpinBtn.disabled = true;
    return;
  }
  roSpinBtn.disabled = coins < roBet || roBet <= 0;
  if (coins < roBet && coins >= 10) {
    roSetMsg("Bet too high for your balance. Lower it or earn more in the quiz.");
  } else if (coins < 10 && roMsgEl && !roMsgEl.textContent) {
    roSetMsg("Out of coins. Answer questions or take 25 below.");
  }
}

function roSelectColor(color) {
  if (roPhase === "spinning") return;
  if (!RO_SLOTS.includes(color) && color !== "red" && color !== "black" && color !== "green") return;
  roColor = color;
  refreshRO();
}

function roSpin() {
  if (roPhase === "spinning") return;
  if (coins < roBet || roBet <= 0) {
    refreshRO();
    return;
  }
  coins -= roBet;
  saveCoins();
  updateCoinsUI();
  roPhase = "spinning";
  refreshRO();
  roSetMsg(`Spinning for ${roColor} · ${roBet} coins.`);

  const idx = Math.floor(Math.random() * RO_SLOTS.length);
  const outcome = RO_SLOTS[idx];
  // pointer sits at top (0deg); slot i center is at i*24+12deg on the wheel
  const target = -(idx * 24 + 12);
  const base = Math.ceil(roRotation / 360) * 360;
  let delta = ((target - base) % 360 + 360) % 360;
  roRotation = base + 360 * 5 + delta; // 5 full turns + land on slot
  const animate = roMotionOK() && roWheelEl;

  const resolve = () => {
    const win = outcome === roColor;
    roShowResult(outcome);
    roPhase = "idle";
    if (win) {
      const mult = outcome === "green" ? 15 : 2; // stake back + profit (green profit = 14x)
      const profit = roBet * (mult - 1);
      coins += roBet * mult;
      saveCoins();
      correctSound();
      if (outcome === "green") {
        roSetMsg(`Green hits. +${profit} coins on a ${roBet} bet.`);
        launchConfetti(30);
      } else {
        roSetMsg(`${outcome[0].toUpperCase() + outcome.slice(1)} hits. +${profit} coins.`);
      }
    } else {
      wrongSound();
      shakeRails();
      roSetMsg(`${outcome[0].toUpperCase() + outcome.slice(1)} hits. You picked ${roColor}. Lost ${roBet} coins.`);
    }
    updateCoinsUI();
    refreshRO();
  };

  if (animate) {
    requestAnimationFrame(() => {
      roWheelEl.style.transform = `rotate(${roRotation}deg)`;
    });
    setTimeout(resolve, 1350);
  } else {
    if (roWheelEl) roWheelEl.style.transform = `rotate(${roRotation}deg)`;
    setTimeout(resolve, 50);
  }
}

if (roChipsEl) {
  roChipsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || roPhase === "spinning") return;
    if (btn.id === "ro-max") {
      roBet = Math.max(10, Math.min(coins, 500));
    } else {
      roBet = Number(btn.dataset.bet) || 10;
    }
    refreshRO();
  });
}
for (const [c, btn] of Object.entries(roColorBtns)) {
  if (btn) btn.addEventListener("click", () => roSelectColor(c));
}
if (roSpinBtn) roSpinBtn.addEventListener("click", roSpin);
if (roFreeBtn) {
  roFreeBtn.addEventListener("click", () => {
    if (coins >= 10) return;
    coins += 25;
    saveCoins();
    updateCoinsUI();
    roSetMsg("Took 25 coins. Good luck.");
    refreshRO();
  });
}

const FINALS_NOTE_KEY = "quizzy-finals-note-dismissed";
let finalsReturnFocus = null;

function finalsNoteDismissed() {
  try {
    return localStorage.getItem(FINALS_NOTE_KEY) === "1";
  } catch (_) {
    return false;
  }
}

function openFinalsModal() {
  if (!finalsModalEl || !finalsModalEl.hidden) return;
  const active = document.activeElement;
  finalsReturnFocus = active && active !== document.body && !finalsModalEl.contains(active) ? active : null;
  for (const id of ["shop", "duel", "online-panel", "settings-panel"]) {
    const overlay = document.getElementById(id);
    if (overlay) overlay.hidden = true;
  }
  document.getElementById("settings-open")?.setAttribute("aria-expanded", "false");
  finalsModalEl.hidden = false;
  finalsCardEl?.focus({ preventScroll: true });
  launchConfetti(40, FINALS_CONFETTI_COLORS);
  launchFinalsBurst(84);
}

function closeFinalsModal() {
  if (!finalsModalEl || finalsModalEl.hidden) return;
  finalsModalEl.hidden = true;
  try {
    localStorage.setItem(FINALS_NOTE_KEY, "1");
  } catch (_) {}
  const target = finalsReturnFocus;
  finalsReturnFocus = null;
  if (target && document.contains(target) && !finalsModalEl.contains(target)) {
    target.focus({ preventScroll: true });
  }
}

function initFinalsModal() {
  if (!finalsModalEl) return;
  document.getElementById("finals-close")?.addEventListener("click", closeFinalsModal);
  document.getElementById("finals-dismiss")?.addEventListener("click", closeFinalsModal);
  finalsReopenBtn?.addEventListener("click", openFinalsModal);
  finalsModalEl.addEventListener("click", (event) => {
    if (event.target === finalsModalEl) closeFinalsModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !finalsModalEl.hidden) {
      event.preventDefault();
      closeFinalsModal();
    }
  });
  if (!finalsNoteDismissed()) openFinalsModal();
}

window.QuizzyApp = {
  startDuelMatch(quizId, questionOrder) {
    const quiz = QUIZZES[quizId];
    if (!quiz || !Array.isArray(questionOrder) || !questionOrder.length) return;
    const validOrder = questionOrder.filter((i) => Number.isInteger(i) && i >= 0 && i < getQuizItemCount(quiz));
    if (validOrder.length !== questionOrder.length) return;
    if (homeViewEl) homeViewEl.hidden = true;
    if (studyViewEl) studyViewEl.hidden = false;
    beginSession(itemsForQuiz(quizId), {
      title: `${quiz.title} · 1v1`,
      quizIds: [quizId],
      bestKey: null,
      duel: true
    }, validOrder);
    updateDailyUI();
    window.scrollTo({ top: 0, behavior: document.body.classList.contains("no-motion") ? "auto" : "smooth" });
    termEl.focus({ preventScroll: true });
  },
  isDuelSession() {
    return sessionMeta.duel;
  },
  applyDuelRoundResult(result) {
    applyDuelRoundResult(result);
  },
  beginDuelBreak(role, atIndex = null) {
    beginDuelBreak(role, atIndex);
  },
  applyDuelBreakMove(cell) {
    applyDuelBreakMove(cell);
  },
  applyDuelBreakTimeout() {
    applyDuelBreakTimeout();
  },
  resumeDuelBreak() {
    if (breakActive && duelBreakMode) resumeAfterBreak();
  }
};

initMotion();
initSound();
initTheme();
initSettings();
initDialogFocusTrap();
initStudyCountdown();
initLibrary();
window.QuizzyGrammar?.init();
updateCoinsUI();
refreshBJ();
refreshRO();
routeFromHash();
initFinalsModal();
