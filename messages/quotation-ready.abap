DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Quotation ready` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `We have prepared quotation &REF& for &ITEM&.` ).
block->add( `The quoted total is &AMOUNT&. Please reply by &DATE& with any changes.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
