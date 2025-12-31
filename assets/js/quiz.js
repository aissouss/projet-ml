(function () {
  const quizzes = document.querySelectorAll(".quiz");
  if (!quizzes.length) return;

  quizzes.forEach((quiz) => {
    const choices = quiz.querySelectorAll(".quiz__choice");
    const result = quiz.querySelector(".quiz__result");
    const btnCheck = quiz.querySelector(".quiz__check");
    const btnReset = quiz.querySelector(".quiz__reset");

    let selected = null;

    function clearStyles() {
      choices.forEach((c) => {
        c.classList.remove("is-selected");
        c.classList.remove("is-good");
        c.classList.remove("is-bad");
      });
      if (result) result.textContent = "";
    }

    choices.forEach((btn) => {
      btn.addEventListener("click", () => {
        selected = btn;
        choices.forEach((c) => c.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        if (result) result.textContent = "";
      });
    });

    btnCheck?.addEventListener("click", () => {
      clearStyles();
      if (!selected) {
        if (result) result.textContent = "Choisis une réponse avant de vérifier.";
        return;
      }
      selected.classList.add("is-selected");
      const ok = selected.dataset.correct === "true";
      selected.classList.add(ok ? "is-good" : "is-bad");
      if (result) result.textContent = ok ? "✅ Correct." : "❌ Incorrect. Relis la définition de la variable cible.";
    });

    btnReset?.addEventListener("click", () => {
      selected = null;
      clearStyles();
    });
  });
})();
