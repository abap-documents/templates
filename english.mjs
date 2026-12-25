import {source} from './layout-source.mjs';
const {render}=await import(source);
import fs from 'node:fs';
const titles='Quotation|Order confirmation|Invoice|Credit note|Request for quotation|Purchase order|Order change|Delivery note|Packing list|Shipping label|Payment reminder|Remittance advice|Account statement|Service report|Maintenance record|Repair order|Production order|Routing sheet|Material withdrawal|Inspection record|Deviation report|Certificate|Attendance record|Invitation|Information letter'.split('|');
const notes='This offer is valid for 30 days.|Check the reserved quantity and delivery date.|Quote the invoice number when paying.|Apply this credit to the next shipment.|Please confirm pricing and lead time.|Please confirm the requested delivery date.|This quantity replaces the previous order.|Record shortages upon receipt.|Check the contents of each carton.|Keep dry. Scan at receiving.|Please settle the balance or provide proof of payment.|We have initiated this payment.|All receipts have been allocated.|We replaced the seal and tested the pump.|The safety inspection is complete.|Investigate the pressure loss and estimate repair costs.|Stage the material before production.|Final inspection follows assembly.|Book the withdrawal to the cost center.|Record the measured pressure.|Quarantine the affected batch.|The sample met the stated specification.|Participation in training is confirmed.|Join the workshop in Room 12.|Review the new receiving hours.'.split('|');
// eight departments, five designs in turn: group, id, title, design, dir
const groups={sales:4,purchasing:3,logistics:3,finance:3,service:3,production:3,quality:3,hr:3};
const designs=['Classic','Modern','Industrial','Minimal','Corporate'];
const list=[];
for(const [group,count] of Object.entries(groups))for(let n=0;n<count;n++){
 const i=list.length,id=group+'-'+String(i+1).padStart(2,'0');
 list.push({group,id,title:titles[i],design:designs[i%5],dir:'en/packs/'+group+'/'+id});
}
for(const [i,t] of list.entries()){
 const dir=t.dir;fs.mkdirSync(dir,{recursive:true});
 const blocks=[{kind:'heading',content:t.title},{kind:'paragraph',content:'Example AG   /   '+t.design},{kind:'header',cells:['Reference','Date','Recipient']},{kind:'row',cells:['&REF&','&DATE&','&NAME&']},{kind:'paragraph',content:notes[i]},{kind:'paragraph',content:'&DETAILS&'}];
 const opts={color:['243653','164758','303947','222222','6040AC'][i%5],serif:i%5===0};
 fs.writeFileSync(dir+'/template.docx',(await render(blocks,opts)).docx);
 blocks[3].cells=[t.id.toUpperCase(),'2027-04-14','ACME GmbH'];blocks[5].content='Contact the service desk with this reference.';
 fs.writeFileSync(dir+'/output.pdf',(await render(blocks,opts)).pdf);
}
fs.writeFileSync('en/packs/index.json',JSON.stringify(list,null,2)+'\n');
fs.writeFileSync('en/packs/README.md','# Business packs\n\nWord templates with a sample PDF for eight departments, in five designs. Replace `&REF&`, `&DATE&`, `&NAME&` and `&DETAILS&`. Use fictional data only. The layouts demonstrate correspondence and do not replace formal invoices, shipping labels or certificates.\n\n| Document | Design | Template | Sample |\n| --- | --- | --- | --- |\n'+list.map(t=>'| '+t.title+' | '+t.design+' | [Word]('+t.dir.slice(9)+'/template.docx) | [PDF]('+t.dir.slice(9)+'/output.pdf) |').join('\n')+'\n');
