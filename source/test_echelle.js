// Usage : node test_echelle.js <dossier> <facteur> [metric|imperial]
// Applique le facteur à toutes les recettes exportées et affiche les lignes modifiées.
// Le moteur est lu dans recettes.html, entre les marqueurs ÉCHELLE.
const html = require("fs").readFileSync(require("path").join(__dirname, "recettes.html"), "utf8");
const code = html.split("// ÉCHELLE-DÉBUT")[1].split("// ÉCHELLE-FIN")[0];
const { scaleText } = new Function(code + "; return { scaleText };")();
const fs = require("fs"), path = require("path");
const dir = process.argv[2];
const f = Number(process.argv[3] || 2);
const sys = process.argv[4] || null;   // "metric" | "imperial" : changement de système
const show = segs => segs.map(x => x.s ? `[${x.t}]` : x.t).join("");
for (const file of fs.readdirSync(dir).filter(x => x.endsWith(".json")).sort()) {
  const r = JSON.parse(fs.readFileSync(path.join(dir, file)));
  console.log(`\n## ${r.titre} (${r.portions || "?"} ${r.portionsUnite || ""})`);
  for (const l of r.ingredients || []) console.log("  - " + show(scaleText(l, f, { leading: !/:\s*$/.test(l), sys })));
  for (const l of r.etapes || []) { const s = scaleText(l, f, { servings: r.portions, sys }); if (s.some(x => x.s)) console.log("  > " + show(s)); }
}
