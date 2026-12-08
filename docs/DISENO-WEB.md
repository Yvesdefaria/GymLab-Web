# GymLab Web — sistema de diseño

> Fuente única del diseño de gymlab.dev. Si algo no está acá, no es pauta: es deuda.
> Nace de `GymLab-DISENO.md` (app) y de la sesión de rediseño del 2026-12-07.
> Reemplaza a cualquier otra nota de diseño de la web.

## 1. Alcance

La app vive en `app.gymlab.dev` (noindex); el sitio indexable es `gymlab.dev`. Deben verse hermanos:
mismos tokens, misma tipografía, misma jerarquía; distinta navegación.

- **Heredado de la app:** marca Iron Lab (negro, un acento metálico, Oswald + Barlow), composición
  Nocturno Minimal (hairline, un héroe por pantalla, aire, jerarquía por peso y tracking).
- **Propio de la web:** atmósfera de luz por secciones (Aurora), tarjetas de cristal para las
  calculadoras, y el rol de **teal como tinta de dato**.

## 2. Principios

1. **Un héroe por pantalla.** En la landing es el H1; las secciones son bandas, no tarjetas.
2. **Hairline en vez de tarjeta**, salvo tres excepciones sancionadas: captura de producto,
   tarjeta de calculadora (cristal) y overlays.
3. **Un color, un significado** (§3.2). El dorado es marca y acción; el verde, logro; el ámbar, aviso;
   el teal, dato de instrumento.
4. **La luz no compite con el texto.** Detrás de texto, ningún resplandor pasa del 12 %.
5. **La luz muere antes del borde.** Nada de resplandores cortados por `overflow: clip`.
6. **Todo número vivo usa `tabular-nums`** en Oswald.
7. **Honestidad del dato:** una cifra de ejemplo se declara ejemplo o no existe.

## 3. Tokens

### 3.1 Color

| Variable | Valor | Rol |
|---|---|---|
| `--color-bg` | `#121214` | Fondo |
| `--color-bg-elevated` | `#242422` | Superficie elevada (placas, inputs) |
| `--color-fg` | `#f8fafc` | Texto principal |
| `--color-accent` / `--color-cta` | `#d9b384` | Marca, acción, foco |
| `--color-accent-soft` | `#fdddb4` | Hover y enlaces suaves |
| `--color-cta-deep` | `#b99050` | Extremo del gradiente metálico |
| `--color-border` | `#3a352b` | Bordes y divisores |
| `--color-muted` | `#a39b8c` | Texto secundario |
| `--color-success` | `#22c55e` | Logro cumplido |
| `--color-warning` | `#f59e0b` | Aviso / en preparación |
| **`--color-data`** | **`#4fa8a0`** | **Dato de instrumento (teal)** |

### 3.2 Reglas de color

| Color | Significado | Dónde sí | Dónde no |
|---|---|---|---|
| Dorado | Marca y acción | CTA, foco, filetes, títulos, iconos de función, hover | Superficies grandes de contenido |
| Verde | Logro cumplido | Punto "Disponible", ✓ de privacidad, PR | Progreso genérico, categorías |
| Ámbar | Aviso | "En preparación", errores de validación | Decoración |
| Teal | Dato medido | Contadores `01—08`, etiquetas del stat row, números de captura, barras y puntos de instrumento, icono de calculadora | Botones, párrafos, superficies |

Máximo tres marcas teal por viewport. Si se quita el teal, todo sigue entendiéndose.

### 3.3 Tipografía

