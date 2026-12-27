# Pixea brand guide

Everything here comes from one package. Change a value in [`brand.json`](brand.json) and the files, pictures and tables below follow. See the [README](../README.md) for using it in a site or app.

## Logo

| Version | Logotype | Icon |
| --- | --- | --- |
| Colour, on light | [SVG](../dist/logo/logo.svg) · [PNG](../dist/logo/logo.png) | [SVG](../dist/logo/icon.svg) · [PNG](../dist/logo/icon.png) |
| Colour, on dark | [SVG](../dist/logo/logo-dark.svg) · [PNG](../dist/logo/logo-dark.png) | [SVG](../dist/logo/icon-dark.svg) · [PNG](../dist/logo/icon-dark.png) |
| Black and white, on light | [SVG](../dist/logo/logo-bw.svg) · [PNG](../dist/logo/logo-bw.png) | [SVG](../dist/logo/icon-bw.svg) · [PNG](../dist/logo/icon-bw.png) |
| Black and white, on dark | [SVG](../dist/logo/logo-bw-dark.svg) · [PNG](../dist/logo/logo-bw-dark.png) | [SVG](../dist/logo/icon-bw-dark.svg) · [PNG](../dist/logo/icon-bw-dark.png) |

The logo is the name “pixea” above four stripes. The stripes stand for the four inks of colour printing, in their usual order. They are Pixea's own blue, pink, yellow and black, not pure cyan, magenta, yellow and black.

![The pixea logotype](examples/Logotype.png)
*The logotype is the main version. Use it wherever there is room.*

![The pixea icon](examples/Icon.png)
*The icon is for small spaces, such as avatars and app icons.*

### On a dark background

Use the colour version for dark backgrounds. Its letters are white and the colours stay the same.

![The logotype on dark](examples/Logotype_Dark.png)
![The icon on dark](examples/Icon_Dark.png)

The black and white version is only for places that can't show colour, such as a receipt printer or a one-colour stamp.

![The logotype in black and white](examples/Logotype_BW.png)
![The icon in black and white](examples/Icon_BW.png)

### Clear space

Keep the blue area empty. It is one letter “p” wide at the sides and half a “p” high above and below. The dot of the “i” does not count.

![Clear space around the logotype](examples/Logotype_SafeArea.png)
![Clear space around the icon](examples/Icon_SafeArea.png)

### Size

- Logotype: at least 80 px wide on screen and 20 mm in print.
- Icon: at least 16 px high on screen and 5 mm in print.
- Always keep the proportions. On screen, make one side a multiple of 4 so edges stay sharp.

### Please don't

- put the logotype and the icon side by side
- change the colours, stretch the logo or add shadows and other effects
- place it on a busy part of a photo

### App and browser icons

Use the ready files in [`dist/icons`](../dist/icons). The browser tab icon fills its whole square, because it is only 16 pixels wide there. Android may crop an icon to a circle, so `icon-maskable-512.png` leaves more room.

## Colours

![The four brand colours](examples/Palette.png)

<!-- colours -->

| Colour | Screen | Print (CMYK) | On white | Use |
| --- | --- | --- | --- | --- |
| Blue | `#3269ff` | 85 / 62 / 0 / 0 | 4.6 : 1 | Logo, decoration, large shapes |
| Pink | `#f43072` | 0 / 89 / 29 / 0 | 3.8 : 1 | Logo and decoration |
| Yellow | `#f4b63a` | 0 / 30 / 80 / 0 | 1.8 : 1 | Logo and decoration |
| Black | `#0a0a0a` | 0 / 0 / 0 / 100 | 19.8 : 1 | Logo and dark backgrounds |

<!-- /colours -->

The print values are made for coated paper with the PSO Coated v3 (FOGRA51) profile. **Approve them on a printed proof first.** The screen blue is brighter than these inks can print, so it always comes out calmer on paper. If it must match exactly, choose a spot colour from a printed swatch book.

Pink and yellow are too light for text on white, so use them for decoration only.

### Colours for text, buttons and backgrounds

These have a light and a dark set. A darker blue is used for links and buttons, because it is easier to read than the logo blue.

<!-- tokens -->

| Name | Light | Dark |
| --- | --- | --- |
| `--ink` | `#14161c` | `#f3f4f7` |
| `--muted` | `#454a55` | `#bcc2cd` |
| `--page` | `#ffffff` | `#111111` |
| `--surface` | `#eff2f8` | `#1c1e24` |
| `--tint` | `#e6edff` | `#1a2744` |
| `--line` | `#d9dee7` | `#32363f` |
| `--edge` | `#727988` | `#858c9b` |
| `--action` | `#1c47c7` | `#a9c6ff` |
| `--action-hover` | `#163aa8` | `#c6d9ff` |
| `--on-action` | `#ffffff` | `#0a1533` |
| `--link` | `#173ba8` | `#a9c6ff` |
| `--danger` | `#98121d` | `#ffabb0` |
| `--danger-tint` | `#fdecee` | `#3a1518` |
| `--ok` | `#0a5c36` | `#86dfac` |

<!-- /tokens -->

Every pair below has a contrast of at least 7 : 1. The test checks it on every change.

<!-- pairs -->

| Text | Background | Light | Dark |
| --- | --- | --- | --- |
| `ink` | `page` | 18.1 : 1 | 17.2 : 1 |
| `ink` | `surface` | 16.1 : 1 | 15.1 : 1 |
| `ink` | `tint` | 15.4 : 1 | 13.5 : 1 |
| `muted` | `page` | 8.9 : 1 | 10.6 : 1 |
| `muted` | `surface` | 7.9 : 1 | 9.3 : 1 |
| `link` | `page` | 9.4 : 1 | 11.0 : 1 |
| `link` | `surface` | 8.4 : 1 | 9.7 : 1 |
| `link` | `tint` | 8.0 : 1 | 8.6 : 1 |
| `on-action` | `action` | 7.6 : 1 | 10.5 : 1 |
| `danger` | `page` | 8.6 : 1 | 10.5 : 1 |
| `danger` | `danger-tint` | 7.5 : 1 | 9.0 : 1 |
| `ok` | `page` | 8.1 : 1 | 11.8 : 1 |

<!-- /pairs -->

## Type

![Raleway with Slovak letters](examples/Typography.png)

- **Headings: Raleway**, bold or extra bold. The font is part of the package and includes all Slovak letters.
- **Everything else: the device's own font.** People already know it, it reads well when small, and there is nothing to download.
- Main text is 16 px and supporting text 15 px. Never go below 13 px.
- In print, use Raleway for headings and Roboto for longer text.

## Buttons and fields

- At least 44 px high with a mouse and 48 px on a touch screen.
- One main button on each screen. Its label says what happens, for example “Choose photos”.
- Never use colour alone to tell people something. Add words or an icon.

## Photos

- Real photos of real people and places, with natural light and colours.
- Show the finished print: its edge, surface and size.
- At least 2,000 px wide for large spots.
- Always have permission from the people in the photo and from the photographer.

## Tone of voice

- Friendly, clear and to the point. We talk to people of every age.
- Say what happens and what it costs. Promise only what we really do.
- If something goes wrong, say what happened and what to do next.
- In Slovak we use the polite form (“vy”).
- The name is always written **Pixea**, with a capital P. Only the logo is all lower case.
