import {
  state,
  deleteCard,
  flipCard,
  shuffleCards,
  prevCard,
  nextCard,
  returnToDeck,
} from "./state.js";

// DOM ELEMENTS
const appView = document.getElementById("app-view");
const shuffleButton = document.getElementById("shuffle-button");

// RENDER
export function render() {
  if (state.currentView === "study") {
    renderStudyView();
  } else {
    renderCards();
  }
}

// DECK VIEW
function renderCards() {
  appView.innerHTML = "";

  const cards = state.cards;

  if (cards.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "No cards yet. Add one above.";
    appView.appendChild(emptyMessage);
    return;
  }

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];

    const cardDiv = document.createElement("div");
    const flipBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    const cardInner = document.createElement("div");
    const cardFront = document.createElement("div");
    const cardBack = document.createElement("div");
    const frontHeader = document.createElement("h1");
    const backHeader = document.createElement("h1");
    const frontText = document.createElement("p");
    const backText = document.createElement("p");

    cardDiv.className = "card";
    cardDiv.id = card.id;

    if (card.isFlipped) {
      cardDiv.classList.add("flipped");
    }

    flipBtn.className = "button-flip";
    flipBtn.textContent = "Flip Card";

    deleteBtn.className = "button-ghost";
    deleteBtn.textContent = "X";

    cardInner.className = "card-inner";

    cardFront.className = "card-face card-front";
    cardBack.className = "card-face card-back";

    frontHeader.className = "card-title";
    backHeader.className = "card-title";

    frontText.className = "card-text";
    backText.className = "card-text";

    frontHeader.textContent = `Q${i + 1}`;
    backHeader.textContent = `A${i + 1}`;

    frontText.textContent = card.question;
    backText.textContent = card.answer;

    cardFront.appendChild(frontHeader);
    cardFront.appendChild(frontText);

    cardBack.appendChild(backHeader);
    cardBack.appendChild(backText);

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);

    cardDiv.appendChild(cardInner);
    cardDiv.appendChild(flipBtn);
    cardDiv.appendChild(deleteBtn);

    appView.appendChild(cardDiv);
  }
}

// STUDY VIEW
function renderStudyView() {
  appView.innerHTML = "";

  const cards = state.cards;

  if (cards.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "No cards to study yet.";

    appView.appendChild(emptyMessage);
    return;
  }

  const currentCard = cards[state.currentStudyIndex];

  const studyShell = document.createElement("div");
  const cardDiv = document.createElement("div");
  const flipBtn = document.createElement("button");
  const navDiv = document.createElement("div");
  const prevBtn = document.createElement("button");
  const nextBtn = document.createElement("button");
  const cardInner = document.createElement("div");
  const cardFront = document.createElement("div");
  const cardBack = document.createElement("div");
  const frontHeader = document.createElement("h1");
  const backHeader = document.createElement("h1");
  const frontText = document.createElement("p");
  const backText = document.createElement("p");

  studyShell.className = "study-shell";

  cardDiv.className = "card study-card";
  cardDiv.id = currentCard.id;

  if (currentCard.isFlipped) {
    cardDiv.classList.add("flipped");
  }

  flipBtn.className = "button-flip";
  flipBtn.textContent = "Flip Card";

  navDiv.className = "study-nav";

  prevBtn.className = "button-prev";
  prevBtn.textContent = "Previous";

  nextBtn.className = "button-next";
  nextBtn.textContent = "Next";

  cardInner.className = "card-inner";

  cardFront.className = "card-face card-front";
  cardBack.className = "card-face card-back";

  frontHeader.className = "card-title";
  backHeader.className = "card-title";

  frontText.className = "card-text";
  backText.className = "card-text";

  frontHeader.textContent = `Q${state.currentStudyIndex + 1}`;
  backHeader.textContent = `A${state.currentStudyIndex + 1}`;

  frontText.textContent = currentCard.question;
  backText.textContent = currentCard.answer;

  cardFront.appendChild(frontHeader);
  cardFront.appendChild(frontText);

  cardBack.appendChild(backHeader);
  cardBack.appendChild(backText);

  cardInner.appendChild(cardFront);
  cardInner.appendChild(cardBack);

  cardDiv.appendChild(cardInner);
  cardDiv.appendChild(flipBtn);

  navDiv.appendChild(prevBtn);
  navDiv.appendChild(nextBtn);

  studyShell.appendChild(cardDiv);
  studyShell.appendChild(navDiv);

  appView.appendChild(studyShell);
}

// EVENT DELEGATION
appView.addEventListener("click", (e) => {
  if (e.target.closest(".button-ghost")) {
    const card = e.target.closest(".card");
    if (!card) return;

    deleteCard(card.id);
    render();
    return;
  }

  if (e.target.closest(".button-flip")) {
    const card = e.target.closest(".card");
    if (!card) return;

    flipCard(card.id);
    card.classList.toggle("flipped");
    return;
  }

  if (e.target.closest(".button-prev")) {
    prevCard();
    render();
    return;
  }

  if (e.target.closest(".button-next")) {
    nextCard();
    render();
    return;
  }

  if (e.target.closest(".button-back")) {
    returnToDeck();
    render();
  }
});

shuffleButton.addEventListener("click", () => {
  shuffleCards();
  render();
});