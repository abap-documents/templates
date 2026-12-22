DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Service completion` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Service order &REF& was completed at &PLACE& on &DATE&.` ).
block->add( `Please review the attached record and report any outstanding work.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `PLACE` value = `Dock 4` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
