# Rediseño web con el diseño de la app

Objetivo: alinear gymlab.dev con el sistema de diseño vigente de la app (Iron Lab × Nocturno Minimal,
`Desktop/GymLab-DISENO.md` §16), corregir las tablas en móvil, reemplazar las capturas por la UI actual
y verificar que los textos coincidan con la app. Cada cambio se aprueba con un mockup antes de tocarlo.
Branch: `main` (work-unit commits; push anunciado por repo policy). Runner: `npm run verify` (build +
check:design + check:i18n), visual con Playwright a 390 / 768 px.

## Specs

- **S1 — Tablas en móvil.** Cita: "tablas en movil se ve mal (se deforman las tablas o salen las
  palabras)". Aceptación: a 390 px ninguna tabla desborda, ninguna palabra se corta con guion,
  los valores de Series/Reps no se apilan letra por letra y el encabezado conserva la palabra entera.
  Chequeos: `npm run build`, `npm run check:design`, `npm run check:i18n`, captura a 390 px.
- **S2 — Rediseño de la web.** Cita: "rediseño de la web con lo nuevo de la app" y "sacar primero el
  diseño de la app en un resumen para luego pasarlo a la web". Aceptación: landing compuesta según
  §16.3 (header sticky hairline, hero Oswald 300, proof band de 3 columnas, una sola superficie
  fotográfica de producto, secciones hairline, sin grillas de tarjetas). Mockup aprobado antes del cambio.
- **S3 — Fotos de la app en la landing.** Cita: "cambiar las fotos de la app de la landing".
  Aceptación: las capturas de la landing muestran la UI posterior a la fase 132 (2026-10-26);
  origen: app real, ES para `/es/` y EN para `/en/`.
- **S4 — Textos contra la app.** Cita: "verificar si los texto concuerdan con la app".
  Aceptación: cada cifra y función afirmada en la landing tiene evidencia en el repo de la app
  (archivo + conteo) o se corrige.
- **S5 — Mockups uno a uno.** Cita: "dame mockups de los cambios antes de implementar uno a uno, no
  todos de golpe". Aceptación: cada bloque se presenta con HTML + captura y espera aprobación.

## Tasks

| ID | Spec | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| T1 | S1 | inline | done | mockup `Desktop/GymLab-mockups/01-tablas.html` aprobado; commit `809b437` (hairline, sin guionado, layout natural <768) |
| T2 | S2 | inline | done | mockup aprobado; commit `c658b41` |
| T3 | S3 | inline | done | capturas 2026-10-30 por idioma; commit `c658b41` |
| T4 | S4 | inline | done | auditoría de 12 afirmaciones contra el repo de la app; 1 sobreestimación corregida |
| T5 | S5 | inline | done | mockups de color, funciones y calculadoras aprobados; `docs/DISENO-WEB.md` escrito |
| T6 | S2 | inline | done | atmósfera, instrumentos, cristal y marcas teal en `global.css`; landing completa |
| T7 | S2 | inline | pending | aplicar el sistema al hub de guías, artículos, calculadoras, legales, 404 y búsqueda |

## Log

- L1 (usuario, verbatim): "tablas en movil se ve mal (se deforman las tablas o salen las palabras),
  rediseño de la web con lo nuevo de la app, cambiar las fotos de la app de la landing, verificar si
  los texto concuerdan con la app, sacar primero el diseño de la app en un resumen para luego pasarlo a
  la web (esta en Desktop\GymLab-DISENO.md), dame mockups de los cambios antes de implementar uno a uno,
  no todos de golpe"
- L2 (usuario, verbatim): "enseñame los mockups en el navegador"
- L3 (usuario, verbatim): "ok" — aprueba el mockup 01 (tablas) y el paso al mockup 02.
- L4 (usuario, verbatim): "el proyecto usa tailwind?" — respondido: Tailwind v4 CSS-first
  (`@import "tailwindcss"` + `@theme` en `global.css`, `@tailwindcss/vite`, sin config JS), pero la
  composición es CSS semántico propio (7 de 221 atributos `class` usan utilidades). Las tablas vienen
  de Markdown sin clases, así que el arreglo va en `article.css`, no en utilidades.
- L5 (decisión): T1 cerrado. `npm run check:design` passed, `npm run build` 1720 páginas,
  `npm run check:i18n` 47874/47874. Verificado a 390 px y 900 px sobre `dist` real: 0 px de desborde
  en 3 guías, sin guionado. Commit `809b437`.
- E1 (evidencia): 1.038 tablas en `src/content/articles`, todas de 3 columnas; 963 son
  `Ejercicio | Series | Reps`. El bloque `.text-table` de `article.css` nunca se aplica (código muerto).
- E2 (evidencia): a 390 px no hay desborde horizontal; el defecto es `hyphens: auto` (SE-RIES, Lu-nes,
  Entrena-miento) y el apilado de los valores en tablas con columna ancha.
