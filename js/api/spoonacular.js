const API_KEY = "db05ae813ec941258952a27453e5147a";

export async function fetchRecipes(ingredients) {
  try {
    const res = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=10&apiKey=${API_KEY}`
    );

    if (!res.ok) {
      console.error("Spoonacular error:", res.status);
      return [];
    }

    const data = await res.json();

    if (!Array.isArray(data)) return [];

    return data;
  } catch (err) {
    console.error("Spoonacular crash:", err);
    return [];
  }
}