# Business templates for ABAP

[30 editable messages and ABAP examples](messages/) · [Choose a template in Studio](https://abap-documents.github.io/app-document-studio/)

Download a Word file, edit its text and styles, then fill it with [abap-docx](https://github.com/abap-documents/abap-docx). Each example uses the same fictional 32-item order.

| Template | Filled example |
| --- | --- |
| [Quotation](word/quotation.docx) | [Quotation for Example AG](examples/quotation.docx) |
| [Order confirmation](word/order-confirmation.docx) | [Confirmed order](examples/order-confirmation.docx) |
| [Pro forma invoice](word/pro-forma.docx) | [Information copy](examples/pro-forma.docx) |

## Fill a template

Load a file from `word/` into an XSTRING named `template`. Pass a structure named `data` with these fields.

| Fields | Type and purpose |
| --- | --- |
| SENDER, COMPANY | Strings for the single-line header and signature |
| NAME, STREET, CITY | Recipient strings, including postal code in CITY |
| NUMBER, DATE | Document number as text and date of type D |
| TOTAL, CURRENCY | Caller-calculated net total as a packed decimal and currency key |
| NOTE | Optional string. An initial value removes the note |
| T_ITEMS | Standard table with POSITION, NUMBER, NAME, QUANTITY, AMOUNT and CURRENCY. Include units in QUANTITY. Supply AMOUNT as a packed decimal |

```abap
DATA(document) = zabapdoc_cl_adoc_docx=>fill( template = template data = data ).
```

Preserve both row markers when editing the table. The pro forma layout has no tax calculation or payment request.

## Reproduce the examples

Adapted from [samples at e346097](https://github.com/abap-documents/samples/tree/e346097fb730b0baaffa147ef551a7a55b62de84) under MIT. Check out that revision as a sibling directory named `samples`. In samples run `npm ci` and `npm run auto_transpile`. In this repository run `node check.mjs` to regenerate the examples and `python3 verify.py` to check the Word parts.

## Shipping labels

Start with [abap-label v0.5.0](https://github.com/abap-documents/abap-label/releases/tag/v0.5.0). Replace the fictional address and 17-digit SSCC body. The barcode encoder supplies the check digit.

```abap
DATA(lo_label) = zabapdoc_cl_adoc_label_demo=>shipping(
    resolution = 12 recipient = `Example AG`
    address = `Sample Road 2, 20095 Hamburg` sscc = `34012345000000002` ).
DATA(lv_program) = lo_label->render( ).
```

| 100 × 150 mm stock | ZPL | Preview |
| --- | --- | --- |
| 8 dots/mm | [203 dpi](shipping/sscc-203.zpl) | [SVG](shipping/sscc-203.svg) |
| 12 dots/mm | [300 dpi](shipping/sscc-300.zpl) | [SVG](shipping/sscc-300.svg) |
| 24 dots/mm | [600 dpi](shipping/sscc-600.zpl) | [SVG](shipping/sscc-600.svg) |

Run `node shipping.mjs` with a transpiled sibling checkout of abap-label v0.5.0 to regenerate all three pairs. No physical printer has been tested. Verify module size, print quality and scans on your target stock before use.

## PDF layouts

The following full ABAP classes come from version 0.2.2 of the MIT-licensed samples. Install [samples](https://github.com/abap-documents/samples) and its prerequisites. Copy the desired layout under a new class name in your own package and replace the calls to the sample data provider with your data. The invoice uses abap-einvoice and the quarterly report uses abap-chart. Keep the invoice XML and visible totals derived from the same invoice.

| Layout | ABAP class | Result | First page |
| --- | --- | --- | --- |
| Letter | [Source](reports/zabapdoc_cl_adoc_smp_letter.clas.abap) | [PDF](reports/letter.pdf) | [Preview](reports/letter.png) |
| Delivery note | [Source](reports/zabapdoc_cl_adoc_smp_delivery.clas.abap) | [PDF](reports/delivery.pdf) | [Preview](reports/delivery.png) |
| Quarterly report | [Source](reports/zabapdoc_cl_adoc_smp_chart.clas.abap) | [PDF](reports/chart.pdf) | [Preview](reports/chart.png) |
| ZUGFeRD invoice | [Source](reports/zabapdoc_cl_adoc_smp_zugferd.clas.abap) | [PDF](reports/zugferd.pdf) | [Preview](reports/zugferd.png) |

## Word letters

[Browse the 30 letters](letters/): an editable Word file and a filled PDF of one page for each. Replace fields enclosed by braces in Word with abap-docx. The example uses REF 4711 when the source has no reference. The letters use a shared layout with seven department colors. Use the linked Studio for the corresponding message.

Regenerate templates with `npm ci` and `node letters.mjs`. Check out abap-docx v0.6.0 next to this repository and run its `npm ci && npm run auto_transpile`. Then run `node fill-letters.mjs` here and `soffice --headless --convert-to pdf --outdir letters .filled/*.docx`. Run `python3 verify.py` and, with Poppler installed, `python3 letters-check.py`.

## Business packs

[Browse the 25 packs](en/packs/README.md): a Word template and a sample PDF for each document of eight departments, in five designs. Replace `&REF&`, `&DATE&`, `&NAME&` and `&DETAILS&`. Use fictional data only; the layouts demonstrate correspondence and do not replace formal invoices, shipping labels or certificates.

Run `node english.mjs` with Node 22 to generate the templates, the sample PDFs, `en/packs/index.json` and the list from the pinned layout renderer. Run `python3 english_check.py` with Poppler to check the release files and repeat after generation. Compare document content because Office metadata and PDF timestamps vary.

## Printable forms

Run `node forms-test.mjs` to exercise all ten forms. Import `form` from forms.mjs and call it with the calculated order and optional style overrides: `form(order, {primary: '#125583'})`. `forms` holds the title and the three captions of each kind. The test contains a 25-line example. Amounts are integer cents except unit prices and adjustment which are decimal currency units. Use the Studio for validated amounts and an ABAP example.

An item is the array `[name, quantity, price, VAT rate, unit]`. `adjustment` is optional, and so are `dueCents`, the amount left after payments and credits, and `rounding`, the part of `gross` that is neither net nor tax; both are integer cents. `detail` replaces the payment terms on every form but the pro forma invoice, so put a delivery term, a reason or a dunning level there. A page has 12 rows; long text may wrap onto extra sheets.
