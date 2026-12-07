# Reglas del Proyecto: gaby-lingtech y Neuroworkers

Este archivo define las reglas obligatorias que debe aplicar Gemini al generar o modificar código, textos, componentes o páginas del sitio y del ecosistema **Neuroworkers** en GitHub Pages.

---

## 1. Concepto e Identidad de Marca
- **Versatilidad funcional:** Sistema visual adaptable a múltiples roles profesionales, formatos editoriales y necesidades de apoyo cognitivo sin perder coherencia.
- **Carácter femenino y moderno:** Combina calidez, expresividad y estructura limpia y funcional, evitando adornos innecesarios que dificulten la lectura.
- **Originalidad de marca:** Usar códigos gráficos propios (paleta, tipografía, estructura modular y accesibilidad). No incorporar nombres, logotipos ni elementos distintivos de marcas comerciales externas como parte de la identidad propia; las referencias externas son únicamente informativas o funcionales.

---

## 2. Estilo Visual y Paletas Oficiales (Modo Claro y Modo Oscuro)
- **Neobrutalismo accesible:** Estructura modular con tarjetas, bloques delimitados, jerarquía clara, bordes nítidos, sombras sólidas discretas y espaciado generoso (evitando sobrecarga cognitiva y compatibilidad estática para GitHub Pages gratuito).
- **Tema claro (por defecto):**
  - Fondo principal: `#FFF8EB` (Crema cálido)
  - Superficie secundaria / acento suave: `#F5D7A1` (Melocotón / dorado suave)
  - Acento primario / identidad: `#7A004B` (Magenta profundo)
  - Acento secundario / interactivo: `#1D39A8` (Azul intenso)
  - Texto y bordes principales: `#1A1A1A` (Tinta oscura)
- **Tema oscuro (Dark mode):**
  - Fondo principal: `#141414` (Negro carbón)
  - Superficie de tarjeta: `#1F1F1F` (Grafito profundo)
  - Superficie secundaria: `#2A2A2A` (Gris pizarra oscuro)
  - Acento primario / bordes: `#FF66B2` (Rosa neón suave)
  - Acento secundario / interactivo: `#8CA8FF` (Azul lavanda claro)
  - Texto principal: `#FFF8EB` (Crema cálido)
- **Variables CSS para pictogramas SVG:** Mapear en el CSS de cada tema las variables `--svg-surface`, `--svg-soft`, `--svg-primary`, `--svg-secondary` y `--svg-stroke` con los colores oficiales correspondientes para que los iconos se adapten automáticamente a modo claro y oscuro.
- **Reglas de color:** Nunca combinar colores que comprometan el contraste mínimo WCAG AA; no usar el color como único medio para transmitir información.

---

## 3. Tipografía, Lectura Fácil y Bilingüismo
- **Tipografías principales:** `Lexend` y `Atkinson Hyperlegible` (importar desde Google Fonts en cada HTML).
- **Fuentes seleccionables y de respaldo:** Permitir alternar entre `Lexend`, `Atkinson Hyperlegible`, `Open Sans`, `Verdana` y `Arial`, con `sans-serif` como respaldo final.
- **Legibilidad:** Escalas claras de encabezados, interlineado mínimo de `1.5` en lectura estándar y `1.95` en modo Lectura Fácil, longitud de línea controlada y alineación a la izquierda (sin texto justificado).
- **Lectura Fácil y DEIA:** Frases cortas, una idea por párrafo, vocabulario claro, respeto a `prefers-reduced-motion`, barra de herramientas de lectura accesible integrada y arquitectura bilingüe clara (**Español / Inglés**) sin mezclas confusas.

---

## 4. Accesibilidad, Normativa, SEO y GEO
- Cumplir **WCAG AA/AAA**, normas **ISO** (`ISO 9241-171`, `ISO 9241-11`, `ISO/IEC 40500`, `ISO 24495-1` Lenguaje Claro), **Directivas UE 2016/2102 (`EN 301 549`) y 2019/882**, pautas de **Lectura Fácil** (`UNE 153101 EX` / Inclusion Europe) y principios **DEIA**.
- Usar HTML semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<dialog>`), jerarquía lógica de encabezados (`h1`–`h3`, un único `<h1>` por página), navegación por teclado con foco visible de alto contraste, `alt` descriptivo en imágenes funcionales y `alt=""` o `aria-hidden="true"` en elementos decorativos.
- Incluir en cada página su propio `<title>`, `<meta name="description">`, URL canónica, etiquetas SEO/GEO acordes al contenido específico de la página o artículo y datos estructurados JSON-LD (`Schema.org`).

---

## 5. Reglas Obligatorias de Ejecución
1. Cumplir al 100 % las reglas de estilo, paleta, tipografía y accesibilidad de este documento.
2. Usar exclusivamente las paletas oficiales (claro y oscuro) y las tipografías declaradas.
3. Verificar contraste y foco visible en botones, enlaces, tarjetas, `<dialog>` y controles de idioma o lectura en ambos temas.
4. Mantener Lectura Fácil, espaciado y soporte bilingüe ES/EN.
5. Trabajar de forma modular en cada tanda, tocando únicamente los archivos solicitados sin alterar otras páginas ya creadas.
6. Garantizar viabilidad estática en GitHub Pages gratuito con rutas relativas o ramas estables (`main`).
7. Cero infracción de propiedad intelectual en elementos de identidad propia.

---

## 6. Arquitectura del Sitio
- `index.html`: Página principal. Debe enlazar a `servicios/index.html` y a `blog/index.html` desde la navegación principal (`<nav>`) y desde las secciones correspondientes.
- `servicios/index.html`: Página índice del catálogo con cuadrícula responsive de 6 tarjetas.
- Subpáginas individuales dentro de `servicios/`:
  1. `servicios/ia-automatizacion.html`
  2. `servicios/redaccion-edicion.html`
  3. `servicios/marketing-contenidos.html`
  4. `servicios/seo-geo-aeo.html`
  5. `servicios/politicas-deia.html`
  6. `servicios/diseno.html`
- Estructura del blog dentro de `blog/`:
  - `blog/index.html`: Portada del blog con listado y filtrado por etiquetas.
  - `blog/plantilla-articulo.html`: Plantilla reutilizable con metadatos, JSON-LD, espacio editable de etiquetas SEO/GEO según el contenido de cada artículo y cierre con enlace a `servicios/` y Telegram.

---

## 7. Catálogo Oficial de Servicios (6 Opciones Aprobadas)

### Opción 1: Potenciación de la autonomía en la vida diaria y el flujo de trabajo con IA
- **Archivo:** `servicios/ia-automatizacion.html`
- **Para quién es:** Personas, equipos, empresas y ONGs que buscan apoyo en su día a día o en su trabajo.
- **Qué incluye:** Apoyo para organizar tareas, rutinas o herramientas de inteligencia artificial, creación de automatizaciones, soluciones con bases de datos y chatbots personalizados.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%201%3A%20Potenciaci%C3%B3n%20de%20la%20autonom%C3%ADa%20en%20la%20vida%20diaria%20y%20el%20flujo%20de%20trabajo%20con%20IA](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%201%3A%20Potenciaci%C3%B3n%20de%20la%20autonom%C3%ADa%20en%20la%20vida%20diaria%20y%20el%20flujo%20de%20trabajo%20con%20IA).`

