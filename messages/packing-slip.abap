DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Packing slip` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Package &REF& contains &QTY& of &ITEM&.` ).
block->add( `Check the contents against the order before signing for receipt.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
