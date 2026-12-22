DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Remittance advice` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Payment &REF& for &AMOUNT& was recorded on &DATE&.` ).
block->add( `Please match this amount to the open items in the attached statement.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
