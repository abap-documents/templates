// Fields: title, date caption, reference/condition, amount caption (empty for logistics).
export const forms={
 QUOTE:['Quotation','Valid through','Acceptance','Quotation total'],
 ORDER:['Order confirmation','Delivery date','Order','Order value'],
 PURCHASE:['Purchase order','Deliver by','Delivery terms','Purchase total'],
 DELIVERY:['Delivery note','Dispatch','Shipment',''],
 RETURN:['Return note','Return date','Reason for return',''],
 CREDIT:['Credit note','Date','Reason for credit','Credit amount'],
 PROFORMA:['Pro forma invoice','Valid through','No payment requested','Declared value'],
 INVOICE:['Invoice','Due','Payment terms','Amount due'],
 REMINDER:['Payment reminder','Due','Invoice reference','Outstanding'],
 DUNNING:['Payment demand','Deadline','Demand level','Balance due']
};
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function form(x,theme={}){
 if(!Object.hasOwn(forms,x.kind)||!x.items?.length||typeof theme!=='object'||theme===null)throw Error('Invalid form');
 const [title,date,note,total]=forms[x.kind];
 const brand={primary:'#16554b',header:x.seller,footer:'',...x.brand,...theme};
 if(!/^#[a-f0-9]{6}$/i.test(brand.primary))throw Error('Invalid color');
 const money=c=>esc((c/100).toFixed(2)+' '+x.currency);
 // the rounding of a final invoice is part of the total and no tax; payments and credits leave the amount due
 const rounding=x.rounding??0,due=x.dueCents??x.gross;
 let carry=0,body='';
 for(let i=0;i<x.items.length;i+=12){
  const before=carry,final=i+12>=x.items.length;
  const rows=x.items.slice(i,i+12).map(([item,q,p,vat,u],j)=>{
   const cents=Math.floor((Math.round(q*1000)*Math.round(p*100)+500)/1000);
   carry+=cents;
   return '<tr>'+[i+j+1,esc(item),esc(q+' '+u),...(total?[money(Math.round(p*100)),esc(vat+'%'),money(cents)]:[])].map(v=>'<td>'+v+'</td>').join('')+'</tr>';
  }).join('');
  const transfer='Carry forward';
  body+='<article><header>'+esc(brand.header)+' · '+esc(x.number)+' · '+(1+i/12)+' / '+Math.ceil(x.items.length/12)+'</header><h1>'+title+'</h1><p>'+esc(x.seller)+' → '+esc(x.buyer)+' · '+esc(x.address)+'</p><p>'+esc(x.issued)+' · '+esc(x.reference)+' · '+date+' '+esc(['RETURN','CREDIT','DELIVERY'].includes(x.kind)?x.issued:x.due)+'</p>'+
   '<p>'+note+' '+esc(x.kind==='PROFORMA'?'':x.detail||x.terms)+'</p>'+
   (total&&i?transfer+' '+money(before):'')+
   '<table><thead><tr>'+['#','Item','Quantity',...(total?['Price','VAT','Net']:[])].map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'+
   (total?(final?'<p>Adjustment '+money(Math.round((x.adjustment??0)*100))+' · Net '+money(x.net)+' · Tax '+money(x.gross-x.net-rounding)+(rounding?' · Rounding '+money(rounding):'')+(due===x.gross?'':' · Total '+money(x.gross)+' · Applied '+money(x.gross-due))+'</p><h2>'+total+' '+money(due)+'</h2>':transfer+' '+money(carry)):'<p>Signature ___________________</p>')+
   '<footer>'+esc(brand.footer)+'</footer></article>';
 }
 return '<!doctype html><html lang="en"><meta charset="utf-8"><title>'+title+'</title><style>body{font:11pt/1.45 system-ui;color:#183346}article{max-width:180mm;margin:1em auto;break-after:page;overflow-wrap:anywhere}article:last-child{break-after:auto}header,h2{color:'+brand.primary+';border-top:4px solid;padding-block:10px}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px;border-bottom:1px solid #ccc}th:not(:nth-child(2)),td:not(:nth-child(2)){white-space:nowrap}tr{break-inside:avoid}tr:nth-child(even){background:#f4f7fa}footer{margin-top:24px}</style>'+body+'</html>';
}