| Rol | Fuente | Peso | Tamaño | Notas |
|---|---|---|---|---|
| H1 landing | Oswald | 500 | `clamp(2.5rem, 5.6vw, 4.35rem)` / 0.96 | segunda línea en dorado |
| H2 sección | Oswald | 500 | `clamp(1.5rem, 2.4vw, 2rem)` / 1.1 | máximo 24ch |
| Título de tarjeta | Barlow | 600 | 0.82rem / 1.3 | — |
| Cuerpo | Barlow | 400 | 0.95-1.03rem / 1.6 | máximo 52-66ch |
| Cuerpo de tarjeta | Barlow | 400 | 0.78rem / 1.45 | nunca bajo 12 px |
| Etiqueta / eyebrow | Barlow | 600 | 0.55-0.64rem, tracking 0.2em, mayúsculas | escala del sistema |
| Cifra | Oswald | 500 | según contexto | `tabular-nums` |

`text-[8.8px]`–`text-[10.5px]` es la escala de etiquetas heredada de la app: es firma, no cuerpo.

### 3.4 Espaciado, radios, sombras

- Padding lateral: 16 px móvil, `clamp(1.25rem, 4vw, 3.5rem)` escritorio.
- Contenedor: `--floor-frame: 1120px`.
- Ritmo de sección: `clamp(2.5rem, 6vw, 4.25rem)` vertical.
- Radios: input 8 px; control 12 px; CTA 16 px; tarjeta de cristal 16 px; captura 26 px.
- Sombras: solo en cristal (`0 22px 44px -28px rgb(0 0 0 / .9)`) y en la captura del hero.
  Nunca en secciones planas.

## 4. Presupuesto de luz y contraste

Medido sobre las paradas reales de cada degradado (26 pares, todos AA).

| Zona | Resplandor máximo | Texto encima | Contraste mínimo |
|---|---|---|---|
| Detrás de texto corrido | 12 % dorado o teal | `muted` `#a39b8c` | 5,07:1 |
| Detrás de capturas | 18-20 % | etiquetas 10 px | 5,51:1 |
| Bajo cristal | 26 % + blanco 13 % | `#d6d3cc` | 5,05:1 |
| Teal sobre cualquier fondo del sistema | — | `--color-data` | 4,37-6,63:1 |
| Cierre y CTA | 14 % dorado | `muted` | 4,86:1 |

Regla práctica: **subir el resplandor obliga a subir el color del texto que lo pisa**.

## 5. Superficies

### 5.1 Hairline (por defecto)

`border-top: 1px solid var(--floor-rule)` (`--floor-rule` = acento al 16 %). Separadores al 8-16 %.
Nada de cajas por defecto.

### 5.2 Placa (banda)

Una sección puede apoyarse en `bg-elevated` degradando a fondo — la usan las capturas. No lleva sombra
ni borde completo; sí hairlines arriba y abajo.

### 5.3 Cristal (solo calculadoras)

```
blur 16px + saturate(1.2)
relleno: blanco 13 % → 5 % → 3 % en diagonal 152deg
borde: 1px blanco 22 %
brillo interior: blanco 30 % arriba, 5 % abajo
sombra: 0 22px 44px -28px rgb(0 0 0 / .9)
```
Requiere un **fondo vibrante detrás** (§6.1) o no se ve. Fallback con
`prefers-reduced-transparency: reduce` (relleno sólido, sin blur).

### 5.4 Atmósfera (Aurora)

Cada sección puede tener un resplandor propio:

- Caja encogida dentro de la sección (`inset` vertical 6-14 %).
- El degradado **llega a transparente antes de la caja**: en el borde de la sección el valor es 0.
  Dos secciones contiguas se tocan en cero y no hay escalón.
- Recetas: hero (oro detrás de la captura + teal abajo a la izquierda), funciones (teal izquierda,
  oro derecha), capturas (teal fuerte detrás de las pantallas), calculadoras (oro + teal + placa),
  privacidad (oro derecha), FAQ (teal izquierda), cierre (oro detrás del CTA).
- Sin animación de fondo: el sitio respeta `prefers-reduced-motion` y el sistema prohíbe movimiento
  decorativo.

## 6. Componentes

### 6.1 Header

