export const state = {
  cards: [],
  currentView: "deck",
  currentStudyIndex: 0,
};

// STATE FUNCTIONS
export function deleteCard(id) {
  state.cards = state.cards.filter((card) => card.id !== id);

  if (state.currentStudyIndex >= state.cards.length && state.cards.length > 0) {
    state.currentStudyIndex = 0;
  }

  if (state.cards.length === 0) {
    state.currentStudyIndex = 0;
  }
}

export function flipCard(id) {
  const cardToFlip = state.cards.find((card) => card.id === id);
  if (!cardToFlip) return;

  cardToFlip.isFlipped = !cardToFlip.isFlipped;
}

export function shuffleCards() {
  const cards = state.cards;

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  state.currentStudyIndex = 0;
}

export function nextCard() {
  if (state.cards.length === 0) return;

  state.currentStudyIndex =
    (state.currentStudyIndex + 1) % state.cards.length;
}

export function prevCard() {
  if (state.cards.length === 0) return;

  state.currentStudyIndex =
    (state.currentStudyIndex - 1 + state.cards.length) %
    state.cards.length;
}

export function startStudying() {
  state.currentView = "study";
  state.currentStudyIndex = 0;
}

export function returnToDeck() {
  state.currentView = "deck";
}