- E3 (evidencia): capturas de la landing del 2026-10-22 (json de `public/screens`), anteriores al cierre
  de la fase 132 (2026-10-26). Existen capturas del 2026-10-30 de la app actual en
  `ProyectoGymLab/gymlab-app/release/play-store/raw/{es,en}/`, 6 pantallas por idioma.
- E4 (evidencia): `public/catalog/exercises-v10.json` = 821 ejercicios; la web afirma 873.

- L6 (usuario, verbatim): "bien, muy estetico todo, bien, solo recuerda que las capturas en caso de solo
  poder poner una version, debe ser en ingles" — aprueba el mockup 02; regla de fallback: inglés.
- L7 (decisión): las capturas se publican por idioma (es/en) porque el set existe en ambos; el fallback
  a inglés queda escrito en `assets/screens/PROVENANCE.md` y en el comentario de `Showcase.astro`.
- L8 (evidencia): T2+T3 cerrados en `c658b41`. Gates: check:design, build 1720 páginas, check:i18n
  47874/47874, check:links, check:images, check:calculators, check:copy 40137/40137. Visual a 1280 y
  390 px en /es/, /en/, /es/guias/, /es/calculadora-imc/, /es/triseries/: 0 px de desborde.
- L9 (nota): check:i18n se ajustó al markup nuevo (fila de disponibilidad, mailto único en el cierre).

- T4 (auditoría, 2026-12-07). Fuente: `ProyectoGymLab/gymlab-app` (código y tests, no solo el JSON).

  | Afirmación de la web | Evidencia en la app | Veredicto |
  | --- | --- | --- |
  | 873 ejercicios con foto | `tests/unit/data/catalogRuntime.test.ts` fija `toHaveLength(873)` = 52 semilla + 821 extra; `public/exercises/` tiene 873 carpetas con `0.jpg` | exacto |
  | 68 plantillas | `src/data/seed/routines/routines.ts`: 68 entradas `slug:` | exacto |
  | 9 calculadoras | hub con 8 tiles (`components/calculators/catalog.ts`); `/calculadoras/macros` redirige a `/calculadoras/calorias`; discos es `PlateCalculatorModal` dentro de la sesión | **sobreestimado**: 8 pantallas |
  | Funciona sin conexión | `vite-plugin-pwa` + `workbox` precache | exacto |
  | Sin cuenta | 0 archivos de auth/login | exacto |
  | Es gratis | sin IAP ni suscripciones | exacto |
  | Fotos de progreso y comparar | `ProgressPhotosPage` + `ProgressPhotosComparePage` | exacto |
  | Pasos y widgets (Android) | `widgetBridge.ts`: solo nativo Android, no-op en web/PWA | exacto |
  | Sincronización con dispositivos | `healthBridge.ts`: HealthKit (iOS) / Health Connect (Android), muestras de pasos | matiz: son plataformas de salud, no "dispositivos" |
  | Rachas, objetivos y logros | `achievements/` + medallas | exacto |
  | Temporizador de descanso | `RestTimer.tsx` + `restAlert` | exacto |
  | Filtros músculo/equipo/categoría | `ExerciseFilterBar` + `EquipmentFilter` | exacto |

- L10 (corrección aplicada): "9 calculadoras donde entrenas ... resueltos en la misma app" pasó a
  "Calculadoras con las cuentas de la app / Las mismas fórmulas, en la web y dentro de la app" (es y en).
  El "9" del proof band y de la sección de calculadoras se mantiene: cuenta las 9 páginas del sitio.
- L11 (pendiente de decisión): "sincronización con tus dispositivos" describe HealthKit/Health Connect;
  si el dueño quiere precisión, ahí hay una frase para ajustar.

## Medidas de las propuestas de color (2026-12-07)

Contraste WCAG 2.x calculado sobre los valores reales de las dos hojas de `odd/mockups/`:
26 pares texto/fondo y marca/fondo, mínimo AA (4,5:1 texto, 3:1 marcas gráficas).

