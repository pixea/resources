# Pixea brand

Logos, colours, fonts, app icons and the brand guide in one package. Every Pixea site and app takes them from here, so a change is made once.

- [Príručka značky po slovensky](brand/guide-sk.md)
- [Brand guide in English](brand/guide-en.md)

## Use it

Install a fixed version. `v1.0.0` is a tag in this repository:

```bash
npm install https://codeload.github.com/pixea/resources/tar.gz/refs/tags/v1.0.0
```

```css
@import "@pixea/brand/dist/fonts.css";
@import "@pixea/brand/dist/brand.css";

h1 { font-family: var(--font-heading); }
.button { background: var(--action); color: var(--on-action); }
```

`brand.css` sets the light colours on `:root` and the dark ones on `.dark`.

```js
import { colors, logos, themes } from "@pixea/brand";
```

| What | Where |
| --- | --- |
| Logos as SVG and PNG | `dist/logo` |
| Browser and app icons | `dist/icons` |
| Raleway | `dist/fonts` |

For anything that isn't built with npm, download the files from `dist`.

## Change it

1. Edit `brand/brand.json`, or the two master logos in `brand/logo`.
2. Run `npm ci`, `npm run build` and `npm test`. The build rewrites `dist`, the guide's pictures and its tables. Commit them too.
3. Raise the version in `package.json`, merge, and add a tag with the same number.
4. Install the new version in each site or app.

Raise the last number for a fix, the middle one for something new, and the first one when a name is removed or changed.

Raleway is licensed under the [SIL Open Font License](fonts/LICENSE.txt).
