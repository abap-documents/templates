import {Document,Packer,Paragraph,TextRun,Footer,BorderStyle,HeadingLevel} from 'docx';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('messages/catalog.json'));
const palette={Sales:'90364C',Purchasing:'2A5077',Logistics:'19645F',Finance:'58467E',Production:'975020',Reporting:'2D5972',General:'375360'};
const para=(text,size,color,bold=false,before=0,after=180,extra={})=>new Paragraph({
 spacing:{before,after,line:330},children:[new TextRun({text,size,font:'Arial',color,bold})],...extra});
const line=color=>({style:BorderStyle.SINGLE,size:14,color,space:11});
let index='# Order correspondence\n\nUse the Word template with abap-docx. Each sample PDF uses fictional values.\n\n| Message | Template | Sample | Studio |\n|---|---|---|---|\n';
for(const item of catalog){
 const {id,name,group}=item,accent=palette[group];
 const lines=item.source.replace(/&(\w+)&/g,'{$1}').split('\n').slice(1);
 const doc=new Document({title:name,creator:'Example AG',sections:[{
  properties:{page:{size:{width:11906,height:16838},margin:{top:1300,left:1417,right:1417,bottom:1417}}},
  footers:{default:new Footer({children:[para('Example AG     /     '+group+'     /     '+name,17,'5D6A75',false,120,0,{border:{top:line('CFD9DE')}})]})},
  children:[
   para('Example AG',40,accent,true,0,180,{border:{bottom:line(accent)}}),
   para(group.toUpperCase()+'     /     REFERENCE  {REF}',19,accent,true,840,200),
   para(name,46,'1B2F43',true,0,500,{heading:HeadingLevel.HEADING_1,spacing:{after:500,line:580}}),
   ...lines.map((s,i)=>para(s,24,'223444',i===4,i===3?380:0,i===3?40:220))
  ]
 }]});
 fs.writeFileSync('letters/'+id+'.docx',await Packer.toBuffer(doc));
 index+='| '+name+' | [Word]('+id+'.docx) | [PDF]('+id+'.pdf) | [Edit](https://abap-documents.github.io/app-document-studio/projects.html?template='+id+') |\n';
}
fs.writeFileSync('letters/README.md',index);
