DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Stock overview` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Inventory at &PLACE& shows &QTY& of &ITEM&.` ).
block->add( `Compare the count with the snapshot dated &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `QTY` value = `12 units` ).
DATA(body) = block->to_html( ).
