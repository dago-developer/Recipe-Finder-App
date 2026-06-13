export function renderRecipes(recipes) {
  const container = document.getElementById("results");

  container.innerHTML = "";

  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${recipe.image}" />
      <h3>${recipe.title}</h3>
      <button>View</button>
    `;

    container.appendChild(card);
  });
}