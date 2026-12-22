DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).
block->add( text = `Order received` style = `H1` ).
block->add( `Dear &NAME&,` ).
block->add( `Your order &REF& has reached our team.` ).
block->add( `We will confirm availability of &ITEM& by &DATE&.` ).
block->add( `Kind regards,` ).
block->add( `Example AG` ).
block->set( name = `DATE` value = `2027-03-15` ).
block->set( name = `ITEM` value = `pump assemblies` ).
block->set( name = `NAME` value = `Alex Miller` ).
block->set( name = `REF` value = `4711` ).
DATA(body) = block->to_html( ).
