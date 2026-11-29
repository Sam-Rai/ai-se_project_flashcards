
import {hexToString, removeColorClasses} from "./colors.js";

function getCarouselTitleString(deck, currentIndex) {
  return `${deck.name} · ${currentIndex + 1} of ${deck.cards.length}`;
}

function renderCarouselView(deck) {
  let currentIndex = 0;
  let showingQuestion = true;

  const carouselEl = document.querySelector(".carousel");
  const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");

  const selectedDeckTitleEl = carouselEl.querySelector(".carousel__title");
  const cardEl = carouselEl.querySelector(".carousel__card");
  const cardTextEl = carouselEl.querySelector(".carousel__card-text");
  const flipBtn = carouselEl.querySelector(".carousel__btn_type_flip");
  
  // set the deck color to match the selected deck
  removeColorClasses(cardEl);
  const colorName = hexToString(deck.color);
  cardEl.classList.add(`carousel__card_color_${colorName}`);

//set the conditions for left and right buttons to be disabled when the first or last card is reached
  function disableButton(buttonEl) {
    buttonEl.classList.add("carousel__btn_disabled");
    buttonEl.disabled = true;
  }
  function enableButton(buttonEl) {
    buttonEl.classList.remove("carousel__btn_disabled");
    buttonEl.removeAttribute("disabled");
  }

  //function to update the state of the left and right buttons based on the current index
  function updateArrows() {
    if (currentIndex === 0) {
      disableButton(leftBtn);
    } else {
      enableButton(leftBtn);
    }

    if (currentIndex === deck.cards.length - 1) {
      disableButton(rightBtn);
    } else {
      enableButton(rightBtn);
    }
  }

  /**
   * when view deck is click it displays the deck name and question
   * 
   */
  function updateDisplay() {
    const currentCard = deck.cards[currentIndex]; //access all cards in the selected deck

      /*
    * display the deck name and the current card index
    */
    selectedDeckTitleEl.textContent = getCarouselTitleString(deck, currentIndex);

    // selectedDeckTitleEl.textContent = `${deck.name}  · ${currentIndex + 1} of ${deck.cards.length}`;

    // cardTextEl.textContent = showingQuestion ? currentCard.question : currentCard.answer;
    // cardEl.classList.toggle("carousel__card_flipped", showingQuestion === false);

    if (showingQuestion) {
      cardTextEl.textContent = currentCard.question;
      cardEl.classList.remove("carousel__card_color_white");
    } else {
      cardTextEl.textContent = currentCard.answer;
      cardEl.classList.add("carousel__card_color_white");
    }

    /*
    * display the card's question
    */
    // cardTextEl.textContent = currentCard.question;
    updateArrows();
  }

  rightBtn.addEventListener("click", () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true; // Reset question state when moving to the next card
      updateDisplay();
    }
  });

  leftBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      showingQuestion = true; // Reset question state when moving to the previous card
      updateDisplay();
    }
  });

  flipBtn.addEventListener("click", () => {
    showingQuestion = !showingQuestion;
    updateDisplay();
  });

  updateDisplay();
}

export { renderCarouselView };
