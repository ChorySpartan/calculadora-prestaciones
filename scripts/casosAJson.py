import zipfile, xml.etree.ElementTree as ET, re, json, datetime, os, sys

XLSX = sys.argv[1] if len(sys.argv) > 1 else "docs/CALCULADORA_REVISION.xlsx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "__tests__/fixtures/casos.json"

z = zipfile.ZipFile(XLSX)
ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

def cell_val(c):
    v = c.find("m:v", ns)
    if v is None:
        is_ = c.find("m:is", ns)
        if is_ is not None:
            return "".join((t.text or "") for t in is_.findall(".//m:t", ns))
        return None
    return v.text

root = ET.fromstring(z.read("xl/worksheets/sheet3.xml"))
rows = []
for row in root.findall(".//m:sheetData/m:row", ns):
    rnum = int(row.get("r"))
    cells = {}
    for c in row.findall("m:c", ns):
        ref = c.get("r")
        col = re.sub(r"\d", "", ref)
        cells[col] = cell_val(c)
    rows.append((rnum, cells))

def excel_date(serial):
    if serial is None or serial == "":
        return None
    s = float(serial)
    dt = datetime.datetime(1899, 12, 30) + datetime.timedelta(days=s)
    return dt.strftime("%Y-%m-%d")

def yn(v):
    if v is None:
        return None
    s = str(v).strip().upper()
    if s in ("SI", "SÍ", "YES", "TRUE", "1"):
        return True
    if s in ("NO", "FALSE", "0"):
        return False
    return s

cases = []
for rnum, cells in rows[1:]:
    if "A" not in cells:
        continue
    cases.append({
        "id": cells.get("A"),
        "descripcion": cells.get("B"),
        "entrada": {
            "fechaInicio": excel_date(cells.get("C")),
            "fechaFin": excel_date(cells.get("D")),
            "tipoTerminacion": cells.get("E"),
            "jornada": cells.get("F"),
            "devengado": [float(cells.get(k)) for k in ["G", "H", "I", "J", "K", "L"]],
            "salarioOrdinario": float(cells.get("M")),
            "promedioVacaciones": float(cells.get("N")) if cells.get("N") not in (None, "") else None,
            "periodosPendientes": int(float(cells.get("O") or 0)),
            "diasAnteriores": float(cells.get("P") or 0),
            "diasGozadosEnCurso": float(cells.get("Q") or 0),
            "horasExtras": float(cells.get("R") or 0),
            "forzarIndemnizacion": yn(cells.get("S")) is True,
            "incluir": {
                "indemnizacion": True,
                "bono14": True,
                "aguinaldo": True,
                "vacaciones": True,
                "horasExtras": True,
            },
        },
        "esperado": {
            "aplicaIndemnizacion": cells.get("AA"),
            "indemnizacionBase": round(float(cells.get("AB")), 2),
            "indemnizacionBono14": round(float(cells.get("AC")), 2),
            "indemnizacionAguinaldo": round(float(cells.get("AD")), 2),
            "indemnizacionTotal": round(float(cells.get("AE")), 2),
            "bono14": round(float(cells.get("AF")), 2),
            "aguinaldo": round(float(cells.get("AG")), 2),
            "vacacionesTotal": round(float(cells.get("AM")), 2),
            "horasExtras": round(float(cells.get("AN")), 2),
            "total": round(float(cells.get("AO")), 2),
            "totalFuenteExterna": float(cells.get("AP")) if cells.get("AP") not in (None, "") else None,
        },
    })

out = {
    "fuente": "docs/CALCULADORA_REVISION.xlsx - hoja Casos",
    "tolerancia": 0.01,
    "casos": cases,
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(f"Generados {len(cases)} casos en {OUT}")
