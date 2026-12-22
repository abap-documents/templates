from pathlib import Path
import pypdfium2 as pdf
import json,shutil
for x in json.loads(Path('packs/index.json').read_text()):
 d=Path(x['dir'])
 shutil.copyfile(Path('.filled')/(x['id']+'.pdf'),d/'output.pdf')
 f=pdf.PdfDocument(d/'output.pdf')
 assert len(f)==1
 p=f[0]
 t=' '.join(p.get_textpage().get_text_range().split())
 for s in json.loads((d/'expected.json').read_text()): assert s in t,(s,t)
 p.render(scale=1.1).to_pil().save(d/'preview.png')
