import { fetchRecipes } from "./api/spoonacular.js";
import { renderRecipes } from "./ui.js";

const button = document.getElementById("searchBtn");

button.addEventListener("click", async () => {
  const input = document.getElementById("ingredients").value;

  if (!input) return;

  const data = await fetchRecipes(input);

  renderRecipes(data);
});