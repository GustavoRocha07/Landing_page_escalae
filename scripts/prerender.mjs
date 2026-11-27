// Roda depois do build: injeta o HTML renderizado de <App /> dentro de dist/index.html.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const distHtml = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const ssrEntry = path.join(ssrDir, "entry-server.js");

const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render();

const template = await readFile(distHtml, "utf-8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error('Não encontrei <div id="root"></div> em dist/index.html. A pré-renderização foi cancelada.');
}

await writeFile(distHtml, template.replace(marker, `<div id="root">${appHtml}</div>`));
await rm(ssrDir, { recursive: true, force: true });

console.log(`Pré-renderização OK: ${appHtml.length} caracteres de HTML em dist/index.html`);
