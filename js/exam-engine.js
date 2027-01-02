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
    if (answerMix === "7-6-1") {
      // Optional fixed ratio for 14 questions: 7 single, 6 double, 1 triple
      if (totalCount === 14) return { 1: 7, 2: 6, 3: 1 };
      const n3 = Math.max(1, Math.round(totalCount * (1 / 14)));
      const n1 = Math.round(totalCount * 0.5);
      const n2 = Math.max(0, totalCount - n1 - n3);
      return { 1: n1, 2: n2, 3: n3 };
    }
    // Default ("mixed"): single unified pool across 1–3 answer MCQs
    return null;
  }

  function orderedSelect(candidates, need, preferCalc, priority, state) {
    if (need <= 0 || candidates.length === 0) return [];
    const pickSub = (sub, n) => (priority === "balanced"
      ? pickBalancedMcqs(sub, n, priority, state)
      : prioritizePool(sub, priority, state).slice(0, n));
    if (typeof preferCalc === "number") {
      const calcPool = candidates.filter((q) => q.hasCalc);
      const theoryPool = candidates.filter((q) => !q.hasCalc);
      const wantC = Math.max(0, Math.min(preferCalc, calcPool.length, need));
      const picked = pickSub(calcPool, wantC);
      const theoryTake = Math.min(need - picked.length, theoryPool.length);
      picked.push(...pickSub(theoryPool, theoryTake));
      if (picked.length < need) {
        const usedIds = new Set(picked.map((q) => q.id));
        picked.push(...pickSub(calcPool.filter((q) => !usedIds.has(q.id)), need - picked.length));
      }
      return picked;
    }
    if (preferCalc === true) {
      return prioritizePool(candidates.filter((q) => q.hasCalc), priority, state)
        .concat(prioritizePool(candidates.filter((q) => !q.hasCalc), priority, state))
        .slice(0, need);
    }
    if (preferCalc === false) {
      return prioritizePool(candidates.filter((q) => !q.hasCalc), priority, state)
        .concat(prioritizePool(candidates.filter((q) => q.hasCalc), priority, state))
        .slice(0, need);
    }
    return pickBalancedMcqs(candidates, need, priority, state);
  }

  function pickExactMix(pool, fallbackPool, count, answerMix, priority, state, includeCalc, calcTarget, noRepeat) {
    const targets = computeMixTargets(count, answerMix);
    const used = new Set();
    const picked = [];
    const seenSet = new Set(
      noRepeat && state && Array.isArray(state.seenExamMcqIds) ? state.seenExamMcqIds : []
    );
    const resetBuckets = [];

    function takeFromCandidates(candidates, need, preferCalc, bucketLabel) {
      if (need <= 0) return [];
      const avail = candidates.filter((q) => !used.has(q.id));
      if (avail.length === 0) return [];

      if (!noRepeat) {
        const taken = orderedSelect(avail, need, preferCalc, priority, state);
        taken.forEach((q) => used.add(q.id));
        return taken;
      }

      const unseen = avail.filter((q) => !seenSet.has(q.id));
      if (unseen.length >= need) {
        const taken = orderedSelect(unseen, need, preferCalc, priority, state);
        taken.forEach((q) => {
          used.add(q.id);
          seenSet.add(q.id);
        });
        return taken;
      }

      // Exhausted unseen items in this bucket: take all remaining unseen first,
      // then reset ONLY this bucket so other buckets stay untouched.
      const takenFirst = shuffle(unseen);
      takenFirst.forEach((q) => used.add(q.id));
      candidates.forEach((q) => seenSet.delete(q.id));
      resetBuckets.push(bucketLabel);

      const stillNeed = need - takenFirst.length;
      const restPool = candidates.filter((q) => !used.has(q.id));
      const wantCalcRest = typeof preferCalc === "number"
        ? Math.max(0, preferCalc - takenFirst.filter((q) => q.hasCalc).length)
        : preferCalc;
      const takenRest = orderedSelect(restPool, stillNeed, wantCalcRest, priority, state);
      const combined = takenFirst.concat(takenRest);
      combined.forEach((q) => {
        used.add(q.id);
        seenSet.add(q.id);
      });
      return combined;
    }

    function bucketPoolFor(arity) {
      const filterType = (q) => includeCalc || !q.hasCalc;
      const inPool = pool.filter((q) => getCorrectAnswers(q).length === arity && filterType(q));
      const need = targets ? (targets[arity] || 0) : 0;
      if (inPool.length >= need) return inPool;
      const fbPool = fallbackPool.filter((q) => getCorrectAnswers(q).length === arity && filterType(q));
      const merged = inPool.concat(fbPool.filter((q) => !inPool.some((x) => x.id === q.id)));
      if (merged.length >= need || includeCalc) return merged;
      // Only relax !hasCalc if the entire bank lacks enough theory items of this arity
      const anyIn = pool.filter((q) => getCorrectAnswers(q).length === arity);
      const anyFb = fallbackPool.filter((q) => getCorrectAnswers(q).length === arity);
      return anyIn.concat(anyFb.filter((q) => !anyIn.some((x) => x.id === q.id)));
    }

    if (!targets) {
      const eligAll = pool.filter((q) => getCorrectAnswers(q).length <= 3);
      const elig = includeCalc ? eligAll : eligAll.filter((q) => !q.hasCalc);
      const base = elig.length >= count ? elig : fallbackPool.filter((q) => getCorrectAnswers(q).length <= 3 && (includeCalc || !q.hasCalc));
      const wantC = includeCalc && typeof calcTarget === "number" && calcTarget > 0 ? calcTarget : undefined;
      const taken = takeFromCandidates(base, count, wantC, "all");
      return {
        mcqs: shuffle(taken),
        nextSeenMcqIds: Array.from(seenSet),
        resetBuckets
      };
    }

    // Build candidate pool per arity and spread desired calc count across buckets with unseen calc.
    const poolsByArity = {};
    [1, 2, 3].forEach((arity) => {
      if ((targets[arity] || 0) > 0) poolsByArity[arity] = bucketPoolFor(arity);
    });

    const wantCalcByArity = { 1: 0, 2: 0, 3: 0 };
    if (includeCalc && typeof calcTarget === "number" && calcTarget > 0) {
      let remCalc = calcTarget;
      const order = shuffle([1, 2, 3]).filter((a) => (targets[a] || 0) > 0);
      // Pass 1: spread 1 calc question per arity that has an unseen calc item
      order.forEach((a) => {
        if (remCalc <= 0) return;
        const hasUnseenCalc = poolsByArity[a].some((q) => q.hasCalc && !seenSet.has(q.id));
        if (hasUnseenCalc && wantCalcByArity[a] < targets[a]) {
          wantCalcByArity[a] += 1;
          remCalc -= 1;
        }
      });
      // Pass 2: assign any remaining calc quota where capacity allows
      order.forEach((a) => {
        if (remCalc <= 0) return;
        const availUnseenCalc = poolsByArity[a].filter((q) => q.hasCalc && !seenSet.has(q.id)).length;
        const room = Math.min(targets[a] - wantCalcByArity[a], Math.max(0, availUnseenCalc - wantCalcByArity[a]));
        if (room > 0) {
          const add = Math.min(room, remCalc);
          wantCalcByArity[a] += add;
          remCalc -= add;
        }
      });
    }

    [3, 2, 1].forEach((arity) => {
      const need = targets[arity] || 0;
      if (need <= 0) return;
      const pref = includeCalc ? wantCalcByArity[arity] : 0;
      picked.push(...takeFromCandidates(poolsByArity[arity], need, pref, arity));
    });

    // Top up only if selected chapters + bank couldn't fill exact arity targets
    if (picked.length < count) {
      const rem = count - picked.length;
      const topPool = (includeCalc ? fallbackPool : fallbackPool.filter((q) => !q.hasCalc))
        .filter((q) => getCorrectAnswers(q).length <= 3);
      picked.push(...takeFromCandidates(topPool, rem, null, "topup"));
    }

    return {
      mcqs: shuffle(picked),
      nextSeenMcqIds: Array.from(seenSet),
      resetBuckets
    };
  }

  function pickEssayItems(allEssays, structure, selectedChapters, selectedEssayIds, state, noRepeat) {
    const seenEssaySet = new Set(
      noRepeat && state && Array.isArray(state.seenExamEssayIds) ? state.seenExamEssayIds : []
    );
    const resetPoints = [];

    if (structure === "manual" && Array.isArray(selectedEssayIds) && selectedEssayIds.length > 0) {
      const manualItems = selectedEssayIds
        .map((id) => allEssays.find((e) => e.id === id))
        .filter(Boolean);
      if (manualItems.length > 0) {
        if (noRepeat) manualItems.forEach((e) => seenEssaySet.add(e.id));
        return {
          structure: "manual",
          items: manualItems,
          nextSeenEssayIds: Array.from(seenEssaySet),
          resetPoints
        };
      }
    }

    // Confirmed default: Essay section is ALWAYS 2 calculation questions = 3.0 points
    const calcPool = allEssays.filter((e) => e.hasCalc);
    const chSet = Array.isArray(selectedChapters) && selectedChapters.length > 0
      ? new Set(selectedChapters)
      : null;
    const chPool = chSet ? calcPool.filter((e) => chSet.has(e.chapter)) : calcPool;
    const usedIds = new Set();

    function pickFrom(p, need) {
      const primary = chPool.filter((e) => e.points === p);
      const base = primary.length >= need
        ? primary
        : primary.concat(calcPool.filter((e) => e.points === p && !primary.some((x) => x.id === e.id)));
      const avail = base.filter((e) => !usedIds.has(e.id));

      if (!noRepeat) {
        const taken = shuffle(avail).slice(0, need);
        taken.forEach((e) => usedIds.add(e.id));
        return taken;
      }

      const unseen = avail.filter((e) => !seenEssaySet.has(e.id));
      if (unseen.length >= need) {
        const taken = shuffle(unseen).slice(0, need);
        taken.forEach((e) => {
          usedIds.add(e.id);
          seenEssaySet.add(e.id);
        });
        return taken;
      }

      const takenFirst = shuffle(unseen);
      takenFirst.forEach((e) => usedIds.add(e.id));
      base.forEach((e) => seenEssaySet.delete(e.id));
      resetPoints.push(p);

      const takenRest = shuffle(base.filter((e) => !usedIds.has(e.id))).slice(0, need - takenFirst.length);
      const combined = takenFirst.concat(takenRest);
      combined.forEach((e) => {
        usedIds.add(e.id);
        seenEssaySet.add(e.id);
      });
      return combined;
    }

    if (structure === "2calc_21") {
      const a = pickFrom(2, 1);
      const b = pickFrom(1, 1);
      if (a.length === 1 && b.length === 1) {
        return {
          structure: "2calc_21",
          items: a.concat(b),
          nextSeenEssayIds: Array.from(seenEssaySet),
          resetPoints
        };
      }
    }

    // Default: "2calc_15" (2 câu tính toán × 1.5đ = 3.0đ)
    const items = pickFrom(1.5, 2);
    if (items.length === 2) {
      return {
        structure: "2calc_15",
        items,
        nextSeenEssayIds: Array.from(seenEssaySet),
        resetPoints
      };
    }

    return {
      structure: "2calc_21",
      items: pickFrom(2, 1).concat(pickFrom(1, 1)),
      nextSeenEssayIds: Array.from(seenEssaySet),
      resetPoints
    };
  }

  function getCycleStats(options, state) {
    const opts = Object.assign({
      includeCalc: true,
      answerMix: "mixed",
      essayStructure: "2calc_15",
      chapters: null
    }, options || {});
    const seenMcq = new Set(state && Array.isArray(state.seenExamMcqIds) ? state.seenExamMcqIds : []);
    const seenEssay = new Set(state && Array.isArray(state.seenExamEssayIds) ? state.seenExamEssayIds : []);

    const allMcq = (CBApp.mcqQuestions || []).filter((q) => getCorrectAnswers(q).length <= 3);
    const chSet = Array.isArray(opts.chapters) && opts.chapters.length > 0 ? new Set(opts.chapters) : null;
    const eligibleMcq = allMcq.filter((q) => (!chSet || chSet.has(q.chapter)) && (opts.includeCalc || !q.hasCalc));
    const mcqPool = eligibleMcq.length > 0 ? eligibleMcq : allMcq;

    const byArity = { 1: { remaining: 0, total: 0 }, 2: { remaining: 0, total: 0 }, 3: { remaining: 0, total: 0 } };
    mcqPool.forEach((q) => {
      const k = getCorrectAnswers(q).length;
      if (byArity[k]) {
        byArity[k].total += 1;
        if (!seenMcq.has(q.id)) byArity[k].remaining += 1;
      }
    });

    const mcqScope = opts.answerMix === "single"
      ? mcqPool.filter((q) => getCorrectAnswers(q).length === 1)
      : mcqPool;
    const mcqRemaining = mcqScope.filter((q) => !seenMcq.has(q.id)).length;
    const mcqTotal = mcqScope.length;

    const allCalcEssays = (CBApp.essayQuestions || []).filter((e) => e.hasCalc);
    const essayPoints = opts.essayStructure === "2calc_21" ? [2, 1] : [1.5];
    const essayScope = allCalcEssays.filter((e) => essayPoints.includes(e.points));
    const essayRemaining = essayScope.filter((e) => !seenEssay.has(e.id)).length;
    const essayTotal = essayScope.length;

    return {
      mcqRemaining,
      mcqTotal,
      byArity,
      essayRemaining,
      essayTotal,
      anySeen: seenMcq.size > 0 || seenEssay.size > 0,
      seenMcqCount: seenMcq.size,
      seenEssayCount: seenEssay.size
    };
  }

  function buildExam(options, state) {
    const opts = Object.assign({
      includeCalc: true,
      noRepeat: true,
      answerMix: "mixed",
      essayStructure: "2calc_15",
      durationMin: 0,
      mcqCount: 20,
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
    const requestedCount = Math.max(1, Math.min(Number(opts.mcqCount) || 20, allMcq.length));

    let calcTarget = 0;
    if (opts.includeCalc) {
      if (opts.calcCount === "auto" || opts.calcCount == null) {
        calcTarget = opts.answerMix === "mixed"
          ? null // draw naturally from the unified pool without starving theory/calc
          : (requestedCount === 14 ? 2 : Math.max(1, Math.round(requestedCount * 0.2)));
      } else {
        calcTarget = Math.max(0, Number(opts.calcCount) || 0);
      }
    }

    const noRepeat = opts.noRepeat !== false;
    const mcqResult = pickExactMix(
      mcqPool,
      allMcq,
      requestedCount,
      opts.answerMix || "mixed",
      opts.priority || "balanced",
      state,
      Boolean(opts.includeCalc),
      calcTarget,
      noRepeat
    );

    const essay = pickEssayItems(allEssay, opts.essayStructure, opts.chapters, opts.selectedEssayIds, state, noRepeat);
    const essayMaxPts = Number(essay.items.reduce((s, e) => s + e.points, 0).toFixed(2));
    const mcqMaxPts = 7;

    return {
      id: "ex_" + Date.now(),
      createdAt: new Date().toISOString(),
      includeCalc: Boolean(opts.includeCalc),
      noRepeat: noRepeat,
      answerMix: opts.answerMix || "mixed",
      essayStructure: essay.structure,
      durationMin: Number(opts.durationMin) || 0,
      mcqMaxPts: mcqMaxPts,
      essayMaxPts: essayMaxPts || 3,
      chapters: opts.chapters ? opts.chapters.slice() : null,
      priority: opts.priority || "balanced",
      mcqs: mcqResult.mcqs,
      essays: essay.items,
      nextSeenMcqIds: mcqResult.nextSeenMcqIds,
      nextSeenEssayIds: essay.nextSeenEssayIds,
      poolReset: {
        mcqBuckets: mcqResult.resetBuckets,
        essayPoints: essay.resetPoints
      }
    };
  }

  function scoreQuestionFraction(selected, expected) {
    const s = normalizeSelection(selected);
    const c = Array.isArray(expected) ? expected.slice().sort((a, b) => a - b) : [];
    if (s.length === 0 || c.length === 0) {
      return { fraction: 0, status: "blank", rightPicked: [], missed: c, wrongPicked: [] };
    }
    const rightPicked = s.filter((idx) => c.includes(idx));
    const wrongPicked = s.filter((idx) => !c.includes(idx));
    const missed = c.filter((idx) => !s.includes(idx));
    if (wrongPicked.length > 0) {
      // Any wrong choice cancels ALL credit for this question (anti-guessing rule)
      return { fraction: 0, status: "wrong", rightPicked, missed, wrongPicked };
    }
    const fraction = rightPicked.length / c.length;
    return {
      fraction,
      status: fraction === 1 ? "correct" : "partial",
      rightPicked,
      missed,
      wrongPicked
    };
  }

  function buildEssayOnlyExam(options, state) {
    const opts = Object.assign({
      essayStructure: "2calc_15",
      durationMin: 0,
      noRepeat: true,
      chapters: null,
      selectedEssayIds: []
    }, options || {});
    const allEssay = CBApp.essayQuestions || [];
    const noRepeat = opts.noRepeat !== false;
    const essay = pickEssayItems(
      allEssay,
      opts.essayStructure,
      opts.chapters,
      opts.selectedEssayIds,
      state,
      noRepeat
    );
    const essayMaxPts = Number(essay.items.reduce((s, e) => s + e.points, 0).toFixed(2)) || 3;
    return {
      id: "es_" + Date.now(),
      createdAt: new Date().toISOString(),
      essayOnly: true,
      noRepeat,
      essayStructure: essay.structure,
      durationMin: Number(opts.durationMin) || 0,
      essayMaxPts,
      essays: essay.items,
      nextSeenEssayIds: essay.nextSeenEssayIds,
      poolReset: { essayPoints: essay.resetPoints }
    };
  }

  function gradeMcqs(exam, mcqAnswers) {
    const maxPts = exam.mcqMaxPts || 7;
    const total = exam.mcqs.length;
    const perQuestionRaw = total ? (maxPts / total) : 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let blankCount = 0;
    let earnedUnits = 0;

    const details = exam.mcqs.map((q) => {
      const selected = normalizeSelection(mcqAnswers[q.id]);
      const expected = getCorrectAnswers(q);
      const res = scoreQuestionFraction(selected, expected);
      earnedUnits += res.fraction;
      if (res.status === "correct") correctCount += 1;
      else if (res.status === "partial") partialCount += 1;
      else if (res.status === "wrong") wrongCount += 1;
      else blankCount += 1;
      const earnedPts = Number((res.fraction * perQuestionRaw).toFixed(3));
      return {
        qId: q.id,
        selected,
        expected,
        rightPicked: res.rightPicked,
        missed: res.missed,
        wrongPicked: res.wrongPicked,
        fraction: res.fraction,
        status: res.status,
        earnedPts,
        isCorrect: res.status === "correct"
      };
    });

    const score = total ? Number(((earnedUnits / total) * maxPts).toFixed(2)) : 0;
    const perQuestionPts = total ? Number(perQuestionRaw.toFixed(2)) : 0;
    return {
      correctCount,
      partialCount,
      wrongCount,
      blankCount,
      total,
      score,
      maxPts,
      perQuestionPts,
      details
    };
  }

  function parseNumericInput(raw) {
    const cleaned = String(raw == null ? "" : raw)
      .trim()
      .replace(/[−–]/g, "-")
      .replace(/\s+/g, "");
    if (!cleaned) return null;
    const m = cleaned.match(/^[+-]?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?/i);
    if (!m) return null;
    const num = Number(m[0].replace(",", "."));
    return Number.isFinite(num) ? num : null;
  }

  function formatExpectedInput(inp) {
    if (inp.textAnswer != null) {
      return inp.textAnswer + (inp.unit ? " " + inp.unit : "");
    }
    const numStr = String(inp.answer).replace(".", ",");
    return numStr + (inp.unit ? " " + inp.unit : "");
  }

  function gradeEssayItemInputs(item, valuesMap) {
    const inputs = Array.isArray(item && item.inputs) ? item.inputs : [];
    if (inputs.length === 0) {
      return { hasInputs: false, earnedPts: 0, maxPts: item ? item.points : 0, correctCount: 0, totalInputs: 0, details: [] };
    }
    const vals = valuesMap && typeof valuesMap === "object" ? valuesMap : {};
    let earned = 0;
    let correctCount = 0;
    const details = inputs.map((inp) => {
      const raw = String(vals[inp.key] == null ? "" : vals[inp.key]).trim();
      const blank = raw.length === 0;
      let ok = false;
      if (!blank) {
        if (inp.textAnswer != null) {
          const normRaw = raw.replace(/[\s_₂]/g, "").toUpperCase();
          const normExp = String(inp.textAnswer).replace(/[\s_₂]/g, "").toUpperCase();
          ok = normRaw === normExp;
        } else {
          const parsed = parseNumericInput(raw);
          const tol = typeof inp.tol === "number" ? inp.tol : Math.max(0.01, Math.abs(inp.answer) * 0.01);
          if (parsed !== null) {
            ok = Math.abs(parsed - inp.answer) <= tol + 1e-9;
          }
        }
      }
      if (ok) {
        earned += inp.pts;
        correctCount += 1;
      }
      return {
        key: inp.key,
        raw,
        blank,
        ok,
        pts: inp.pts,
        earned: ok ? inp.pts : 0,
        expectedDisplay: formatExpectedInput(inp)
      };
    });
    const maxPts = item.points;
    return {
      hasInputs: true,
      earnedPts: Number(Math.min(maxPts, earned).toFixed(2)),
      maxPts,
      correctCount,
      totalInputs: inputs.length,
      details
    };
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
    if (mix === "7-6-1") return "7 câu 1ĐA · 6 câu 2ĐA · 1 câu 3ĐA (ẩn)";
    return "Trộn đều 1–3 đáp án (1 vòng chung)";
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
    scoreQuestionFraction,
    getCycleStats,
    buildExam,
    buildEssayOnlyExam,
    gradeMcqs,
    parseNumericInput,
    gradeEssayItemInputs,
    scoreEssays,
    structureLabel,
    answerMixLabel,
    formatTime
  };
})();
