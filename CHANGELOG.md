# Changes

## 0.8.1

- A print form takes payments and credits off the amount due when the order carries `dueCents`, and names the total and what was applied. `gross` was printed as "Amount due" and "Outstanding".
- The `rounding` of a final invoice is printed as rounding. It was part of the tax.
- A field the order does not have stays empty. The form showed "undefined".
- A long item name in a print form no longer breaks the numbers beside it: `1234567.5` was printed as `123`, `456`, `7.5` on three lines. Quantity, price, VAT and net stay on one line, and the name wraps in its own column.
- The PDF layouts under `reports/` are those of samples 0.2.2. The barcode of the delivery note keeps its quiet zone to the right margin, the lines to sign on stay on one page with their sentence, and the quantities are added up per unit instead of pieces, metres and kilograms in one number. The ZUGFeRD invoice prints a quantity or a VAT rate with decimals as the XML has it.
- The business packs have bold headings and table headers in the PDF, as in Word (abap-layout 0.3.1).

## 0.8.0

- `form(order)` without an `adjustment` shows `0.00` instead of `NaN`.
- The HTML output of the 30 messages names its language.
- `npm test` runs all checks. They cover the carry-over between the pages of a form, the size of each shipping label and the links of the lists; the workflow runs the letter generator too.

English only. The 25 packs under `packs/` with their generator, fill and preview scripts are removed; the packs under `en/packs/` are the gallery, keep their paths and get a list in `en/packs/README.md`. `english.mjs` holds the catalog itself. The print forms have one language: `forms` holds plain captions instead of pairs, and `form(order, theme)` takes no language. Migration: call `form(order, theme)` instead of `form(order, 'en', theme)`, read `forms[kind][0]` without splitting it, and link `en/packs/<group>/<id>/` instead of `packs/<group>/<id>/`.

## 0.7.0

Generate and verify all English template packs from source. Check Word fields, PDF text, language and catalog parity.

## 0.6.0

Add English Word templates and sample PDF files for all 25 business packs.

## 0.5.0

Add ten bilingual print forms with page carries, field escaping, design overrides and price-free logistics documents.

## 0.4.0

Add 25 German Word templates in eight business packs with five design families and verified PDF previews.

## 0.3.0

Add 30 editable Word letters and their filled, single-page PDF examples.
