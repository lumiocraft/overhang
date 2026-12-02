// Inlines the two script files into a single offline HTML file: dist/overhang.html
const fs = require("fs");
let html = fs.readFileSync("index.html", "utf8");
for (const f of ["src/core.js"]) {
  const tag = `<script src="${f}"></script>`;
  if (!html.includes(tag)) throw new Error("missing tag for " + f);
  html = html.replace(tag, () => "<script>\n" + fs.readFileSync(f, "utf8") + "\n</script>");
}
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/overhang.html", html);
console.log("wrote dist/overhang.html", html.length, "bytes");
