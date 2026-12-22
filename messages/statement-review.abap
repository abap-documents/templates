DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Statement review` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Please reconcile your account balance of &AMOUNT& as of &DATE&.` ).
block->add( `Use reference &REF& when reporting any differences.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
