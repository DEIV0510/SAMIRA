/* Servidor para ver la tienda en este computador: node server.js  (http://localhost:5200)
   Solo responde a este equipo y usa las mismas protecciones que ../vercel.json,
   para probar aquí lo mismo que se publica. */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname + path.sep;
const PORT = 5200;
const TYPES = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png",
  ".jpg":"image/jpeg", ".webp":"image/webp", ".ico":"image/x-icon", ".woff2":"font/woff2",
  ".json":"application/json", ".txt":"text/plain; charset=utf-8", ".xml":"application/xml" };
const PRIVADOS = new Set(["server.js", "README.md", "package.json", "package-lock.json"]);

const reglas = JSON.parse(fs.readFileSync(path.join(ROOT, "..", "vercel.json"), "utf8")).headers
  .map(r => [new RegExp(`^${r.source}$`), r.headers]);
function cabeceras(url){
  const h = {};
  for(const [re, lista] of reglas) if(re.test(url)) for(const { key, value } of lista) h[key] = value;
  h["Content-Security-Policy"] = h["Content-Security-Policy"].replace("; upgrade-insecure-requests", ""); // aquí no hay https
  h["Cache-Control"] = "no-store";
  return h;
}

http.createServer((req, res) => {
  const responder = (codigo, tipo, cuerpo, url = "/") => {
    res.writeHead(codigo, { ...cabeceras(url), "Content-Type":tipo });
    res.end(req.method === "HEAD" ? undefined : cuerpo);
  };
  if(req.method !== "GET" && req.method !== "HEAD") return responder(405, TYPES[".txt"], "Método no permitido");
  let url;
  try { url = decodeURIComponent(req.url.split("?")[0]); } catch { return responder(400, TYPES[".txt"], "Dirección no válida"); }
  if(url === "/") url = "/index.html";
  const file = path.join(ROOT, path.normalize(url));
  const noExiste = () => fs.readFile(ROOT + "404.html", (e, data) => responder(404, TYPES[".html"], e ? "No existe" : data));
  if(url.includes("\0") || !file.startsWith(ROOT) || PRIVADOS.has(path.relative(ROOT, file))) return noExiste();
  fs.readFile(file, (err, data) => err ? noExiste()
    : responder(200, TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", data, url));
}).listen(PORT, "127.0.0.1", () => console.log(`WellNen: http://localhost:${PORT}`));
