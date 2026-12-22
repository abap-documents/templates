DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Delivery exception` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `The carrier could not complete delivery of &REF&.` ).
block->add( `Please confirm access to &PLACE& and a new delivery window.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
