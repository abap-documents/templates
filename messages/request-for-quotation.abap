DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Request for quotation` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Please quote &QTY& of &ITEM& for delivery to &PLACE&.` ).
block->add( `Include lead time and freight cost. Refer to &REF& in your response by &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `QTY` value = `12 units` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
