import {Document,Packer,Paragraph,TextRun,Footer,BorderStyle,Table,TableRow,TableCell,WidthType,AlignmentType} from 'docx';
import fs from 'node:fs';
const designs=[
 ['Classic','243653','995427','Georgia'],['Modern','164758','087867','Arial'],['Industrial','303947','B54209','Verdana'],['Minimal','222222','545454','Arial'],['Corporate','123476','6040AC','Arial']
];
const content={
 sales:['Angebot|Angebotswert|1.240,00 EUR|Das Angebot gilt bis zum 30. April. Bitte nennen Sie die Referenz bei der Bestellung.','Auftragsbestätigung|Liefertermin|14.04.2027|Wir haben die Ware reserviert. Bitte prüfen Sie Menge und Liefertermin.','Rechnung|Rechnungsbetrag|1.475,60 EUR|Bitte geben Sie die Referenz bei der Zahlung an. Die Einzelpositionen stehen in der Beleganlage.','Gutschrift|Guthaben|119,00 EUR|Wir verrechnen den Betrag mit der nächsten Lieferung.'],
 purchasing:['Anfrage|Angebotsfrist|12.04.2027|Bitte teilen Sie uns Preis, Verfügbarkeit und Lieferzeit mit.','Bestellung|Bestellmenge|24 Stück|Bitte bestätigen Sie den Liefertermin schriftlich.','Bestelländerung|Neue Menge|28 Stück|Die neue Menge ersetzt die bisherige Bestellmenge.'],
 logistics:['Lieferschein|Liefermenge|24 Stück|Bitte prüfen Sie die Lieferung und vermerken Sie Abweichungen beim Empfang.','Packliste|Packstücke|3 Kartons|Die Kartons enthalten jeweils acht Einheiten.','Versandetikett|Ziel|Wareneingang 03|Trocken lagern. Bitte die Referenz am Empfang scannen.'],
 finance:['Mahnung|Offener Betrag|240,00 EUR|Bitte gleichen Sie den offenen Betrag aus oder senden Sie uns den Zahlungsbeleg.','Zahlungsavis|Überweisung|240,00 EUR|Wir haben den Betrag zur Zahlung angewiesen.','Kontoauszug|Endsaldo|0,00 EUR|Der Zahlungseingang wurde vollständig zugeordnet.'],
 service:['Servicebericht|Arbeitszeit|1,50 Stunden|Wir haben die Dichtung getauscht und den Probelauf abgeschlossen.','Wartungsprotokoll|Nächste Wartung|15.04.2028|Sichtprüfung und Funktionsprüfung wurden dokumentiert.','Reparaturauftrag|Fehlerbild|Druckverlust|Bitte prüfen Sie die Pumpe und erstellen Sie einen Kostenvoranschlag.'],
 production:['Fertigungsauftrag|Losgröße|120 Stück|Material vor Produktionsbeginn bereitstellen.','Laufkarte|Arbeitsplatz|Montage 02|Nach der Montage folgt die Endprüfung.','Materialentnahmeschein|Entnahme|120 Dichtungen|Bitte buchen Sie die Entnahme auf den angegebenen Auftrag.'],
 quality:['Prüfprotokoll|Stichprobe|12 Stück|Die Messwerte liegen im vereinbarten Bereich.','Abweichungsbericht|Betroffene Menge|2 Stück|Das Los bleibt bis zur Entscheidung der Qualitätssicherung gesperrt.','Zertifikat|Prüflos|QS-240|Die Musterprüfung wurde abgeschlossen. Dieser Beispielbeleg hat keine Zertifizierungswirkung.'],
 hr:['Bescheinigung|Zeitraum|April 2027|Wir bestätigen die Teilnahme an der internen Schulung.','Einladung|Beginn|09.04.2027, 10 Uhr|Wir laden Sie zum Workshop in Raum 12 ein.','Informationsschreiben|Gültig ab|01.05.2027|Die neuen Servicezeiten sind im Teamkalender hinterlegt.']
};
const list=[];
for(const [group,rows] of Object.entries(content))for(const row of rows){
 const i=list.length,style=i%5,[design,ink,accent,font]=designs[style], [title,key,detail,body]=row.split('|');
 const id=group+'-'+String(i+1).padStart(2,'0'),dir='packs/'+group+'/'+id;
 fs.mkdirSync(dir,{recursive:true});
 const data={REF:'DEMO-'+(4100+i),PARTNER:group==='hr'?'Alex Beispiel':'Nordwerk GmbH',DATE:'04.04.2027',DETAIL:detail,ITEM:group==='hr'?'Team Hannover':group==='finance'?'Konto 1048':'Pumpe P-200'};
 const put=(name,v)=>fs.writeFileSync(dir+'/'+name,v);
 const json=x=>JSON.stringify(x,null,2)+'\n';
 put('data.json',json(data));put('schema.json',json({type:'object',required:Object.keys(data),properties:Object.fromEntries(Object.keys(data).map(k=>[k,{type:'string',minLength:1}]))}));
 put('expected.json',json([title,key,...Object.values(data)]));
 put('example.abap','" Supply TEMPLATE as XSTRING from template.docx\nDATA: BEGIN OF fields,\n'+Object.keys(data).map(k=>'        '+k.toLowerCase()+' TYPE string,').join('\n')+'\n      END OF fields.\n'+Object.entries(data).map(([k,v])=>'fields-'+k.toLowerCase()+" = '"+v+"'.").join('\n')+'\nDATA(filled) = zabapdoc_cl_adoc_docx=>fill_strict( template = template data = fields ).\n');
 const border={style:BorderStyle.SINGLE,color:accent,size:style===2?32:10,space:9};
 const para=(text,size=23,bold=false,color=ink,opts={})=>new Paragraph({spacing:{after:190,line:Math.max(size*14,320)},children:[new TextRun({text,size,bold,color,font})],...opts});
 const tableRows=[['Referenz','{REF}'],['Partner','{PARTNER}'],['Datum','{DATE}'],['Bezug','{ITEM}'],[key,'{DETAIL}']];
 const line={style:BorderStyle.NONE,size:0,color:'FFFFFF'};
 const table=new Table({width:{size:9000,type:WidthType.DXA},columnWidths:[3500,5500],borders:{top:line,bottom:line,left:line,right:line,insideV:line,insideH:line},rows:tableRows.map((r,j)=>new TableRow({children:r.map((t,k)=>new TableCell({
  width:{size:k?5500:3500,type:WidthType.DXA},shading:{fill:j===4&&style!==3?ink:style===2&&!k?'DFE6EF':j%2?'FFFFFF':'F0F4F7'},
  margins:{top:100,bottom:70,left:150,right:150},children:[para(t,22,!!k,j===4&&style!==3?'FFFFFF':ink,{spacing:{after:40}})]}))}))});
 const children=[para('BEISPIELWERK     /     '+group.toUpperCase(),20,true,accent,{alignment:style===0?AlignmentType.CENTER:AlignmentType.LEFT,border:{bottom:border}}),
 para(title,style===3?50:42,true,ink,{spacing:{before:640,after:410},alignment:style===0?AlignmentType.CENTER:AlignmentType.LEFT}),
 ...(style===1||style===4?[para(body),table]:[table,para(body,23,false,ink,{spacing:{before:500,line:350}})]),
 para('Rückfragen',22,true,accent,{spacing:{before:600,after:80}}),para('team@example.invalid   /   Bitte die Referenz angeben.',20)];
 const doc=new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1250,left:1450,right:1450,bottom:1450}}},children,footers:{default:new Footer({children:[para(design+'     /     MUSTER     /     Keine Geschäftstransaktion',17,false,ink,{border:{top:border}})]})}}]});
 put('template.docx',await Packer.toBuffer(doc));
 put('output.html','<!doctype html><html lang="de"><meta charset="utf-8"><title>'+title+'</title><style>body{margin:8% auto;width:84%;max-width:680px;color:#'+ink+';font:17px/1.6 '+font+',sans-serif;border-top:6px solid #'+accent+'}table{width:100%}td,th{text-align:left;padding:10px}tr:nth-child(odd){background:#eff4f7}</style><p>BEISPIELWERK / '+group+'</p><h1>'+title+'</h1><table>'+tableRows.map(([k,t])=>'<tr><th>'+k+'</th><td>'+data[t.slice(1,-1)]+'</td></tr>').join('')+'</table><p>'+body+'</p><footer>Muster · '+design+'</footer></html>');
 put('README.md','# '+title+'\n\n'+design+' · German sample for '+group+'. Fill template.docx using example.abap and data.json. Compare with output.pdf and expected.json. Illustrative summary only.\n');
 list.push({group,id,title,design,dir});
}
fs.writeFileSync('packs/index.json',JSON.stringify(list,null,2)+'\n');
fs.writeFileSync('packs/README.md','# Business packs\n\nGerman summaries for eight departments. Use fictional data only. These layouts demonstrate correspondence and do not replace formal invoices, shipping labels or certificates.\n\n'+list.map(x=>'- ['+x.title+']('+x.dir.slice(6)+'/) · '+x.design).join('\n')+'\n');
