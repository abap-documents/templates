// Run from templates/ with a transpiled checkout of samples/ beside it.
import fs from 'node:fs';
import {initializeABAP} from '../samples/node/output/init.mjs';
await initializeABAP();
const {zabapdoc_cl_adoc_smp_docx: sample} = await import('../samples/node/output/project/zabapdoc_cl_adoc_smp_docx.clas.mjs');
const {zabapdoc_cl_adoc_docx: docx} = await import('../samples/node/output/project/zabapdoc_cl_adoc_docx.clas.mjs');
const order = (await sample.order()).get();
const text = s => new abap.types.String().set(s);
const data = new abap.types.Structure({...order, sender:text('ACME GmbH - Example Street 1 - 10115 Berlin'), company:text('ACME GmbH')});
for (const file of fs.readdirSync('word').filter(name => name.endsWith('.docx'))) {
  const template = new abap.types.XString().set(fs.readFileSync('word/' + file).toString('hex').toUpperCase());
  const output = await docx.fill({template,data});
  fs.writeFileSync('examples/' + file,Buffer.from(output.get(),'hex'));
}
