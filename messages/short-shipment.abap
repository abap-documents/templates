DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Short shipment` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Our receipt for &REF& shows a shortage of &QTY& of &ITEM&.` ).
block->add( `Please confirm a replacement date or send a corrected delivery note.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
