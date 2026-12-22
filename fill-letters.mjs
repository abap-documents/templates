import fs from "node:fs";
import {initializeABAP} from "../abap-docx/node/output/init.mjs";
await initializeABAP();
fs.mkdirSync('.filled',{recursive:true});
for(const item of JSON.parse(fs.readFileSync('messages/catalog.json'))){
 const bytes=fs.readFileSync('letters/'+item.id+'.docx');
 const template=new abap.types.XString().set(bytes.toString('hex').toUpperCase());
 const data=new abap.types.Structure(Object.fromEntries(Object.entries({REF:'4711',...item.values}).map(([k,v])=>[k.toLowerCase(),new abap.types.String().set(v)])));
 const out=await abap.Classes.ZABAPDOC_CL_ADOC_DOCX.fill_strict({template,data});
 fs.writeFileSync('.filled/'+item.id+'.docx',Buffer.from(out.get(),'hex'));
}
