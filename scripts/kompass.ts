// Draws the Konjunktiv-Kompass of chapter kompass as SVG into src/images/, from scripts/data/kompass.yaml.
// Run: node scripts/kompass.ts
// Each figure shows the four directions; the learnt ones have a green solid frame, the others a grey dashed one,
// the new one is marked "neu". Below the compass, a box per learnt direction with its three lines.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Richtung {
  id: string;
  richtung: string;
  z1: string;
  z2: string;
  z3: string;
}

const root = fileURLToPath(new URL("..", import.meta.url));

/** Reads the flat list of scripts/data/kompass.yaml (one level, `key: value` per line). */
function readRichtungen(): Richtung[] {
  const out: Record<string, string>[] = [];
  for (const raw of readFileSync(`${root}scripts/data/kompass.yaml`, "utf8").split("\n")) {
    if (raw.trimStart().startsWith("#")) continue;
    const m = /^(- )?\s*([a-z0-9]+): (.*)$/.exec(raw.trimEnd());
    if (!m) continue;
    if (m[1]) out.push({});
    const last = out.at(-1);
    if (last && m[2]) last[m[2]] = (m[3] ?? "").replace(/^"(.*)"$/, "$1");
  }
  return out.map((r) => ({
    id: r.id ?? "",
    richtung: r.richtung ?? "",
    z1: r.z1 ?? "",
    z2: r.z2 ?? "",
    z3: r.z3 ?? "",
  }));
}

const richtungen = readRichtungen();
const SANS = "'Source Sans 3', Helvetica, Arial, sans-serif";
const INK = "#1a1a1a";
const GREEN = "#2e7d32";
const GREY = "#5f6368";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (x: number, y: number, t: string, size = 22, weight = 400, anchor = "start", fill = INK) =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(t)}</text>`;

const W = 560;
const CX = 280;
const CY = 200;
/** Where each direction's box sits: its centre. */
const PLACE: Record<string, [number, number]> = {
  wille: [CX, 82],
  wunsch: [450, CY],
  moeglichkeit: [CX, 318],
  nichtwirklichkeit: [110, CY],
};

function box(r: Richtung, learnt: boolean, neu: boolean): string {
  const [x, y] = PLACE[r.id] ?? [CX, CY];
  const w = 210;
  const h = 56;
  const frame = learnt
    ? `fill="#e8f5e9" stroke="${GREEN}" stroke-width="4"`
    : `fill="#ffffff" stroke="${GREY}" stroke-width="2" stroke-dasharray="8 6"`;
  let svg = `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" ${frame}/>`;
  svg += text(
    x,
    y + 8,
    r.richtung,
    r.richtung.length > 12 ? 20 : 22,
    learnt ? 700 : 400,
    "middle",
    learnt ? INK : GREY,
  );
  if (neu)
    svg += `<rect x="${x + w / 2 - 44}" y="${y - h / 2 - 14}" width="50" height="26" rx="13" fill="${INK}"/>${text(x + w / 2 - 19, y - h / 2 + 6, "neu", 18, 700, "middle", "#ffffff")}`;
  return svg;
}

function kompass(learnt: string[], neu: string, title: string): string {
  let b = text(16, 36, "Der Konjunktiv-Kompass", 28, 700);
  b += `<circle cx="${CX}" cy="${CY}" r="60" fill="none" stroke="${INK}" stroke-width="2"/>`;
  b += `<line x1="${CX}" y1="${CY - 90}" x2="${CX}" y2="${CY + 90}" stroke="${INK}" stroke-width="1.5"/>`;
  b += `<line x1="${CX - 64}" y1="${CY}" x2="${CX + 64}" y2="${CY}" stroke="${INK}" stroke-width="1.5"/>`;
  b +=
    `<circle cx="${CX}" cy="${CY}" r="30" fill="${GREEN}"/>` + text(CX, CY + 7, "Konj.", 18, 700, "middle", "#ffffff");
  for (const r of richtungen) b += box(r, learnt.includes(r.id), r.id === neu);
  let y = 380;
  for (const id of learnt) {
    const r = richtungen.find((k) => k.id === id);
    if (!r) continue;
    b += `<rect x="16" y="${y}" width="${W - 32}" height="118" rx="10" fill="#ffffff" stroke="${GREEN}" stroke-width="2"/>`;
    b += text(32, y + 30, r.richtung, 22, 700);
    b += text(32, y + 58, r.z1, 20) + text(32, y + 82, r.z2, 20) + text(32, y + 106, r.z3, 20);
    y += 132;
  }
  b += `<rect x="16" y="${y + 6}" width="40" height="24" rx="6" fill="#e8f5e9" stroke="${GREEN}" stroke-width="4"/>`;
  b += text(68, y + 26, "grün, durchgezogen: schon gelernt", 20);
  b += `<rect x="16" y="${y + 42}" width="40" height="24" rx="6" fill="#ffffff" stroke="${GREY}" stroke-width="2" stroke-dasharray="8 6"/>`;
  b += text(68, y + 62, "grau, gestrichelt: kommt noch", 20);
  b += `<rect x="16" y="${y + 78}" width="50" height="26" rx="13" fill="${INK}"/>${text(41, y + 98, "neu", 18, 700, "middle", "#ffffff")}`;
  b += text(78, y + 98, "neu: auf dieser Seite dazugekommen", 20);
  const h = y + 126;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}"><title>${esc(title)}</title><rect width="${W}" height="${h}" rx="12" fill="#ffffff"/>${b}</svg>\n`;
}

const figures: Record<string, () => string> = {
  "kompass-wille": () =>
    kompass(
      ["wille"],
      "wille",
      "Konjunktiv-Kompass mit vier Richtungen; gelernt ist die Richtung Wille: Aufforderung an uns (Hortativ), an andere (Jussiv), Verbot (Prohibitiv).",
    ),
  "kompass-wunsch": () =>
    kompass(["wille", "wunsch"], "wunsch", "Konjunktiv-Kompass; gelernt sind Wille und, neu, Wunsch (Optativ)."),
  "kompass-moeglichkeit": () =>
    kompass(
      ["wille", "wunsch", "moeglichkeit"],
      "moeglichkeit",
      "Konjunktiv-Kompass; gelernt sind Wille, Wunsch und, neu, Möglichkeit: vorsichtige Aussage (Potentialis) und Überlegungsfrage (Deliberativ).",
    ),
  "kompass-voll": () =>
    kompass(
      ["wille", "wunsch", "moeglichkeit", "nichtwirklichkeit"],
      "nichtwirklichkeit",
      "Der volle Konjunktiv-Kompass mit Wille, Wunsch, Möglichkeit und, neu, Nichtwirklichkeit (Irrealis).",
    ),
};

for (const [name, draw] of Object.entries(figures)) {
  writeFileSync(`${root}src/images/${name}.svg`, draw());
  console.log(`src/images/${name}.svg`);
}
