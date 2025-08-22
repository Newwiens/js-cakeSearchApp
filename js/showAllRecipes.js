// js/showAllRecipes.js
// Toont alle recepten met naam, auteur en ingrediënten.
function showAllRecipes() {
  if (!Array.isArray(window.recipes) || window.recipes.length === 0) {
    writeOutput("<p>Geen recepten gevonden.</p>");
    return;
  }

  let html = "<h2>Alle recepten</h2>";
  for (let i = 0; i < window.recipes.length; i++) {
    const r = window.recipes[i];
    const name = r.Name || "Zonder titel";
    const author = r.Author || "Onbekend";
    const ingredients = Array.isArray(r.Ingredients) ? r.Ingredients : [];

    let ingHtml = "<ul>";
    for (let j = 0; j < ingredients.length; j++) {
      ingHtml += "<li>" + ingredients[j] + "</li>";
    }
    ingHtml += "</ul>";

    html += ""
      + "<div class='card'>"
      +   "<h3>" + name + "</h3>"
      +   "<p class='small'>Auteur: <strong>" + author + "</strong></p>"
      +   "<details>"
      +     "<summary>Ingrediënten (" + ingredients.length + ")</summary>"
      +     ingHtml
      +   "</details>"
      +   (r.url ? "<p><a href='" + r.url + "' target='_blank'>Bron</a></p>" : "")
      + "</div>";
  }

  writeOutput(html);
}