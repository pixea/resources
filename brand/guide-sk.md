# Príručka značky Pixea

Všetko tu pochádza z jedného balíka. Keď zmeníte hodnotu v súbore [`brand.json`](brand.json), zmenia sa podľa nej aj súbory, obrázky a tabuľky nižšie. Použitie na webe alebo v aplikácii popisuje [README](../README.md).

## Logo

| Verzia | Logotyp | Ikona |
| --- | --- | --- |
| Farebná na svetlý podklad | [SVG](../dist/logo/logo.svg) · [PNG](../dist/logo/logo.png) | [SVG](../dist/logo/icon.svg) · [PNG](../dist/logo/icon.png) |
| Farebná na tmavý podklad | [SVG](../dist/logo/logo-dark.svg) · [PNG](../dist/logo/logo-dark.png) | [SVG](../dist/logo/icon-dark.svg) · [PNG](../dist/logo/icon-dark.png) |
| Čiernobiela na svetlý podklad | [SVG](../dist/logo/logo-bw.svg) · [PNG](../dist/logo/logo-bw.png) | [SVG](../dist/logo/icon-bw.svg) · [PNG](../dist/logo/icon-bw.png) |
| Čiernobiela na tmavý podklad | [SVG](../dist/logo/logo-bw-dark.svg) · [PNG](../dist/logo/logo-bw-dark.png) | [SVG](../dist/logo/icon-bw-dark.svg) · [PNG](../dist/logo/icon-bw-dark.png) |

Logo tvorí názov „pixea“ a štyri farebné prúžky pod ním. Prúžky predstavujú štyri farby plnofarebnej tlače v ich obvyklom poradí. Sú to vlastné farby značky Pixea: modrá, ružová, žltá a čierna, nie čisté farby CMYK.

![Logotyp pixea](examples/Logotype.png)
*Logotyp je hlavná verzia. Použite ho všade, kde je dosť miesta.*

![Ikona pixea](examples/Icon.png)
*Ikona je určená na malé plochy, napríklad na profilový obrázok alebo ikonu aplikácie.*

### Na tmavom podklade

Použite farebnú verziu na tmavý podklad. Písmená sú biele a farby zostávajú rovnaké.

![Logotyp na tmavom podklade](examples/Logotype_Dark.png)
![Ikona na tmavom podklade](examples/Icon_Dark.png)

Čiernobiela verzia je len pre miesta, ktoré farby nedokážu zobraziť, napríklad pre tlačiareň účteniek alebo jednofarebnú pečiatku.

![Čiernobiely logotyp](examples/Logotype_BW.png)
![Čiernobiela ikona](examples/Icon_BW.png)

### Ochranná zóna

Modrú plochu nechajte prázdnu. Po stranách je široká ako jedno písmeno „p“, nad logom a pod ním je vysoká ako polovica písmena „p“. Bodka nad „i“ sa neráta.

![Ochranná zóna logotypu](examples/Logotype_SafeArea.png)
![Ochranná zóna ikony](examples/Icon_SafeArea.png)

### Veľkosť

- Logotyp: šírka najmenej 80 px na obrazovke a 20 mm v tlači.
- Ikona: výška najmenej 16 px na obrazovke a 5 mm v tlači.
- Vždy zachovajte pomer strán. Na obrazovke nech je jedna strana násobkom čísla 4, aby boli hrany ostré.

### Čomu sa vyhnúť

- nedávajte logotyp a ikonu vedľa seba
- nemeňte farby, nedeformujte logo a nepridávajte tiene ani iné efekty
- neumiestňujte logo na členitú časť fotografie

### Ikony aplikácie a prehliadača

Použite hotové súbory v priečinku [`dist/icons`](../dist/icons). Ikona na karte prehliadača vypĺňa celý štvorec, pretože má na šírku len 16 pixelov. Android môže ikonu orezať do kruhu, preto má `icon-maskable-512.png` väčší okraj.

## Farby

![Štyri farby značky](examples/Palette.png)

<!-- colours -->

