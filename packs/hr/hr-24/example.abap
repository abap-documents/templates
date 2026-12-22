" Supply TEMPLATE as XSTRING from template.docx
DATA: BEGIN OF fields,
        ref TYPE string,
        partner TYPE string,
        date TYPE string,
        detail TYPE string,
        item TYPE string,
      END OF fields.
fields-ref = 'DEMO-4123'.
fields-partner = 'Alex Beispiel'.
fields-date = '04.04.2027'.
fields-detail = '09.04.2027, 10 Uhr'.
fields-item = 'Team Hannover'.
DATA(filled) = zabapdoc_cl_adoc_docx=>fill_strict( template = template data = fields ).
