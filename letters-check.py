import json,subprocess
from pathlib import Path
for item in json.loads(Path("messages/catalog.json").read_text()):
    pdf=Path('letters')/(item['id']+'.pdf')
    data=subprocess.check_output(['pdftotext',pdf,'-'],text=True)
    assert data.count('\f')==1 and '{' not in data
    text=' '.join(data.split())
    for line in item['preview'].splitlines()[1:]:
        assert line in text,(pdf,line,text)
