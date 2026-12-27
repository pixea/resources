import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import * as brand from "@pixea/brand";
import { contrast, readable } from "../scripts/contrast.mjs";
import { outputs } from "../scripts/build.mjs";

const { themes, logos } = brand;

test("everything generated matches its source", () => {
  for (const [path, content] of Object.entries(outputs))
    assert.equal(readFileSync(path, "utf8"), content, path + " is out of date. Run npm run build.");
});

test("text stays readable in both themes", () => {
  assert.deepEqual(Object.keys(themes.dark), Object.keys(themes.light));
  for (const [name, theme] of Object.entries(themes)) {
    for (const [on, ground] of readable) {
      const ratio = contrast(theme[on], theme[ground]);
      assert.ok(ratio >= 7, `${name}: ${on} on ${ground} is ${ratio.toFixed(2)}`);
    }
    for (const ground of ["page", "surface"]) assert.ok(contrast(theme.edge, theme[ground]) >= 3);
  }
});

test("every logo version has the same shape", () => {
  const shape = (svg) => svg.replace(/#[0-9a-f]{6}/gi, "");
  for (const [name, svg] of Object.entries(logos))
    assert.equal(shape(svg), shape(logos[name.split("-")[0]]), name);
});

test("icons have the right size, and the tab icon fills its square", async () => {
  for (const [name, size] of [["apple-touch-icon", 180], ["icon-192", 192], ["icon-512", 512], ["icon-maskable-512", 512]]) {
    const { width, height } = await sharp(`dist/icons/${name}.png`).metadata();
    assert.deepEqual([width, height], [size, size], name);
  }
  const { info } = await sharp(await sharp("dist/icons/favicon.svg").resize(256, 256).png().toBuffer())
    .trim()
    .toBuffer({ resolveWithObject: true });
  assert.ok(info.height >= 250);
  const icon = readFileSync("dist/icons/favicon.ico");
  assert.equal(icon.readUInt16LE(4), 3);
});

test("guide links work and both languages have the same parts", () => {
  const guides = ["en", "sk"].map((locale) => readFileSync(`brand/guide-${locale}.md`, "utf8"));
  const links = guides.map((guide) => [...guide.matchAll(/\]\(([^)#]+)\)/g)].map(([, link]) => link));
  assert.deepEqual(links[0], links[1]);
  for (const link of links[0]) assert.ok(existsSync("brand/" + link), link);
  assert.equal(...guides.map((guide) => guide.match(/^#+ /gm).join("")));
});
