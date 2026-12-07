# Print Bleed Specs & PNG DPI Inspector

Exact **trim, bleed, safe-zone, PDF point (`TrimBox` / `BleedBox`), and 300/600 DPI pixel** dimensions for popular commercial print vendors — plus a zero-dependency Node.js CLI to inspect missing PNG `pHYs` DPI headers.

> **Prefer a visual browser studio?** Inspect bleed, rounded corners, `±1/16"` guillotine cut drift, CMYK `>260%` ink load, PNG `pHYs` DPI, and export press-ready 600 DPI PDFs 100% locally in your browser (zero uploads) at **[TrimBox](https://trimbox-print.vercel.app)**.

---

## Commercial Print Vendor Spec Table

| Format / Vendor | Trim Size | Bleed (per side) | Full Bleed Size | PDF Points (`MediaBox`) | 300 DPI Pixels | 600 DPI Pixels |
| --- | --- | --- | --- | --- | --- | --- |
| **MOO US Standard Card** | `3.5" × 2.0"` | `0.08"` | `3.66" × 2.16"` | `263.52 × 155.52 pt` | `1098 × 648 px` | `2196 × 1296 px` |
| **GotPrint / VistaPrint US Card** | `3.5" × 2.0"` | `0.125"` (`1/8"`) | `3.75" × 2.25"` | `270.00 × 162.00 pt` | `1125 × 675 px` | `2250 × 1350 px` |
| **MOO Original Size Card** | `3.3" × 2.16"` | `0.08"` | `3.46" × 2.32"` | `249.12 × 167.04 pt` | `1038 × 696 px` | `2076 × 1392 px` |
| **EU / UK Standard Card** | `85 × 55 mm` | `3 mm` (`0.118"`) | `91 × 61 mm` | `257.95 × 172.91 pt` | `1075 × 720 px` | `2150 × 1441 px` |
| **Square Business Card** | `2.56" × 2.56"` | `0.08"` | `2.72" × 2.72"` | `195.84 × 195.84 pt` | `816 × 816 px` | `1632 × 1632 px` |
| **Poker / TCG Card (MPC)** | `2.5" × 3.5"` | `0.125"` | `2.75" × 3.75"` | `198.00 × 270.00 pt` | `825 × 1125 px` | `1650 × 2250 px` |
| **Tarot Deck Card** | `2.75" × 4.75"` | `0.125"` | `3.00" × 5.00"` | `216.00 × 360.00 pt` | `900 × 1500 px` | `1800 × 3000 px` |
| **Postcard (USPS Standard)** | `6.0" × 4.0"` | `0.125"` | `6.25" × 4.25"` | `450.00 × 306.00 pt` | `1875 × 1275 px` | `3750 × 2550 px` |
| **Postcard / A7 Invite** | `7.0" × 5.0"` | `0.125"` | `7.25" × 5.25"` | `522.00 × 378.00 pt` | `2175 × 1575 px` | `4350 × 3150 px` |
| **Half-Letter Zine Page** | `5.5" × 8.5"` | `0.125"` | `5.75" × 8.75"` | `414.00 × 630.00 pt` | `1725 × 2625 px` | `3450 × 5250 px` |
| **US Letter Flyer** | `8.5" × 11.0"` | `0.125"` | `8.75" × 11.25"` | `630.00 × 810.00 pt` | `2625 × 3375 px` | `5250 × 6750 px` |
| **ISO A5 Flyer** | `148 × 210 mm` | `3 mm` | `154 × 216 mm` | `436.54 × 612.28 pt` | `1819 × 2551 px` | `3638 × 5102 px` |
| **ISO A4 Poster / Flyer** | `210 × 297 mm` | `3 mm` | `216 × 303 mm` | `612.28 × 858.90 pt` | `2551 × 3579 px` | `5102 × 7157 px` |
| **Die-Cut Sticker (3×3")** | `3.0" × 3.0"` | `0.125"` | `3.25" × 3.25"` | `234.00 × 234.00 pt` | `975 × 975 px` | `1950 × 1950 px` |

Machine-readable JSON dataset: [`specs.json`](./specs.json).

---

## Why Print Uploaders Reject Figma / Canva / Playwright Files

1. **Missing PNG `pHYs` DPI Header:** Browser canvas, Figma, Canva, and Playwright PNG exports omit the PNG `pHYs` chunk (`pixels per meter`). Many print uploaders fall back to `72 DPI` and warn that a `2250 × 1350 px` image is "low resolution" or huge.
2. **Missing PDF `TrimBox` / `BleedBox`:** Headless Chrome `page.pdf()` only writes `MediaBox`. Commercial RIP workflows read `TrimBox` and `BleedBox` coordinates (in PDF points, `72 pt = 1 in`).
3. **Guillotine Cut Drift (`±1/16"` / `1.5 mm`):** Thin borders or tight logos near the trim edge look visibly lopsided when commercial guillotine cutters shift slightly within tolerance.
4. **Heavy Dark Ink Floods (`>260%` CMYK TAC):** Rich RGB dark backgrounds convert to high Total Area Coverage and scuff on uncoated matte stocks unless laminated or knocked down.

---

## Quick Local PNG `pHYs` Inspector (Node 18+, Zero Dependencies)

```bash
node inspect-png-dpi.mjs path/to/card.png
```

Example output:
```text
File: card.png
Dimensions: 2250 × 1350 px
pHYs chunk: MISSING (uploaders may treat this as 72 DPI!)
Effective physical size at 300 DPI: 7.50" × 4.50"
Effective physical size at 600 DPI: 3.75" × 2.25"
```

---

## Interactive Browser Tools & Figma Plugin (Free Preflight, Zero Uploads)

- **[TrimBox Web Studio (All 14 Presets)](https://trimbox-print.vercel.app)**
- **[TrimBox Figma Community Plugin](https://www.figma.com/community/plugin/1711672692357927660)** *(Bleed guides, CMYK check & 600 DPI PDF TrimBox inside Figma)*
- **[MOO 0.08" Bleed Checker](https://trimbox-print.vercel.app/moo-bleed-checker)**
- **[GotPrint 0.125" Bleed Checker](https://trimbox-print.vercel.app/gotprint-bleed-checker)**
- **[VistaPrint Bleed & Safe-Line Checker](https://trimbox-print.vercel.app/vistaprint-bleed-checker)**
- **[Canva Print Bleed & 72 DPI Fixer](https://trimbox-print.vercel.app/canva-print-bleed-fix)**
- **[MakePlayingCards (MPC) Poker & TCG Bleed Checker](https://trimbox-print.vercel.app/makeplayingcards-bleed-checker)**
- **[Tarot Deck Card Bleed Checker (2.75×4.75")](https://trimbox-print.vercel.app/tarot-card-bleed-checker)**
- **[Sticker Mule & Die-Cut Sticker Bleed Checker](https://trimbox-print.vercel.app/sticker-mule-bleed-checker)**
- **[Export Figma to 600 DPI Print PDF](https://trimbox-print.vercel.app/figma-to-print-pdf)**
- **[Half-Letter Zine & Mixam / KDP Bleed Checker](https://trimbox-print.vercel.app/zine-kdp-bleed-checker)**
- **[Fix 72 DPI PNG Warning (`pHYs` Inspector)](https://trimbox-print.vercel.app/fix-png-dpi)**
- **[PDF `TrimBox` & `BleedBox` Inspector](https://trimbox-print.vercel.app/pdf-trimbox-tool)**
- **[CMYK Ink Coverage (TAC%) Checker](https://trimbox-print.vercel.app/cmyk-ink-coverage-checker)**

MIT License.
