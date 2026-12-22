from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree

for name in ("quotation", "order-confirmation", "pro-forma"):
    with ZipFile(Path("examples") / (name + ".docx")) as doc:
        assert doc.testzip() is None
        parts = {p: "".join(ElementTree.fromstring(doc.read(p)).itertext())
                 for p in doc.namelist() if p.startswith("word/") and p.endswith(".xml")}
        body = parts["word/document.xml"]
        assert "Example AG" in body and "2929.00 EUR" in body
        assert "B-6-20" in body and "M-001" in body
        assert "ACME GmbH" in parts["word/header1.xml"]
        assert "{" not in "".join(parts.values()), name
        print(name, "OK")

for file in Path('shipping').glob('*.svg'):
    ElementTree.parse(file)
    zpl=file.with_suffix('.zpl').read_text()
    assert '^XA' in zpl and '^XZ' in zpl
for file in Path('reports').glob('*.pdf'):
    assert file.read_bytes().startswith(b'%PDF') and file.with_suffix('.png').exists()
