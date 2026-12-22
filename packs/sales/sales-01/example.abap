" Supply TEMPLATE as XSTRING from template.docx
DATA: BEGIN OF fields,
        ref TYPE string,
        partner TYPE string,
        date TYPE string,
        detail TYPE string,
        item TYPE string,
      END OF fields.
fields-ref = 'DEMO-4100'.
fields-partner = 'Nordwerk GmbH'.
fields-date = '04.04.2027'.
fields-detail = '1.240,00 EUR'.
fields-item = 'Pumpe P-200'.
DATA(filled) = zabapdoc_cl_adoc_docx=>fill_strict( template = template data = fields ).
