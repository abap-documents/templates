from pathlib import Path
import html,json,re
root=Path(__file__).parent
sample=dict(NAME='Alex Miller',REF='4711',ITEM='pump assemblies',PLACE='Dock 4',QTY='12 units',DATE='2027-03-15',AMOUNT='1,450.00 EUR',TRACKING='TR-2042')
catalog=[]
for source in (root/'catalog.txt').read_text().splitlines():
    group,name,a,b=source.split('|')
    key=name.lower().replace(' ','-')
    template=f'# {name}\nDear &NAME&,\n{a}\n{b}\nKind regards,\nExample AG'
    fields=sorted(set(re.findall('&([A-Z]+)&',template)))
    values={k:sample[k] for k in fields}
    output=re.sub('&([A-Z]+)&',lambda m:values[m[1]],template)
    assert '&' not in output and len(fields)>1
    page='<!doctype html><html lang="en"><meta charset="utf-8"><title>'+name+'</title><article style="max-width:640px;margin:auto;font:16px/1.6 Arial;color:#243745"><h1 style="color:#963742">'+name+'</h1>'
    page+=''.join('<p>'+html.escape(line)+'</p>' for line in output.splitlines()[1:])+'</article></html>'
    code=['DATA(block) = zabapdoc_cl_adoc_textblocks=>create( ).',f'block->add( text = `{name}` style = `H1` ).']
    code += ['block->add( `'+line.replace('`','``')+'` ).' for line in template.splitlines()[1:]]
    code += [f'block->set( name = `{k}` value = `{v}` ).' for k,v in values.items()]
    code += ['DATA(body) = block->to_html( ).']
    for suffix,data in [('txt',template),('html',page),('abap','\n'.join(code))]:
        (root/(key+'.'+suffix)).write_text(data+'\n')
    catalog.append(dict(id=key,group=group,name=name,source=template,values=values,preview=output))
assert len({x['id'] for x in catalog})==len(catalog)>=30
(root/'catalog.json').write_text(json.dumps(catalog,indent=2)+'\n')
(root/'README.md').write_text('# Business correspondence\n\nChoose a template in [Studio](https://abap-documents.github.io/app-document-studio/) or open a TXT file in the [text block editor](https://abap-documents.github.io/app-textblock-editor/?frame=1) with its email frame. Sample values are in [catalog.json](catalog.json). Each ABAP snippet uses abap-textblocks.\n\n'+''.join(f"- {t['group']} · [{t['name']}]({t['id']}.txt) · [ABAP]({t['id']}.abap) · [Output]({t['id']}.html) · [Editor](https://abap-documents.github.io/app-document-studio/?template={t['id']})\n" for t in catalog))
