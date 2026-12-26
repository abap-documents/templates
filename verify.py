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

for dpi,dots in ((203,8),(300,12),(600,24)):
    file=Path('shipping')/f'sscc-{dpi}.svg'
    ElementTree.parse(file)
    zpl=file.with_suffix('.zpl').read_text()
    assert '^XA' in zpl and '^XZ' in zpl
    assert f'^PW{100*dots}' in zpl and f'^LL{150*dots}' in zpl,file
for name in ('letter','delivery','chart','zugferd'):
    file=Path('reports')/(name+'.pdf')
    assert Path('reports',f'zabapdoc_cl_adoc_smp_{name}.clas.abap').exists()
    assert file.read_bytes().startswith(b'%PDF') and file.with_suffix('.png').exists()

import json,re
from urllib.parse import urlparse
for page in (Path('README.md'),*(Path(p)/'README.md' for p in ('messages','letters','en/packs'))):
    for link in re.findall(r'\]\(([^)]+)\)',page.read_text()):
        assert urlparse(link).scheme or (page.parent/link).exists(),(page,link)

for item in json.loads(Path("messages/catalog.json").read_text()):
    stem=Path("letters")/item["id"]
    with ZipFile(stem.with_suffix(".docx")) as doc:
        assert doc.testzip() is None
        text="".join(ElementTree.fromstring(doc.read("word/document.xml")).itertext())
        assert set(re.findall(r"\{([A-Z]+)\}",text))==set(item["values"])|{"REF"},stem
        assert item["name"] in text
    assert stem.with_suffix(".pdf").read_bytes().startswith(b"%PDF")
