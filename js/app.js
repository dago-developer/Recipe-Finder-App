import { fetchRecipes as fetchSpoonacular } from "./api/spoonacular.js";
import { fetchRecipes as fetchEdamam } from "./api/edamam.js";

import {
  renderRecipes,
  closeModal,
  showFavorites
} from "./modules/ui.js";

// ELEMENTS

const button =
  document.getElementById("searchBtn");

const input =
  document.getElementById("ingredients");

const type =
  document.getElementById("searchType");

const modal =
  document.getElementById("modal");

// SEARCH

async function searchRecipes() {

  const value =
    input.value.trim();

  const searchType =
    type.value;

  if (!value) {
    alert("Please enter something");
    return;
  }

  let recipes = [];

  try {

    if (
      searchType === "ingredients"
    ) {
      recipes =
        await fetchSpoonacular(value);
    }

    if (
      searchType === "recipes"
    ) {
      recipes =
        await fetchEdamam(value);
    }

    renderRecipes(
      recipes,
      searchType
    );

  } catch (error) {

    console.error(error);

    alert(
      "Unable to load recipes right now."
    );
  }
}

// SEARCH BUTTON

button.addEventListener(
  "click",
  searchRecipes
);

// ENTER SEARCH

input.addEventListener(
  "keydown",
  e => {

    if (e.key === "Enter") {

      e.preventDefault();

      searchRecipes();
    }
  }
);

// SHOW FAVORITES

document
  .getElementById("showFavsBtn")
  .addEventListener(
    "click",
    showFavorites
  );

// CLOSE BUTTON

document
  .getElementById("closeModal")
  .addEventListener(
    "click",
    closeModal
  );

// CLICK OUTSIDE

modal.addEventListener(
  "click",
  e => {

    if (e.target === modal) {
      closeModal();
    }
  }
);

// ESC KEY

document.addEventListener(
  "keydown",
  e => {

    if (e.key === "Escape") {
      closeModal();
    }
  }
);

// DOUBLE CLICK INPUT

input.addEventListener(
  "dblclick",
  () => {
    input.value = "";
  }
);