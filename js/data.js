// js/data.js
// Laadt de JSON-data en bewaart deze in een globale variabele.
window.recipes = []; // globaal beschikbaar

function loadData() {
  // Data laden. Tip: open met een lokale server i.v.m. fetch.
  return fetch("/cake-recipes.json", {
    // Tip: tijdens development wil je soms verse data forceren:
    // cache: "no-store"
  }) // absolute path zodat het op Vercel vanaf elke route werkt
    .then(function (res) { return res.json(); })
    .then(function (data) { window.recipes = data || []; })
    .catch(function (err) {
      console.error("Fout bij laden JSON:", err);
      writeOutput("<p style='color:red'>Kon de recepten niet laden.</p>");
    });
}