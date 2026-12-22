import fs from 'node:fs';
import {initializeABAP} from '../abap-business-documents/node/output/init.mjs';
await initializeABAP();
fs.mkdirSync('.filled',{recursive:true});
for(const {dir,id} of JSON.parse(fs.readFileSync('packs/index.json'))){
 const template=new abap.types.XString().set(fs.readFileSync(dir+'/template.docx').toString('hex').toUpperCase());
 const data=new abap.types.Structure(Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(dir+'/data.json'))).map(([k,v])=>[k.toLowerCase(),new abap.types.String().set(v)])));
 const out=await abap.Classes.ZABAPDOC_CL_ADOC_DOCX.fill_strict({template,data});
 fs.writeFileSync('.filled/'+id+'.docx',Buffer.from(out.get(),'hex'));
}
