// js/main.js
// Startpunt: data laden en knoppen koppelen.
document.addEventListener("DOMContentLoaded", function () {
  loadData().then(function () {
    // Knoppen koppelen
    document.getElementById("btnShowAll").addEventListener("click", showAllRecipes);
    document.getElementById("btnShowAuthors").addEventListener("click", showAuthorsWithRecipes);
    document.getElementById("btnSearch").addEventListener("click", searchRecipes);

    const input = document.getElementById("searchInput");
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        searchRecipes();
      }
    });
  });
});