Barra sticky de 64 px (56 en móvil). **Cristal**: relleno al 82 % + blanco 5 % arriba, `blur(20px)`,
filete inferior al 10 % blanco. Marca, "Explorar", buscador, idioma (códigos, sin banderas), CTA
primario `sm`. Todos los objetivos ≥ 44 px. Skip link al contenido como primer foco.

### 6.2 Hero

Kicker dorado 10 px · H1 Oswald 500 en dos líneas (la segunda en dorado) · subtítulo `muted` a 44ch ·
un `primary` + un `ghost` · línea de confianza · captura de la app (750×1334) enmarcada.
En móvil: captura centrada debajo del copy.

### 6.3 Fila de disponibilidad

Tres celdas con hairlines verticales: etiqueta 55 % mayúsculas + detalle. Punto verde en
"Disponible", ámbar en "En preparación". Nunca píldoras.

### 6.4 Stat row

Tres columnas con hairlines verticales. Cifra Oswald 500 `tabular-nums`, etiqueta en **teal**.

### 6.5 Funciones con instrumento

Ocho filas hairline en dos columnas. Cada una: icono dorado en círculo tenue, título, descripción y
**mini-instrumento** debajo (9-15 rem): semana en barras, serie tabular (`80 / 82,5 / 85`), volumen,
celdas de calculadoras, catálogo A-I, comparador de fotos, pasos con teléfono, racha de 28 puntos.
La tinta del dato es `--color-data`. En móvil, una columna.

### 6.6 Capturas

Tres pantallas de la app (home, rutinas, estadísticas) por idioma, 375/750, con pie numerado.
En móvil se centran a 320 px.

### 6.6b Overlay Explorar

Cristal al 70 % con `blur(26px)`, puente degradado en el borde superior para no cortar contra el
header, columnas con 1,5 rem de aire y contadores de guías en teal claro (§11.2).

### 6.7 Calculadoras (cristal)

Nueve tarjetas en 3×2/3 columnas (2 en móvil). Cada una: icono teal en disco oscuro recortado,
nombre, descripción y nada más: **sin cifras de ejemplo**. Hover: borde dorado y `translateY(-2px)`.

### 6.8 Privacidad, FAQ, Cierre

- Privacidad: dos columnas, hechos con ✓ verde y subtítulo en mayúsculas.
- FAQ: `details` con hairlines; el `+` se convierte en `−` al abrir.
- Cierre: hairline, H2, párrafo y un único CTA `primary` a `mailto:`.

### 6.7b Resultado de calculadora (cristal)

En las nueve páginas de calculadora, el panel de resultado es cristal y el formulario queda plano:
así el vidrio significa "instrumento". La cifra principal (la fórmula del registro: Brzycki, IMC,
litros, etc.) va en `--color-data` a 2,4 rem con `tabular-nums`; la etiqueta del panel usa
`accent-soft` porque el dorado sobre cristal cálido cae a 3,5:1. La luz de la página vive en
`.calc-page` (contenedor exterior) para que ningún borde cruce el panel.

### 6.8b 404

Sin tarjeta y sin kicker: el número es el héroe en teal (`--color-data`, `tabular-nums`), debajo el
título y el texto, **un** CTA primario y dos salidas en fila hairline (Guías, Calculadoras). La línea
de cambio de idioma queda como cierre. Regla que fijó la playbook de craft: nada de eyebrows sobre el
título y una sola acción principal.

### 6.8c Relacionados (cristal oscuro)

Carrusel con ocho tarjetas de cristal oscuro (blur 18, blanco 7→2 %, borde hairline 16 %, radio 14,
sombra), controles circulares de cristal y la flecha en su propio círculo. Hover: sube 3 px y el borde
se calienta a dorado.

### 6.9 Footer

Hairline superior, marca, tagline, cuatro enlaces (44 px de alto) y meta en 10 px.

## 7. Plantillas por página

