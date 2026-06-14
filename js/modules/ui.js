export function renderRecipes(recipes) {
  const container = document.getElementById("results");

  container.innerHTML = "";

  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" />
      <h3>${recipe.title}</h3>
      <p>Missing ingredients: ${recipe.missedIngredientCount}</p>
      <p>Used ingredients: ${recipe.usedIngredientCount}</p>
      <button>View Recipe</button>
    `;

    container.appendChild(card);
  });
}