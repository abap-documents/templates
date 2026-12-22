DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Material request` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Move &QTY& of &ITEM& to &PLACE&.` ).
block->add( `Post the movement against reservation &REF& before &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
