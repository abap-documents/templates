DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Inspection request` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Inspect sample &REF& from batch &ITEM&.` ).
block->add( `Record measurements and deviations before release on &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
