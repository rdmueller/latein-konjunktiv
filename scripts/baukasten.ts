// Draws the figures of the Konjugationsbaukasten as SVG into src/images/, from the stone kinds of src/data/steine.yaml
// and the figure definitions below. Run: node scripts/baukasten.ts
// Taken over from latein-passiv (rdmueller/latein-passiv, commit 0ba8b19, MIT, same author); new here: the shape
// raute of the green Moduszeichen and the figures of this app.
// Each stone kind has a colour and a shape (`form`); a new shape needs a case in `shape` here and a class
// `.baukasten-form-<form>` in src/components/Baukasten.vue.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Steinart {
  id: string;
  name: string;
  farbe: string;
  schrift: string;
  form: string;
}

const root = fileURLToPath(new URL("..", import.meta.url));

/** Reads the flat list of src/data/steine.yaml (one level, `key: value` per line). */
function readSteine(): Steinart[] {
  const out: Record<string, string>[] = [];
  for (const raw of readFileSync(`${root}src/data/steine.yaml`, "utf8").split("\n")) {
    const line = raw.replace(/#(?![0-9a-fA-F]{6}").*$/, "").trimEnd();
    const m = /^(- )?\s*([a-z]+): (.*)$/.exec(line);
    if (!m) continue;
    if (m[1]) out.push({});
    const last = out.at(-1);
    if (last && m[2]) last[m[2]] = (m[3] ?? "").replace(/^"(.*)"$/, "$1");
  }
  return out.map((r) => ({
    id: r.id ?? "",
    name: r.name ?? "",
    farbe: r.farbe ?? "",
    schrift: r.schrift ?? "",
    form: r.form ?? "",
  }));
}

const steine = readSteine();
const kind = (id: string): Steinart => {
  const s = steine.find((k) => k.id === id);
  if (!s) throw new Error(`unknown stone kind ${id}`);
  return s;
};

const SANS = "'Source Sans 3', Helvetica, Arial, sans-serif";
const MONO = "DejaVu Sans Mono, Menlo, Consolas, monospace";
const INK = "#1a1a1a";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The outline of a stone of `form` in the box x, y, w, h. */
function shape(form: string, x: number, y: number, w: number, h: number, fill: string): string {
  const st = `fill="${fill}" stroke="${INK}" stroke-width="1.5"`;
  const r = x + w;
  const b = y + h;
  const m = y + h / 2;
  const teeth = (x0: number) => {
    // three teeth on the left edge, from the bottom up
    const d = 10;
    const pts: string[] = [];
    for (let i = 1; i <= 5; i++) pts.push(`${i % 2 ? x0 + d : x0},${b - (h * i) / 6}`);
    return pts.join(" ");
  };
  switch (form) {
    case "rechteck":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${st}/>`;
    case "streifen":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${st}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#streifen)"/>`;
    case "keil":
      return `<polygon points="${x},${y} ${r},${y} ${r - w * 0.15},${b} ${x + w * 0.15},${b}" ${st}/>`;
    case "sechseck":
      return `<polygon points="${x + 12},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x + 12},${b} ${x},${m}" ${st}/>`;
    case "kerbe":
      return `<path d="M${x},${y} H${r - 8} Q${r},${y} ${r},${y + 8} V${b - 8} Q${r},${b} ${r - 8},${b} H${x} L${x + 12},${m} Z" ${st}/>`;
    case "spitze":
      return `<polygon points="${x},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x},${b}" ${st}/>`;
    case "zacken":
      return `<polygon points="${x},${y} ${r - 6},${y} ${r},${y + 6} ${r},${b - 6} ${r - 6},${b} ${x},${b} ${teeth(x)}" ${st}/>`;
    case "zackenspitze":
      return `<polygon points="${x},${y} ${r - 12},${y} ${r},${m} ${r - 12},${b} ${x},${b} ${teeth(x)}" ${st}/>`;
    case "fahne":
      return `<polygon points="${x},${y} ${r - 14},${y} ${r},${y + 14} ${r},${b} ${x},${b}" ${st}/>`;
    case "raute":
      // the Moduszeichen: slanted edges on both sides
      return `<polygon points="${x + 12},${y} ${r},${y} ${r - 12},${b} ${x},${b}" ${st}/>`;
    case "oval":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
    case "wort":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="#5f6368" stroke-width="1.5"/>`;
    default:
      throw new Error(`unknown shape ${form}`);
  }
}

/** Extra room a shape needs on its left and right for its edge. */
const PADS: Record<string, [number, number]> = {
  kerbe: [12, 0],
  spitze: [0, 12],
  zacken: [10, 0],
  zackenspitze: [10, 12],
  fahne: [0, 10],
  sechseck: [6, 6],
  oval: [8, 8],
  raute: [6, 6],
};
const pad = (form: string): [number, number] => PADS[form] ?? [0, 0];

const CHAR = 18; // width of one letter of the stone font at 30 px
const H = 56;

interface Piece {
  /** an id of steine.yaml, or "wort" for a plain word */
  art: string;
  text: string;
}

const widthOf = (p: Piece) => {
  const form = p.art === "wort" ? "wort" : kind(p.art).form;
  const [l, r] = pad(form);
  return Math.max(
    44,
    Array.from(new Intl.Segmenter("la", { granularity: "grapheme" }).segment(p.text.normalize("NFC"))).length * CHAR +
      24 +
      l +
      r,
  );
};

/** One stone; returns its svg and its width. */
function stone(x: number, y: number, p: Piece): { svg: string; w: number } {
  const w = widthOf(p);
  const k = p.art === "wort" ? { farbe: "#ffffff", schrift: INK, form: "wort" } : kind(p.art);
  const [l, r] = pad(k.form);
  const cx = x + l + (w - l - r) / 2;
  return {
    svg: `${shape(k.form, x, y, w, H, k.farbe)}<text x="${cx}" y="${y + 38.5}" font-family="${MONO}" font-size="30" text-anchor="middle" fill="${k.schrift}">${esc(p.text)}</text>`,
    w,
  };
}

/** A word made of stones, side by side without gap; returns svg, width and the box. */
function word(x: number, y: number, pieces: Piece[]): { svg: string; w: number } {
  let svg = "";
  let cx = x;
  for (const p of pieces) {
    const s = stone(cx, y, p);
    svg += s.svg;
    cx += s.w;
  }
  return { svg, w: cx - x };
}

const text = (x: number, y: number, t: string, size = 24, weight = 400, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" fill="${INK}" text-anchor="${anchor}">${esc(t)}</text>`;

const DEFS = `<defs><pattern id="streifen" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="10" fill="#ffffff" opacity="0.18"/></pattern><marker id="pfeil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${INK}"/></marker></defs>`;

/** A legend line: a small stone of the kind, its name and its shape in words. */
function legend(x: number, y: number, art: string, label: string): string {
  const k = art === "wort" ? { farbe: "#ffffff", form: "wort" } : kind(art);
  return `${shape(k.form, x, y, 48, 30, k.farbe)}${text(x + 60, y + 24, label, 24)}`;
}

function svg(w: number, h: number, title: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>${esc(title)}</title>${DEFS}<rect width="${w}" height="${h}" rx="12" fill="#ffffff"/>${body}</svg>\n`;
}

const LEGEND: Record<string, string> = {
  stamm: "Stamm (blau, Rechteck)",
  perfektstamm: "Perfektstamm (dunkelblau, gestreift)",
  bindevokal: "Bindevokal (grau, Keil)",
  tempus: "Tempuszeichen (orange, Sechseck)",
  endung: "Personalendung (lila, Kerbe links)",
  infinitiv: "Infinitivendung (magenta, Spitze rechts)",
  "passiv-endung": "Passivendung (rot, Zacken links)",
  "passiv-infinitiv": "Infinitivendung Passiv (rot, Zacken und Spitze)",
  ppp: "PPP (braun, Ecke oben rechts schräg)",
  "esse-form": "Form von esse (weißes Oval)",
  modus: "Moduszeichen (grün, schräge Kanten)",
  wort: "Wort (weiß, grauer Rahmen)",
};

interface Group {
  label: string;
  rows: { pieces: Piece[][]; de: string }[];
}

/** Rows of forms built from stones, grouped under labels, each with its German meaning, and a legend. */
function formRows(width: number, title: string, groups: Group[], kinds: string[], svgTitle: string): string {
  let b = text(16, 40, title, 28, 700);
  let y = 60;
  for (const g of groups) {
    y += 30;
    b += text(16, y, g.label, 24, 700);
    y += 14;
    for (const row of g.rows) {
      let x = 16;
      for (const w of row.pieces) {
        const made = word(x, y, w);
        b += made.svg;
        x += made.w + 16;
      }
      b += text(16, y + 86, row.de, 22);
      y += 112;
    }
  }
  y += 6;
  for (const k of kinds) {
    b += legend(16, y, k, LEGEND[k] ?? k);
    y += 40;
  }
  return svg(width, y + 50, svgTitle, b);
}

const s = (art: string, t: string): Piece => ({ art, text: t });
const wort = (t: string): Piece => ({ art: "wort", text: t });

// ---- figures ----

interface Vergleich {
  links: Piece[][];
  rechts: Piece[][];
  deLinks: string;
  deRechts: string;
}

/** Two columns: a form on the left (e.g. Indikativ), the form it becomes on the right (e.g. Konjunktiv). */
function vergleich(
  width: number,
  title: string,
  spalten: [string, string],
  rows: Vergleich[],
  kinds: string[],
  svgTitle: string,
): string {
  const col = Math.round(width / 2) + 5;
  let b = text(16, 40, title, 28, 700);
  b += text(16, 80, spalten[0], 24, 700) + text(col, 80, spalten[1], 24, 700);
  let y = 100;
  for (const row of rows) {
    let x = 16;
    for (const w of row.links) {
      const made = word(x, y, w);
      b += made.svg;
      x += made.w + 12;
    }
    b += `<path d="M${x},${y + 28} H${col - 12}" stroke="${INK}" stroke-width="2.5" marker-end="url(#pfeil)"/>`;
    x = col;
    for (const w of row.rechts) {
      const made = word(x, y, w);
      b += made.svg;
      x += made.w + 12;
    }
    b += text(16, y + 86, row.deLinks, 22) + text(col, y + 86, row.deRechts, 22);
    y += 116;
  }
  y += 4;
  for (const k of kinds) {
    b += legend(16, y, k, LEGEND[k] ?? k);
    y += 40;
  }
  return svg(width, y + 50, svgTitle, b);
}

/** Pairs stacked: per row the first form (e.g. Indikativ) with its meaning beside it, the second form below it. */
function paare(
  width: number,
  title: string,
  oben: string,
  unten: string,
  rows: Vergleich[],
  kinds: string[],
  svgTitle: string,
): string {
  let b = text(16, 40, title, 28, 700);
  b += text(16, 76, `oben: ${oben} · unten: ${unten}`, 22);
  let y = 96;
  const line = (pieces: Piece[][], de: string) => {
    let x = 16;
    for (const w of pieces) {
      const made = word(x, y, w);
      b += made.svg;
      x += made.w + 12;
    }
    b += text(x + 8, y + 37, de, 22);
  };
  for (const row of rows) {
    line(row.links, row.deLinks);
    y += 66;
    line(row.rechts, row.deRechts);
    y += 86;
  }
  for (const k of kinds) {
    b += legend(16, y, k, LEGEND[k] ?? k);
    y += 40;
  }
  return svg(width, y + 50, svgTitle, b);
}

const figures: Record<string, () => string> = {
  "baukasten-konjunktiv-praesens": () =>
    vergleich(
      530,
      "Indikativ und Konjunktiv",
      ["Indikativ", "Konjunktiv"],
      [
        {
          links: [[s("stamm", "lauda"), s("endung", "t")]],
          rechts: [[s("stamm", "laud"), s("modus", "e"), s("endung", "t")]],
          deLinks: "er lobt",
          deRechts: "Konj. Präsens",
        },
        {
          links: [[s("stamm", "mone"), s("endung", "t")]],
          rechts: [[s("stamm", "mone"), s("modus", "a"), s("endung", "t")]],
          deLinks: "er mahnt",
          deRechts: "Konj. Präsens",
        },
        {
          links: [[s("stamm", "reg"), s("bindevokal", "i"), s("endung", "t")]],
          rechts: [[s("stamm", "reg"), s("modus", "a"), s("endung", "t")]],
          deLinks: "er lenkt",
          deRechts: "Konj. Präsens",
        },
        {
          links: [[s("stamm", "audi"), s("endung", "t")]],
          rechts: [[s("stamm", "audi"), s("modus", "a"), s("endung", "t")]],
          deLinks: "er hört",
          deRechts: "Konj. Präsens",
        },
        {
          links: [[s("stamm", "capi"), s("endung", "t")]],
          rechts: [[s("stamm", "capi"), s("modus", "a"), s("endung", "t")]],
          deLinks: "er fasst",
          deRechts: "Konj. Präsens",
        },
        {
          links: [[s("stamm", "laud"), s("endung", "ō")]],
          rechts: [[s("stamm", "laud"), s("modus", "e"), s("endung", "m")]],
          deLinks: "ich lobe",
          deRechts: "Konj. Präsens, 1. Person",
        },
        {
          links: [[s("stamm", "laudā"), s("passiv-endung", "tur")]],
          rechts: [[s("stamm", "laud"), s("modus", "ē"), s("passiv-endung", "tur")]],
          deLinks: "er wird gelobt",
          deRechts: "Konj. Präsens Passiv",
        },
      ],
      ["stamm", "bindevokal", "modus", "endung", "passiv-endung"],
      "Indikativ und Konjunktiv Präsens von laudāre, monēre, regere, audīre und capere aus Steinen: Im Konjunktiv steht ein grünes Moduszeichen vor der Endung.",
    ),
  "baukasten-konjunktiv-imperfekt": () =>
    vergleich(
      560,
      "Aus dem Infinitiv gebaut",
      ["Infinitiv Präsens", "Konjunktiv Imperfekt"],
      [
        {
          links: [[s("stamm", "laudā"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "laudā"), s("modus", "re"), s("endung", "t")]],
          deLinks: "loben",
          deRechts: "Konj. Imperfekt",
        },
        {
          links: [[s("stamm", "monē"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "monē"), s("modus", "re"), s("endung", "t")]],
          deLinks: "mahnen",
          deRechts: "Konj. Imperfekt",
        },
        {
          links: [[s("stamm", "reg"), s("bindevokal", "e"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "reg"), s("bindevokal", "e"), s("modus", "re"), s("endung", "t")]],
          deLinks: "lenken",
          deRechts: "Konj. Imperfekt",
        },
        {
          links: [[s("stamm", "audī"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "audī"), s("modus", "re"), s("endung", "t")]],
          deLinks: "hören",
          deRechts: "Konj. Imperfekt",
        },
        {
          links: [[s("stamm", "cap"), s("bindevokal", "e"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "cap"), s("bindevokal", "e"), s("modus", "re"), s("endung", "t")]],
          deLinks: "fassen",
          deRechts: "Konj. Imperfekt",
        },
        {
          links: [[s("stamm", "laudā"), s("infinitiv", "re")]],
          rechts: [[s("stamm", "laudā"), s("modus", "rē"), s("passiv-endung", "tur")]],
          deLinks: "loben",
          deRechts: "Konj. Imperfekt Passiv",
        },
        {
          links: [[s("stamm", "es"), s("infinitiv", "se")]],
          rechts: [[s("stamm", "es"), s("modus", "se"), s("endung", "t")]],
          deLinks: "sein",
          deRechts: "Konj. Imperfekt von esse",
        },
      ],
      ["stamm", "bindevokal", "infinitiv", "modus", "endung", "passiv-endung"],
      "Infinitiv Präsens und Konjunktiv Imperfekt von laudāre, monēre, regere, audīre, capere und esse aus Steinen: Aus der Infinitivendung wird das grüne Moduszeichen, dahinter steht die Endung.",
    ),

  "baukasten-konjunktiv-perfekt": () =>
    paare(
      560,
      "Ein grüner Stein im Perfekt",
      "Indikativ",
      "Konjunktiv",
      [
        {
          links: [[s("perfektstamm", "laudāv"), s("endung", "it")]],
          rechts: [[s("perfektstamm", "laudāv"), s("modus", "eri"), s("endung", "t")]],
          deLinks: "er hat gelobt",
          deRechts: "Konj. Perfekt",
        },
        {
          links: [[s("perfektstamm", "rēx"), s("endung", "it")]],
          rechts: [[s("perfektstamm", "rēx"), s("modus", "eri"), s("endung", "t")]],
          deLinks: "er hat gelenkt",
          deRechts: "Konj. Perfekt",
        },
        {
          links: [[s("perfektstamm", "fu"), s("endung", "it")]],
          rechts: [[s("perfektstamm", "fu"), s("modus", "eri"), s("endung", "t")]],
          deLinks: "er ist gewesen",
          deRechts: "Konj. Perfekt",
        },
        {
          links: [[s("ppp", "laudātus")], [s("esse-form", "est")]],
          rechts: [[s("ppp", "laudātus")], [s("esse-form", "sit")]],
          deLinks: "er ist gelobt worden",
          deRechts: "Konj. Perfekt Passiv",
        },
      ],
      ["perfektstamm", "modus", "endung", "ppp", "esse-form"],
      "Indikativ und Konjunktiv Perfekt von laudāre, regere und esse aus Steinen: Im Aktiv steht ‑eri‑ zwischen Perfektstamm und Endung, im Passiv sit statt est.",
    ),

  "baukasten-konjunktiv-plusquamperfekt": () =>
    paare(
      600,
      "Ein grüner Stein im Plusquamperfekt",
      "Indikativ",
      "Konjunktiv",
      [
        {
          links: [[s("perfektstamm", "laudāv"), s("tempus", "era"), s("endung", "t")]],
          rechts: [[s("perfektstamm", "laudāv"), s("modus", "isse"), s("endung", "t")]],
          deLinks: "er hatte gelobt",
          deRechts: "Konj. Plusquamperfekt",
        },
        {
          links: [[s("perfektstamm", "rēx"), s("tempus", "era"), s("endung", "t")]],
          rechts: [[s("perfektstamm", "rēx"), s("modus", "isse"), s("endung", "t")]],
          deLinks: "er hatte gelenkt",
          deRechts: "Konj. Plusquamperfekt",
        },
        {
          links: [[s("perfektstamm", "fu"), s("tempus", "era"), s("endung", "t")]],
          rechts: [[s("perfektstamm", "fu"), s("modus", "isse"), s("endung", "t")]],
          deLinks: "er war gewesen",
          deRechts: "Konj. Plusquamperfekt",
        },
        {
          links: [[s("ppp", "laudātus")], [s("esse-form", "erat")]],
          rechts: [[s("ppp", "laudātus")], [s("esse-form", "esset")]],
          deLinks: "er war gelobt worden",
          deRechts: "Konj. Plusquamperfekt Passiv",
        },
      ],
      ["perfektstamm", "tempus", "modus", "endung", "ppp", "esse-form"],
      "Indikativ und Konjunktiv Plusquamperfekt von laudāre, regere und esse aus Steinen: Im Aktiv steht ‑isse‑ statt ‑era‑, im Passiv esset statt erat.",
    ),
};

const only = process.argv.slice(2);
for (const [name, draw] of Object.entries(figures)) {
  if (only.length && !only.includes(name)) continue;
  writeFileSync(`${root}src/images/${name}.svg`, draw());
  console.log(`src/images/${name}.svg`);
}
