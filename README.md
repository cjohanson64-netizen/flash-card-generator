# Flash Card Generator (Vanilla JS)

A fully interactive flashcard application built with **Vanilla JavaScript**, designed to demonstrate clean separation of concerns, state-driven UI, and scalable frontend architecture without relying on frameworks.

---

## 🚀 Live Features

- Create flashcards (question + answer)
- Flip cards with smooth CSS 3D animation
- Delete cards
- Shuffle deck (Fisher-Yates algorithm)
- Study mode (single-card focus)
- Next / Previous navigation (circular)
- Dynamic view toggle (Deck ↔ Study)
- Responsive layout with modern CSS (Grid + Flexbox)

---

## 🧠 Why This Project Exists

Most frontend projects today rely heavily on frameworks like React.

This project intentionally avoids frameworks to demonstrate:

- How state management works at a fundamental level
- How UI rendering can be driven purely from state
- How event delegation scales in real applications
- How to structure a frontend app without abstraction layers

---

## 🏗️ Architecture

The app follows a clear separation of concerns:

```text
main.js  → event wiring + orchestration
state.js → application state + mutations
ui.js    → DOM rendering + UI logic
````

### Data Flow

```text
User Action
→ Event Listener (main.js / ui.js)
→ State Mutation (state.js)
→ render()
→ UI updates from state
```

---

## 📦 Project Structure

```text
src/
  main.js     # Entry point + event wiring
  state.js    # Centralized state + logic
  ui.js       # Rendering + DOM updates
  style.css   # Styling + animations
index.html    # App shell
```

---

## 🎨 UI + UX Highlights

### ✨ Flip Animation

* Built using **CSS 3D transforms**
* Uses `transform: rotateY(180deg)`
* Preserves DOM to allow smooth transitions
* State-driven class toggling (`.flipped`)

### 📚 Study Mode

* Focuses on one card at a time
* Circular navigation:

  ```js
  (index + 1) % length
  ```
* Maintains card flip state per card

### 🔀 Shuffle

Implements **Fisher-Yates shuffle** for true randomization:

```js
for (let i = cards.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [cards[i], cards[j]] = [cards[j], cards[i]];
}
```

---

## 🧩 Key Concepts Demonstrated

* Event Delegation (single listener for dynamic UI)
* State-driven rendering
* Modular architecture (no global spaghetti)
* DOM creation vs mutation tradeoffs
* CSS Grid + Flexbox layout composition
* Controlled UI updates vs full re-render
* Pure functions for state transitions

---

## ⚖️ Tradeoffs & Decisions

### Why Vanilla JS instead of React?

This project intentionally avoids frameworks to show:

* Understanding of underlying mechanics
* Ability to build scalable UI systems without abstraction
* Mastery of DOM + event system fundamentals

### Re-render vs Direct DOM Manipulation

* Most actions → full `render()` for simplicity
* Flip action → direct class toggle for animation performance

---

## 🔮 Future Improvements

* LocalStorage persistence
* Keyboard controls (← → space)
* Card progress tracking (known / unknown)
* Animation between cards (slide transitions)
* Accessibility improvements (ARIA roles, focus states)
* Mobile-first refinements

---

## 🛠️ Getting Started

Clone the repo and open in your browser:

```bash
git clone https://github.com/your-username/flash-card-generator.git
cd flash-card-generator
```

Then open:

```text
index.html
```

(No build step required)

---

## 💡 What This Demonstrates

This project is designed to show:

* Strong understanding of frontend fundamentals
* Clean code organization without frameworks
* Ability to reason about state and UI synchronization
* Practical problem-solving in UI interactions

---

## 👤 Author

Carl Biggers-Johanson
[LinkedIn](https://www.linkedin.com/in/carlbiggersjohanson/)