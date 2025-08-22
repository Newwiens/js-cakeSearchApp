// js/search.js
// Eenvoudige zoekfunctie met filters + duidelijke "niet gevonden" meldingen.
function searchRecipes() {
  if (!Array.isArray(window.recipes) || window.recipes.length === 0) {
    writeOutput("<p>Geen recepten gevonden.</p>");
    return;
  }

  const input = document.getElementById("searchInput");
  const select = document.getElementById("filterSelect");
  const query = input.value.trim().toLowerCase();
  const mode = select.value; // 'all', 'author', 'name', 'ingredient'

  if (query === "") {
    writeOutput("<p class='small'>Voer een zoekterm in.</p>");
    return;
  }

  // Losse hitlijsten per categorie
  const authorMatches = [];
  const nameMatches = [];
  const ingredientMatches = [];

  for (let i = 0; i < window.recipes.length; i++) {
    const r = window.recipes[i];
    const name = (r.Name || "").toLowerCase();
    const author = (r.Author || "").toLowerCase();
    const ingredients = Array.isArray(r.Ingredients) ? r.Ingredients : [];
    const ingredientsText = ingredients.join(" ").toLowerCase();

    const aHit = author.indexOf(query) !== -1;
    const nHit = name.indexOf(query) !== -1;
    const iHit = ingredientsText.indexOf(query) !== -1;

    if (aHit) authorMatches.push(r);
    if (nHit) nameMatches.push(r);
    if (iHit) ingredientMatches.push(r);
  }

  // Resultaat bepalen per modus
  let result = [];
  if (mode === "author") {
    result = authorMatches;
  } else if (mode === "name") {
    result = nameMatches;
  } else if (mode === "ingredient") {
    result = ingredientMatches;
  } else {
    // "all": combineer en dedupliceer
    const set = new Set([
      ...authorMatches,
      ...nameMatches,
      ...ingredientMatches,
    ]);
    result = Array.from(set);
  }

  // Niets gevonden? -> specifieke melding per filter
  if (result.length === 0) {
    let msg = "";
    if (mode === "author") {
      msg = `Geen auteur gevonden voor "<strong>${query}</strong>".`;
    } else if (mode === "name") {
      msg = `Geen receptnaam gevonden voor "<strong>${query}</strong>".`;
    } else if (mode === "ingredient") {
      msg = `Geen recepten met ingrediënt "<strong>${query}</strong>".`;
    } else {
      msg = `Niets gevonden voor "<strong>${query}</strong>" in auteur, receptnaam of ingrediënt.`;
    }
    writeOutput(`<p>${msg}</p>`);
    return;
  }

  // Bij "all" toon we counts per categorie (handige feedback)
  let meta = "";
  if (mode === "all") {
    const a = authorMatches.length ? authorMatches.length : "0 (geen)";
    const n = nameMatches.length ? nameMatches.length : "0 (geen)";
    const g = ingredientMatches.length ? ingredientMatches.length : "0 (geen)";
    meta = `<p class="small">Matches — Auteur: ${a} | Receptnaam: ${n} | Ingrediënt: ${g}</p>`;
  }

  // Resultaten tonen
  let html = `<h2>Resultaten (${result.length})</h2>${meta}`;
  for (let j = 0; j < result.length; j++) {
    const rr = result[j];
    const rname = rr.Name || "Zonder titel";
    const rauthor = rr.Author || "Onbekend";
    const ring = Array.isArray(rr.Ingredients) ? rr.Ingredients : [];

    let ingHtml = "<ul>";
    for (let k = 0; k < ring.length; k++) {
      ingHtml += "<li>" + ring[k] + "</li>";
    }
    ingHtml += "</ul>";

    html +=
      "" +
      "<div class='card'>" +
      "<h3>" +
      rname +
      "</h3>" +
      "<p class='small'>Auteur: <strong>" +
      rauthor +
      "</strong></p>" +
      "<details" +
      (mode === "ingredient" ? " open" : "") +
      ">" +
      "<summary>Ingrediënten (" +
      ring.length +
      ")</summary>" +
      ingHtml +
      "</details>" +
      (rr.url
        ? "<p><a href='" + rr.url + "' target='_blank'>Bron</a></p>"
        : "") +
      "</div>";
  }

  writeOutput(html);
}
