export function saveFavorites(favs) {
  localStorage.setItem("favorites", JSON.stringify(favs));
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}