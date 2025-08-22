// js/showAuthors.js
// Toont alle auteurs met hun behorende recepten.
function showAuthorsWithRecipes() {
  if (!Array.isArray(window.recipes) || window.recipes.length === 0) {
    writeOutput("<p>Geen recepten gevonden.</p>");
    return;
  }

  // Unieke auteurs verzamelen
  let authors = [];
  for (let i = 0; i < window.recipes.length; i++) {
    const a = window.recipes[i].Author;
    if (a && authors.indexOf(a) === -1) {
      authors.push(a);
    }
  }

  if (authors.length === 0) {
    writeOutput("<p>Geen auteurs gevonden.</p>");
    return;
  }

  let html = "<h2>Auteurs en hun recepten</h2>";
  for (let k = 0; k < authors.length; k++) {
    const auteurNaam = authors[k];

    // Recepten voor deze auteur
    let lijst = [];
    for (let j = 0; j < window.recipes.length; j++) {
      if (window.recipes[j].Author === auteurNaam) {
        lijst.push(window.recipes[j].Name);
      }
    }

    let ul = "<ul>";
    for (let m = 0; m < lijst.length; m++) {
      ul += "<li>" + lijst[m] + "</li>";
    }
    ul += "</ul>";

    html += ""
      + "<div class='card'>"
      +   "<h3>" + auteurNaam + "</h3>"
      +   ul
      + "</div>";
  }

  writeOutput(html);
}