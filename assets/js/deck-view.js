import { hexToString } from "./colors.js";

const homeSection = document.querySelector("#home");
const deckSection = document.querySelector("#deck-view");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainContentEl = document.querySelector(".page__main-content");
const cardTemplateEl = document.querySelector("#card-template");
const deckTitleEl = deckSection.querySelector(".gallery__title");
const cardListEl = deckSection.querySelector(".gallery__list");

function renderDeckView(deck){
    homeSection.style.display = "none";
    deckSection.style.display = "block";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "none";

    mainContentEl.classList.remove("page__main-content_location_carousel");

    deckTitleEl.textContent = deck.name;
    cardListEl.innerHTML = "";

    const colorName = hexToString(deck.color);

    deck.cards.forEach((card) => {
        const cardEl = cardTemplateEl.content.querySelector("li").cloneNode(true);
        const cardTitleEl = cardEl.querySelector(".card__title");

        cardTitleEl.textContent = card.question;

        if (colorName) {
            cardEl.classList.add(`card_color_${colorName}`);
        }

        cardListEl.appendChild(cardEl);
    });
}

export { renderDeckView };
