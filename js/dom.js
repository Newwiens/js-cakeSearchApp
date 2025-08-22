// js/dom.js
// Kleine DOM-helper om HTML in #output te schrijven.
function writeOutput(html) {
  const box = document.getElementById("output");
  box.innerHTML = html;
}