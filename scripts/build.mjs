// Turns brand/brand.json, the two master logos and the fonts into everything
// in dist/, and into the pictures and tables in the guides.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as fontkit from "fontkit";
import sharp from "sharp";
import { decompress } from "wawoff2";
import { contrast, readable } from "./contrast.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFileSync(root + path, "utf8");
const brand = JSON.parse(read("brand/brand.json"));
const { colors, print, themes, fonts, shape } = brand;
const files = {};

// Logos. The masters use the four brand colours, so every version is a swap.
const masters = { logo: read("brand/logo/logo.svg"), icon: read("brand/logo/Icon.svg") };
const inks = ["blue", "pink", "yellow", "ink"];
export const versions = {
  "": colors,
  "-dark": { ...colors, ink: "#ffffff" },
  "-bw": { blue: "#a3a4a7", pink: "#737477", yellow: "#454649", ink: colors.ink },
  "-bw-dark": { blue: "#6b6c6e", pink: "#9a9b9d", yellow: "#c9cacc", ink: "#ffffff" },
};
const paint = (svg, version) =>
  svg.replace(/#[0-9A-F]{6}/gi, (hex) => {
    const name = inks.find((ink) => colors[ink] === hex.toLowerCase());
    if (!name) throw Error(hex + " is not a brand colour");
    return version[name];
  });
const logos = {};
for (const [name, svg] of Object.entries(masters))
  for (const [suffix, version] of Object.entries(versions))
    files[`dist/logo/${name}${suffix}.svg`] = logos[name + suffix] = paint(svg, version);

// Styles.
const vars = (values, prefix = "") =>
  Object.entries(values)
    .map(([key, value]) => `  --${prefix}${key}: ${value};\n`)
    .join("");
const { "control-touch": touch, ...shapes } = shape;
files["dist/brand.css"] = `/* Generated from brand/brand.json. Change it there, then run npm run build. */
:root {
${vars(colors, "brand-")}${vars(themes.light)}${vars(shapes)}${vars(fonts, "font-")}}
.dark {
${vars(themes.dark)}}
@media (pointer: coarse) {
  :root {
    --control: ${touch};
  }
}
`;
const ranges = {
  "latin-ext":
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
};
files["dist/fonts.css"] = Object.entries(ranges)
  .map(
    ([name, range]) => `@font-face {
  font-family: "Raleway Variable";
  font-style: normal;
  font-display: swap;
  font-weight: 100 900;
  src: url(./fonts/raleway-${name}.woff2) format("woff2");
  unicode-range: ${range};
}
`,
  )
  .join("");

// Code.
const constant = (name, value) => `export const ${name} = ${JSON.stringify(value, null, 2)};\n`;
files["dist/index.js"] =
  "// Generated from brand/brand.json.\n" +
  constant("colors", colors) +
  constant("print", print) +
  constant("themes", themes) +
  constant("fonts", fonts) +
  constant("shape", shape) +
  "/** Logos as SVG text, for emails, PDFs and components. */\n" +
  constant("logos", logos);
const keys = (value) => Object.keys(value).map((key) => JSON.stringify(key)).join(" | ");
files["dist/index.d.ts"] = `// Generated from brand/brand.json.
export type BrandColor = ${keys(colors)};
export type Token = ${keys(themes.light)};
export type LogoName = ${keys(logos)};
export declare const colors: Record<BrandColor, string>;
/** Cyan, magenta, yellow and black in percent. */
export declare const print: { profile: string } & Record<BrandColor, [number, number, number, number]>;
export declare const themes: Record<"light" | "dark", Record<Token, string>>;
export declare const fonts: Record<${keys(fonts)}, string>;
export declare const shape: Record<${keys(shape)}, string>;
/** Logos as SVG text, for emails, PDFs and components. */
export declare const logos: Record<LogoName, string>;
`;

// App icons. The tab icon fills its square: it is only 16 pixels wide there.
const inner = (svg) => svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");
const place = (svg, x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner(svg)}</g>`;
const [iconWidth, iconHeight] = [320, 390.432];
const tile = (share, { radius = 0, ground = "#ffffff", logo = logos.icon } = {}) => {
  const scale = (512 * share) / iconHeight;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="${ground}"/>${place(logo, 256 - (iconWidth * scale) / 2, 256 - (iconHeight * scale) / 2, scale)}</svg>\n`;
};
// Edges land on whole pixels at 16 and 32, so they stay sharp.
const full = 512 / iconHeight;
files["dist/icons/favicon.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><style>.k{fill:${colors.ink}}@media(prefers-color-scheme:dark){.k{fill:#fff}}</style>${place(logos.icon.replace(`fill="${colors.ink}"`, 'class="k"'), 32, 0, full)}</svg>\n`;
const small = tile(0.84, { radius: 88 });

export const outputs = files;

async function png(svg, width, height = width) {
  return sharp(Buffer.from(svg), { density: 300 })
    .resize(width, height, { fit: "contain", background: "#0000" })
    .png({ compressionLevel: 9 })
    .toBuffer();
}
/** An .ico is a short index followed by ordinary PNG files. */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(([size, data], i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map(([, data]) => data)]);
}

