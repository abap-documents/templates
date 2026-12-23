import {form,forms} from './forms.mjs';
import assert from 'node:assert/strict';
const sample={number:'4711',seller:'A & B',buyer:'<buyer>',reference:'R-4',address:'Berlin',issued:'2027-01-02',due:'2027-02-01',terms:'30 days',currency:'EUR',net:25000,gross:29750,adjustment:0,items:Array.from({length:25},(_,i)=>['Pump '+i,1,10,19,'C62'])};
for(const kind in forms)for(const lang of ['en','de']){
 const html=form({...sample,kind},lang,{primary:'#125583'});
 assert.equal(html.match(/<article>/g).length,3);
 assert(!html.includes('<buyer>'));
 assert.equal(html.includes('297.50 EUR'),!['RETURN','DELIVERY'].includes(kind));
 assert(html.includes('Pump 24'));
}
assert.throws(()=>form(sample));
assert.throws(()=>form({...sample,kind:'QUOTE'},'de',{primary:'</style>'}));
