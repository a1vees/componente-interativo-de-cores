class Game {
  constructor(optionsCount = 4) {
    this.optionsCount = optionsCount; 
    this.colors = []; 
    this.correctColor = null; 
    this.score = 0;
    this.round = 1; 
  }

  generateRandomColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex.toUpperCase()}`;
  }

  startNewRound() {
    this.colors = [];
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor());
    }
    const randomIndex = Math.floor(Math.random() * this.colors.length);
    this.correctColor = this.colors[randomIndex];
  }
}

const colorCodeEl = document.getElementById("color-code");
const optionsContainer = document.getElementById("options-container");
const scoreEl = document.getElementById("score");
const roundEl = document.getElementById("round");
const feedbackEl = document.getElementById("feedback-message");
const resetButton = document.getElementById("reset-button");

const game = new Game();

function renderGame() {
  scoreEl.textContent = game.score;
  roundEl.textContent = game.round;

  colorCodeEl.textContent = game.correctColor;

  optionsContainer.innerHTML = "";

  game.colors.forEach(color => {
    const div = document.createElement("div");
    div.classList.add("color-option");
    div.style.backgroundColor = color;
    div.dataset.color = color;
    optionsContainer.appendChild(div);
  });
}

optionsContainer.addEventListener("click", event => {
  const selected = event.target;
  if (!selected.classList.contains("color-option")) return;

  const selectedColor = selected.dataset.color;
  const options = document.querySelectorAll(".color-option");

  if (selectedColor === game.correctColor) {
    selected.classList.add("correct");
    feedbackEl.textContent = "Correto!";
    game.score++;
  } else {
    selected.classList.add("wrong");
    feedbackEl.textContent = `Incorreto! A cor correta era ${game.correctColor}`;
    options.forEach(opt => {
      if (opt.dataset.color === game.correctColor) {
        opt.classList.add("correct");
      }
    });
  }

  options.forEach(opt => opt.style.pointerEvents = "none");

  resetButton.classList.add("visible");
});

resetButton.addEventListener("click", () => {
  game.round++;
  game.startNewRound();
  renderGame();
  feedbackEl.textContent = "";
  resetButton.classList.remove("visible");
});

game.startNewRound();
renderGame();