### Opción 2: Redacción, edición de estilo y ortotipográfica
- **Archivo:** `servicios/redaccion-edicion.html`
- **Para quién es:** Blogs, marcas que quieren impulsarse, editoriales, medios de comunicación y ONGs.
- **Qué incluye:** Propuesta de artículos periodísticos, redacción académica, copywriting, UX writing y edición de textos.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%202%3A%20Redacci%C3%B3n%2C%20edici%C3%B3n%20de%20estilo%20y%20ortotipogr%C3%A1fica](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%202%3A%20Redacci%C3%B3n%2C%20edici%C3%B3n%20de%20estilo%20y%20ortotipogr%C3%A1fica).`

### Opción 3: Marketing de contenidos
- **Archivo:** `servicios/marketing-contenidos.html`
- **Para quién es:** Empresas, marcas personales y ONGs.
- **Qué incluye:** Estrategias y contenidos personalizados de calidad para aportar valor agregado, fidelizar usuarios y generar un impacto positivo en la sociedad; además de la propuesta y puesta en marcha de soluciones según lo conversado en sitios web, proyectos, redes sociales y aplicaciones móviles.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%203%3A%20Marketing%20de%20contenidos](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%203%3A%20Marketing%20de%20contenidos).`

### Opción 4: Optimización SEO, GEO y AEO
- **Archivo:** `servicios/seo-geo-aeo.html`
- **Para quién es:** Marcas, proyectos, sitios web, medios, empresas y ONGs que buscan mejorar su visibilidad y posicionamiento.
- **Qué incluye:** Posicionamiento en buscadores y respuestas de IA (SEO, GEO y AEO) mediante temas y palabras clave, optimización de metadatos en sitios web, estructura de contenidos para mejor indexación, alt text para imágenes y, de forma opcional, contenido inclusivo que los buscadores suelen priorizar.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%204%3A%20Optimizaci%C3%B3n%20SEO%2C%20GEO%20y%20AEO](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%204%3A%20Optimizaci%C3%B3n%20SEO%2C%20GEO%20y%20AEO).`

### Opción 5: Elaboración y asesoría en políticas DEIA
- **Archivo:** `servicios/politicas-deia.html`
- **Para quién es:** Áreas de Recursos Humanos, organizaciones con equipos amplios o proyección internacional, empresas y ONGs que buscan consolidar un área DEIA alineada con estándares internacionales.
- **Qué incluye:** Diseño, redacción y asesoría para estructurar o fortalecer un departamento DEIA con marcos y buenas prácticas de alcance internacional en diversidad, equidad, inclusión y accesibilidad.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%205%3A%20Elaboraci%C3%B3n%20y%20asesor%C3%ADa%20en%20pol%C3%ADticas%20DEIA](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%205%3A%20Elaboraci%C3%B3n%20y%20asesor%C3%ADa%20en%20pol%C3%ADticas%20DEIA).`

### Opción 6: Diseño
- **Archivo:** `servicios/diseno.html`
- **Para quién es:** Personas, marcas, proyectos digitales, medios, empresas y ONGs que buscan soluciones visuales funcionales, adaptables y con impacto en distintos formatos.
- **Qué incluye:** Diseño UI/UX, diseño web responsive (adaptado a distintos tamaños de pantalla) y edición de videos para distintas plataformas digitales, junto con otras áreas de diseño como identidad visual, piezas gráficas y recursos accesibles.
- **Enlace Telegram:** `[https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%206%3A%20Dise%C3%B1o](https://t.me/respiraunminuto?text=Hola%2C%20vengo%20de%20tu%20website%20y%20quiero%20adquirir%20la%20Opci%C3%B3n%206%3A%20Dise%C3%B1o).`
```[cite: 2]
