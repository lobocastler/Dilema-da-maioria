class DilemaDaMaioria {
  constructor() {
    this.questions = [
      { text: "Voar pelo céu ou respirar debaixo d'água?", a: "Voar", b: "Respirar debaixo d'água", majority: "A" },
      { text: "Sempre ter que cantar em vez de falar ou sempre ter que dançar para se locomover?", a: "Sempre cantar", b: "Sempre dançar", majority: "A" },
      { text: "Ler mentes ou ficar invisível?", a: "Ler mentes", b: "Ficar invisível", majority: "A" },
      { text: "Ter um botão de avanço rápido na vida ou um botão de pausa?", a: "Avanço rápido", b: "Pausa", majority: "B" },
      { text: "Viajar para o passado ou para o futuro?", a: "Passado", b: "Futuro", majority: "B" },
      { text: "Comer apenas doce pelo resto da vida ou apenas salgado?", a: "Apenas doce", b: "Apenas salgado", majority: "B" },
      { text: "Ter super força ou super velocidade?", a: "Super força", b: "Super velocidade", majority: "B" },
      { text: "Nunca mais sentir frio ou nunca mais sentir calor?", a: "Nunca mais sentir frio", b: "Nunca mais sentir calor", majority: "A" },
      { text: "Saber todas as línguas do mundo ou falar com animais?", a: "Todas as línguas", b: "Falar com animais", majority: "A" },
      { text: "Ter braços de macaco ou pernas de mola?", a: "Braços de macaco", b: "Pernas de mola", majority: "B" }
    ];
    this.currentRound = 0;
    this.score = 0;
    this.initElements();
    this.loadQuestion();
  }

  initElements() {
    this.scoreEl = document.getElementById("score");
    this.roundEl = document.getElementById("round");
    this.questionText = document.getElementById("question-text");
    this.btnA = document.getElementById("option-a");
    this.btnB = document.getElementById("option-b");
    this.textA = document.getElementById("text-a");
    this.textB = document.getElementById("text-b");
    this.feedbackEl = document.getElementById("result-feedback");
    this.feedbackText = document.getElementById("feedback-text");
    this.gameScreen = document.getElementById("game-screen");
    this.gameOverScreen = document.getElementById("game-over-screen");
    this.finalScoreEl = document.getElementById("final-score");
  }

  loadQuestion() {
    if (this.currentRound &gt;= this.questions.length) {
      this.endGame();
      return;
    }
    const q = this.questions[this.currentRound];
    this.roundEl.textContent = this.currentRound + 1;
    this.questionText.textContent = q.text;
    this.textA.textContent = q.a;
    this.textB.textContent = q.b;
    this.btnA.disabled = false;
    this.btnB.disabled = false;
    this.feedbackEl.classList.add("hidden");
  }

  makeChoice(choice) {
    const q = this.questions[this.currentRound];
    this.btnA.disabled = true;
    this.btnB.disabled = true;

    if (choice === q.majority) {
      this.score += 10;
      this.feedbackText.textContent = "🎉 Acertou! Você escolheu a opção da maioria!";
    } else {
      this.feedbackText.textContent = "❌ Errou! A maioria escolheu a outra opção.";
    }
    this.scoreEl.textContent = this.score;
    this.feedbackEl.classList.remove("hidden");
  }

  nextRound() {
    this.currentRound++;
    this.loadQuestion();
  }

  endGame() {
    this.gameScreen.classList.add("hidden");
    this.gameOverScreen.classList.remove("hidden");
    this.finalScoreEl.textContent = this.score;
  }

  restartGame() {
    this.currentRound = 0;
    this.score = 0;
    this.scoreEl.textContent = "0";
    this.gameOverScreen.classList.add("hidden");
    this.gameScreen.classList.remove("hidden");
    this.loadQuestion();
  }
}

const app = new DilemaDaMaioria();
