import json,subprocess
from pathlib import Path
for item in json.loads(Path("messages/catalog.json").read_text()):
    pdf=Path('letters')/(item['id']+'.pdf')
    data=subprocess.check_output(['pdftotext',pdf,'-'],text=True)
    assert data.count('\f')==1 and '{' not in data
    text=' '.join(data.split())
    for line in item['preview'].splitlines()[1:]:
        assert line in text,(pdf,line,text)

packs=json.loads(Path('packs/index.json').read_text())
assert len(packs)==25 and len({x['design'] for x in packs})==5
for pack in packs:
    folder=Path(pack['dir'])
    text=subprocess.check_output(['pdftotext',folder/'output.pdf','-'],text=True)
    assert text.count('\f')==1 and '{' not in text
    for value in json.loads((folder/'expected.json').read_text()):
        assert value in ' '.join(text.split()), (folder,value)
    assert (folder/'preview.png').read_bytes().startswith(b'\x89PNG')