| Página | Qué toma del sistema | Particularidad |
|---|---|---|
| Landing (`/es/`, `/en/`) | Todo | Es la referencia viva |
| Hub de guías (`/guias`) | Header, atmósfera, hairline, contadores teal | Tarjetas editoriales de rutina: única tarjeta admitida aparte del cristal |
| Artículo (`/es/<slug>`) | Header, atmósfera, `.article-body`, tablas hairline, chips | Numeración de sección en teal |
| Calculadora (`/es/calculadora-*`) | Header, atmósfera, cristal para el panel de resultado, campos | El resultado es dato: teal + `tabular-nums` |
| Legales | Header, atmósfera, `.legal-prose` | Sin cristal, sin decoración |
| 404 | Header, atmósfera, un héroe | Un solo CTA primario |
| Búsqueda / Explorar | Overlay `panel-floating` | No usa cristal de tarjeta |

## 8. Movimiento

- Transiciones de 200-350 ms, `cubic-bezier(.16,1,.3,1)`, sin rebotes.
- `prefers-reduced-motion: reduce`: **cero** transiciones y animaciones (verificado con Playwright).
- `prefers-reduced-transparency: reduce`: se apaga el `backdrop-filter`.
- El fondo no anima nunca.

### 8.1 Lo implementado

| Gesto | Dónde | Cómo |
|---|---|---|
| Entrada del héroe | Solo la landing | Las dos líneas del H1 suben tras una máscara (`line-mask`, 0.9 s, la segunda +0.1 s) y kicker/sub/acciones/captura entran escalonadas (`rise`, 0.7-0.9 s, retardos 0.12-0.4 s) |
| Reveal al scrollear | Toda la web | El script vive en `BaseLayout`; marca `data-reveal="pending"` y un `IntersectionObserver` añade `is-visible` una sola vez (14 px + 0.55 s, `rootMargin -12 %`, `threshold 0.15`) |

Objetivos del reveal, por superficie:

| Página | Nodos |
|---|---|
| Landing | 5 (cabeceras de sección) |
| Hub de guías | 7 (encabezado + 6 bloques completos) |
| Bloque y subsección | 1 (cabecera) |
| Artículo | 1 (cabecera) |
| Calculadora | 1 |
| 404 | 1 |
| Legales | 1 (solo la cabecera; el cuerpo es una columna larga y no se anima) |

Reglas:

- El estado inicial lo pone el script, nunca el CSS: **sin JS todo se ve**.
- Con `reduce` no se marca nada y las animaciones del héroe se desactivan por media query.
- Nunca animar un bloque altísimo: con `threshold 0.15` puede no dispararse nunca. Si hace falta,
  animar su cabecera.
- El reveal va en el **bloque completo**, no en su filete de cabecera: un desplazamiento de 14 px
  sobre una línea de 20 px no se percibe.

## 9. Accesibilidad verificada

- Contraste: 26 pares medidos, 0 fallas (§4).
- Objetivos táctiles: **0** por debajo de 44×44 px a 390 px.
- Foco: 2 px `--color-accent`, offset 3 px, en todos los interactivos.
- Skip link al `main`.
- Títulos en orden H1→H2→H3; `lang` correcto; sin ids duplicados.
- Imágenes con `alt` y dimensiones declaradas (sin CLS).
- Desborde horizontal: 0 px en 320/360/390/768/1024/1280.

## 10. Lo que se descartó (y por qué)

| Descartado | Motivo |
|---|---|
| Banda de cierre en oro a pantalla completa | Pesaba más que el héroe y competía con el CTA |
| Índice de calculadoras en filas hairline | Se leía como lista densa; el cristal separa mejor |
| Índice del artículo en cristal | En escritorio ocupa su columna y nada pasa por detrás: suma peso sin resolver nada |
| Cifras de ejemplo en las tarjetas | Un número sin contexto se lee como promesa |
| Banderas en el selector de idioma | Ruido; el código ES/EN alcanza |
| Resplandores cortados por `overflow: clip` | Producían un escalón visible entre secciones |
| Animación del fondo (Aurora 8-12 s) | Choca con `prefers-reduced-motion` y con la pauta de la app |

