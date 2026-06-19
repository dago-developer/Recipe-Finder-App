const APP_ID = "a5c5a799";
const APP_KEY = "14bd75383632e93fa328a53d4af32d02";

export async function fetchRecipes(query) {
  try {
    const url = `https://api.edamam.com/api/recipes/v2?type=public&q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}`;

    const res = await fetch(url);
    if (!res.ok) {
      console.error("Edamam API error:", res.status);
      return [];
    }

    const data = await res.json();

    if (!data || !Array.isArray(data.hits)) {
      console.error("Invalid Edamam response:", data);
      return [];
    }

    return data.hits.map(hit => ({
      title: hit.recipe.label,
      image: hit.recipe.image,
      calories: Math.round(hit.recipe.calories || 0),
      ingredients: hit.recipe.ingredientLines || [],
      url: hit.recipe.url || null
    }));

  } catch (err) {
    console.error("Edamam crash:", err);
    return [];
  }
}