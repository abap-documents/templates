import json,subprocess,re,zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
en=json.loads(Path('en/packs/index.json').read_text())
assert len(en)==25 and len({t['title'] for t in en})==25 and len({t['id'] for t in en})==25
assert len({t['group'] for t in en})==8 and len({t['design'] for t in en})==5
listed=Path('en/packs/README.md').read_text()
for number,t in enumerate(en,1):
    assert '| '+t['title']+' | '+t['design']+' | [Word]('+t['dir'][9:]+'/template.docx)' in listed
    assert t['id']==t['group']+'-'+str(number).zfill(2) and t['dir']=='en/packs/'+t['group']+'/'+t['id']
    root=Path(t['dir'])
    with zipfile.ZipFile(root/'template.docx') as word:
        text=' '.join(ET.fromstring(word.read('word/document.xml')).itertext())
    assert set(re.findall(r'&([A-Z]+)&',text))=={'NAME','DATE','REF','DETAILS'}
    pdf=subprocess.check_output(['pdftotext',root/'output.pdf','-'],text=True)
    assert t['title'] in text and t['title'] in pdf and t['id'].upper() in pdf
    assert 'ACME GmbH' in pdf and 'Contact the service desk' in pdf
    assert not re.search('Anleitung|Rechnung|Bestellung|Auftrag',text+pdf)
