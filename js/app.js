(function () {
  const { chapters, mcqQuestions, essayQuestions, traps, comparisonTables, chapterSummaries, theoryLessons, formulaSheet, store, exam, review } = window.CBApp;
  const LETTERS = ["A", "B", "C", "D"];

  // Local UI state
  let activeView = "exam";
  let currentExam = null;
  let examAnswers = {};
  let examEssayNotes = {};
  let examRubricChecks = {};
  let examSubmitted = false;
  let examSavedId = null;
  let examTimerId = null;
  let examElapsedSec = 0;
  let examRemainingSec = 0;
  let examMcqGrade = null;

  let reviewState = {
    chapter: "all",
    calcMode: "all",      // "none" | "all" | "only"
    answerCount: "all",   // "all" | "1" | "2" | "3" | "4"
    status: "all",        // "all" | "unseen" | "wrong" | "review" | "mastered" | "trap"
    query: "",
    orderIds: null,
    index: 0,
    quizSelection: {},    // { [qId]: number[] }
    quizChecked: {}       // { [qId]: boolean }
  };

  let notesTab = "summary"; // "summary" | "formulas" | "tables" | "traps"
  let notesChapter = "c1";  // "c1".."c6" | "all"
  let notesQuery = "";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }

  function chapterShort(id) {
    const ch = chapters.find((c) => c.id === id);
    return ch ? ch.short : id;
  }

  function renderTags(q, extraHtml) {
    const parts = [`<span class="tag tag-ch">${escapeHtml(chapterShort(q.chapter))}</span>`];
    if (q.hasCalc) parts.push(`<span class="tag tag-calc">Tính toán</span>`);
    if (q.trap) parts.push(`<span class="tag tag-trap">Hay nhầm</span>`);
    if (extraHtml) parts.push(extraHtml);
    return parts.join("");
  }

  function formatAnswerLetters(indices) {
    return (indices || []).slice().sort((a, b) => a - b).map((i) => LETTERS[i]).join(", ");
  }

  const CHECK_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>`;
  const CROSS_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/></svg>`;

  function renderOptionButtons(q, opts) {
    const { selected, revealed, disabled, dataAttr } = opts;
    const selArr = exam.normalizeSelection(selected);
    const expected = exam.getCorrectAnswers(q);
    return q.options.map((opt, oi) => {
      const cls = ["opt-btn"];
      const isSel = selArr.includes(oi);
      const isExp = expected.includes(oi);
      let flagHtml = "";
      let boxIcon = isSel ? CHECK_SVG : "";
      if (!revealed && isSel) cls.push("is-selected");
      if (revealed) {
        if (isExp && isSel) {
          cls.push("is-correct");
          boxIcon = CHECK_SVG;
          flagHtml = `<span class="opt-flag is-ok">Đúng</span>`;
        } else if (isExp && !isSel) {
          cls.push("is-missed");
          boxIcon = CHECK_SVG;
          flagHtml = `<span class="opt-flag is-miss">Thiếu</span>`;
        } else if (!isExp && isSel) {
          cls.push("is-wrong");
          boxIcon = CROSS_SVG;
          flagHtml = `<span class="opt-flag is-err">Sai</span>`;
        }
      }
      const attrs = dataAttr === "exam"
        ? `data-mcq-id="${q.id}" data-opt="${oi}"`
        : `data-rq-opt="${oi}"`;
      return `
        <button type="button" class="${cls.join(" ")}" ${attrs} aria-pressed="${isSel}" ${disabled ? "disabled" : ""}>
          <span class="opt-check" aria-hidden="true">${boxIcon}</span>
          <span class="opt-letter">${LETTERS[oi]}</span>
          <span>${escapeHtml(opt)}</span>
          ${flagHtml}
        </button>
      `;
    }).join("");
  }

  function toggleInSelection(arr, oi) {
    const cur = exam.normalizeSelection(arr);
    return cur.includes(oi) ? cur.filter((x) => x !== oi) : cur.concat(oi).sort((a, b) => a - b);
  }

  function fmtPts(val) {
    return Number(val || 0).toFixed(3).replace(/\.?0+$/, "").replace(".", ",");
  }

  function buildAnswerDiffNote(selected, expected, res) {
    const info = res || exam.scoreQuestionFraction(selected, expected);
    if (info.status === "correct") return "";
    if (info.status === "blank") return " (Chưa chọn đáp án)";
    if (info.status === "wrong") {
      const parts = [`Chọn nhầm: ${formatAnswerLetters(info.wrongPicked)} → mất điểm cả câu`];
      if (info.missed.length) parts.push(`Thiếu: ${formatAnswerLetters(info.missed)}`);
      return ` (${parts.join(" · ")})`;
    }
    const pct = Math.round(info.fraction * 100);
    return ` (Đúng ${info.rightPicked.length}/${expected.length} ý, không chọn sai → ${pct}% điểm · Thiếu: ${formatAnswerLetters(info.missed)})`;
  }

  function getEssayItemScore(item, checkedMap) {
    return item.rubric.reduce((s, r, ri) => s + (checkedMap[ri] ? r.pts : 0), 0);
  }

  function resetToExamSetup() {
    stopTimer();
    currentExam = null;
    renderExamView();
  }

  function toggleReviewQuizOption(q, optIdx) {
    if (reviewState.quizChecked[q.id]) return;
    reviewState.quizSelection[q.id] = toggleInSelection(reviewState.quizSelection[q.id], optIdx);
    renderReviewBody();
  }

  function checkReviewQuizAnswer(q) {
    const sel = exam.normalizeSelection(reviewState.quizSelection[q.id]);
    if (sel.length === 0) {
      showToast("Hãy chọn ít nhất 1 đáp án trước khi kiểm tra.");
      return;
    }
    const expected = exam.getCorrectAnswers(q);
    reviewState.quizChecked[q.id] = true;
    store.recordMcqAttempt(q.id, exam.isExactMatch(sel, expected), sel);
    updateSidebarStats();
    renderReviewBody();
  }

  function applyTheme(theme) {
    store.setTheme(theme);
    const active = store.getTheme();
    document.documentElement.setAttribute("data-theme", active);
    const label = document.getElementById("theme-label");
    if (label) label.textContent = active === "dark" ? "Chế độ sáng" : "Chế độ tối";
  }

  function updateSidebarStats() {
    const stats = review.computeDashboardStats(mcqQuestions, chapters, store.getState());
    const textEl = document.getElementById("sidebar-progress-text");
    const barEl = document.getElementById("sidebar-progress-bar");
    const badgeEl = document.getElementById("wrong-badge");
    if (textEl) textEl.textContent = `${stats.answeredCount}/${stats.total}`;
    if (barEl) barEl.style.width = `${Math.round((stats.answeredCount / stats.total) * 100)}%`;
    if (badgeEl) {
      badgeEl.textContent = stats.wrongCount;
      badgeEl.hidden = stats.wrongCount === 0;
    }
  }

  function stopTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startTimerIfNeeded() {
    stopTimer();
    if (!currentExam || examSubmitted) return;
    examElapsedSec = 0;
    examRemainingSec = currentExam.durationMin > 0 ? currentExam.durationMin * 60 : 0;

    examTimerId = setInterval(() => {
      if (!currentExam || examSubmitted) {
        stopTimer();
        return;
      }
      examElapsedSec += 1;
      const pill = document.getElementById("exam-timer-pill");
      if (currentExam.durationMin > 0) {
        examRemainingSec -= 1;
        if (pill) {
          pill.textContent = exam.formatTime(examRemainingSec);
          pill.classList.toggle("is-urgent", examRemainingSec <= 300);
        }
        if (examRemainingSec <= 0) {
          submitExam(true);
        }
      } else if (pill) {
        pill.textContent = exam.formatTime(examElapsedSec);
      }
    }, 1000);
  }

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isMatch = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("is-active", sec.id === "view-" + viewName);
    });
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActiveView() {
    updateSidebarStats();
    if (activeView === "exam") renderExamView();
    else if (activeView === "review") renderReviewView();
    else if (activeView === "notes") renderNotesView();
    else if (activeView === "progress") renderProgressView();
  }

  // ===================== VIEW 1: EXAM =====================
  function renderExamView() {
    const root = document.getElementById("exam-root");
    if (!currentExam) {
      const cfg = store.getState().lastExamConfig;
      const stats = review.computeDashboardStats(mcqQuestions, chapters, store.getState());
      const activeChapters = Array.isArray(cfg.chapters) && cfg.chapters.length ? cfg.chapters : chapters.map((c) => c.id);
      const selectedEssayIds = Array.isArray(cfg.selectedEssayIds) ? cfg.selectedEssayIds : [];
      const mcqCountCfg = Number(cfg.mcqCount) || 20;
      const priorityCfg = cfg.priority || "balanced";
      const calcCountCfg = cfg.calcCount == null ? "auto" : cfg.calcCount;
      const showMixer = Boolean(cfg.showMixer) || cfg.essayStructure === "manual";
      const perMcqPt = (7 / mcqCountCfg).toFixed(2).replace(/\.00$/, ".0");

      const poolInChapters = mcqQuestions.filter((q) => activeChapters.includes(q.chapter));
      const availTheory = poolInChapters.filter((q) => !q.hasCalc).length;
      const availCalc = poolInChapters.filter((q) => q.hasCalc).length;
      const essayPool = essayQuestions.filter((e) => e.hasCalc).concat(essayQuestions.filter((e) => !e.hasCalc));
      const answerMixCfg = cfg.answerMix || "mixed";
      const noRepeatCfg = cfg.noRepeat !== false;
      const cycleStats = exam.getCycleStats(cfg, store.getState());
      const arityRemText = answerMixCfg === "single"
        ? `1ĐA còn ${cycleStats.byArity[1].remaining}/${cycleStats.byArity[1].total}`
        : `1ĐA: ${cycleStats.byArity[1].remaining} · 2ĐA: ${cycleStats.byArity[2].remaining} · 3ĐA: ${cycleStats.byArity[3].remaining}`;
      const essayRemLabel = cfg.essayStructure === "2calc_21" ? "TL 2đ/1đ" : "TL 1,5đ";
      const manualEssayPts = selectedEssayIds
        .map((id) => essayQuestions.find((e) => e.id === id))
        .filter(Boolean)
        .reduce((s, e) => s + e.points, 0);

      const mixerHtml = showMixer ? `
        <div class="mixer-panel" id="mixer-panel">
          <div class="field-group">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
              <span class="field-label">Chọn chương muốn mix (${activeChapters.length}/${chapters.length} chương · ${availTheory} lý thuyết, ${availCalc} tính toán)</span>
              <div style="display:flex; gap:4px;">
                <button type="button" class="btn-link-subtle" data-ch-preset="all">Chọn hết</button>
                <button type="button" class="btn-link-subtle" data-ch-preset="c13">C1–C3</button>
                <button type="button" class="btn-link-subtle" data-ch-preset="c46">C4–C6</button>
              </div>
            </div>
            <div class="choice-row">
              ${chapters.map((ch) => `
                <button type="button" class="choice-pill ${activeChapters.includes(ch.id) ? "is-active" : ""}" data-mix-ch="${ch.id}">
                  ${escapeHtml(ch.short)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="setup-grid" style="margin-bottom:0;">
            <div class="field-group">
              <span class="field-label">Số câu trắc nghiệm (quy đổi đủ 7.0đ · ~${perMcqPt}đ/câu)</span>
              <div class="choice-row">
                ${[10, 14, 20, 30].map((n) => `
                  <button type="button" class="choice-pill ${mcqCountCfg === n ? "is-active" : ""}" data-mix-count="${n}">
                    ${n === 20 ? "20 câu (chuẩn)" : n + " câu"}
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">Ưu tiên khi bốc câu hỏi</span>
              <div class="choice-row">
                <button type="button" class="choice-pill ${priorityCfg === "balanced" ? "is-active" : ""}" data-mix-prio="balanced">Cân bằng chương</button>
                <button type="button" class="choice-pill ${priorityCfg === "trap" ? "is-active" : ""}" data-mix-prio="trap">Ưu tiên câu bẫy</button>
                <button type="button" class="choice-pill ${priorityCfg === "weak" ? "is-active" : ""}" data-mix-prio="weak">Ưu tiên câu sai/mới</button>
              </div>
            </div>
          </div>

            <div class="field-group">
              <span class="field-label">Cơ cấu số đáp án đúng (luôn ẩn dấu hiệu từng câu)</span>
              <div class="choice-row">
                <button type="button" class="choice-pill ${answerMixCfg === "mixed" ? "is-active" : ""}" data-mix-ans="mixed">Trộn đều 1–3ĐA (1 vòng)</button>
                <button type="button" class="choice-pill ${answerMixCfg === "7-6-1" ? "is-active" : ""}" data-mix-ans="7-6-1">Cũ (7×1ĐA · 6×2ĐA · 1×3ĐA)</button>
                <button type="button" class="choice-pill ${answerMixCfg === "single" ? "is-active" : ""}" data-mix-ans="single">Chỉ 1 đáp án</button>
              </div>
            </div>

          ${cfg.includeCalc ? `
            <div class="field-group">
              <span class="field-label">Số câu tính toán trong phần TN (hiện có ${availCalc} câu trong các chương đã chọn)</span>
              <div class="choice-row">
                <button type="button" class="choice-pill ${calcCountCfg === "auto" ? "is-active" : ""}" data-mix-calc="auto">Tự động</button>
                ${[1, 2, 3, 4, 5].map((k) => `
                  <button type="button" class="choice-pill ${Number(calcCountCfg) === k && calcCountCfg !== "auto" ? "is-active" : ""}" data-mix-calc="${k}">${k} câu</button>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${cfg.essayStructure === "manual" ? `
            <div class="field-group">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                <span class="field-label">Tự chọn câu tự luận (nên chọn đủ 3.0đ)</span>
                <span class="mono" style="font-size:0.84rem; color:${manualEssayPts === 3 ? "var(--mint-soft-text)" : "var(--warn)"};">Đang chọn: ${manualEssayPts.toFixed(1)} / 3.0đ (${selectedEssayIds.length} câu)</span>
              </div>
              <div class="essay-picker-list">
                ${essayPool.map((e) => {
                  const picked = selectedEssayIds.includes(e.id);
                  return `
                    <label class="essay-pick-item ${picked ? "is-picked" : ""}">
                      <input type="checkbox" data-pick-essay="${e.id}" ${picked ? "checked" : ""}>
                      <span style="min-width:0; flex:1;">
                        <span class="tag tag-ch">${escapeHtml(chapterShort(e.chapter))}</span>
                        <span class="tag tag-pts mono">${e.points.toFixed(1)}đ</span>
                        ${e.hasCalc ? `<span class="tag tag-calc">Tính toán</span>` : ""}
                        <span style="display:block; margin-top:4px;">${escapeHtml(e.prompt)}</span>
                      </span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      ` : "";

      root.innerHTML = `
        <header class="page-head">
          <div>
            <h1 class="page-title">Đề thi thử ME4511</h1>
            <p class="page-lead"><strong>20 câu trắc nghiệm (7.0đ: 0,35đ/câu, trộn đều 1–3 đáp án trong 1 vòng — ẩn dấu hiệu từng câu)</strong> + <strong>2 câu tự luận tính toán (3.0đ)</strong>. Chấm theo quy chế thật: chọn đúng 1 phần ý nhận điểm tỉ lệ, <strong>chọn nhầm dù 1 ý = 0đ cả câu</strong>.</p>
          </div>
        </header>

        <div class="panel">
          <div class="setup-grid">
            <div class="field-group">
              <span class="field-label">Câu tính toán trong phần Trắc nghiệm</span>
              <div class="choice-row" role="group" aria-label="Tùy chọn câu hỏi tính toán">
                <button type="button" class="choice-pill ${cfg.includeCalc ? "is-active" : ""}" data-cfg-calc="true">Có tính toán</button>
                <button type="button" class="choice-pill ${!cfg.includeCalc ? "is-active" : ""}" data-cfg-calc="false">Không tính toán (chỉ TN)</button>
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">Phần Tự luận (2 câu tính toán · tổng 3.0 điểm)</span>
              <div class="choice-row" role="group" aria-label="Cấu trúc tự luận">
                <button type="button" class="choice-pill ${cfg.essayStructure === "2calc_15" ? "is-active" : ""}" data-cfg-essay="2calc_15">2 câu (1,5đ + 1,5đ)</button>
                <button type="button" class="choice-pill ${cfg.essayStructure === "2calc_21" ? "is-active" : ""}" data-cfg-essay="2calc_21">2 câu (2đ + 1đ)</button>
                <button type="button" class="choice-pill ${cfg.essayStructure === "manual" ? "is-active" : ""}" data-cfg-essay="manual">Tự chọn câu</button>
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">Đồng hồ làm bài</span>
              <div class="choice-row" role="group" aria-label="Thời gian làm bài">
                <button type="button" class="choice-pill ${Number(cfg.durationMin) === 0 ? "is-active" : ""}" data-cfg-time="0">Không giới hạn</button>
                <button type="button" class="choice-pill ${Number(cfg.durationMin) === 45 ? "is-active" : ""}" data-cfg-time="45">45 phút</button>
                <button type="button" class="choice-pill ${Number(cfg.durationMin) === 60 ? "is-active" : ""}" data-cfg-time="60">60 phút</button>
                <button type="button" class="choice-pill ${Number(cfg.durationMin) === 90 ? "is-active" : ""}" data-cfg-time="90">90 phút</button>
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">Phạm vi ngân hàng</span>
              <div class="panel-soft" style="padding:10px 14px; font-size:0.88rem; color:var(--text-secondary);">
                <strong style="color:var(--text);">${stats.total}</strong> câu TN (${stats.singleCount}×1ĐA · ${stats.doubleCount}×2ĐA · ${stats.tripleCount}×3ĐA · ${stats.total - stats.singleCount - stats.doubleCount - stats.tripleCount}×4ĐA · ${stats.calcCount} tính toán) và <strong style="color:var(--text);">${essayQuestions.filter((e) => e.hasCalc).length}</strong> bài tự luận tính toán.
              </div>
            </div>
          </div>

          <div style="margin-bottom:14px; display:flex; flex-wrap:wrap; align-items:center; gap:10px; justify-content:space-between;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
              <button type="button" class="btn btn-sm" id="btn-toggle-mixer" aria-expanded="${showMixer}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>
                ${showMixer ? "Ẩn tùy chỉnh mix đề" : "Tự mix đề nâng cao (chọn chương, số câu, ưu tiên bẫy/câu sai)"}
              </button>
              <button type="button" class="choice-pill ${noRepeatCfg ? "is-active" : ""}" id="btn-toggle-norepeat" aria-pressed="${noRepeatCfg}">
                Không lặp câu đã ra: ${noRepeatCfg ? "Bật" : "Tắt"}
              </button>
            </div>
            ${noRepeatCfg ? `
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:0.84rem; color:var(--text-secondary);">
                <span>Chưa ra vòng này: <strong class="mono" style="color:var(--text);">${cycleStats.mcqRemaining}/${cycleStats.mcqTotal}</strong> TN (${arityRemText})${cfg.essayStructure !== "manual" ? ` · <strong class="mono" style="color:var(--text);">${cycleStats.essayRemaining}/${cycleStats.essayTotal}</strong> ${essayRemLabel}` : ""}</span>
                ${cycleStats.anySeen ? `<button type="button" class="btn-link-subtle" id="btn-reset-cycle">Đặt lại vòng đề</button>` : ""}
              </div>
            ` : ""}
          </div>

          ${mixerHtml}

          <div class="action-bar">
            <div style="font-size:0.88rem; color:var(--text-secondary);">
              Độ chính xác hiện tại: <strong class="mono" style="color:var(--text);">${stats.accuracyPct}%</strong> · Câu hay sai: <strong class="mono" style="color:var(--text);">${stats.wrongCount}</strong>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button type="button" class="btn" id="btn-go-quick-review">Ôn nhanh trước</button>
              <button type="button" class="btn btn-primary" id="btn-start-exam">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                Tạo đề &amp; bắt đầu
              </button>
            </div>
          </div>
        </div>

        <div class="summary-line">
          <span>Ghi chú bẫy lớn: <strong>Active / Passive</strong> khác tên giữa slide thầy An và slide thầy Tuấn — xem trước tại mục <strong>Lý thuyết &amp; Bẫy</strong>.</span>
        </div>
      `;

      root.querySelectorAll("[data-cfg-calc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.saveExamConfig({ includeCalc: btn.dataset.cfgCalc === "true" });
          renderExamView();
        });
      });
      root.querySelectorAll("[data-cfg-essay]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const struct = btn.dataset.cfgEssay;
          store.saveExamConfig({
            essayStructure: struct,
            showMixer: struct === "manual" ? true : cfg.showMixer
          });
          renderExamView();
        });
      });
      root.querySelectorAll("[data-cfg-time]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.saveExamConfig({ durationMin: Number(btn.dataset.cfgTime) });
          renderExamView();
        });
      });

      const mixerToggle = document.getElementById("btn-toggle-mixer");
      if (mixerToggle) mixerToggle.addEventListener("click", () => {
        store.saveExamConfig({ showMixer: !showMixer });
        renderExamView();
      });

      const noRepeatToggle = document.getElementById("btn-toggle-norepeat");
      if (noRepeatToggle) noRepeatToggle.addEventListener("click", () => {
        store.saveExamConfig({ noRepeat: !noRepeatCfg });
        renderExamView();
      });

      const resetCycleBtn = document.getElementById("btn-reset-cycle");
      if (resetCycleBtn) resetCycleBtn.addEventListener("click", () => {
        if (window.confirm("Đặt lại danh sách các câu đã xuất hiện để bốc lại từ đầu vòng mới?")) {
          store.resetSeenExamPool();
          renderExamView();
          showToast("Đã đặt lại vòng đề — tất cả câu hỏi sẵn sàng cho vòng mới.");
        }
      });

      root.querySelectorAll("[data-ch-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = btn.dataset.chPreset;
          const next = p === "c13" ? ["c1", "c2", "c3"] : p === "c46" ? ["c4", "c5", "c6"] : chapters.map((c) => c.id);
          store.saveExamConfig({ chapters: next });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-mix-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.mixCh;
          let next = activeChapters.slice();
          if (next.includes(cid)) {
            if (next.length === 1) {
              showToast("Phải giữ ít nhất 1 chương để tạo đề.");
              return;
            }
            next = next.filter((id) => id !== cid);
          } else {
            next.push(cid);
          }
          store.saveExamConfig({ chapters: next });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-mix-count]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.saveExamConfig({ mcqCount: Number(btn.dataset.mixCount) });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-mix-prio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.saveExamConfig({ priority: btn.dataset.mixPrio });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-mix-ans]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.saveExamConfig({ answerMix: btn.dataset.mixAns });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-mix-calc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.mixCalc === "auto" ? "auto" : Number(btn.dataset.mixCalc);
          store.saveExamConfig({ calcCount: val });
          renderExamView();
        });
      });

      root.querySelectorAll("[data-pick-essay]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const eid = cb.dataset.pickEssay;
          const cur = new Set(selectedEssayIds);
          if (cb.checked) cur.add(eid);
          else cur.delete(eid);
          store.saveExamConfig({ selectedEssayIds: Array.from(cur) });
          renderExamView();
        });
      });

      document.getElementById("btn-go-quick-review").addEventListener("click", () => switchView("review"));
      document.getElementById("btn-start-exam").addEventListener("click", startNewExam);
      return;
    }

    const answeredMcqCount = currentExam.mcqs.filter((q) => exam.normalizeSelection(examAnswers[q.id]).length > 0).length;
    const essayScore = examSubmitted ? exam.scoreEssays(currentExam, examRubricChecks) : 0;
    const totalScore = examSubmitted && examMcqGrade ? Number((examMcqGrade.score + essayScore).toFixed(2)) : 0;
    const timerDisplay = currentExam.durationMin > 0
      ? exam.formatTime(examRemainingSec)
      : exam.formatTime(examElapsedSec);

    const topBarHtml = `
      <div class="exam-topbar">
        <div class="exam-meta">
          <span class="timer-pill ${currentExam.durationMin > 0 && examRemainingSec <= 300 ? "is-urgent" : ""}" id="exam-timer-pill">${timerDisplay}</span>
          <span>TN: <strong class="mono" id="exam-answered-count">${answeredMcqCount}/${currentExam.mcqs.length}</strong></span>
          <span>· ${currentExam.includeCalc ? "Có tính toán" : "Không tính toán"}</span>
          <span>· Tự luận: ${escapeHtml(exam.structureLabel(currentExam.essayStructure))}</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${examSubmitted
            ? `<button type="button" class="btn btn-sm" id="btn-save-score">Cập nhật điểm lưu</button>
               <button type="button" class="btn btn-primary btn-sm" id="btn-new-exam">Tạo đề mới</button>`
            : `<button type="button" class="btn btn-sm" id="btn-cancel-exam">Quay lại</button>
               <button type="button" class="btn btn-primary btn-sm" id="btn-submit-exam">Nộp bài &amp; chấm TN</button>`
          }
        </div>
      </div>
    `;

    const scoreBannerHtml = examSubmitted && examMcqGrade ? `
      <div class="score-banner" role="region" aria-label="Kết quả bài thi">
        <div class="score-cell">
          <span class="score-label">Trắc nghiệm (${examMcqGrade.correctCount} đủ · ${examMcqGrade.partialCount} một phần / ${examMcqGrade.total} câu)</span>
          <span class="score-val">${examMcqGrade.score.toFixed(2)} / 7.0</span>
        </div>
        <div class="score-cell">
          <span class="score-label">Tự luận (tự tick theo rubric bên dưới)</span>
          <span class="score-val" id="essay-score-live">${essayScore.toFixed(2)} / ${(currentExam.essayMaxPts || 3).toFixed(1)}</span>
        </div>
        <div class="score-cell is-total">
          <span class="score-label">Tổng điểm dự kiến</span>
          <span class="score-val" id="total-score-live">${totalScore.toFixed(2)} / ${(7 + (currentExam.essayMaxPts || 3)).toFixed(1).replace(/\.0$/, "")}</span>
        </div>
      </div>
    ` : "";

    const mcqHtml = currentExam.mcqs.map((q, idx) => {
      const sel = exam.normalizeSelection(examAnswers[q.id]);
      const expected = exam.getCorrectAnswers(q);
      const detail = examSubmitted && examMcqGrade ? examMcqGrade.details[idx] : null;
      const opts = renderOptionButtons(q, {
        selected: sel,
        revealed: examSubmitted,
        disabled: examSubmitted,
        dataAttr: "exam"
      });

      let statusTag = "";
      if (examSubmitted && detail) {
        if (detail.status === "correct") {
          statusTag = `<span class="tag tag-ch">Đúng đủ +${fmtPts(detail.earnedPts)}đ</span>`;
        } else if (detail.status === "partial") {
          statusTag = `<span class="tag tag-calc">Đúng ${detail.rightPicked.length}/${detail.expected.length} ý +${fmtPts(detail.earnedPts)}đ</span>`;
        } else if (detail.status === "wrong") {
          statusTag = `<span class="tag tag-wrong">0đ · Chọn nhầm</span>`;
        } else {
          statusTag = `<span class="tag tag-wrong">Bỏ trống · 0đ</span>`;
        }
      }

      return `
        <article class="q-card">
          <div class="q-head">
            <span class="q-num">Câu ${idx + 1}</span>
            ${renderTags(q, statusTag)}
          </div>
          <p class="q-prompt">${escapeHtml(q.prompt)}</p>
          <div class="opt-list">${opts}</div>
          ${examSubmitted ? `
            <div class="explain-box">
              <strong>Đáp án đúng: ${formatAnswerLetters(expected)}${escapeHtml(buildAnswerDiffNote(sel, expected, detail))}.</strong> ${escapeHtml(q.explanation)}
              <div class="source-line">Nguồn: ${escapeHtml(q.source)}</div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    const essayHtml = currentExam.essays.map((item, idx) => {
      const note = examEssayNotes[item.id] || "";
      const checked = examRubricChecks[item.id] || {};
      const itemEarned = getEssayItemScore(item, checked);

      const rubricHtml = examSubmitted ? `
        <div class="rubric-box">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:0.9rem;">Tự chấm theo ý chính (rubric)</strong>
            <span class="mono" style="font-size:0.86rem; color:var(--mint-soft-text);" id="essay-item-pts-${item.id}">${itemEarned.toFixed(2)} / ${item.points.toFixed(1)}đ</span>
          </div>
          ${item.rubric.map((r, ri) => `
            <label class="rubric-item">
              <input type="checkbox" data-essay-id="${item.id}" data-rubric-idx="${ri}" ${checked[ri] ? "checked" : ""}>
              <span>${escapeHtml(r.text)}</span>
              <span class="rubric-pts">+${r.pts.toFixed(2)}đ</span>
            </label>
          `).join("")}
          <div class="model-answer"><strong>Đáp án gợi ý:</strong>\n${escapeHtml(item.modelAnswer)}</div>
          <div style="margin-top:6px; font-size:0.8rem; color:var(--text-muted);">Nguồn: ${escapeHtml(item.source)}</div>
        </div>
      ` : "";

      return `
        <article class="q-card">
          <div class="q-head">
            <span class="q-num">Tự luận ${idx + 1}</span>
            <span class="tag tag-ch">${escapeHtml(chapterShort(item.chapter))}</span>
            <span class="tag tag-pts mono">${item.points.toFixed(1)} điểm</span>
            ${item.hasCalc ? `<span class="tag tag-calc">Tính toán</span>` : ""}
          </div>
          <p class="q-prompt">${escapeHtml(item.prompt)}</p>
          <textarea class="essay-textarea" data-essay-note="${item.id}" placeholder="Gạch nhanh các ý chính của bạn trước khi bấm nộp bài để tự đối chiếu rubric..." ${examSubmitted ? "readonly" : ""}>${escapeHtml(note)}</textarea>
          ${rubricHtml}
        </article>
      `;
    }).join("");

    root.innerHTML = `
      ${topBarHtml}
      ${scoreBannerHtml}
      <h2 class="section-title" style="margin-top:8px;">Phần I — Trắc nghiệm (${currentExam.mcqs.length} câu · 7.0 điểm)</h2>
      ${mcqHtml}
      <h2 class="section-title">Phần II — Tự luận (${(currentExam.essayMaxPts || 3).toFixed(1)} điểm · ${escapeHtml(exam.structureLabel(currentExam.essayStructure))})</h2>
      ${essayHtml}
      ${!examSubmitted ? `
        <div class="action-bar" style="margin-top:20px;">
          <span style="font-size:0.9rem; color:var(--text-secondary);">Đã chọn <strong id="exam-answered-count-bottom">${answeredMcqCount}/${currentExam.mcqs.length}</strong> câu trắc nghiệm.</span>
          <button type="button" class="btn btn-primary" id="btn-submit-exam-bottom">Nộp bài &amp; mở đáp án tự luận</button>
        </div>
      ` : ""}
    `;

    root.querySelectorAll("[data-mcq-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (examSubmitted) return;
        const qId = btn.dataset.mcqId;
        const oi = Number(btn.dataset.opt);
        const nextSel = toggleInSelection(examAnswers[qId], oi);
        examAnswers[qId] = nextSel;
        root.querySelectorAll(`[data-mcq-id="${qId}"]`).forEach((b) => {
          const isOn = nextSel.includes(Number(b.dataset.opt));
          b.classList.toggle("is-selected", isOn);
          b.setAttribute("aria-pressed", String(isOn));
          const chk = b.querySelector(".opt-check");
          if (chk) chk.innerHTML = isOn ? CHECK_SVG : "";
        });
        const doneCount = currentExam.mcqs.filter((q) => exam.normalizeSelection(examAnswers[q.id]).length > 0).length;
        const topCnt = document.getElementById("exam-answered-count");
        const botCnt = document.getElementById("exam-answered-count-bottom");
        if (topCnt) topCnt.textContent = `${doneCount}/${currentExam.mcqs.length}`;
        if (botCnt) botCnt.textContent = `${doneCount}/${currentExam.mcqs.length}`;
      });
    });

    root.querySelectorAll("[data-essay-note]").forEach((ta) => {
      ta.addEventListener("input", () => {
        examEssayNotes[ta.dataset.essayNote] = ta.value;
      });
    });

    root.querySelectorAll("[data-rubric-idx]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const eid = cb.dataset.essayId;
        const ri = Number(cb.dataset.rubricIdx);
        if (!examRubricChecks[eid]) examRubricChecks[eid] = {};
        examRubricChecks[eid][ri] = cb.checked;
        const eScore = exam.scoreEssays(currentExam, examRubricChecks);
        const item = currentExam.essays.find((x) => x.id === eid);
        const itemPts = getEssayItemScore(item, examRubricChecks[eid]);
        const itemEl = document.getElementById("essay-item-pts-" + eid);
        const essayEl = document.getElementById("essay-score-live");
        const totalEl = document.getElementById("total-score-live");
        if (itemEl) itemEl.textContent = `${itemPts.toFixed(2)} / ${item.points.toFixed(1)}đ`;
        if (essayEl) essayEl.textContent = `${eScore.toFixed(2)} / ${(currentExam.essayMaxPts || 3).toFixed(1)}`;
        if (totalEl && examMcqGrade) totalEl.textContent = `${(examMcqGrade.score + eScore).toFixed(2)} / ${(7 + (currentExam.essayMaxPts || 3)).toFixed(1).replace(/\.0$/, "")}`;
        syncSavedExamScore();
      });
    });

    const btnCancel = document.getElementById("btn-cancel-exam");
    if (btnCancel) btnCancel.addEventListener("click", resetToExamSetup);

    const btnSubmit = document.getElementById("btn-submit-exam");
    if (btnSubmit) btnSubmit.addEventListener("click", () => submitExam(false));
    const btnSubmitBottom = document.getElementById("btn-submit-exam-bottom");
    if (btnSubmitBottom) btnSubmitBottom.addEventListener("click", () => submitExam(false));

    const btnNew = document.getElementById("btn-new-exam");
    if (btnNew) btnNew.addEventListener("click", resetToExamSetup);

    const btnSave = document.getElementById("btn-save-score");
    if (btnSave) btnSave.addEventListener("click", () => {
      syncSavedExamScore();
      showToast("Đã cập nhật điểm tổng vào lịch sử.");
    });
  }

  function startNewExam() {
    const cfg = store.getState().lastExamConfig;
    currentExam = exam.buildExam(cfg, store.getState());
    if (currentExam.noRepeat) {
      store.setSeenExamIds(currentExam.nextSeenMcqIds, currentExam.nextSeenEssayIds);
    }
    examAnswers = {};
    examEssayNotes = {};
    examRubricChecks = {};
    examSubmitted = false;
    examSavedId = null;
    examMcqGrade = null;
    startTimerIfNeeded();
    renderExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (currentExam.noRepeat && currentExam.poolReset) {
      const notes = [];
      const mb = currentExam.poolReset.mcqBuckets || [];
      const ep = currentExam.poolReset.essayPoints || [];
      mb.forEach((b) => {
        if (b === 1 || b === 2 || b === 3) notes.push(`TN ${b}ĐA`);
        else if (b === "all") notes.push("TN");
      });
      ep.forEach((p) => notes.push(`TL ${String(p).replace(".", ",")}đ`));
      if (notes.length > 0) {
        showToast(`Đã ra hết nhóm ${notes.join(", ")} — tự động mở vòng mới cho nhóm đó!`);
      }
    }
  }

  function syncSavedExamScore() {
    if (!currentExam || !examMcqGrade || !examSavedId) return;
    const eScore = exam.scoreEssays(currentExam, examRubricChecks);
    store.updateExamScore(examSavedId, eScore, Number((examMcqGrade.score + eScore).toFixed(2)));
  }

  function submitExam(autoByTimer) {
    if (!currentExam || examSubmitted) return;
    stopTimer();
    examSubmitted = true;
    examMcqGrade = exam.gradeMcqs(currentExam, examAnswers);

    examMcqGrade.details.forEach((d) => {
      store.recordMcqAttempt(d.qId, d.isCorrect, d.selected);
    });

    examSavedId = currentExam.id;
    store.saveExamResult({
      id: examSavedId,
      createdAt: new Date().toISOString(),
      includeCalc: currentExam.includeCalc,
      essayStructure: currentExam.essayStructure,
      mcqScore: examMcqGrade.score,
      essayScore: 0,
      totalScore: examMcqGrade.score,
      correctCount: examMcqGrade.correctCount,
      totalMcq: examMcqGrade.total,
      durationUsedSec: examElapsedSec
    });

    updateSidebarStats();
    renderExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(autoByTimer
      ? "Hết giờ! Đã tự động nộp bài."
      : `Đã chấm trắc nghiệm: ${examMcqGrade.score.toFixed(2)}/7.0đ (${examMcqGrade.correctCount} đủ, ${examMcqGrade.partialCount} một phần, ${examMcqGrade.wrongCount} chọn nhầm).`);
  }

  // ===================== VIEW 2: QUICK REVIEW =====================
  function getFilteredReviewList() {
    const base = review.filterMcqs(mcqQuestions, reviewState, store.getState());
    if (!reviewState.orderIds) return base;
    const byId = new Map(base.map((q) => [q.id, q]));
    const ordered = [];
    reviewState.orderIds.forEach((id) => {
      if (byId.has(id)) {
        ordered.push(byId.get(id));
        byId.delete(id);
      }
    });
    byId.forEach((q) => ordered.push(q));
    return ordered;
  }

  function renderReviewView() {
    const root = document.getElementById("review-root");
    root.innerHTML = `
      <header class="page-head">
        <div>
          <h1 class="page-title">Ôn tập nhanh theo chương</h1>
          <p class="page-lead">Tích vào các ô vuông bạn chọn rồi bấm <strong>OK · Xem đáp án</strong> để đối chiếu ngay. Phím tắt: <span class="mono">1–4</span> tích chọn, <span class="mono">Enter</span> xem đáp án, <span class="mono">←/→</span> chuyển câu.</p>
        </div>
      </header>

      <div class="filter-bar">
        <select class="filter-select" id="rev-chapter" aria-label="Lọc theo chương">
          <option value="all" ${reviewState.chapter === "all" ? "selected" : ""}>Tất cả chương</option>
          ${chapters.map((ch) => `<option value="${ch.id}" ${reviewState.chapter === ch.id ? "selected" : ""}>${escapeHtml(ch.short)}: ${escapeHtml(ch.title)}</option>`).join("")}
        </select>

        <div class="segmented" role="group" aria-label="Chọn có hoặc không tính toán">
          <button type="button" class="seg-btn ${reviewState.calcMode === "none" ? "is-active" : ""}" data-rcalc="none">Không tính toán</button>
          <button type="button" class="seg-btn ${reviewState.calcMode === "all" ? "is-active" : ""}" data-rcalc="all">Có tính toán</button>
          <button type="button" class="seg-btn ${reviewState.calcMode === "only" ? "is-active" : ""}" data-rcalc="only">Chỉ tính toán</button>
        </div>

        <select class="filter-select" id="rev-anscount" aria-label="Lọc theo số đáp án đúng">
          <option value="all" ${reviewState.answerCount === "all" ? "selected" : ""}>Mọi loại (1–4 ĐA)</option>
          <option value="1" ${reviewState.answerCount === "1" ? "selected" : ""}>Chỉ 1 đáp án</option>
          <option value="2" ${reviewState.answerCount === "2" ? "selected" : ""}>Chỉ 2 đáp án</option>
          <option value="3" ${reviewState.answerCount === "3" ? "selected" : ""}>Chỉ 3 đáp án</option>
          <option value="4" ${reviewState.answerCount === "4" ? "selected" : ""}>Chỉ 4 đáp án</option>
        </select>

        <select class="filter-select" id="rev-status" aria-label="Lọc trạng thái">
          <option value="all" ${reviewState.status === "all" ? "selected" : ""}>Tất cả trạng thái</option>
          <option value="trap" ${reviewState.status === "trap" ? "selected" : ""}>Chỉ câu bẫy hay nhầm</option>
          <option value="wrong" ${reviewState.status === "wrong" ? "selected" : ""}>Sổ tay câu sai</option>
          <option value="review" ${reviewState.status === "review" ? "selected" : ""}>Cần ôn lại</option>
          <option value="mastered" ${reviewState.status === "mastered" ? "selected" : ""}>Đã nhớ</option>
          <option value="unseen" ${reviewState.status === "unseen" ? "selected" : ""}>Chưa làm</option>
        </select>

        <input type="search" class="search-input" id="rev-query" placeholder="Tìm từ khóa (vd: Wheatstone, Gray, RTD)..." value="${escapeHtml(reviewState.query)}">

        <button type="button" class="btn btn-sm" id="rev-shuffle">Trộn thứ tự</button>
      </div>

      <div id="review-body"></div>
    `;

    root.querySelectorAll("[data-rcalc]").forEach((b) => {
      b.addEventListener("click", () => {
        reviewState.calcMode = b.dataset.rcalc;
        reviewState.index = 0;
        root.querySelectorAll("[data-rcalc]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderReviewBody();
      });
    });
    document.getElementById("rev-chapter").addEventListener("change", (e) => {
      reviewState.chapter = e.target.value;
      reviewState.index = 0;
      renderReviewBody();
    });
    document.getElementById("rev-anscount").addEventListener("change", (e) => {
      reviewState.answerCount = e.target.value;
      reviewState.index = 0;
      renderReviewBody();
    });
    document.getElementById("rev-status").addEventListener("change", (e) => {
      reviewState.status = e.target.value;
      reviewState.index = 0;
      renderReviewBody();
    });
    document.getElementById("rev-query").addEventListener("input", (e) => {
      reviewState.query = e.target.value;
      reviewState.index = 0;
      renderReviewBody();
    });
    document.getElementById("rev-shuffle").addEventListener("click", () => {
      reviewState.orderIds = exam.shuffle(mcqQuestions).map((q) => q.id);
      reviewState.index = 0;
      showToast("Đã trộn ngẫu nhiên thứ tự câu hỏi.");
      renderReviewBody();
    });

    renderReviewBody();
  }

  function renderReviewBody() {
    const body = document.getElementById("review-body");
    if (!body) return;
    const list = getFilteredReviewList();
    if (reviewState.index >= list.length) reviewState.index = 0;

    let bodyHtml = "";
    if (list.length === 0) {
      bodyHtml = `
        <div class="empty-state">
          <p style="margin:0 0 12px;">Không có câu hỏi nào khớp bộ lọc hiện tại.</p>
          <button type="button" class="btn btn-sm" id="rev-reset-filter">Xóa bộ lọc</button>
        </div>
      `;
    } else {
      const q = list[reviewState.index];
      const sel = exam.normalizeSelection(reviewState.quizSelection[q.id]);
      const expected = exam.getCorrectAnswers(q);
      const isChecked = Boolean(reviewState.quizChecked[q.id]);
      const qScore = isChecked ? exam.scoreQuestionFraction(sel, expected) : null;
      const fcStatus = store.getState().flashcards[q.id];
      const statusBadge = fcStatus === "mastered"
        ? `<span class="tag tag-ch">Đã nhớ</span>`
        : fcStatus === "review"
          ? `<span class="tag tag-trap">Cần ôn lại</span>`
          : "";
      const optsHtml = renderOptionButtons(q, {
        selected: sel,
        revealed: isChecked,
        disabled: isChecked,
        dataAttr: "review"
      });

      bodyHtml = `
        <div class="q-card">
          <div class="q-head" style="justify-content:space-between;">
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span class="q-num">Câu ${reviewState.index + 1}/${list.length}</span>
              ${renderTags(q, statusBadge)}
            </div>
            ${isChecked ? `<button type="button" class="btn btn-sm" id="rq-retry">Làm lại câu này</button>` : ""}
          </div>
          <p class="q-prompt">${escapeHtml(q.prompt)}</p>
          <div class="opt-list">${optsHtml}</div>
          ${!isChecked ? `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:14px;">
              <span style="font-size:0.86rem; color:var(--text-muted);">Đã tích: <strong class="mono">${sel.length ? formatAnswerLetters(sel) : "Chưa chọn"}</strong></span>
              <button type="button" class="btn btn-primary" id="rq-check">OK · Xem đáp án</button>
            </div>
          ` : `
            <div class="explain-box">
              <strong>${qScore.status === "correct" ? "Chính xác đủ ý!" : qScore.status === "partial" ? "Đúng một phần!" : "Mất điểm (chọn nhầm)!"} Đáp án đúng: ${formatAnswerLetters(expected)}${escapeHtml(buildAnswerDiffNote(sel, expected, qScore))}.</strong> ${escapeHtml(q.explanation)}
              <div class="source-line">Nguồn: ${escapeHtml(q.source)}</div>
            </div>
          `}
        </div>

        <div class="fc-controls">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="fc-prev" ${reviewState.index === 0 ? "disabled" : ""}>← Câu trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="fc-next" ${reviewState.index >= list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="fc-mark-review">Cần ôn lại</button>
            <button type="button" class="btn btn-sm" id="fc-mark-mastered">Đã nhớ</button>
          </div>
        </div>
      `;
    }

    body.innerHTML = bodyHtml;

    const resetBtn = document.getElementById("rev-reset-filter");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      reviewState.chapter = "all";
      reviewState.calcMode = "all";
      reviewState.answerCount = "all";
      reviewState.status = "all";
      reviewState.query = "";
      reviewState.index = 0;
      renderReviewView();
    });

    const prevBtn = document.getElementById("fc-prev");
    if (prevBtn) prevBtn.addEventListener("click", () => {
      if (reviewState.index > 0) {
        reviewState.index -= 1;
        renderReviewBody();
      }
    });
    const nextBtn = document.getElementById("fc-next");
    if (nextBtn) nextBtn.addEventListener("click", () => {
      if (reviewState.index < list.length - 1) {
        reviewState.index += 1;
        renderReviewBody();
      }
    });

    const markReview = document.getElementById("fc-mark-review");
    if (markReview && list[reviewState.index]) {
      markReview.addEventListener("click", () => {
        store.setFlashcardStatus(list[reviewState.index].id, "review");
        if (reviewState.index < list.length - 1) reviewState.index += 1;
        showToast("Đã đánh dấu: Cần ôn lại.");
        renderReviewBody();
      });
    }

    const markMastered = document.getElementById("fc-mark-mastered");
    if (markMastered && list[reviewState.index]) {
      markMastered.addEventListener("click", () => {
        store.setFlashcardStatus(list[reviewState.index].id, "mastered");
        if (reviewState.index < list.length - 1) reviewState.index += 1;
        showToast("Đã đánh dấu: Đã nhớ.");
        renderReviewBody();
      });
    }

    body.querySelectorAll("[data-rq-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleReviewQuizOption(list[reviewState.index], Number(btn.dataset.rqOpt));
      });
    });

    const checkBtn = document.getElementById("rq-check");
    if (checkBtn && list[reviewState.index]) {
      checkBtn.addEventListener("click", () => checkReviewQuizAnswer(list[reviewState.index]));
    }

    const retryBtn = document.getElementById("rq-retry");
    if (retryBtn && list[reviewState.index]) {
      retryBtn.addEventListener("click", () => {
        delete reviewState.quizSelection[list[reviewState.index].id];
        delete reviewState.quizChecked[list[reviewState.index].id];
        renderReviewBody();
      });
    }
  }

  // ===================== VIEW 3: THEORY LESSONS, FORMULAS, TABLES & TRAPS =====================
  function renderNotesView() {
    const root = document.getElementById("notes-root");
    root.innerHTML = `
      <header class="page-head">
        <div>
          <h1 class="page-title">Học lý thuyết, Công thức &amp; Bẫy</h1>
          <p class="page-lead">Hệ thống bài học đầy đủ 6 chương kèm công thức tính toán, ví dụ mẫu đề thi thật, bảng so sánh và ${traps.length} bẫy dễ nhầm.</p>
        </div>
      </header>

      <div class="filter-bar">
        <div class="segmented" role="tablist" aria-label="Danh mục học lý thuyết">
          <button type="button" class="seg-btn ${notesTab === "summary" ? "is-active" : ""}" data-ntab="summary">Học theo chương</button>
          <button type="button" class="seg-btn ${notesTab === "formulas" ? "is-active" : ""}" data-ntab="formulas">Công thức nước rút</button>
          <button type="button" class="seg-btn ${notesTab === "tables" ? "is-active" : ""}" data-ntab="tables">Bảng so sánh</button>
          <button type="button" class="seg-btn ${notesTab === "traps" ? "is-active" : ""}" data-ntab="traps">${traps.length} bẫy dễ nhầm</button>
        </div>
        <input type="search" class="search-input" id="notes-query" placeholder="Tìm nhanh khái niệm, công thức (vd: Seebeck, Gray, S7-1200, Pt100)..." value="${escapeHtml(notesQuery)}">
      </div>

      <div id="notes-body"></div>
    `;

    root.querySelectorAll("[data-ntab]").forEach((b) => {
      b.addEventListener("click", () => {
        notesTab = b.dataset.ntab;
        root.querySelectorAll("[data-ntab]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderNotesBody();
      });
    });

    document.getElementById("notes-query").addEventListener("input", (e) => {
      notesQuery = e.target.value;
      renderNotesBody();
    });

    renderNotesBody();
  }

  function renderChapterLessonCard(ch, idx) {
    const lesson = (theoryLessons && theoryLessons[ch.id]) || null;
    const chTraps = traps.filter((t) => t.chapter === ch.id);
    const chMcqCount = mcqQuestions.filter((q) => q.chapter === ch.id).length;

    const sectionsHtml = lesson
      ? lesson.sections.map((s) => `
          <div class="lesson-section">
            <h4 class="lesson-section-title">${escapeHtml(s.heading)}</h4>
            ${(s.paragraphs || []).map((p) => `<p class="lesson-para">${escapeHtml(p)}</p>`).join("")}
            ${s.table ? `
              <div class="table-wrap" style="margin:10px 0;">
                <table class="cmp-table">
                  <thead><tr>${s.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${s.table.rows.map((row) => `<tr>${row.map((cell, ci) => ci === 0 ? `<td><strong>${escapeHtml(cell)}</strong></td>` : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
            ${s.bullets && s.bullets.length ? `
              <ul>
                ${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
        `).join("")
      : (chapterSummaries[ch.id] || []).map((s) => `
          <div class="lesson-section">
            <h4 class="lesson-section-title">${escapeHtml(s.heading)}</h4>
            <ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
          </div>
        `).join("");

    const formulasHtml = lesson && lesson.formulas && lesson.formulas.length ? `
      <div class="lesson-section">
        <h4 class="lesson-section-title">Công thức cần nhớ (${ch.short})</h4>
        <div class="formula-grid">
          ${lesson.formulas.map((f) => `
            <div class="formula-card">
              <span class="formula-label">${escapeHtml(f.label)}</span>
              <span class="formula-expr">${escapeHtml(f.expr)}</span>
              <span class="formula-note">${escapeHtml(f.note)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    const examplesHtml = lesson && lesson.examples && lesson.examples.length ? `
      <div class="lesson-section">
        <h4 class="lesson-section-title">Ví dụ mẫu bám đề thi</h4>
        ${lesson.examples.map((ex) => `
          <div class="example-card">
            <div class="example-title">${escapeHtml(ex.title)}</div>
            <p class="example-problem">${escapeHtml(ex.problem)}</p>
            <div class="example-solution">${escapeHtml(ex.solution)}</div>
          </div>
        `).join("")}
      </div>
    ` : "";

    const trapsHtml = chTraps.length ? `
      <div class="lesson-section">
        <h4 class="lesson-section-title">Bẫy hay nhầm trong ${escapeHtml(ch.short)} (${chTraps.length})</h4>
        ${chTraps.map((t) => `
          <div class="trap-card" style="margin-bottom:10px;">
            <div class="q-head">
              <span class="tag tag-trap">Bẫy</span>
              <strong style="font-size:0.93rem;">${escapeHtml(t.title)}</strong>
            </div>
            <div class="trap-wrong"><strong>Hay hiểu sai:</strong> ${escapeHtml(t.wrong)}</div>
            <div class="trap-right"><strong>Bản chất đúng:</strong> ${escapeHtml(t.right)}</div>
            <p class="trap-tip"><strong>Mẹo làm bài:</strong> ${escapeHtml(t.tip)}</p>
          </div>
        `).join("")}
      </div>
    ` : "";

    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    const navHtml = notesChapter !== "all" ? `
      <div class="lesson-nav">
        <div>
          ${prevCh ? `<button type="button" class="btn btn-sm" data-note-ch="${prevCh.id}">← ${escapeHtml(prevCh.short)}</button>` : ""}
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-study-practice="${ch.id}">Luyện ${chMcqCount} câu ${escapeHtml(ch.short)} →</button>
        <div>
          ${nextCh ? `<button type="button" class="btn btn-sm" data-note-ch="${nextCh.id}">${escapeHtml(nextCh.short)} →</button>` : ""}
        </div>
      </div>
    ` : "";

    return `
      <article class="chapter-note">
        <div class="q-head" style="justify-content:space-between;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <span class="tag tag-ch">${escapeHtml(ch.short)}</span>
            <h3 class="sub-title" style="margin:0;">${escapeHtml(ch.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm" data-study-practice="${ch.id}">Luyện ${chMcqCount} câu TN →</button>
        </div>
        ${lesson ? `<p class="lesson-lead">${escapeHtml(lesson.lead)}</p>` : ""}
        ${sectionsHtml}
        ${formulasHtml}
        ${examplesHtml}
        ${trapsHtml}
        <div style="margin-top:14px; font-size:0.8rem; color:var(--text-muted);">Nguồn: ${escapeHtml(ch.sources)}</div>
        ${navHtml}
      </article>
    `;
  }

  function renderNotesBody() {
    const body = document.getElementById("notes-body");
    if (!body) return;
    const qNorm = review.normalizeText(notesQuery).trim();

    let contentHtml = "";
    if (notesTab === "summary") {
      const chTabsHtml = `
        <div class="chapter-tabs" role="tablist" aria-label="Chọn chương học lý thuyết">
          ${chapters.map((ch) => `
            <button type="button" class="choice-pill ${notesChapter === ch.id ? "is-active" : ""}" data-note-ch="${ch.id}">
              ${escapeHtml(ch.short)}
            </button>
          `).join("")}
          <button type="button" class="choice-pill ${notesChapter === "all" ? "is-active" : ""}" data-note-ch="all">Xem cả 6 chương</button>
        </div>
      `;

      const targetChapters = qNorm || notesChapter === "all"
        ? chapters
        : chapters.filter((c) => c.id === notesChapter);

      const blocks = targetChapters.map((ch) => {
        const idx = chapters.findIndex((x) => x.id === ch.id);
        const lesson = (theoryLessons && theoryLessons[ch.id]) || null;
        if (qNorm) {
          const lessonText = lesson
            ? [
                lesson.lead,
                ...lesson.sections.map((s) => s.heading + " " + (s.paragraphs || []).join(" ") + " " + (s.bullets || []).join(" ") + " " + (s.table ? s.table.rows.flat().join(" ") : "")),
                ...(lesson.formulas || []).map((f) => f.label + " " + f.expr + " " + f.note),
                ...(lesson.examples || []).map((ex) => ex.title + " " + ex.problem + " " + ex.solution)
              ].join(" ")
            : "";
          const hay = review.normalizeText(ch.title + " " + ch.focus + " " + lessonText);
          if (!hay.includes(qNorm)) return "";
        }
        return renderChapterLessonCard(ch, idx);
      }).filter(Boolean);

      contentHtml = chTabsHtml + (blocks.length ? blocks.join("") : `<div class="empty-state">Không tìm thấy nội dung phù hợp.</div>`);
    } else if (notesTab === "formulas") {
      const list = (formulaSheet || []).filter((f) => {
        if (!qNorm) return true;
        return review.normalizeText(chapterShort(f.chapter) + " " + f.name + " " + f.expr + " " + f.note).includes(qNorm);
      });
      contentHtml = list.length ? `
        <div class="panel">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <h2 class="section-title" style="margin:0;">Tổng hợp ${list.length} công thức trọng tâm thi cuối kỳ</h2>
            <span style="font-size:0.84rem; color:var(--text-muted);">Gọn 6 chương để tra nhanh trước giờ thi</span>
          </div>
          <div class="formula-grid">
            ${list.map((f) => `
              <div class="formula-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
                  <span class="formula-label" style="margin:0;">${escapeHtml(f.name)}</span>
                  <span class="tag tag-ch">${escapeHtml(chapterShort(f.chapter))}</span>
                </div>
                <span class="formula-expr">${escapeHtml(f.expr)}</span>
                <span class="formula-note">${escapeHtml(f.note)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : `<div class="empty-state">Không tìm thấy công thức phù hợp.</div>`;
    } else if (notesTab === "tables") {
      const tables = comparisonTables.map((t) => {
        const hay = review.normalizeText(t.title + " " + t.headers.join(" ") + " " + t.rows.flat().join(" "));
        if (qNorm && !hay.includes(qNorm)) return "";
        return `
          <div style="margin-bottom:22px;">
            <h2 class="section-title" style="margin:6px 0 4px;">${escapeHtml(t.title)}</h2>
            <p style="margin:0 0 10px; font-size:0.84rem; color:var(--text-muted);">${escapeHtml(t.note)}</p>
            <div class="table-wrap">
              <table class="cmp-table">
                <thead><tr>${t.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${t.rows.map((row) => `<tr>${row.map((cell, ci) => ci === 0 ? `<td><strong>${escapeHtml(cell)}</strong></td>` : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }).filter(Boolean);
      contentHtml = tables.length ? tables.join("") : `<div class="empty-state">Không tìm thấy bảng so sánh phù hợp.</div>`;
    } else {
      const trapCards = traps.map((t) => {
        const hay = review.normalizeText(t.title + " " + t.wrong + " " + t.right + " " + t.tip);
        if (qNorm && !hay.includes(qNorm)) return "";
        return `
          <article class="trap-card">
            <div class="q-head">
              <span class="tag tag-ch">${escapeHtml(chapterShort(t.chapter))}</span>
              <span class="tag tag-trap">Bẫy</span>
              <h3 class="sub-title" style="margin:0;">${escapeHtml(t.title)}</h3>
            </div>
            <div class="trap-wrong"><strong>Hay hiểu sai:</strong> ${escapeHtml(t.wrong)}</div>
            <div class="trap-right"><strong>Bản chất đúng:</strong> ${escapeHtml(t.right)}</div>
            <p class="trap-tip"><strong>Mẹo làm bài:</strong> ${escapeHtml(t.tip)}</p>
          </article>
        `;
      }).filter(Boolean);
      contentHtml = trapCards.length ? trapCards.join("") : `<div class="empty-state">Không tìm thấy mục bẫy phù hợp.</div>`;
    }

    body.innerHTML = contentHtml;

    body.querySelectorAll("[data-note-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        notesChapter = btn.dataset.noteCh;
        renderNotesBody();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    body.querySelectorAll("[data-study-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewState.chapter = btn.dataset.studyPractice;
        reviewState.calcMode = "all";
        reviewState.answerCount = "all";
        reviewState.status = "all";
        reviewState.query = "";
        reviewState.index = 0;
        switchView("review");
      });
    });
  }

  // ===================== VIEW 4: PROGRESS & WRONG BOOK =====================
  function renderProgressView() {
    const root = document.getElementById("progress-root");
    const st = store.getState();
    const stats = review.computeDashboardStats(mcqQuestions, chapters, st);
    const wrongList = mcqQuestions.filter((q) => st.wrongBook[q.id]);

    const chRows = stats.byChapter.map((c) => `
      <div class="ch-row">
        <div>
          <div class="ch-title">${escapeHtml(c.short)}: ${escapeHtml(c.title)}</div>
          <div class="ch-sub">Đã làm ${c.answered}/${c.total} · Đã nhớ ${c.mastered} · Câu sai ${c.wrong}</div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${c.pct}%"></div>
        </div>
        <button type="button" class="btn btn-sm" data-practice-ch="${c.id}">Ôn chương này</button>
      </div>
    `).join("");

    const historyHtml = st.examHistory.length
      ? `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Chế độ</th>
                <th>Cấu trúc TL</th>
                <th>Điểm TN</th>
                <th>Điểm TL</th>
                <th>Tổng</th>
              </tr>
            </thead>
            <tbody>
              ${st.examHistory.map((h) => `
                <tr>
                  <td class="mono">${escapeHtml(new Date(h.createdAt).toLocaleString("vi-VN"))}</td>
                  <td>${h.includeCalc ? "Có tính toán" : "Không tính toán"}</td>
                  <td>${escapeHtml(exam.structureLabel(h.essayStructure))}</td>
                  <td class="mono">${Number(h.mcqScore).toFixed(1)}/7.0 (${h.correctCount}/${h.totalMcq})</td>
                  <td class="mono">${Number(h.essayScore).toFixed(2)}/3.0</td>
                  <td class="mono"><strong>${Number(h.totalScore).toFixed(2)}/10</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
      : `<div class="empty-state">Chưa có đề thi thử nào được nộp. Làm thử 1 đề ở mục <strong>Đề thi thử</strong> nhé.</div>`;

    const wrongHtml = wrongList.length
      ? wrongList.map((q) => `
          <article class="q-card">
            <div class="q-head" style="justify-content:space-between;">
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                ${renderTags(q, `<span class="tag tag-wrong">Từng sai</span>`)}
              </div>
              <button type="button" class="btn btn-sm" data-remove-wrong="${q.id}">Đã hiểu, bỏ khỏi sổ</button>
            </div>
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            <div class="explain-box" style="margin-top:0;">
              <strong>Đáp án đúng: ${formatAnswerLetters(exam.getCorrectAnswers(q))}</strong><br>
              ${exam.getCorrectAnswers(q).map((ai) => `${LETTERS[ai]}. ${escapeHtml(q.options[ai])}`).join("<br>")}
              <div style="margin-top:6px;">${escapeHtml(q.explanation)}</div>
              <div class="source-line">Nguồn: ${escapeHtml(q.source)}</div>
            </div>
          </article>
        `).join("")
      : `<div class="empty-state">Tuyệt vời — sổ tay câu sai đang trống.</div>`;

    root.innerHTML = `
      <header class="page-head">
        <div>
          <h1 class="page-title">Tiến độ &amp; Sổ tay câu sai</h1>
          <p class="page-lead">Mọi dữ liệu lưu cục bộ trên trình duyệt này (localStorage). Bạn có thể xuất JSON để mang sang máy khác hoặc điện thoại.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="btn-export-json">Xuất JSON</button>
          <button type="button" class="btn btn-sm" id="btn-import-json">Nhập JSON</button>
          <button type="button" class="btn btn-danger btn-sm" id="btn-reset-all">Đặt lại</button>
        </div>
      </header>

      <div class="score-banner">
        <div class="score-cell">
          <span class="score-label">Số câu đã luyện</span>
          <span class="score-val">${stats.answeredCount} / ${stats.total}</span>
        </div>
        <div class="score-cell">
          <span class="score-label">Độ chính xác lần gần nhất</span>
          <span class="score-val">${stats.accuracyPct}%</span>
        </div>
        <div class="score-cell">
          <span class="score-label">Đã đánh dấu nhớ</span>
          <span class="score-val">${stats.masteredCount}</span>
        </div>
      </div>

      <h2 class="section-title">Tiến độ theo từng chương</h2>
      <div class="panel">${chRows}</div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <h2 class="section-title">Sổ tay câu sai (${wrongList.length})</h2>
        ${wrongList.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-review-wrong">Luyện ngay tất cả câu sai</button>` : ""}
      </div>
      ${wrongHtml}

      <h2 class="section-title">Lịch sử đề thi thử (${st.examHistory.length})</h2>
      ${historyHtml}
    `;

    root.querySelectorAll("[data-practice-ch]").forEach((b) => {
      b.addEventListener("click", () => {
        reviewState.chapter = b.dataset.practiceCh;
        reviewState.calcMode = "all";
        reviewState.status = "all";
        reviewState.query = "";
        reviewState.index = 0;
        switchView("review");
      });
    });

    root.querySelectorAll("[data-remove-wrong]").forEach((b) => {
      b.addEventListener("click", () => {
        store.removeWrong(b.dataset.removeWrong);
        showToast("Đã gỡ khỏi sổ tay câu sai.");
        renderProgressView();
        updateSidebarStats();
      });
    });

    const rwBtn = document.getElementById("btn-review-wrong");
    if (rwBtn) rwBtn.addEventListener("click", () => {
      reviewState.chapter = "all";
      reviewState.calcMode = "all";
      reviewState.answerCount = "all";
      reviewState.status = "wrong";
      reviewState.query = "";
      reviewState.quizSelection = {};
      reviewState.quizChecked = {};
      reviewState.index = 0;
      switchView("review");
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([store.exportJson()], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tien-do-me4511-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải file sao lưu tiến độ JSON.");
    });

    const fileInput = document.getElementById("import-file-input");
    document.getElementById("btn-import-json").addEventListener("click", () => fileInput.click());
    fileInput.onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importJson(String(reader.result));
          applyTheme(store.getTheme());
          renderProgressView();
          updateSidebarStats();
          showToast("Đã khôi phục tiến độ từ JSON.");
        } catch (_err) {
          showToast("File JSON không hợp lệ, vui lòng kiểm tra lại.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    };

    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (window.confirm("Bạn chắc chắn muốn xóa toàn bộ tiến độ, câu sai và lịch sử thi?")) {
        store.resetAll();
        reviewState.quizSelection = {};
        reviewState.quizChecked = {};
        renderProgressView();
        updateSidebarStats();
        showToast("Đã đặt lại toàn bộ tiến độ.");
      }
    });
  }

  // ===================== INIT & KEYBOARD =====================
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(store.getTheme() === "dark" ? "light" : "dark");
  });

  document.addEventListener("keydown", (e) => {
    if (activeView !== "review") return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

    const list = getFilteredReviewList();
    if (!list.length) return;

    if (e.key === "ArrowRight" && reviewState.index < list.length - 1) {
      reviewState.index += 1;
      renderReviewBody();
    } else if (e.key === "ArrowLeft" && reviewState.index > 0) {
      reviewState.index -= 1;
      renderReviewBody();
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      const q = list[reviewState.index];
      if (!reviewState.quizChecked[q.id]) {
        toggleReviewQuizOption(q, Number(e.key) - 1);
      }
    } else if (e.key === "Enter") {
      const focused = document.activeElement;
      if (focused && focused.tagName === "BUTTON") return;
      const q = list[reviewState.index];
      if (!reviewState.quizChecked[q.id]) {
        e.preventDefault();
        checkReviewQuizAnswer(q);
      } else if (reviewState.index < list.length - 1) {
        e.preventDefault();
        reviewState.index += 1;
        renderReviewBody();
      }
    }
  });

  applyTheme(store.getTheme());
  renderActiveView();
})();
