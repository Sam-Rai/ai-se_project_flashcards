import {gallery, getDeckByID} from "./gallery.js";
import { hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const homeSection = document.querySelector("#home");
const deckSection = document.querySelector("#deck-view");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");

const mainContentEl = document.querySelector(".page__main-content");

const deckTemplateEl = document.querySelector("#deck-template");
const deckListEl = document.querySelector(".gallery__list");
const practiceButtonEl = deckSection.querySelector(".gallery__practice-btn");
let currentDeck = null;

practiceButtonEl.addEventListener("click", () => {
    if (currentDeck !== null) {
        window.location.hash = `#carousel/${currentDeck.id}`;
    }
});

function renderHomeView(){
    homeSection.style.display = "block";
    deckSection.style.display = "none";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "none";

    mainContentEl.classList.remove("page__main-content_location_carousel");

    deckListEl.innerHTML="";

    function createDeckEl(item){
        const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);

        removeColorClasses(cloneEl);
        //clone the deck template and fill in the data from the item object
        const deckTitleEl = cloneEl.querySelector(".card__title");
        const deckCountEl = cloneEl.querySelector(".card__count");
        const deckLinkEl = cloneEl.querySelector(".card__link");

        // deckLinkEl.href = `#carousel/${item.id}`;
        deckLinkEl.href = `#deck/${item.id}`;

        // add the deck informations
        deckTitleEl.textContent = item.name;
        deckCountEl.textContent = `${item.cards.length} cards`;

        //apply the deck color to the deck element
        // cloneEl.style.backgroundColor = item.color;
        const colorName = hexToString(item.color);
        cloneEl.classList.add(`card_color_${colorName}`);

        //make delete button work
        const deleteBtnEl = cloneEl.querySelector(".card__btn_type_delete");
        // console.log("Delete button element:", deleteBtnEl);
        deleteBtnEl.addEventListener("click", function(){
          
            cloneEl.remove();
            // console.log("Delete button clicked for deck:", item.name);
            });
        return cloneEl;     
    }

    function renderDeckEl(item){
        const deckEl = createDeckEl(item);
        deckListEl.prepend(deckEl);
    }

    gallery.forEach(renderDeckEl);
}

/*
*not found function
*/
function renderNotFoundview(){
    homeSection.style.display = "none";
    deckSection.style.display = "none";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "flex";

    mainContentEl.classList.remove("page__main-content_location_carousel");
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router(){
    const hash = window.location.hash.slice(1) || "home";

    if(hash === "home" || hash === ""){
        renderHomeView();

    } else if (hash.startsWith("carousel/")){
        const deckId = hash.split("/")[1];
        const deck = getDeckByID(deckId);

        if (deck){
            homeSection.style.display = "none";
            deckSection.style.display = "none";
            carouselSection.style.display = "flex";
            notFoundSection.style.display = "none";

            mainContentEl.classList.add("page__main-content_location_carousel");

            renderCarouselView(deck);
        } else {
            renderNotFoundview();
        }

        // console.log("Current URL:", hash)
        // console.log("Deck ID:", deckId);
        // console.log("Deck Object:", deck);

        // homeSection.style.display = "none";
        // carouselSection.style.display = "block";
        // notFoundSection.style.display = "none";
        // renderCarouselView(deck);
    } else if (hash.startsWith("deck/")){
        const deckId = hash.slice("deck/".length);
        const deck = getDeckByID(deckId);

        if (deck){
            currentDeck = deck;
            renderDeckView(deck);
        } else {
            renderNotFoundview();
        }
    } else {
        renderNotFoundview();
    }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
