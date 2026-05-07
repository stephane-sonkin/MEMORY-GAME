/**
 * @fileoverview Memory Card Game - A classic flip-card memory matching game
 * This module manages all game logic including card shuffling, matching, and game state
 */

const cardsIcons = ["😅", "👍", "🤣", "❤️", "✅", "😂", "🔥", "🏆"];
const deck = [...cardsIcons, ...cardsIcons];

let board = document.querySelector("#board");
let hasFlippedCard = false;
let lockBoard = false;
let firstCard;
let secondCard;

/**
 * Shuffles array elements randomly
 */
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

/**
 * Initializes and renders the game board with shuffled card pairs
 */
function createBoard() {
  shuffle(deck);

  deck.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.dataset.icon = icon;
    card.innerHtml = `
            <div class="front-face">${icon}</div>
            <div class="back-face">❓</div>
        `;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

/**
 * Handles card flip interactions and manages turn logic
 */
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flip");

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

/**
 * Compares selected cards and determines if they match
 */
function checkForMatch() {
  let isMatch = firstCard.dataset.icon === secondCard.dataset.icon;
  isMatch ? disableCards() : unflipCards();
}

/**
 * Disables matched card pairs
 */
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

/**
 * Flips unmatched cards back after a brief delay
 */
function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1000);
}

/**
 * Resets game state for the next turn
 */
function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

// Initialize the game board
createBoard();
