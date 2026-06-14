const API_KEY = "db05ae813ec941258952a27453e5147a";

export async function fetchRecipes(ingredients) {
  const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=10&apiKey=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return data;
}