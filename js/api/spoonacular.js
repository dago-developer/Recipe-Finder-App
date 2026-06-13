export async function fetchRecipes(ingredients) {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&apiKey=YOUR_API_KEY`
  );

  const data = await res.json();
  return data;
}