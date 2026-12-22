DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Dock appointment` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Please use &PLACE& for shipment &REF& on &DATE&.` ).
block->add( `Give the driver tracking code &TRACKING& for check-in.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
block->set( name = `TRACKING` value = `TR-2042` ).
DATA(body) = block->to_html( ).
