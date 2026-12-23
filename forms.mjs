// Fields: title, date caption, reference/condition, amount caption (empty for logistics).
export const forms={
 QUOTE:['Angebot|Quotation','Gültig bis|Valid through','Annahme|Acceptance','Angebotssumme|Quotation total'],
 ORDER:['Auftragsbestätigung|Order confirmation','Liefertermin|Delivery date','Auftrag|Order','Auftragswert|Order value'],
 PURCHASE:['Bestellung|Purchase order','Liefern bis|Deliver by','Lieferbedingungen|Delivery terms','Bestellwert|Purchase total'],
 DELIVERY:['Lieferschein|Delivery note','Versand|Dispatch','Sendung|Shipment',''],
 RETURN:['Retoure|Return note','Rückgabe|Return date','Rücksendegrund|Reason for return',''],
 CREDIT:['Gutschrift|Credit note','Datum|Date','Korrekturgrund|Reason for credit','Gutschrift|Credit amount'],
 PROFORMA:['Proformarechnung|Pro forma invoice','Gültig bis|Valid through','Keine Zahlungsaufforderung|No payment requested','Warenwert|Declared value'],
 INVOICE:['Rechnung|Invoice','Fällig|Due','Zahlungsziel|Payment terms','Zahlbetrag|Amount due'],
 REMINDER:['Zahlungserinnerung|Payment reminder','Fällig|Due','Rechnungsbezug|Invoice reference','Offen|Outstanding'],
 DUNNING:['Mahnung|Payment demand','Zahlungsfrist|Deadline','Mahnstufe|Demand level','Forderung|Balance due']
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function form(x,lang='de',theme={}){
 const pick=s=>s.split('|')[lang==='de'?0:1]||'';
 if(!Object.hasOwn(forms,x.kind)||!x.items?.length||!['de','en'].includes(lang))throw Error('Invalid form');
 const [title,date,note,total]=forms[x.kind].map(pick);
 const brand={primary:'#16554b',header:x.seller,footer:'',...x.brand,...theme};
 if(!/^#[a-f0-9]{6}$/i.test(brand.primary))throw Error('Invalid color');
 const money=c=>esc((c/100).toFixed(2)+' '+x.currency);
 let carry=0,body='';
 for(let i=0;i<x.items.length;i+=12){
  const before=carry,final=i+12>=x.items.length;
  const rows=x.items.slice(i,i+12).map(([item,q,p,vat,u],j)=>{
   const cents=Math.floor((Math.round(q*1000)*Math.round(p*100)+500)/1000);
   carry+=cents;
   return '<tr>'+[i+j+1,esc(item),esc(q+' '+u),...(total?[money(Math.round(p*100)),esc(vat+'%'),money(cents)]:[])].map(v=>'<td>'+v+'</td>').join('')+'</tr>';
  }).join('');
  const transfer=pick('Übertrag|Carry forward');
  body+='<article><header>'+esc(brand.header)+' · '+esc(x.number)+' · '+(1+i/12)+' / '+Math.ceil(x.items.length/12)+'</header><h1>'+title+'</h1><p>'+esc(x.seller)+' → '+esc(x.buyer)+' · '+esc(x.address)+'</p><p>'+esc(x.issued)+' · '+esc(x.reference)+' · '+date+' '+esc(['RETURN','CREDIT','DELIVERY'].includes(x.kind)?x.issued:x.due)+'</p>'+
   '<p>'+note+' '+esc(x.kind==='PROFORMA'?'':x.detail||x.terms)+'</p>'+
   (total&&i?transfer+' '+money(before):'')+
   '<table><thead><tr>'+['#','Artikel|Item','Menge|Quantity',...(total?['Preis|Price','MwSt.|VAT','Netto|Net']:[])].map(t=>'<th scope="col">'+(pick(t)||t)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'+
   (total?(final?'<p>'+pick('Anpassung|Adjustment')+' '+money(Math.round(x.adjustment*100))+' · '+pick('Netto|Net')+' '+money(x.net)+' · '+pick('Steuer|Tax')+' '+money(x.gross-x.net)+'</p><h2>'+total+' '+money(x.gross)+'</h2>':transfer+' '+money(carry)):'<p>'+pick('Unterschrift|Signature')+' ___________________</p>')+
   '<footer>'+esc(brand.footer)+'</footer></article>';
 }
 return '<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>'+title+'</title><style>body{font:11pt/1.45 system-ui;color:#183346}article{max-width:180mm;margin:1em auto;break-after:page;overflow-wrap:anywhere}article:last-child{break-after:auto}header,h2{color:'+brand.primary+';border-top:4px solid;padding-block:10px}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px;border-bottom:1px solid #ccc}tr{break-inside:avoid}tr:nth-child(even){background:#f4f7fa}footer{margin-top:24px}</style>'+body+'</html>';
}
