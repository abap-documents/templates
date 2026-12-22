DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Meeting invitation` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Please join the review of &REF& on &DATE& at &PLACE&.` ).
block->add( `Bring open questions and the latest decision log.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
