DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Credit memo` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Credit memo &REF& adjusts your account by &AMOUNT&.` ).
block->add( `The adjustment relates to &ITEM&. Please check the attached breakdown.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
