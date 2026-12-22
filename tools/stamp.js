// Marca a versão no index.html, para os telemóveis irem buscar os ficheiros novos.
// Usar antes de guardar e publicar: node tools/stamp.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.join(__dirname, "..");
const index = path.join(root, "index.html");
let html = fs.readFileSync(index, "utf8");
const local = /((?:src|href)=")((?:app\.js|styles\.css|content\/[a-z0-9]+\.js))(?:\?v=[0-9a-f]+)?"/g;

const hash = crypto.createHash("sha256");
for (const [, , file] of html.matchAll(local)) hash.update(fs.readFileSync(path.join(root, file)));
const version = hash.digest("hex").slice(0, 10);

html = html.replace(local, (_, start, file) => `${start}${file}?v=${version}"`);
fs.writeFileSync(index, html);
console.log(`Versão ${version}`);
