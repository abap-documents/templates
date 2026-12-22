# Business templates for ABAP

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

Adapted from [samples at 6882626](https://github.com/abap-documents/samples/tree/6882626638b9c37581a92340ab48d7d4c6a38f11) under MIT. Check out that revision as a sibling directory named `samples`. In samples run `npm ci` and `npm run auto_transpile`. In this repository run `node check.mjs` to regenerate the examples and `python3 verify.py` to check the Word parts.
