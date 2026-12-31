(function () {
  window.CBApp = window.CBApp || {};

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function answerCountOf(q) {
    if (Array.isArray(q.answers)) return q.answers.length;
    return typeof q.answer === "number" ? 1 : 0;
  }

  function filterMcqs(questions, filters, state) {
    const f = Object.assign({
      chapter: "all",
      calcMode: "all",      // "none" | "all" | "only"
      answerCount: "all",   // "all" | "1" | "2" | "3"
      status: "all",        // "all" | "unseen" | "wrong" | "review" | "mastered" | "trap"
      query: ""
    }, filters || {});

    const qNorm = normalizeText(f.query).trim();

    return questions.filter((q) => {
      if (f.chapter !== "all" && q.chapter !== f.chapter) return false;
      if (f.calcMode === "none" && q.hasCalc) return false;
      if (f.calcMode === "only" && !q.hasCalc) return false;
      if (f.answerCount !== "all" && String(answerCountOf(q)) !== String(f.answerCount)) return false;

      if (f.status === "trap" && !q.trap) return false;
      if (f.status === "wrong" && !state.wrongBook[q.id]) return false;
      if (f.status === "unseen" && state.answered[q.id]) return false;
      if (f.status === "review" && state.flashcards[q.id] !== "review") return false;
      if (f.status === "mastered" && state.flashcards[q.id] !== "mastered") return false;

      if (qNorm) {
        const hay = normalizeText(q.prompt + " " + q.explanation + " " + q.options.join(" "));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function computeDashboardStats(questions, chapters, state) {
    const total = questions.length;
    const calcCount = questions.filter((q) => q.hasCalc).length;
    const trapCount = questions.filter((q) => q.trap).length;
    const singleCount = questions.filter((q) => answerCountOf(q) === 1).length;
    const doubleCount = questions.filter((q) => answerCountOf(q) === 2).length;
    const tripleCount = questions.filter((q) => answerCountOf(q) === 3).length;
    let answeredCount = 0;
    let correctLastCount = 0;
    let masteredCount = 0;
    let wrongCount = 0;

    const byChapter = chapters.map((ch) => {
      const chQs = questions.filter((q) => q.chapter === ch.id);
      let chAnswered = 0;
      let chCorrect = 0;
      let chWrong = 0;
      let chMastered = 0;
      chQs.forEach((q) => {
        const rec = state.answered[q.id];
        if (rec) {
          chAnswered += 1;
          if (rec.lastCorrect) chCorrect += 1;
        }
        if (state.wrongBook[q.id]) chWrong += 1;
        if (state.flashcards[q.id] === "mastered") chMastered += 1;
      });
      answeredCount += chAnswered;
      correctLastCount += chCorrect;
      wrongCount += chWrong;
      masteredCount += chMastered;

      return {
        id: ch.id,
        short: ch.short,
        title: ch.title,
        total: chQs.length,
        answered: chAnswered,
        correct: chCorrect,
        wrong: chWrong,
        mastered: chMastered,
        pct: chQs.length ? Math.round((chAnswered / chQs.length) * 100) : 0
      };
    });

    const accuracyPct = answeredCount ? Math.round((correctLastCount / answeredCount) * 100) : 0;

    return {
      total,
      calcCount,
      theoryCount: total - calcCount,
      trapCount,
      singleCount,
      doubleCount,
      tripleCount,
      answeredCount,
      correctLastCount,
      masteredCount,
      wrongCount,
      accuracyPct,
      byChapter
    };
  }

  CBApp.review = {
    normalizeText,
    answerCountOf,
    filterMcqs,
    computeDashboardStats
  };
})();
