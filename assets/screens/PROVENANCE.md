# Capturas del showcase

Origen: app real, capturadas el **2026-10-30** desde `ProyectoGymLab/gymlab-app`
(en `release/play-store/raw/{es,en}/`, viewport 1080×1920, DPR 1) después del cierre
de la fase 132 (Nocturno Minimal, 2026-10-26).

- `home-{es,en}.png` ← `01-home.png`
- `rutinas-{es,en}.png` ← `03-rutinas.png`
- `estadisticas-{es,en}.png` ← `02-estadisticas.png`

Los PNG de este directorio son fuentes: no se sirven. `scripts/optimize-screens.py`
genera `public/screens/{name}-{es,en}-{375,750}.webp`, que es lo que carga la landing.

Regla: si algún día solo se puede publicar un idioma, se publica el **inglés** (es el
idioma por defecto de la app y lo que ve un usuario nuevo).
