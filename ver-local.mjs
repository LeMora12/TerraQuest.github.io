import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.argv[2] || 4173);
const root = new URL("./dist/", import.meta.url);
const pages = new Set(["/", "/mapa", "/mecanicas", "/comunidad"]);
const types = {
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  jpg: "image/jpeg",
  svg: "image/svg+xml",
};

createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = pages.has(path) ? "index.html" : path.slice(1);
  if (
    file !== "index.html" &&
    !/^assets\/[a-zA-Z0-9_-]+\.(css|js|jpg|svg)$/.test(file)
  ) {
    res.writeHead(404).end();
    return;
  }
  try {
    const contents = await readFile(new URL(file, root));
    res
      .writeHead(200, { "Content-Type": types[file.split(".").pop()] })
      .end(contents);
  } catch {
    res.writeHead(404).end("Archivo no disponible");
  }
}).listen(port, "127.0.0.1", () =>
  console.log("TerraQuest: http://127.0.0.1:" + port),
);
