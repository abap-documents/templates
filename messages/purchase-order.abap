DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Purchase order` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Please supply &QTY& of &ITEM& under reference &REF&.` ).
block->add( `Please confirm the unit price and delivery date before shipping.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
