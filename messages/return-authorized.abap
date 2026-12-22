DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Return authorized` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Use return number &REF& on the outer carton.` ).
block->add( `Please send &ITEM& to &PLACE& and keep the carrier receipt.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
