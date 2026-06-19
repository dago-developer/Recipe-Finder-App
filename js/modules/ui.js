// NORMALIZER

function normalizeRecipe(recipe, type) {

  if (type === "ingredients") {
    return {
      title: recipe.title || recipe.name,
      image: recipe.image,
      usedCount: recipe.usedIngredientCount ?? 0,
      missedCount: recipe.missedIngredientCount ?? 0,
      usedIngredients: recipe.usedIngredients || [],
      missedIngredients: recipe.missedIngredients || []
    };
  }

  return {
    title: recipe.title || recipe.label,
    image: recipe.image,
    calories: recipe.calories || null,
    ingredients: recipe.ingredients || recipe.ingredientLines || [],
    url: recipe.url || null,

    cuisine: recipe.cuisineType || recipe.cuisines || [],
    diet: recipe.dietLabels || recipe.diets || []
  };
}

// SAVE FAVORITES

function saveFavorites(favorites) {
  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
}

// RENDER RECIPES

export function renderRecipes(recipes, type) {

  const container = document.getElementById("results");
  const emptyState = document.getElementById("emptyState");

  container.innerHTML = "";

  if (emptyState) {
    emptyState.style.display =
      recipes.length > 0 ? "none" : "flex";
  }

  recipes.forEach(recipe => {

    const safeRecipe =
      normalizeRecipe(recipe, type);

    const card =
      document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${safeRecipe.image}" alt="${safeRecipe.title}" />

      <h3>${safeRecipe.title}</h3>

      ${
        type === "ingredients"
          ? `
            <p>Used: ${safeRecipe.usedCount}</p>
            <p>Missing: ${safeRecipe.missedCount}</p>
          `
          : `
            <p>
              ${
                safeRecipe.calories
                  ? `Calories: ${safeRecipe.calories}`
                  : ""
              }
            </p>
          `
      }

      <button class="view-btn">
        View Recipe
      </button>

      <button class="fav-btn">
        ❤️ Favorite
      </button>
    `;

    card
      .querySelector(".view-btn")
      .addEventListener("click", () => {
        openModal(safeRecipe, type);
      });

    card
      .querySelector(".fav-btn")
      .addEventListener("click", () => {
        addToFavorites(safeRecipe);
      });

    container.appendChild(card);
  });
}

// MODAL

export function openModal(recipe, type) {

  const modal =
    document.getElementById("modal");

  const title =
    document.getElementById("modalTitle");

  const image =
    document.getElementById("modalImage");

  const caloriesEl =
    document.getElementById("modalCalories");

  const caloriesContainer =
    document.getElementById("caloriesContainer");

  const list =
    document.getElementById("modalIngredients");

  title.textContent = recipe.title;

  image.src = recipe.image || "";

  list.innerHTML = "";

  caloriesContainer.style.display = "none";

  if (type === "ingredients") {

    [
      ...(recipe.usedIngredients || []),
      ...(recipe.missedIngredients || [])
    ].forEach(i => {

      const li =
        document.createElement("li");

      li.textContent =
        i.original || i;

      list.appendChild(li);
    });
  }

  if (
    type === "recipes" ||
    type === "favorites"
  ) {

    if (recipe.calories) {

      caloriesContainer.style.display =
        "block";

      caloriesEl.textContent =
        recipe.calories;
    }

    (recipe.ingredients || [])
      .forEach(i => {

        const li =
          document.createElement("li");

        li.textContent = i;

        list.appendChild(li);
      });
  }

  modal.classList.remove("hidden");
  modal.classList.add("show");

  document.body.classList.add("modal-open");
}

// ADD FAVORITES

export function addToFavorites(recipe) {

  let favorites =
    JSON.parse(localStorage.getItem("favorites"))
    || [];

  const exists =
    favorites.some(
      fav => fav.title === recipe.title
    );

  if (exists) {
    alert("Recipe already saved");
    return;
  }

  const normalizedRecipe = {

    title: recipe.title,
    image: recipe.image,
    calories: recipe.calories || null,

    ingredients:
      recipe.ingredients ||

      [
        ...(recipe.usedIngredients || []),
        ...(recipe.missedIngredients || [])
      ].map(i =>
        i.original || i.name || i
      )
  };

  favorites.push(normalizedRecipe);

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );

  alert("Recipe added to favorites");
}

// SHOW FAVORITES

export function showFavorites() {

  const container =
    document.getElementById("results");

  const emptyState =
    document.getElementById("emptyState");

  const favorites =
    JSON.parse(
      localStorage.getItem("favorites")
    ) || [];

  container.innerHTML = "";

  if (emptyState) {
    emptyState.style.display = "none";
  }

  if (favorites.length === 0) {

    container.innerHTML = `
      <div class="empty-grid-message">
        No favorites yet ❤️
      </div>
    `;

    return;
  }

  favorites.forEach(recipe => {

    const card =
      document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" />

      <h3>${recipe.title}</h3>

      ${
        recipe.calories
          ? `<p>Calories: ${recipe.calories}</p>`
          : ""
      }

      <button class="view-btn">
        View Recipe
      </button>
    `;

    card
      .querySelector(".view-btn")
      .addEventListener("click", () => {
        openModal(recipe, "favorites");
      });

    container.appendChild(card);
  });
}

// CLOSE MODAL

export function closeModal() {

  const modal =
    document.getElementById("modal");

  modal.classList.remove("show");
  modal.classList.add("hidden");

  document.body.classList.remove("modal-open");
}