## 11. Cómo verificar

```bash
npm run build          # 1721 páginas
npm run check:design   # tokens y hex
npm run check:i18n     # 47.874 aserciones
npm run check:links
npm run check:images
npm run check:calculators
npm run check:copy
```

Auditoría de UI/contraste: scripts de Playwright y la tabla de `odd/tasks/rediseno-web-app.md`
(26 pares de contraste, 6 anchos, objetivos táctiles, teclado y foco).

## 11.1 Notas de implementación

- **`backdrop-filter`:** declarar solo la propiedad sin prefijo. Si se escriben `backdrop-filter` y
  `-webkit-backdrop-filter` juntas, el compilador deja únicamente la prefijada y `getComputedStyle`
  devuelve `none`. Con la declaración limpia el build agrega el prefijo cuando hace falta.
- **Tokens:** no dejar hex sueltos. El teal es `var(--color-data)`; los grises de cristal salen de
  `color-mix()` sobre `--color-white` y `--color-bg-elevated`.
- **Selectores:** la atmósfera y los instrumentos usan modificadores de clase
  (`.landing-section--features`, `--screens`, `--calculators`, `--faq`), nunca ids: los anchors cambian
  entre `/es/` y `/en/`.

## 11.2 Dato sobre cristal

Sobre vidrio el fondo sube y las tintas se comen margen. Reglas medidas:

| Tinta | Sobre fondo normal | Sobre cristal |
|---|---|---|
| `--color-data` (teal) | `#4fa8a0` | `color-mix(--color-data 85%, --color-fg)` → 5,14:1 en el peor punto |
| Dorado | `#d9b384` | `--color-accent-soft` `#fdddb4` |
| Texto secundario | `--color-muted` | `color-mix(--color-fg 72-88%, --color-muted)` |
| Cifra grande | teal | teal (válido por ser texto grande, 3:1) |

Y la transición de un overlay con el header se resuelve con un degradado puente
en el borde superior (fondo al 88 % → 45 % → transparente en el 16 % del alto), no
con un filete.

## 11.3 Límite conocido del cristal anidado

Un `backdrop-filter` dentro de otro (`backdrop-filter`) no compone: el panel de resultados del
buscador vive dentro del header, que ya tiene el suyo, así que su blur no muestrea la página. Por eso
ese panel usa relleno al 92 % y el vidrio se lee por borde, brillo y esquinas, no por refracción.
Los paneles que sí cuelgan fuera del header (Explorar) pueden bajar al 70 %.

## 12. Estado de implementación

| Pieza | Estado |
|---|---|
| Landing: hero, disponibilidad, stat row, funciones con instrumento, capturas, calculadoras de cristal, privacidad, FAQ, cierre, footer | **implementada** |
| Atmósfera por secciones | **implementada** |
| Marcas teal (contadores, stat, capturas) | **implementada** |
| Cristal: tarjetas de calculadora, resultado de calculadora, overlay Explorar, header, 404 | **implementado** |
| Header (barra sólida, sin banderas, 44 px) | **implementada** |
| Skip link, foco, objetivos táctiles, reduce | **implementada** |
| Artículo: atmósfera propia y relacionados de cristal | **implementado** |
| 404 rediseñada (número héroe, un CTA, dos salidas) | **implementado** |
| Movimiento: entrada del héroe y reveal al scrollear en todas las superficies | **implementado** (pendiente de deploy) |
| Hub de guías: atmósfera y contadores en teal | **implementado** |
| Legales: atmósfera, sin cristal | **implementado** |
| Búsqueda: campo de 44 px, panel pegado al header y cristal denso (92 %) | **implementado** |
| Calculadoras (páginas): atmósfera propia + resultado de cristal | **implementado** |

Los mockups aprobados viven en `odd/mockups/` (`atmosfera.css`, `calculadoras-cards.css`,
`funciones-inpage.css`) y en `Desktop/GymLab-mockups/` (imágenes).