| Par | Necesita | Real | |
| --- | --- | --- | --- |
| Cuerpo `#a39b8c` sobre `#121214` | 4,5 | 6,79 | OK |
| Cuerpo sobre stat row `#1c1c1b` | 4,5 | 6,19 | OK |
| Eyebrow dorado `#d9b384` sobre fondo | 4,5 | 9,56 | OK |
| Eyebrow sobre la placa de capturas `#242422` | 4,5 | 7,95 | OK |
| Contador teal (B) `#4fa8a0` sobre fondo | 4,5 | 6,63 | OK |
| Etiqueta stat teal (B) sobre `#1c1c1b` | 4,5 | 6,04 | OK |
| Número de captura teal (B) sobre `#242422` | 4,5 | 5,51 | OK |
| Check verde privacidad `#22c55e` | 4,5 | 8,21 | OK |
| Barra activa dorada | 3,0 | 9,56 | OK |
| Barra activa teal (B) | 3,0 | 6,63 | OK |
| Punto disponible verde / ámbar | 3,0 | 8,21 / 8,71 | OK |
| Icono dorado sobre círculo `gold/10` | 3,0 | 8,06 | OK |
| Fila activa: texto `#f8fafc` sobre teal/10 | 4,5 | 15,69 | OK |
| Cierre: título `#121214` sobre oro oscuro `#b99050` | 4,5 | 6,39 | OK |
| Cierre: párrafo sobre el extremo oscuro del oro | 4,5 | **5,00** | ajustado: era 3,93 con `#453722` |
| Cierre: CTA `#fdddb4` sobre `#121214` | 4,5 | 14,41 | OK |

Corrección aplicada: el párrafo del cierre pasó de `#453722` (3,93 sobre `#b99050`) a
`#33261a` (5,00). Único punto que fallaba; el resto de las marcas teal superan 4,5:1 incluso a 9-10 px.

Movimiento (`prefers-reduced-motion: reduce`, medido con Playwright sobre la landing y las dos
propuestas): 0 animaciones y 0 transiciones activas; sin texto invisible. Sin `reduce`: 0 animaciones,
31 transiciones. El footer tenía 4 transiciones sin cubrir (`.site-footer__nav a`) y se agregó al bloque.
El mockup de funciones no anima nada por construcción.

## Auditoría previa (skill ui-ux-pro-max, checklist de pre-entrega)

Corrida automática con Playwright sobre la landing + propuesta de atmósfera, más las tablas de contraste.

| Comprobación | Antes | Ahora |
| --- | --- | --- |
| Desborde horizontal (320/360/390/768/1024/1280) | 0 | 0 |
| Objetivos táctiles < 44 px | 11 | **0** |
| Skip link al contenido | ausente | **presente** (aparece al foco) |
| Texto < 12 px (cuerpo) | 24 nodos | 15, todos etiquetas del sistema (8,8-10,5 px); tarjeta y CTA del header subieron a 12-12,5 |
| `prefers-reduced-motion`: transiciones activas | 9 | **0** |
| Animaciones | 0 | 0 |
| Foco visible | 2 px dorado, offset 3 px | igual |
| Imágenes con alt y dimensiones | sí | sí |
| Orden de títulos H1→H2→H3 | correcto | correcto |
| `lang`, ids duplicados | ok / ninguno | igual |
| Pares de contraste medidos | 26 (0 fallas) | 26 (0 fallas) |

Arreglos aplicados:
- `.site-header__brand` y `.site-footer__brand` con 44 px de alto; `.site-bar__trigger` y `.lang-switch__link`
  con 44 px; CTA del header con 44 px de ancho mínimo y texto a 12 px; `.text-link` a 44 px y 12 px;
  enlaces del footer a 44 px.
- Skip link con estilo propio en `global.css` y `main` con `id`/`tabindex`.
- `calc-card__desc` a 12,5 px; `.calc-card` dentro del bloque de `prefers-reduced-motion`;
  fallback `prefers-reduced-transparency` que apaga el `backdrop-filter`.

Pendiente conocido (no bloquea): 10 capas con `backdrop-filter` en la propuesta. En móvil de gama baja
conviene bajar el blur a 8-10 px o dejar el cristal solo en escritorio.

- L12 (decisión): el índice del artículo en cristal se descartó; en escritorio ocupa su columna y
  nada pasa por detrás. Queda archivado en `odd/mockups/cristal-indice.css`.
- L13 (usuario, verbatim): "mejor haz esa seccion con tarjetas, intenta usar el teal en la tarjeta"
  y luego "quita los ej. de las tarjetas, muy forzado, ademas dale un efecto cristal" — las
  calculadoras quedaron como tarjetas de cristal sin cifras de ejemplo.
- L14 (usuario, verbatim): "no veo la animacion" y "en home si lo veo, pero en guias no" — el reveal
  del hub apuntaba al filete de 20 px; ahora anima el bloque completo.
- L15 (evidencia): movimiento implementado y verificado por página (landing 5, hub 7, bloque 1,
  artículo 1, calculadora 1, legal 1, 404 1; con `reduce` 0 marcados). Commits `3518e3c` a `1c50c64`.
- L16 (incidente): push a `main` hecho (`be37b2f..1c50c64`). Producción quedó en `be37b2f`: la build
  de Workers Builds sobre `1c50c64` lleva más de 43 min "In progress". `npx wrangler` no corre
  (`Lock compromised`); el wrangler del repo de la app sí y la cuenta está autenticada. Acción del
  dueño: Cancel + Retry en el dashboard, o deploy manual.
