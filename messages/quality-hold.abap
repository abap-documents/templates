DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Quality hold` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Keep &ITEM& at &PLACE& on hold under &REF&.` ).
block->add( `Await documented release before moving this stock.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
