// Saca una "foto" del contenido de cada ruta pública (texto, enlaces y eventos de analítica)
// para comprobar que el clon visual no cambió la información.
// Uso: node docs/clones/operatorx/snapshot-contenido.mjs <carpeta-salida> [baseUrl]
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = process.argv[2];
const base = process.argv[3] ?? "http://localhost:3000";
if (!out) {
  console.error("Falta la carpeta de salida");
  process.exit(1);
}

const routes = [
  "/",
  "/plataforma",
  "/soluciones/software-a-medida",
  "/soluciones/paginas-web-para-empresas",
  "/soluciones/automatizacion-e-ia",
  "/soluciones/integracion-de-herramientas",
  "/politica-de-privacidad",
  "/condiciones-del-servicio",
];

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

function extract(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<template[\s\S]*?<\/template>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  // Elementos decorativos marcados con aria-hidden="true" no son contenido
  const text = decode(
    body
      .replace(/<(div|span|p)[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, "\n"),
  )
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map((m) => decode(m[1]));
  const events = [...html.matchAll(/data-analytics-event="([^"]*)"/gi)].map((m) => m[1]);
  const jsonld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) ?? [])[1] ?? "";
  const metas = [...html.matchAll(/<meta\b[^>]*(?:name|property)="([^"]+)"[^>]*content="([^"]*)"/gi)].map(
    (m) => `${m[1]}=${decode(m[2])}`,
  );
  return { text, links: links.join("\n"), events: events.join("\n"), seo: [title, ...metas, ...jsonld].join("\n") };
}

await mkdir(out, { recursive: true });
for (const route of routes) {
  const res = await fetch(base + route);
  const html = await res.text();
  const data = extract(html);
  const name = route === "/" ? "home" : route.slice(1).replace(/\//g, "__");
  for (const [k, v] of Object.entries(data)) await writeFile(join(out, `${name}.${k}.txt`), v + "\n");
  console.log(res.status, route, data.text.split("\n").length, "líneas");
}
