DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Collection ready` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Order &REF& is ready at &PLACE&.` ).
block->add( `Bring the collection reference and arrange pickup by &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
