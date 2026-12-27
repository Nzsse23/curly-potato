const board = document.querySelector("#game-board");
const potato = document.querySelector("#potato");
const startPanel = document.querySelector("#start-panel");
const startButton = document.querySelector("#start-button");
const scoreElement = document.querySelector("#score");
const bestElement = document.querySelector("#best");
const timeElement = document.querySelector("#time");
const statusElement = document.querySelector("#status");

const GAME_SECONDS = 30;
let score = 0;
let timeLeft = GAME_SECONDS;
let timerId = null;
let playing = false;

const savedBest = Number.parseInt(localStorage.getItem("curly-potato-best") || "0", 10);
bestElement.textContent = formatScore(savedBest);

function formatScore(value) {
  return String(value).padStart(3, "0");
}

function movePotato() {
  const boardRect = board.getBoundingClientRect();
  const potatoRect = potato.getBoundingClientRect();
  const padding = 16;
  const maxX = Math.max(padding, boardRect.width - potatoRect.width - padding);
  const maxY = Math.max(padding, boardRect.height - potatoRect.height - padding);

  const x = padding + Math.random() * (maxX - padding);
  const y = padding + Math.random() * (maxY - padding);

  potato.style.left = `${x}px`;
  potato.style.top = `${y}px`;
  potato.style.transform = `rotate(${Math.round(Math.random() * 30 - 15)}deg)`;
}

function startGame() {
  score = 0;
  timeLeft = GAME_SECONDS;
  playing = true;

  scoreElement.textContent = formatScore(score);
  timeElement.textContent = timeLeft;
  statusElement.textContent = "Catch the potato!";
  startPanel.hidden = true;
  potato.hidden = false;
  movePotato();

  window.clearInterval(timerId);
  timerId = window.setInterval(() => {
    timeLeft -= 1;
    timeElement.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  playing = false;
  window.clearInterval(timerId);
  potato.hidden = true;

  const previousBest = Number.parseInt(localStorage.getItem("curly-potato-best") || "0", 10);
  const isNewBest = score > previousBest;
  const newBest = Math.max(previousBest, score);
  localStorage.setItem("curly-potato-best", String(newBest));
  bestElement.textContent = formatScore(newBest);

  startPanel.hidden = false;
  startPanel.querySelector("h2").textContent =
    score === 0 ? "Almost rolled away!" : `You caught ${score} potato${score === 1 ? "" : "es"}!`;
  startPanel.querySelector("p").textContent =
    isNewBest
      ? "A new best score. Ready to go again?"
      : "Ready to beat your best?";
  startButton.textContent = "Play again";
  statusElement.textContent = `Final score: ${score}`;
  timeElement.textContent = "0";
}

startButton.addEventListener("click", startGame);

potato.addEventListener("click", () => {
  if (!playing) return;

  score += 1;
  scoreElement.textContent = formatScore(score);
  statusElement.textContent = score === 1 ? "One potato caught!" : `${score} potatoes caught!`;
  movePotato();
});
