DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Payment reminder` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `We have an open balance of &AMOUNT& for &REF&.` ).
block->add( `The recorded due date is &DATE&. If already paid, please send the remittance reference.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
