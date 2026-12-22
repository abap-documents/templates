DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Dispatch advice` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Shipment &REF& left &PLACE& today.` ).
block->add( `The carrier reference is &TRACKING&. Expected arrival is &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
block->set( name = `TRACKING` value = `TR-2042` ).
DATA(body) = block->to_html( ).
