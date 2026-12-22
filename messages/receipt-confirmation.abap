DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Receipt confirmation` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `We received &QTY& of &ITEM& at &PLACE&.` ).
block->add( `The receipt is recorded against &REF&. Inspection is pending.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
