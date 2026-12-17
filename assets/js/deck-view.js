import { hexToString, removeColorClasses } from "./colors.js";

const homeSection = document.querySelector("#home");
const deckSection = document.querySelector("#deck-view");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainContentEl = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");
const cardTemplateEl = document.querySelector("#card-template");
const deckTitleEl = deckSection.querySelector(".gallery__title");
const cardListEl = deckSection.querySelector(".gallery__list");

function renderDeckView(deck){
    homeSection.style.display = "none";
    deckSection.style.display = "block";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "none";

    mainContentEl.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");

    deckTitleEl.textContent = deck.name;
    cardListEl.innerHTML = "";

    const colorName = hexToString(deck.color);

    deck.cards.forEach((card) => {
        const cardEl = cardTemplateEl.content.querySelector("li").cloneNode(true);
        const cardTitleEl = cardEl.querySelector(".card__title");
        const flipBtnEl = cardEl.querySelector(".card__flip-btn");

        cardTitleEl.textContent = card.question;

        let showingQuestion = true;
        flipBtnEl.addEventListener("click", () => {
            showingQuestion = !showingQuestion;
            cardTitleEl.textContent = showingQuestion ? card.question : card.answer;

            removeColorClasses(cardEl);
            if (showingQuestion && colorName) {
                cardEl.classList.add(`card_color_${colorName}`);
                cardEl.style.backgroundColor = deck.color;
            } else if (!showingQuestion) {
                cardEl.classList.add("card_color_white");
                cardEl.style.backgroundColor = "#ffffff";
            }
        });

        if (colorName) {
            cardEl.classList.add(`card_color_${colorName}`);
        }

        cardListEl.appendChild(cardEl);
    });
}

export { renderDeckView };
