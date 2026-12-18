import {gallery, getDeckByID} from "./gallery.js";
import { hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const homeSection = document.querySelector("#home");
const deckSection = document.querySelector("#deck-view");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const newDeckSection = document.querySelector("#new-deck-view");

//universal function to show one section and hide the others
function showSection(section, displayType = "block") {
    homeSection.style.display = "none";
    deckSection.style.display = "none";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "none";
    newDeckSection.style.display = "none";

    section.style.display = displayType;
}


const mainContentEl = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");

const deckTemplateEl = document.querySelector("#deck-template");
const deckListEl = homeSection.querySelector(".gallery__list");
const practiceButtonEl = deckSection.querySelector(".gallery__practice-btn");
const confirmDialogEl = document.querySelector(".confirm-dialog");
let currentDeck = null;
let deckPendingDeletion = null;

const newDeckForm = document.querySelector("#new-deck-form");
const newDeckTextarea = newDeckForm.querySelector(".new-deck-view__textarea");
const newDeckSubmitBtn = newDeckForm.querySelector(".new-deck-view__submit-btn");

/*
*(.value) gets the textare content
* .trim() removes whitespace from the beginning and end
* * ==="" checks whether the textare is empty
* if it is empty, disable becomes true
* if it contain text disable become false
*/
newDeckTextarea.addEventListener("input", () => {
    newDeckSubmitBtn.disabled = newDeckTextarea.value.trim() ==="";
});

confirmDialogEl.addEventListener("close", () => {
    const deck = deckPendingDeletion;
    deckPendingDeletion = null;

    if (confirmDialogEl.returnValue === "confirm" && deck !== null) {
        deck.element.remove();
    }
});

practiceButtonEl.addEventListener("click", () => {
    if (currentDeck !== null) {
        window.location.hash = `#carousel/${currentDeck.id}`;
    }
});

function renderHomeView(){
    showSection(homeSection);

    mainContentEl.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");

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
        deleteBtnEl.addEventListener("click", function(){
            confirmDialogEl.returnValue = "";
            deckPendingDeletion = { id: item.id, element: cloneEl };
            confirmDialogEl.showModal();
        });
        return cloneEl;     
    }

    function renderDeckEl(item){
        const deckEl = createDeckEl(item);
        deckListEl.prepend(deckEl);
    }

    gallery.forEach(renderDeckEl);
}

function renderNewDeckView(){
    showSection(newDeckSection);

    mainContentEl.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");
}

/*
*not found function
*/
function renderNotFoundview(){
    showSection(notFoundSection,"flex");

    mainContentEl.classList.remove("page__main-content_location_carousel");
    pageEl.classList.add("page_no-mobile-bar");
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router(){
    const hash = window.location.hash.slice(1) || "home";

    if(hash === "home" || hash === ""){
        renderHomeView();
    } else if (hash === "new-deck-view"){
        renderNewDeckView();
    
    } else if (hash.startsWith("carousel/")){
        const deckId = hash.split("/")[1];
        const deck = getDeckByID(deckId);

        if (deck){
            showSection(carouselSection, "flex");
            pageEl.classList.add("page_no-mobile-bar");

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
            showSection(deckSection);
            
            pageEl.classList.remove("page_no-mobile-bar");
            renderDeckView(deck);
        } else {
            renderNotFoundview();
        }
    } else {
        renderNotFoundview();
    }
}

document.querySelectorAll('a[href="#home"]').forEach((homeLinkEl) => {
    homeLinkEl.addEventListener("click", () => {
        if (window.location.hash === "#home") {
            renderHomeView();
        }
    });
});

document.querySelector("#home .gallery__new-card-btn").addEventListener("click", () => {
    window.location.hash = "#new-deck-view";
});

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
