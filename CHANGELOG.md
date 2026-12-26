# Changes

## Unreleased

- `form(order)` without an `adjustment` shows `0.00` instead of `NaN`.
- The HTML output of the 30 messages names its language.
- `npm test` runs all checks. They cover the carry-over between the pages of a form, the size of each shipping label and the links of the lists; the workflow runs the letter generator too.

## 0.8.0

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
