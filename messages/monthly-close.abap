DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Monthly close` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `The period ending &DATE& has a preliminary balance of &AMOUNT&.` ).
block->add( `Review the exceptions in report &REF& before sign-off.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
