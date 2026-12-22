import fs from 'node:fs';
import {initializeABAP} from '../abap-label/node/output/init.mjs';
await initializeABAP();
const {zabapdoc_cl_adoc_label_demo: demo} = await import('../abap-label/node/output/project/zabapdoc_cl_adoc_label_demo.clas.mjs');
const text = s => new abap.types.String().set(s);
for (const [resolution,dpi] of [[8,203],[12,300],[24,600]]) {
  const label = (await demo.shipping({
    resolution:abap.IntegerFactory.get(resolution),
    recipient:text('Example AG'),address:text('Sample Road 2, 20095 Hamburg'),sscc:text('34012345000000002')
  })).get();
  const zpl = (await label.render()).get();
  if (!zpl.includes('^PW'+100*resolution) || !zpl.includes('^LL'+150*resolution)) throw Error('Wrong size');
  fs.writeFileSync('shipping/sscc-'+dpi+'.zpl',zpl);
  fs.writeFileSync('shipping/sscc-'+dpi+'.svg',(await label.preview()).get());
}
