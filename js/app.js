import { fetchRecipes as fetchSpoonacular } from "./api/spoonacular.js";
import { fetchRecipes as fetchEdamam } from "./api/edamam.js";
import { renderRecipes, closeModal, showFavorites } from "./modules/ui.js";

// ELEMENTS
const button = document.getElementById("searchBtn");
const input = document.getElementById("ingredients");
const type = document.getElementById("searchType");
const modal = document.getElementById("modal");

// SEARCH FUNCTION
async function searchRecipes() {
  const value = input.value.trim();
  const searchType = type.value;

  if (!value) return alert("Please enter something");

  let recipes = [];

  if (searchType === "ingredients") {
    recipes = await fetchSpoonacular(value);
  }

  if (searchType === "recipes") {
    recipes = await fetchEdamam(value);
  }

  renderRecipes(recipes, searchType);
}

// CLICK SEARCH
button.addEventListener("click", searchRecipes);

// ENTER SEARCH
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchRecipes();
});

// SHOW FAVORITES
document.getElementById("showFavsBtn").addEventListener("click", showFavorites);

// CLOSE MODAL BUTTON
document.getElementById("closeModal").addEventListener("click", closeModal);

// CLICK OUTSIDE MODAL
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// ESC CLOSE MODAL
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// CLEAR INPUT UX (double click)
input.addEventListener("dblclick", () => {
  input.value = "";
});
