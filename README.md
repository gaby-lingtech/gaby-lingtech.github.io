# Gabriela Castelli · Neuroworkers

✍️ **Blog personal, proyectos de tecnología, derechos humanos y accesibilidad.**

Sitio web personal y espacio de recursos abiertos enfocado en comunicación clara, inclusión digital, trabajo remoto y accesibilidad.

## 🎯 Enfoque y propósito
- **♿ Comunicación clara y accesibilidad:** Textos accesibles, lectura fácil, tipografías legibles (`Lexend`, `Atkinson Hyperlegible`, `Open Sans`, `Verdana`, `Arial`) y opciones de personalización visual (lectura fácil, resaltado de ideas, modo oscuro y cambio de idioma ES / EN).
- **🌱 Neuroworkers (iniciativa abierta y sin fines de lucro):** Recursos gratuitos divididos en dos líneas principales:
  - **💻 Trabajo remoto:** Guías paso a paso y herramientas de inteligencia artificial para trabajar de forma ordenada y sostenible.
  - **🤝 Inclusión y apoyo:** Guías en lectura fácil pensadas para personas neurodivergentes, con síndrome de Down o con discapacidad intelectual.
- **⚖️ Derechos humanos y participación:** Promoción de la autonomía personal, el acceso abierto al conocimiento, el respeto a la autoría y la dignidad de todas las personas.

## 📂 Estructura del repositorio
- **🌐 `index.html`:** Sitio web estático de la primera fase (HTML, CSS y JS) con navegación accesible, ventanas emergentes (`<dialog>`) y preferencias de lectura.
- **🎨 `logo-gc.jpeg`:** Identidad visual / logo del perfil.
- **📄 `cv-es.pdf` y `cv-en.pdf`:** Currículums en español e inglés disponibles para descarga.
- **🛡️ `.gitignore`:** Reglas para excluir archivos temporales, del sistema y documentos privados o sensibles.
- **🗂️ `respaldos/figma/`:** Respaldos de diseño e interfaz de usuario (archivos `.fig`, exportaciones en PDF y documentación asociada).

## 🔗 Perfiles, muestras y contacto
- **💼 Portafolios:** Behance, Diario Bitcoin, muestras de escritura en Google Drive, Voice123 y GitHub.
- **💬 Redes y asesoría:** LinkedIn y asesoría por Telegram (`@respiraunminuto`).
- **💛 Apoyo al proyecto:** Canales de apoyo y donaciones indicados en la sección correspondiente del sitio web.

## 📜 Licencia y uso
Los materiales abiertos de **Neuroworkers** se comparten bajo licencia **CC BY-NC-SA 4.0**: puedes compartirlos sin fines de lucro citando siempre la fuente y respetando la autoría.

## 🛠️ Tareas de desarrollo
El proyecto fija Ruby **3.3.14** en `.ruby-version`, igual que la versión publicada por GitHub Pages. Los gestores compatibles (por ejemplo, rbenv) activan esa versión al entrar al repositorio; Rake también comprueba la versión y se detiene si no coincide. GitHub Actions toma la misma versión del archivo.

Con Ruby 3.3.14, las dependencias del proyecto (`bundle install`) y Rake disponibles, ejecuta:

- `rake ruby:version` para comprobar la versión activa.
- `rake build` para generar el sitio con Jekyll.
- `rake serve` para verlo localmente.
- `rake check:articles` para validar títulos, fechas y textos alternativos de los artículos.
- `rake check:links` para generar el sitio y revisar sus enlaces y recursos internos.
- `rake check` para ejecutar todas las comprobaciones.
