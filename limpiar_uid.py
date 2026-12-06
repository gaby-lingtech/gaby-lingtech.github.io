from pathlib import Path
import re

aviso_seguro = (
    "💛 **Apoyo al proyecto:** Los canales de apoyo y códigos QR están "
    "disponibles en [la sección de apoyo del sitio web oficial](https://gaby-lingtech.github.io/#apoyo)."
)

# Busca líneas que mencionen Binance ID, UID o el número específico
patron = re.compile(r".*(Binance\s*ID|\bUID\b|456181011).*(\r?\n)?", re.IGNORECASE)

for archivo in Path(".").rglob("*.md"):
    contenido = archivo.read_text(encoding="utf-8")
    nuevo, cambios = patron.subn(aviso_seguro + "\n", contenido)
    if cambios > 0:
        archivo.write_text(nuevo, encoding="utf-8")
        print(f"Actualizado ({cambios} cambio/s): {archivo}")
