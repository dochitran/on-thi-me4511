(function () {
  window.CBApp = window.CBApp || {};

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getCorrectAnswers(q) {
    if (Array.isArray(q.answers) && q.answers.length > 0) {
      return Array.from(new Set(q.answers)).sort((a, b) => a - b);
    }
    if (typeof q.answer === "number") return [q.answer];
    return [];
  }

  function normalizeSelection(sel) {
    if (Array.isArray(sel)) return Array.from(new Set(sel.filter((x) => typeof x === "number"))).sort((a, b) => a - b);
    if (typeof sel === "number") return [sel];
    return [];
  }

  function isExactMatch(selected, correct) {
    const s = normalizeSelection(selected);
    const c = Array.isArray(correct) ? correct.slice().sort((a, b) => a - b) : [];
    if (s.length !== c.length || c.length === 0) return false;
    return s.every((val, idx) => val === c[idx]);
  }

  function prioritizePool(pool, priority, state) {
    if (!state || priority === "balanced") return shuffle(pool);
    const ranked = shuffle(pool);
    ranked.sort((a, b) => {
      if (priority === "trap") {
        return (b.trap ? 1 : 0) - (a.trap ? 1 : 0);
      }
      if (priority === "weak") {
        const score = (q) => {
          if (state.wrongBook && state.wrongBook[q.id]) return 2;
          if (!state.answered || !state.answered[q.id]) return 1;
          return 0;
        };
        return score(b) - score(a);
      }
      return 0;
    });
    return ranked;
  }

  function pickBalancedMcqs(pool, count, priority, state, excludeIds) {
    const available = excludeIds ? pool.filter((q) => !excludeIds.has(q.id)) : pool;
    if (count <= 0 || available.length === 0) return [];
    if (priority && priority !== "balanced") {
      return shuffle(prioritizePool(available, priority, state).slice(0, count));
    }
    const byChapter = {};
    available.forEach((q) => {
      if (!byChapter[q.chapter]) byChapter[q.chapter] = [];
      byChapter[q.chapter].push(q);
    });
    const chapterIds = shuffle(Object.keys(byChapter));
    chapterIds.forEach((cid) => {
      byChapter[cid] = shuffle(byChapter[cid]);
    });

    const picked = [];
    const used = new Set();
    let round = 0;
    while (picked.length < count && round < available.length + 1) {
      for (let i = 0; i < chapterIds.length && picked.length < count; i += 1) {
        const list = byChapter[chapterIds[i]];
        if (list[round] && !used.has(list[round].id)) {
          picked.push(list[round]);
          used.add(list[round].id);
        }
      }
      round += 1;
    }
    return shuffle(picked);
  }

  function computeMixTargets(totalCount, answerMix) {
    if (answerMix === "single") return { 1: totalCount, 2: 0, 3: 0 };
    if (answerMix === "mixed") return null;
    // Exact confirmed exam ratio for 14 questions: 7 single, 6 double, 1 triple
    if (totalCount === 14) return { 1: 7, 2: 6, 3: 1 };
    const n3 = Math.max(1, Math.round(totalCount * (1 / 14)));
    const n1 = Math.round(totalCount * 0.5);
    const n2 = Math.max(0, totalCount - n1 - n3);
    return { 1: n1, 2: n2, 3: n3 };
  }

  function pickExactMix(pool, fallbackPool, count, answerMix, priority, state, includeCalc, calcTarget) {
    const targets = computeMixTargets(count, answerMix);
    const used = new Set();
    const picked = [];

    function takeFromBucket(arity, need, preferCalc) {
      if (need <= 0) return [];
      const inPool = pool.filter((q) => !used.has(q.id) && getCorrectAnswers(q).length === arity);
      const fbPool = fallbackPool.filter((q) => !used.has(q.id) && getCorrectAnswers(q).length === arity);
      const base = inPool.length >= need ? inPool : inPool.concat(fbPool.filter((q) => !inPool.some((x) => x.id === q.id)));
      const orderedPool = preferCalc === true
        ? prioritizePool(base.filter((q) => q.hasCalc), priority, state)
            .concat(prioritizePool(base.filter((q) => !q.hasCalc), priority, state))
        : preferCalc === false
          ? prioritizePool(base.filter((q) => !q.hasCalc), priority, state)
              .concat(prioritizePool(base.filter((q) => q.hasCalc), priority, state))
          : pickBalancedMcqs(base, base.length, priority, state);
      const taken = orderedPool.slice(0, need);
      taken.forEach((q) => used.add(q.id));
      return taken;
    }

    if (!targets) {
      const elig = pool.filter((q) => getCorrectAnswers(q).length <= 3);
      if (includeCalc && typeof calcTarget === "number" && calcTarget > 0) {
        const cPicked = pickBalancedMcqs(elig.filter((q) => q.hasCalc), calcTarget, priority, state, used);
        cPicked.forEach((q) => { used.add(q.id); picked.push(q); });
      }
      const rem = Math.max(0, count - picked.length);
      const baseRem = includeCalc ? elig : elig.filter((q) => !q.hasCalc);
      picked.push(...pickBalancedMcqs(baseRem.length ? baseRem : elig, rem, priority, state, used));
      return shuffle(picked);
    }

    // Respect exact 1 / 2 / 3 answer counts (7 / 6 / 1 for 14-question exam)
    // Also honor calcTarget when includeCalc is true, without breaking the 7/6/1 counts.
    let calcRemaining = includeCalc && typeof calcTarget === "number" ? calcTarget : 0;
    const arities = [3, 2, 1];
    arities.forEach((arity) => {
      const need = targets[arity] || 0;
      if (need <= 0) return;
      if (!includeCalc) {
        // Prefer theory questions in each arity bucket
        const t = takeFromBucket(arity, need, false);
        picked.push(...t);
      } else if (calcRemaining > 0) {
        const candCalc = pool.filter((q) => !used.has(q.id) && q.hasCalc && getCorrectAnswers(q).length === arity);
        const takeC = Math.min(calcRemaining, candCalc.length, need);
        const cItems = takeFromBucket(arity, takeC, true);
        picked.push(...cItems);
        calcRemaining -= cItems.filter((q) => q.hasCalc).length;
        const left = need - cItems.length;
        if (left > 0) {
          picked.push(...takeFromBucket(arity, left, false));
        }
      } else {
        picked.push(...takeFromBucket(arity, need, false));
      }
    });

    // If any selected chapter lacked enough items of an arity, top up from remaining pool
    if (picked.length < count) {
      const rem = count - picked.length;
      const topPool = (includeCalc ? fallbackPool : fallbackPool.filter((q) => !q.hasCalc))
        .filter((q) => getCorrectAnswers(q).length <= 3);
      picked.push(...pickBalancedMcqs(topPool, rem, priority, state, used));
    }

    return shuffle(picked);
  }

  function pickEssayItems(allEssays, structure, selectedChapters, selectedEssayIds) {
    if (structure === "manual" && Array.isArray(selectedEssayIds) && selectedEssayIds.length > 0) {
      const manualItems = selectedEssayIds
        .map((id) => allEssays.find((e) => e.id === id))
        .filter(Boolean);
      if (manualItems.length > 0) {
        return { structure: "manual", items: manualItems };
      }
    }

    // Confirmed default: Essay section is ALWAYS 2 calculation questions = 3.0 points
    const calcPool = allEssays.filter((e) => e.hasCalc);
    const chSet = Array.isArray(selectedChapters) && selectedChapters.length > 0
      ? new Set(selectedChapters)
      : null;
    const chPool = chSet ? calcPool.filter((e) => chSet.has(e.chapter)) : calcPool;

    function pickFrom(p, need) {
      const primary = shuffle(chPool.filter((e) => e.points === p));
      if (primary.length >= need) return primary.slice(0, need);
      const used = new Set(primary.map((e) => e.id));
      const fallback = shuffle(calcPool.filter((e) => e.points === p && !used.has(e.id)));
      return primary.concat(fallback).slice(0, need);
    }

    if (structure === "2calc_21") {
      const a = pickFrom(2, 1);
      const b = pickFrom(1, 1);
      if (a.length === 1 && b.length === 1) return { structure: "2calc_21", items: a.concat(b) };
    }

    // Default: "2calc_15" (2 câu tính toán × 1.5đ = 3.0đ)
    const items = pickFrom(1.5, 2);
    if (items.length === 2) return { structure: "2calc_15", items };

    return { structure: "2calc_21", items: pickFrom(2, 1).concat(pickFrom(1, 1)) };
  }

  function buildExam(options, state) {
    const opts = Object.assign({
      includeCalc: true,
      answerMix: "7-6-1",
      essayStructure: "2calc_15",
      durationMin: 0,
      mcqCount: 14,
      calcCount: "auto",
      priority: "balanced",
      chapters: null,
      selectedEssayIds: []
    }, options || {});

    const allMcq = (CBApp.mcqQuestions || []).filter((q) => getCorrectAnswers(q).length <= 3);
    const allEssay = CBApp.essayQuestions || [];
    const chSet = Array.isArray(opts.chapters) && opts.chapters.length > 0
      ? new Set(opts.chapters)
      : null;
    const chapterMcq = chSet ? allMcq.filter((q) => chSet.has(q.chapter)) : allMcq;
    const mcqPool = chapterMcq.length > 0 ? chapterMcq : allMcq;
    const requestedCount = Math.max(1, Math.min(Number(opts.mcqCount) || 14, allMcq.length));

    let calcTarget = 0;
    if (opts.includeCalc) {
      if (opts.calcCount === "auto" || opts.calcCount == null) {
        calcTarget = requestedCount === 14 ? 2 : Math.max(1, Math.round(requestedCount * 0.2));
      } else {
        calcTarget = Math.max(0, Number(opts.calcCount) || 0);
      }
    }

    const mcqs = pickExactMix(
      mcqPool,
      allMcq,
      requestedCount,
      opts.answerMix || "7-6-1",
      opts.priority || "balanced",
      state,
      Boolean(opts.includeCalc),
      calcTarget
    );

    const essay = pickEssayItems(allEssay, opts.essayStructure, opts.chapters, opts.selectedEssayIds);
    const essayMaxPts = Number(essay.items.reduce((s, e) => s + e.points, 0).toFixed(2));
    const mcqMaxPts = 7;

    return {
      id: "ex_" + Date.now(),
      createdAt: new Date().toISOString(),
      includeCalc: Boolean(opts.includeCalc),
      answerMix: opts.answerMix || "7-6-1",
      essayStructure: essay.structure,
      durationMin: Number(opts.durationMin) || 0,
      mcqMaxPts: mcqMaxPts,
      essayMaxPts: essayMaxPts || 3,
      chapters: opts.chapters ? opts.chapters.slice() : null,
      priority: opts.priority || "balanced",
      mcqs: mcqs,
      essays: essay.items
    };
  }

  function gradeMcqs(exam, mcqAnswers) {
    let correctCount = 0;
    const details = exam.mcqs.map((q) => {
      const selected = normalizeSelection(mcqAnswers[q.id]);
      const expected = getCorrectAnswers(q);
      const isCorrect = isExactMatch(selected, expected);
      if (isCorrect) correctCount += 1;
      const missed = expected.filter((idx) => !selected.includes(idx));
      const wrongPicked = selected.filter((idx) => !expected.includes(idx));
      return {
        qId: q.id,
        selected,
        expected,
        missed,
        wrongPicked,
        isCorrect
      };
    });
    const maxPts = exam.mcqMaxPts || 7;
    const score = exam.mcqs.length ? Number(((correctCount / exam.mcqs.length) * maxPts).toFixed(2)) : 0;
    const perQuestionPts = exam.mcqs.length ? Number((maxPts / exam.mcqs.length).toFixed(2)) : 0;
    return { correctCount, total: exam.mcqs.length, score, maxPts, perQuestionPts, details };
  }

  function scoreEssays(exam, rubricChecks) {
    let total = 0;
    exam.essays.forEach((item) => {
      const checked = rubricChecks[item.id] || {};
      item.rubric.forEach((criterion, idx) => {
        if (checked[idx]) {
          total += criterion.pts;
        }
      });
    });
    const cap = exam.essayMaxPts || 3;
    return Number(Math.min(cap, total).toFixed(2));
  }

  function structureLabel(structure) {
    if (structure === "2calc_15") return "2 câu tính toán (1,5đ + 1,5đ)";
    if (structure === "2calc_21") return "2 câu tính toán (2đ + 1đ)";
    if (structure === "manual") return "Tự chọn câu";
    return "2 câu tính toán (3đ)";
  }

  function answerMixLabel(mix) {
    if (mix === "single") return "Chỉ 1 đáp án";
    if (mix === "mixed") return "Trộn tự do 1–3 đáp án";
    return "7 câu 1ĐA · 6 câu 2ĐA · 1 câu 3ĐA (ẩn)";
  }

  function formatTime(totalSec) {
    const safe = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  CBApp.exam = {
    shuffle,
    getCorrectAnswers,
    normalizeSelection,
    isExactMatch,
    buildExam,
    gradeMcqs,
    scoreEssays,
    structureLabel,
    answerMixLabel,
    formatTime
  };
})();
