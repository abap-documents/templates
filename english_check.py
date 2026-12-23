import json,subprocess,re,zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
def catalog(prefix):
    return json.loads(Path(prefix+'packs/index.json').read_text())
en=catalog('en/')
assert len(en)==25 and len({t['title'] for t in en})==25
for t,original in zip(en,catalog('')):
    assert t['id']==original['id'] and t['dir']=='en/'+original['dir'] and t['design']==original['design']
    root=Path(t['dir'])
    with zipfile.ZipFile(root/'template.docx') as word:
        text=' '.join(ET.fromstring(word.read('word/document.xml')).itertext())
    assert set(re.findall(r'&([A-Z]+)&',text))=={'NAME','DATE','REF','DETAILS'}
    pdf=subprocess.check_output(['pdftotext',root/'output.pdf','-'],text=True)
    assert t['title'] in text and t['title'] in pdf and t['id'].upper() in pdf
    assert 'ACME GmbH' in pdf and 'Contact the service desk' in pdf
    assert not re.search('Anleitung|Rechnung|Bestellung|Auftrag',text+pdf)