// Guide pictures. Text is drawn as shapes, so they look the same everywhere.
const faces = [];
// One at a time: the decoder shares its memory between calls.
for (const name of ["latin", "latin-ext"])
  faces.push(fontkit.create(Buffer.from(await decompress(readFileSync(`${root}fonts/raleway-${name}.woff2`)))));
function text(value, x, y, size, { weight = 700, fill = colors.ink, end = false } = {}) {
  let left = 0;
  const shapes = [];
  for (const char of value) {
    const face = faces.find((f) => f.hasGlyphForCodePoint(char.codePointAt(0)));
    const run = face.getVariation({ wght: weight }).layout(char, ["lnum"]);
    shapes.push(`<path transform="translate(${left} 0)" d="${run.glyphs[0].path.toSVG()}"/>`);
    left += run.positions[0].xAdvance;
  }
  const scale = size / faces[0].unitsPerEm;
  return `<g fill="${fill}" transform="translate(${end ? x - left * scale : x} ${y}) scale(${scale} ${-scale})">${shapes.join("")}</g>`;
}
const sheet = (ground, body, height = 680) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="${height}" viewBox="0 0 1280 ${height}"><rect width="1280" height="${height}" fill="${ground}"/>${body}</svg>`;
const sizes = { logo: [780, 300.766, 0.82], icon: [320, 390.432, 0.84] };
const centred = (kind, version) => {
  const [w, h, scale] = sizes[kind];
  return place(logos[kind + version], 640 - (w * scale) / 2, 340 - (h * scale) / 2, scale);
};
/** Clear space: the width of the p at the sides, half its height above and
 *  below. The dot of the i does not count. */
function clear(kind) {
  const [w, h] = sizes[kind];
  const [p, top] = kind === "logo" ? [189.899, 69.07] : [320, 0];
  const half = (h - top) / 2;
  const scale = kind === "logo" ? 0.72 : 0.62;
  const x = 640 - (w * scale) / 2;
  const y = 340 - ((h + top) / 2) * scale;
  const frame = [x - p * scale, y + (top - half) * scale, (w + 2 * p) * scale, (h - top + 2 * half) * scale];
  return `<rect x="${frame[0]}" y="${frame[1]}" width="${frame[2]}" height="${frame[3]}" fill="${themes.light.tint}"/><rect x="${x}" y="${y + top * scale}" width="${w * scale}" height="${(h - top) * scale}" fill="#fff"/>${place(logos[kind], x, y, scale)}`;
}
const swatches = inks
  .map((name, i) => {
    const fill = name === "yellow" || name === "pink" ? colors.ink : "#ffffff";
    const x = 40 + i * 304;
    return `<rect x="${x}" y="40" width="288" height="400" rx="28" fill="${colors[name]}"/>${text(name[0].toUpperCase() + name.slice(1), x + 28, 340, 34, { fill })}${text(colors[name].toUpperCase(), x + 28, 384, 25, { fill, weight: 600 })}${text("CMYK " + print[name].join(" "), x + 28, 416, 21, { fill, weight: 600 })}`;
  })
  .join("");
const pictures = {
  Logotype: sheet("#ffffff", centred("logo", "")),
  Logotype_Dark: sheet(themes.dark.page, centred("logo", "-dark")),
  Logotype_BW: sheet(themes.dark.page, centred("logo", "-bw-dark")),
  Logotype_SafeArea: sheet("#ffffff", clear("logo")),
  Icon: sheet("#ffffff", centred("icon", "")),
  Icon_Dark: sheet(themes.dark.page, centred("icon", "-dark")),
  Icon_BW: sheet(themes.dark.page, centred("icon", "-bw-dark")),
  Icon_SafeArea: sheet("#ffffff", clear("icon")),
  Palette: sheet("#ffffff", swatches, 480),
  Typography: sheet(
    "#ffffff",
    text("Dotknite sa spomienok", 70, 170, 92, { weight: 800 }) +
      text("Vaša fotka na plátne", 70, 280, 54) +
      text("Ľúbivé šťastné dni · 0123456789", 70, 362, 38) +
      text("AaÁáÄäBbCcČčDdĎďEeÉéFfGgHhIiÍíJjKkLlĹĺĽľMmNnŇň", 70, 460, 30, { weight: 600, fill: themes.light.muted }) +
      text("OoÓóÔôPpQqRrŔŕSsŠšTtŤťUuÚúVvWwXxYyÝýZzŽž", 70, 510, 30, { weight: 600, fill: themes.light.muted }),
    580,
  ),
};

// Guide tables.
const table = (head, rows) =>
  [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");
const words = {
  en: {
    colours: ["Colour", "Screen", "Print (CMYK)", "On white", "Use"],
    names: { blue: "Blue", pink: "Pink", yellow: "Yellow", ink: "Black" },
    use: { blue: "Logo, decoration, large shapes", pink: "Logo and decoration", yellow: "Logo and decoration", ink: "Logo and dark backgrounds" },
    tokens: ["Name", "Light", "Dark"],
    pairs: ["Text", "Background", "Light", "Dark"],
  },
  sk: {
    colours: ["Farba", "Obrazovka", "Tlač (CMYK)", "Na bielej", "Použitie"],
    names: { blue: "Modrá", pink: "Ružová", yellow: "Žltá", ink: "Čierna" },
    use: { blue: "Logo, dekorácia, veľké plochy", pink: "Logo a dekorácia", yellow: "Logo a dekorácia", ink: "Logo a tmavé podklady" },
    tokens: ["Názov", "Svetlý režim", "Tmavý režim"],
    pairs: ["Text", "Podklad", "Svetlý režim", "Tmavý režim"],
  },
};
for (const [locale, word] of Object.entries(words)) {
  const ratio = (value) => {
    const fixed = value.toFixed(1) + " : 1";
    return locale === "sk" ? fixed.replace(".", ",") : fixed;
  };
  const tables = {
    colours: table(
      word.colours,
      inks.map((name) => [word.names[name], `\`${colors[name]}\``, print[name].join(" / "), ratio(contrast(colors[name], "#ffffff")), word.use[name]]),
    ),
    tokens: table(
      word.tokens,
      Object.keys(themes.light).map((name) => [`\`--${name}\``, `\`${themes.light[name]}\``, `\`${themes.dark[name]}\``]),
    ),
    pairs: table(
      word.pairs,
      readable.map(([on, ground]) => [`\`${on}\``, `\`${ground}\``, ...["light", "dark"].map((mode) => ratio(contrast(themes[mode][on], themes[mode][ground])))]),
    ),
  };
  files[`brand/guide-${locale}.md`] = read(`brand/guide-${locale}.md`).replace(
    /(<!-- (\w+) -->\n)[\s\S]*?(<!-- \/\2 -->)/g,
    (_, start, name, end) => start + "\n" + tables[name] + "\n\n" + end,
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  rmSync(root + "dist", { recursive: true, force: true });
  for (const folder of ["dist/logo", "dist/icons", "dist/fonts"]) mkdirSync(root + folder, { recursive: true });
  for (const [path, content] of Object.entries(files)) writeFileSync(root + path, content);
  for (const name of ["raleway-latin.woff2", "raleway-latin-ext.woff2", "LICENSE.txt"]) copyFileSync(`${root}fonts/${name}`, `${root}dist/fonts/${name}`);
  const write = async (path, data) => writeFileSync(root + path, await data);
  await Promise.all([
    ...Object.entries(logos).map(([name, svg]) =>
      write(`dist/logo/${name}.png`, name.startsWith("logo") ? png(svg, 1560, 602) : png(svg, 840, 1024)),
    ),
    write("dist/icons/apple-touch-icon.png", png(tile(0.7), 180)),
    write("dist/icons/icon-192.png", png(tile(0.74, { radius: 104 }), 192)),
    write("dist/icons/icon-512.png", png(tile(0.74, { radius: 104 }), 512)),
    // Android may crop this one to a circle, so the logo stays smaller.
    write("dist/icons/icon-maskable-512.png", png(tile(0.6), 512)),
    write(
      "dist/icons/favicon.ico",
      Promise.all([16, 32, 48].map(async (size) => [size, await png(small, size)])).then(ico),
    ),
    ...Object.entries(pictures).map(([name, svg]) => write(`brand/examples/${name}.png`, sharp(Buffer.from(svg)).png({ palette: true }).toBuffer())),
  ]);
}
