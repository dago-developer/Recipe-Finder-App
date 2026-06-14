import { fetchRecipes } from "./api/spoonacular.js";
import { renderRecipes } from "./modules/ui.js";

const button = document.getElementById("searchBtn");

button.addEventListener("click", async () => {
  const input = document.getElementById("ingredients").value;

  if (!input) {
    alert("Please enter ingredients");
    return;
  }

  const recipes = await fetchRecipes(input);

  renderRecipes(recipes);
});