| Farba | Obrazovka | Tlač (CMYK) | Na bielej | Použitie |
| --- | --- | --- | --- | --- |
| Modrá | `#3269ff` | 85 / 62 / 0 / 0 | 4,6 : 1 | Logo, dekorácia, veľké plochy |
| Ružová | `#f43072` | 0 / 89 / 29 / 0 | 3,8 : 1 | Logo a dekorácia |
| Žltá | `#f4b63a` | 0 / 30 / 80 / 0 | 1,8 : 1 | Logo a dekorácia |
| Čierna | `#0a0a0a` | 0 / 0 / 0 / 100 | 19,8 : 1 | Logo a tmavé podklady |

<!-- /colours -->

Hodnoty pre tlač platia pre natieraný papier a profil PSO Coated v3 (FOGRA51). **Najprv ich schváľte na tlačenom nátlačku.** Modrá na obrazovke je žiarivejšia, než tieto farby dokážu vytlačiť, preto bude na papieri vždy pokojnejšia. Ak sa musí zhodovať presne, vyberte priamu farbu z tlačeného vzorkovníka.

Ružová a žltá sú na text na bielej príliš svetlé. Používajte ich len ako dekoráciu.

### Farby textu, tlačidiel a podkladov

Majú svetlú a tmavú sadu. Odkazy a tlačidlá používajú tmavšiu modrú, ktorá sa číta ľahšie ako modrá z loga.

<!-- tokens -->

| Názov | Svetlý režim | Tmavý režim |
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

Každá dvojica nižšie má kontrast aspoň 7 : 1. Test to overí pri každej zmene.

<!-- pairs -->

| Text | Podklad | Svetlý režim | Tmavý režim |
| --- | --- | --- | --- |
| `ink` | `page` | 18,1 : 1 | 17,2 : 1 |
| `ink` | `surface` | 16,1 : 1 | 15,1 : 1 |
| `ink` | `tint` | 15,4 : 1 | 13,5 : 1 |
| `muted` | `page` | 8,9 : 1 | 10,6 : 1 |
| `muted` | `surface` | 7,9 : 1 | 9,3 : 1 |
| `link` | `page` | 9,4 : 1 | 11,0 : 1 |
| `link` | `surface` | 8,4 : 1 | 9,7 : 1 |
| `link` | `tint` | 8,0 : 1 | 8,6 : 1 |
| `on-action` | `action` | 7,6 : 1 | 10,5 : 1 |
| `danger` | `page` | 8,6 : 1 | 10,5 : 1 |
| `danger` | `danger-tint` | 7,5 : 1 | 9,0 : 1 |
| `ok` | `page` | 8,1 : 1 | 11,8 : 1 |

<!-- /pairs -->

## Písmo

![Raleway so slovenskými znakmi](examples/Typography.png)

- **Nadpisy: Raleway**, tučný alebo extra tučný rez. Písmo je súčasťou balíka a obsahuje všetky slovenské znaky.
- **Všetko ostatné: písmo zariadenia.** Ľudia ho poznajú, dobre sa číta aj malé a netreba nič sťahovať.
- Hlavný text má 16 px, doplnkový 15 px. Nikdy nepoužívajte menej ako 13 px.
- V tlači použite Raleway na nadpisy a Roboto na dlhší text.

## Tlačidlá a polia

- Výška aspoň 44 px pri myši a 48 px na dotykovej obrazovke.
- Na každej obrazovke je jedno hlavné tlačidlo. Jeho text hovorí, čo sa stane, napríklad „Vybrať fotky“.
- Informáciu nikdy nevyjadrujte iba farbou. Pridajte text alebo ikonu.

## Fotografie

- Skutočné fotky ľudí a miest s prirodzeným svetlom a farbami.
- Ukážte hotový výtlačok: hranu, povrch a veľkosť.
- Na veľké plochy použite fotky široké aspoň 2 000 px.
- Vždy majte súhlas ľudí na fotke aj jej autora.

## Ako hovoríme

- Priateľsky, jasne a vecne. Hovoríme s ľuďmi každého veku.
- Povieme, čo sa stane a koľko to stojí. Sľubujeme len to, čo naozaj robíme.
- Keď sa niečo nepodarí, povieme, čo sa stalo a čo treba urobiť.
- Zákazníkom vykáme.
- Názov píšeme vždy **Pixea** s veľkým P. Malými písmenami je napísané len logo.
