// Mostra a app aos aparelhos ligados ao mesmo Wi-Fi. Usar: node tools/serve.js
// Só serve os ficheiros da app; mais nada do computador fica acessível.
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PORT = 8080;
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".webmanifest": "application/manifest+json", ".png": "image/png" };
const ALLOWED = /^\/(index\.html|design\/propostas\.html|styles\.css|app\.js|manifest\.webmanifest|content\/[a-z0-9]+\.js|icons\/[a-z0-9-]+\.png)$/;

http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  const file = url === "/" ? "/index.html" : url;
  if (!ALLOWED.test(file)) return res.writeHead(404).end();
  fs.readFile(path.join(ROOT, file), (err, data) => {
    if (err) return res.writeHead(404).end();
    // no-store: o telemóvel vai sempre buscar a versão mais recente
    res.writeHead(200, { "Content-Type": `${TYPES[path.extname(file)]}; charset=utf-8`, "Cache-Control": "no-store" }).end(data);
  });
}).listen(PORT, "0.0.0.0", () => {
  console.log(`Neste computador: http://localhost:${PORT}`);
  for (const [name, list] of Object.entries(os.networkInterfaces()))
    for (const a of list) if (a.family === "IPv4" && !a.internal) console.log(`No telemóvel (${name}): http://${a.address}:${PORT}`);
});
