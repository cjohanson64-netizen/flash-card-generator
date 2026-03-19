import { state, startStudying, returnToDeck } from "./state.js";
import { render } from "./ui.js";

// DOM ELEMENTS
const questionInput = document.getElementById("question-input");
const answerInput = document.getElementById("answer-input");
const submitButton = document.getElementById("submit-button");
const startButton = document.getElementById("start-button");

// HELPERS
function getInputValue(input) {
  return input.value.trim();
}

// HANDLERS
function handleSubmit() {
  const question = getInputValue(questionInput);
  const answer = getInputValue(answerInput);

  if (!question || !answer) return;

  const card = {
    id: crypto.randomUUID(),
    question,
    answer,
    isFlipped: false,
  };

  state.cards.push(card);

  questionInput.value = "";
  answerInput.value = "";

  render();
}

function updateStartButton() {
  if (state.currentView === "study") {
    startButton.textContent = "View Deck";
  } else {
    startButton.textContent = "Start Studying";
  }
}

// EVENT LISTENERS
submitButton.addEventListener("click", handleSubmit);

startButton.addEventListener("click", () => {
  if (state.currentView === "deck") {
    startStudying();
  } else {
    returnToDeck();
  }

  updateStartButton();
  render();
});

// INITIAL RENDER
updateStartButton();
render();