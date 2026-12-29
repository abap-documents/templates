import {form,forms} from './forms.mjs';
import assert from 'node:assert/strict';
const sample={number:'4711',seller:'A & B',buyer:'<buyer>',reference:'R-4',address:'Berlin',issued:'2027-01-02',due:'2027-02-01',terms:'30 days',currency:'EUR',net:25000,gross:29750,adjustment:0,items:Array.from({length:25},(_,i)=>['Pump '+i,1,10,19,'C62'])};
for(const kind in forms){
 assert.equal(forms[kind].length,4);
 const html=form({...sample,kind},{primary:'#125583'});
 assert(html.startsWith('<!doctype html><html lang="en">')&&html.includes('<h1>'+forms[kind][0]+'</h1>'));
 assert.equal(html.match(/<article>/g).length,3);
 assert(!html.includes('<buyer>'));
 assert.equal(html.includes('297.50 EUR'),!['RETURN','DELIVERY'].includes(kind));
 assert(html.includes('Pump 24'));
}
assert.throws(()=>form(sample));
assert.throws(()=>form({...sample,kind:'QUOTE'},{primary:'</style>'}));
// the language argument of earlier versions is refused, not taken for a theme
assert.throws(()=>form({...sample,kind:'QUOTE'},'en'));
assert.throws(()=>form({...sample,kind:'QUOTE'},null));
assert.throws(()=>form({...sample,kind:'QUOTE',items:[]}));
// the sum of a page is carried to the next one, and only the last page has the total
const pages=form({...sample,kind:'INVOICE'}).split('<article>').slice(1);
assert.deepEqual(pages.map(p=>[...p.matchAll(/Carry forward ([0-9.]+) EUR/g)].map(m=>m[1])),[['120.00'],['120.00','240.00'],['240.00']]);
assert.deepEqual(pages.map(p=>p.includes('Amount due 297.50 EUR')),[false,false,true]);
// one full page needs no second one; logistics forms show no price
assert.equal(form({...sample,kind:'INVOICE',items:sample.items.slice(0,12)}).match(/<article>/g).length,1);
assert(!form({...sample,kind:'DELIVERY'}).includes(' EUR'));
// without an adjustment the form shows zero, not NaN
const {adjustment,...plain}=sample;
assert(form({...plain,kind:'INVOICE'}).includes('Adjustment 0.00 EUR'));
// a payment is taken off the amount due and named, the rounding of a final invoice is no tax
assert(form({...plain,kind:'INVOICE',gross:29751,rounding:1,dueCents:19751}).includes('Net 250.00 EUR · Tax 47.50 EUR · Rounding 0.01 EUR · Total 297.51 EUR · Applied 100.00 EUR</p><h2>Amount due 197.51 EUR</h2>'));
assert(form({...plain,kind:'INVOICE',rounding:0,dueCents:29750}).includes('Tax 47.50 EUR</p><h2>Amount due 297.50 EUR</h2>'));
// a field the order does not have stays empty
assert(!form({kind:'QUOTE',number:'1',seller:'A',buyer:'B',currency:'EUR',net:0,gross:0,items:[['Pump',1,0,0,'C62']]}).includes('undefined'));
// a long item name wraps in its own column; a number is never broken inside its digits
assert(form({...sample,kind:'INVOICE'}).includes('td:not(:nth-child(2)){white-space:nowrap}'));
