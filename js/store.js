(function () {
  window.CBApp = window.CBApp || {};

  const STORAGE_KEY = "cb_me4511_study_state_v2";
  const MAX_HISTORY = 40;

  function createDefaultState() {
    return {
      theme: "light",
      answered: {},      // { [qId]: { attempts, correct, lastCorrect, lastAnswer: number[], updatedAt } }
      flashcards: {},    // { [qId]: "mastered" | "review" }
      essayProgress: {}, // { [essayId]: { status: "mastered" | "review" | null, note: string, rubric: { [idx]: boolean }, score: number, updatedAt: number } }
      wrongBook: {},     // { [qId]: true }
      examHistory: [],   // [{ id, createdAt, includeCalc, answerMix, essayStructure, mcqScore, essayScore, totalScore, durationUsedSec, correctCount, totalMcq }]
      seenExamMcqIds: [],   // MCQ IDs already drawn in current non-repeating exam cycle
      seenExamEssayIds: [], // Essay IDs already drawn in current non-repeating exam cycle
      configVersion: 3,
      lastExamConfig: {
        includeCalc: true,
        noRepeat: true,
        answerMix: "mixed",        // "mixed" | "7-6-1" | "single"
        essayStructure: "2calc_15", // "2calc_15" | "2calc_21" | "manual"
        durationMin: 0,
        mcqCount: 20,
        calcCount: "auto",         // "auto" | number (0..6)
        priority: "balanced",      // "balanced" | "trap" | "weak"
        chapters: ["c1", "c2", "c3", "c4", "c5", "c6"],
        selectedEssayIds: [],
        showMixer: false
      }
    };
  }

  function hydrateState(incoming) {
    const base = createDefaultState();
    if (!incoming || typeof incoming !== "object") return base;
    const cfg = incoming.lastExamConfig && typeof incoming.lastExamConfig === "object"
      ? Object.assign({}, incoming.lastExamConfig)
      : {};
    // One-time migration to v3 defaults: 20 mixed MCQs in one unified non-repeating pool
    const incomingVer = Number(incoming.configVersion) || 0;
    if (incomingVer < 3) {
      cfg.mcqCount = 20;
      cfg.answerMix = "mixed";
    }
    return {
      theme: incoming.theme === "dark" ? "dark" : "light",
      answered: incoming.answered && typeof incoming.answered === "object" ? incoming.answered : {},
      flashcards: incoming.flashcards && typeof incoming.flashcards === "object" ? incoming.flashcards : {},
      essayProgress: incoming.essayProgress && typeof incoming.essayProgress === "object" ? incoming.essayProgress : {},
      wrongBook: incoming.wrongBook && typeof incoming.wrongBook === "object" ? incoming.wrongBook : {},
      examHistory: Array.isArray(incoming.examHistory) ? incoming.examHistory.slice(0, MAX_HISTORY) : [],
      seenExamMcqIds: Array.isArray(incoming.seenExamMcqIds) ? Array.from(new Set(incoming.seenExamMcqIds)) : [],
      seenExamEssayIds: Array.isArray(incoming.seenExamEssayIds) ? Array.from(new Set(incoming.seenExamEssayIds)) : [],
      configVersion: 3,
      lastExamConfig: Object.assign(base.lastExamConfig, cfg)
    };
  }

  function safeRead() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return hydrateState(JSON.parse(raw));
    } catch (_err) {
      return createDefaultState();
    }
  }

  let state = safeRead();

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore quota or private-mode errors gracefully
    }
  }

  function recordMcqAttempt(qId, isCorrect, selectedAnswers) {
    const prev = state.answered[qId] || { attempts: 0, correct: 0 };
    state.answered[qId] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: Boolean(isCorrect),
      lastAnswer: Array.isArray(selectedAnswers) ? selectedAnswers.slice().sort((a, b) => a - b) : [],
      updatedAt: Date.now()
    };
    if (isCorrect) {
      delete state.wrongBook[qId];
    } else {
      state.wrongBook[qId] = true;
    }
    persist();
  }

  function removeWrong(qId) {
    delete state.wrongBook[qId];
    persist();
  }

  function setFlashcardStatus(qId, status) {
    if (status === "mastered" || status === "review") {
      state.flashcards[qId] = status;
    } else {
      delete state.flashcards[qId];
    }
    persist();
  }

  function saveEssayProgress(essayId, patch) {
    const prev = state.essayProgress[essayId] || { status: null, note: "", inputs: {}, rubric: {}, score: 0 };
    const next = Object.assign({}, prev, patch || {}, { updatedAt: Date.now() });
    if (patch && patch.rubric) {
      next.rubric = Object.assign({}, patch.rubric);
    }
    if (patch && patch.inputs) {
      next.inputs = Object.assign({}, patch.inputs);
    }
    state.essayProgress[essayId] = next;
    persist();
    return next;
  }

  function clearEssayProgress(essayId) {
    delete state.essayProgress[essayId];
    persist();
  }

  function saveExamResult(entry) {
    state.examHistory.unshift(entry);
    if (state.examHistory.length > MAX_HISTORY) {
      state.examHistory = state.examHistory.slice(0, MAX_HISTORY);
    }
    persist();
  }

  function updateExamScore(examId, essayScore, totalScore) {
    const rec = state.examHistory.find((h) => h.id === examId);
    if (!rec) return;
    rec.essayScore = essayScore;
    rec.totalScore = totalScore;
    persist();
  }

  function saveExamConfig(cfg) {
    state.lastExamConfig = Object.assign({}, state.lastExamConfig, cfg);
    persist();
  }

  function setSeenExamIds(mcqIds, essayIds) {
    if (Array.isArray(mcqIds)) {
      state.seenExamMcqIds = Array.from(new Set(mcqIds));
    }
    if (Array.isArray(essayIds)) {
      state.seenExamEssayIds = Array.from(new Set(essayIds));
    }
    persist();
  }

  function resetSeenExamPool() {
    state.seenExamMcqIds = [];
    state.seenExamEssayIds = [];
    persist();
  }

  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    persist();
  }

  function getTheme() {
    return state.theme === "dark" ? "dark" : "light";
  }

  function exportJson() {
    return JSON.stringify({
      app: "cb-me4511-on-thi",
      version: 2,
      exportedAt: new Date().toISOString(),
      state: state
    }, null, 2);
  }

  function importJson(rawText) {
    const parsed = JSON.parse(rawText);
    const incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || typeof incoming !== "object") {
      throw new Error("Dữ liệu JSON không hợp lệ.");
    }
    state = hydrateState(incoming);
    persist();
    return state;
  }

  function resetAll() {
    const currentTheme = state.theme;
    state = createDefaultState();
    state.theme = currentTheme;
    persist();
  }

  CBApp.store = {
    getState: () => state,
    getTheme,
    setTheme,
    recordMcqAttempt,
    removeWrong,
    setFlashcardStatus,
    saveEssayProgress,
    clearEssayProgress,
    saveExamResult,
    updateExamScore,
    saveExamConfig,
    setSeenExamIds,
    resetSeenExamPool,
    exportJson,
    importJson,
    resetAll
  };
})();
