DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Invoice cover` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Invoice &REF& for &AMOUNT& is attached.` ).
block->add( `Use the payment reference on the invoice. Contact us if the file cannot be opened.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `AMOUNT` value = `1,450.00 EUR` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
