// Post-build gate for the bilingual site. The repo has no test runner, so this
// is the deterministic check that proves the locale contract after `npm run build`.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://gymlab.dev';

const PAGES = [
  ['es', '/es/'],
  ['en', '/en/'],
  ['es', '/es/privacidad/'],
  ['en', '/en/privacidad/'],
  ['es', '/es/terminos/'],
  ['en', '/en/terminos/'],
  ['es', '/es/calculadora-1rm/'],
  ['en', '/en/one-rep-max-calculator/'],
  ['es', '/es/calculadora-imc/'],
  ['en', '/en/bmi-calculator/'],
  ['es', '/es/calcular-calorias/'],
  ['en', '/en/calorie-calculator/'],
  ['es', '/es/guias/'],
  ['en', '/en/guides/'],
  ['es', '/es/rutinas-espalda/'],
  ['en', '/en/back-routines/'],
  ['es', '/es/ejercicios-espalda/'],
  ['en', '/en/back-exercises/'],
  ['es', '/es/anatomia-de-la-espalda/'],
  ['en', '/en/back-anatomy/'],
  ['es', '/es/elige-las-dominadas-adecuadas-para-mejorar-tu-espalda/'],
  ['en', '/en/best-pull-ups-for-back-width/'],
  ['es', '/es/mejores-ejercicios-con-mancuernas-para-espalda/'],
  ['en', '/en/dumbbell-back-exercises/'],
  ['es', '/es/consejos-para-desarrollar-espalda/'],
  ['en', '/en/how-to-build-back-muscle/'],
  ['es', '/es/espalda-baja-fuerte/'],
  ['en', '/en/strong-lower-back/'],
  ['es', '/es/agarres-jalones-dorsales/'],
  ['en', '/en/lat-pulldown-grips/'],
  ['es', '/es/como-ampliar-tus-dorsales/'],
  ['en', '/en/how-to-widen-your-lats/'],
  ['es', '/es/mejores-jalones-para-trabajar-la-parte-inferior-del-dorsal/'],
  ['en', '/en/lower-lat-pulldowns/'],
  ['es', '/es/dominadas/'],
  ['en', '/en/pull-ups/'],
  ['es', '/es/dominadas-agarre-ancho/'],
  ['en', '/en/wide-grip-pull-ups/'],
  ['es', '/es/dominadas-agarre-cerrado/'],
  ['en', '/en/close-grip-pull-ups/'],
  ['es', '/es/remo-barra/'],
  ['en', '/en/barbell-row/'],
  ['es', '/es/remo-mancuerna-una-mano/'],
  ['en', '/en/one-arm-dumbbell-row/'],
  ['es', '/es/remo-barra-t/'],
  ['en', '/en/t-bar-row/'],
  ['es', '/es/jalones-frontales-2/'],
  ['en', '/en/front-lat-pulldowns/'],
  ['es', '/es/jalones-agarre-cerrado/'],
  ['en', '/en/close-grip-lat-pulldowns/'],
  ['es', '/es/jalones-agarre-v/'],
  ['en', '/en/v-grip-lat-pulldowns/'],
  ['es', '/es/jalones-tras-nuca/'],
  ['en', '/en/behind-the-neck-lat-pulldowns/'],
  ['es', '/es/hiperextensiones-espalda/'],
  ['en', '/en/back-extensions/'],
  ['es', '/es/pullover-mancuerna/'],
  ['en', '/en/dumbbell-pullover/'],
  ['es', '/es/pullover-barra/'],
  ['en', '/en/barbell-pullover/'],
  ['es', '/es/rutina-espalda-amplitud-densidad/'],
  ['en', '/en/back-width-and-thickness-routine/'],
  ['es', '/es/como-entrenar-la-espalda-en-quince-minutos/'],
  ['en', '/en/15-minute-back-workout/'],
  ['es', '/es/rutina-de-espalda-para-dorsales-mas-grandes-y-musculados/'],
  ['en', '/en/back-routine-for-bigger-lats/'],
  ['es', '/es/dominadas-asistidas/'],
  ['en', '/en/assisted-pull-ups/'],
  ['es', '/es/dominadas-con-peso-multipower/'],
  ['en', '/en/weighted-pull-ups-machine/'],
  ['es', '/es/dominadas-tras-nuca/'],
  ['en', '/en/behind-the-neck-pull-ups/'],
  ['es', '/es/jalon-dorsal-a-una-mano/'],
  ['en', '/en/one-arm-lat-pulldown/'],
  ['es', '/es/jalones-en-maquina/'],
  ['en', '/en/machine-lat-pulldowns/'],
  ['es', '/es/jalones-frontales-brazos-rectos/'],
  ['en', '/en/straight-arm-lat-pulldowns/'],
  ['es', '/es/remo-polea-sentado/'],
  ['en', '/en/seated-cable-row/'],
  ['es', '/es/remo-pendley/'],
  ['en', '/en/pendlay-row/'],
  ['es', '/es/remo-barra-agarre-invertido/'],
  ['en', '/en/reverse-grip-barbell-row/'],
  ['es', '/es/dominadas-programa-avanzado/'],
  ['en', '/en/advanced-pull-up-program/'],
  ['es', '/es/buenos-dias-barra-de-pie/'],
  ['en', '/en/standing-good-mornings/'],
  ['es', '/es/buenos-dias-barra-sentado/'],
  ['en', '/en/seated-good-mornings/'],
  ['es', '/es/buenos-dias-con-barra-piernas-separadas/'],
  ['en', '/en/wide-stance-good-mornings/'],
  ['es', '/es/peso-muerto-piernas-rigidas-barra/'],
  ['en', '/en/stiff-leg-deadlift-barbell/'],
  ['es', '/es/peso-muerto-piernas-rigidas-mancuernas/'],
  ['en', '/en/stiff-leg-deadlift-dumbbells/'],
  ['es', '/es/peso-muerto-sumo/'],
  ['en', '/en/sumo-deadlift/'],
  ['es', '/es/pullover-en-banco-declinado/'],
  ['en', '/en/decline-bench-pullover/'],
  ['es', '/es/remo-en-polea-a-una-mano-de-pie/'],
  ['en', '/en/one-arm-cable-row/'],
  ['es', '/es/remo-invertido/'],
  ['en', '/en/inverted-row/'],
  ['es', '/es/remo-maquina/'],
  ['en', '/en/machine-row/'],
  ['es', '/es/remo-multipower/'],
  ['en', '/en/smith-machine-row/'],
  ['es', '/es/superserie-de-espalda-para-terminar-tu-rutina/'],
  ['en', '/en/back-superset-finisher/'],
  ['es', '/es/plantilla-entrenamiento/'],
  ['en', '/en/workout-template/'],
  ['es', '/es/prueba-flexibilidad/'],
  ['en', '/en/flexibility-test/'],
  ['es', '/es/sentadilla-sin-lesiones/'],
  ['en', '/en/squat-safety/'],
  ['es', '/es/lo-que-no-hay-que-hacer-para-ganar-musculo/'],
  ['en', '/en/muscle-building-mistakes/'],
  ['es', '/es/frecuencia-entrenar-cada-musculo/'],
  ['en', '/en/training-frequency/'],
  ['es', '/es/mentiras-del-culturismo-que-os-impediran-progresar/'],
  ['en', '/en/bodybuilding-myths/'],
  ['es', '/es/ganar-masa-muscular/'],
  ['en', '/en/build-muscle/'],
  ['es', '/es/cross-training/'],
  ['en', '/en/cross-training/'],
  ['es', '/es/beneficios-de-contratar-un-entrenador-personal-online/'],
  ['en', '/en/online-personal-trainer-benefits/'],
  ['es', '/es/entrenamiento-personalizado-en-casa-ventajas-reales/'],
  ['en', '/en/home-personal-training-benefits/'],
  ['es', '/es/ejercicios-maxima-congestion-muscular/'],
  ['en', '/en/maximum-muscle-pump-exercises/'],
  ['es', '/es/ejercicios-gimnasio/'],
  ['en', '/en/gym-exercises/'],
  ['es', '/es/motivos-por-los-que-tus-musculos-no-crecen/'],
  ['en', '/en/why-muscles-dont-grow/'],
  ['es', '/es/ejercicios-con-bandas-de-resistencia-tubulares/'],
  ['en', '/en/resistance-band-exercises/'],
  ['es', '/es/como-ser-constante-en-el-entrenamiento/'],
  ['en', '/en/how-to-stay-consistent-working-out/'],
  ['es', '/es/principio-adaptacion-sobrecarga-progresiva/'],
  ['en', '/en/progressive-overload-principle/'],
  ['es', '/es/distribucion-rutina-entrenamiento/'],
  ['en', '/en/workout-split-guide/'],
  ['es', '/es/guia-musculacion-principiantes/'],
  ['en', '/en/beginner-gym-guide/'],
  ['es', '/es/ejercicios-dolor-de-espalda/'],
  ['en', '/en/back-pain-exercises/'],
  ['es', '/es/estiramientos/'],
  ['en', '/en/stretching/'],
  ['es', '/es/circuito-de-estiramientos-para-musculacion/'],
  ['en', '/en/gym-stretching-circuit/'],
  ['es', '/es/fallo-muscular/'],
  ['en', '/en/muscle-failure-training/'],
  ['es', '/es/periodizacion-entrenamiento/'],
  ['en', '/en/training-periodization/'],
  ['es', '/es/potencia-tu-sistema-inmunologico-con-el-entrenamiento/'],
  ['en', '/en/exercise-and-immune-system/'],
  ['es', '/es/semana-de-descarga/'],
  ['en', '/en/deload-week/'],
  ['es', '/es/cuanto-dormir-para-progresar-en-el-gimnasio/'],
  ['en', '/en/sleep-for-muscle-growth/'],
  ['es', '/es/planificacion-del-entrenamiento/'],
  ['en', '/en/training-planning/'],
  ['es', '/es/regeneracion-muscular/'],
  ['en', '/en/muscle-recovery/'],
  ['es', '/es/tu-primer-dia-en-el-gimnasio-como-superarlo-y-querer-volver/'],
  ['en', '/en/first-day-at-the-gym/'],
  ['es', '/es/agarres-prono-y-supino-diferencias-y-principales-beneficios/'],
  ['en', '/en/pronated-vs-supinated-grip/'],
  ['es', '/es/estancamiento-muscular/'],
  ['en', '/en/muscle-plateau/'],
  ['es', '/es/mejor-equipamiento-para-entrenar-en-casa/'],
  ['en', '/en/best-home-gym-equipment/'],
  ['es', '/es/cinturon-entrenamiento/'],
  ['en', '/en/weightlifting-belt/'],
  ['es', '/es/entrenamiento-charles-poliquin/'],
  ['en', '/en/charles-poliquin-training/'],
  ['es', '/es/tipos-agarre/'],
  ['en', '/en/grip-types/'],
  ['es', '/es/culturismo-mas-que-musculo/'],
  ['en', '/en/bodybuilding-lifestyle/'],
  ['es', '/es/prueba-potencia-anaerobia/'],
  ['en', '/en/anaerobic-power-test/'],
  ['es', '/es/repeticiones-entrenamiento/'],
  ['en', '/en/optimal-rep-range/'],
  ['es', '/es/cuanto-peso-cargar-en-el-gimnasio/'],
  ['en', '/en/how-much-weight-to-lift/'],
  ['es', '/es/instrumentos-del-gimnasio/'],
  ['en', '/en/gym-equipment-guide/'],
  ['es', '/es/tiempo-de-descanso-entre-series/'],
  ['en', '/en/rest-between-sets/'],
  ['es', '/es/ejercicios-en-polea-ventajas/'],
  ['en', '/en/cable-exercise-benefits/'],
  ['es', '/es/ejercicios-multiarticulares-y-ejercicios-de-aislamiento/'],
  ['en', '/en/compound-vs-isolation-exercises/'],
  ['es', '/es/como-se-adapta-el-cuerpo-al-entrenamiento-con-pesas/'],
  ['en', '/en/how-the-body-adapts-to-weight-training/'],
  ['es', '/es/entrenamiento-del-agarre/'],
  ['en', '/en/grip-strength-training/'],
  ['es', '/es/peso-muerto-mejor-agarre/'],
  ['en', '/en/deadlift-grip/'],
  ['es', '/es/gimnasio-de-la-vieja-escuela/'],
  ['en', '/en/old-school-gym-training/'],
  ['es', '/es/entrenamiento-piramidal/'],
  ['en', '/en/pyramid-training/'],
  ['es', '/es/volumen-de-entrenamiento/'],
  ['en', '/en/training-volume/'],
  ['es', '/es/congestion-muscular/'],
  ['en', '/en/muscle-pump/'],
  ['es', '/es/elaboracion-de-rutinas-puntos-debiles/'],
  ['en', '/en/routine-weak-points/'],
  ['es', '/es/levantar-aumentar-peso/'],
  ['en', '/en/lift-more-weight-5-percent/'],
  ['es', '/es/escoger-actividad-en-tu-vuelta-al-gimnasio/'],
  ['en', '/en/back-to-the-gym-choosing-activity/'],
  ['es', '/es/ejercicios-sobre-balon/'],
  ['en', '/en/stability-ball-exercises/'],
  ['es', '/es/los-peligros-de-entrenar-como-un-preplaya/'],
  ['en', '/en/unbalanced-training-dangers/'],
  ['es', '/es/tiempos-entrenamiento/'],
  ['en', '/en/rep-tempo/'],
  ['es', '/es/8-repeticiones-entrenando/'],
  ['en', '/en/eight-reps-debate/'],
  ['es', '/es/elegir-gimnasio/'],
  ['en', '/en/choosing-a-gym/'],
  ['es', '/es/metodo-bulgaro/'],
  ['en', '/en/bulgarian-method/'],
  ['es', '/es/repeticion-maxima/'],
  ['en', '/en/calculate-one-rep-max/'],
  ['es', '/es/tipos-somaticos-endomorfos-ectomorfos-y-mesomorfos/'],
  ['en', '/en/somatotypes/'],
  ['es', '/es/tipos-de-fibras-musculares/'],
  ['en', '/en/muscle-fiber-types/'],
  ['es', '/es/desafio-100-flexiones/'],
  ['en', '/en/100-push-up-challenge/'],
  ['es', '/es/errores-entrenamiento/'],
  ['en', '/en/common-training-mistakes/'],
  ['es', '/es/tests-evaluar-estado-fisico/'],
  ['en', '/en/fitness-tests/'],
  ['es', '/es/entrenamiento-oxigenacion/'],
  ['en', '/en/muscle-oxygenation-training/'],
  ['es', '/es/entrenamiento-balistico/'],
  ['en', '/en/ballistic-training/'],
  ['es', '/es/mitos-estupidos-debes-entrenar-cada-musculo-solo-una-vez-por-semana/'],
  ['en', '/en/training-frequency-myth/'],
  ['es', '/es/dias-entrenamiento-pesado/'],
  ['en', '/en/heavy-training-days/'],
  ['es', '/es/consejos-para-crear-tu-rutina-dividida/'],
  ['en', '/en/split-routine-tips/'],
  ['es', '/es/fibras-musculares-ejercicios/'],
  ['en', '/en/exercises-that-recruit-muscle-fibers/'],
  ['es', '/es/repeticion-maxima-rutinas-volumen/'],
  ['en', '/en/one-rep-max-volume-training/'],
  ['es', '/es/tecnica-ejecucion-ejercicios/'],
  ['en', '/en/exercise-technique/'],
  ['es', '/es/contracciones-musculares-excentrica-concentrica-isometricas/'],
  ['en', '/en/muscle-contractions/'],
  ['es', '/es/grandes-musculos-de-forma-natural/'],
  ['en', '/en/natural-muscle-growth/'],
  ['es', '/es/entrena-con-musica-para-ser-mas-fuerte-en-el-gimnasio/'],
  ['en', '/en/training-with-music/'],
  ['es', '/es/normas-para-hacer-del-gimnasio-un-lugar-mejor-y-sentirte-agusto/'],
  ['en', '/en/gym-etiquette/'],
  ['es', '/es/como-entrenar-con-altas-temperaturas/'],
  ['en', '/en/training-in-hot-weather/'],
  ['es', '/es/multipower-para-superar-puntos-de-estancamiento/'],
  ['en', '/en/smith-machine-sticking-points/'],
  ['es', '/es/rango-completo-de-movimiento-rom/'],
  ['en', '/en/range-of-motion-training/'],
  ['es', '/es/dolor-crecimiento-muscular/'],
  ['en', '/en/muscle-soreness-and-growth/'],
  ['es', '/es/como-respirar-mientras-entrenamos/'],
  ['en', '/en/breathing-while-lifting/'],
  ['es', '/es/menos-grasa-mas-musculo/'],
  ['en', '/en/lose-fat-gain-muscle/'],
  ['es', '/es/entrenamiento-con-companero/'],
  ['en', '/en/training-partner-benefits/'],
  ['es', '/es/guia-de-entrenamiento-hitt/'],
  ['en', '/en/hiit-training-guide/'],
  ['es', '/es/rutina-entrenamiento-natacion/'],
  ['en', '/en/swimming-workout-routine/'],
  ['es', '/es/como-disfrutar-del-running-y-conseguir-acabar-cualquier-carrera-popular/'],
  ['en', '/en/enjoy-running-popular-races/'],
  ['es', '/es/cardio-de-bajo-impacto-para-quemar-grasa/'],
  ['en', '/en/low-impact-cardio/'],
  ['es', '/es/como-combinar-natacion-y-pesas-sin-perder-musculo/'],
  ['en', '/en/swimming-and-weights/'],
  ['es', '/es/como-combinar-cardio-y-pesas-para-mujeres/'],
  ['en', '/en/cardio-and-weights-for-women/'],
  ['es', '/es/cardio-liss-baja-intensidad-larga-duracion/'],
  ['en', '/en/liss-cardio-guide/'],
  ['es', '/es/bicicletas-electricas-para-perder-peso/'],
  ['en', '/en/electric-bikes-weight-loss/'],
  ['es', '/es/kayak-paddle-surf-beneficios/'],
  ['en', '/en/kayak-paddleboarding-benefits/'],
  ['es', '/es/bicicleta-eliptica-vs-bicicleta-estatica-cual-es-mejor/'],
  ['en', '/en/elliptical-vs-stationary-bike/'],
  ['es', '/es/bicicleta-estatica-vs-cinta-de-correr/'],
  ['en', '/en/stationary-bike-vs-treadmill/'],
  ['es', '/es/beneficios-de-la-bicicleta-de-aire-y-como-entrenar-con-ella/'],
  ['en', '/en/air-bike-benefits/'],
  ['es', '/es/ejercicio-aerobico/'],
  ['en', '/en/aerobic-exercise/'],
  ['es', '/es/entrenamiento-cardiovascular-en-tu-programa-de-fitness/'],
  ['en', '/en/cardiovascular-training-in-your-program/'],
  ['es', '/es/rutinas-ejercicio-aerobico/'],
  ['en', '/en/aerobic-exercise-routines/'],
  ['es', '/es/pesas-salud-cardiovascular/'],
  ['en', '/en/weights-and-cardiovascular-health/'],
  ['es', '/es/cardio-ayunas/'],
  ['en', '/en/fasted-cardio/'],
  ['es', '/es/metodos-continuos-ejercicio-aerobico/'],
  ['en', '/en/continuous-aerobic-methods/'],
  ['es', '/es/maquinas-ejercicio-aerobico/'],
  ['en', '/en/aerobic-machines/'],
  ['es', '/es/adaptaciones-cuerpo-ejercicio-aerobico/'],
  ['en', '/en/aerobic-adaptations/'],
  ['es', '/es/ejercicio-aerobico-perder-masa-muscular/'],
  ['en', '/en/aerobic-exercise-muscle-loss/'],
  ['es', '/es/demasiado-aerobico-puede-ser-malo-para-perder-grasa/'],
  ['en', '/en/too-much-cardio-fat-loss/'],
  ['es', '/es/calcular-frecuencia-cardiaca-maxima/'],
  ['en', '/en/max-heart-rate/'],
  ['es', '/es/ropa-y-calzado-para-el-ejercicio-cardiovascular/'],
  ['en', '/en/clothing-and-shoes-for-cardio/'],
  ['es', '/es/saltar-comba/'],
  ['en', '/en/jump-rope-training/'],
  ['es', '/es/flato-prevenirlo-eliminarlo/'],
  ['en', '/en/side-stitch-prevention/'],
  ['es', '/es/cinta-correr-vs-bicicleta-para-quemar-grasa/'],
  ['en', '/en/treadmill-vs-bike-fat-burning/'],
  ['es', '/es/test-de-cooper/'],
  ['en', '/en/cooper-test/'],
  ['es', '/es/consigue-correr-30-minutos-seguidos/'],
  ['en', '/en/run-30-minutes-nonstop/'],
  ['es', '/es/caminar-como-metodo-para-perder-grasa-y-estar-en-forma/'],
  ['en', '/en/walking-for-fat-loss/'],
  ['es', '/es/bicicleta-para-perder-grasa/'],
  ['en', '/en/cycling-for-fat-loss/'],
  ['es', '/es/spinning-mejores-consejos-por-nivel/'],
  ['en', '/en/spinning-tips-by-level/'],
  ['es', '/es/entrenamiento-alta-intensidad/'],
  ['en', '/en/high-intensity-training/'],
  ['es', '/es/series-gigantes/'],
  ['en', '/en/giant-sets/'],
  ['es', '/es/memoria-muscular-que-es-como-funciona/'],
  ['en', '/en/muscle-memory/'],
  ['es', '/es/mejores-ejercicios-en-maquina-de-musculacion/'],
  ['en', '/en/best-machine-exercises/'],
  ['es', '/es/entrenamiento-funcional/'],
  ['en', '/en/functional-training/'],
  ['es', '/es/calentamiento-y-estiramientos/'],
  ['en', '/en/gym-warm-up/'],
  ['es', '/es/como-aplicar-los-beneficios-del-yoga-al-culturismo/'],
  ['en', '/en/yoga-for-bodybuilding/'],
  ['es', '/es/superseries/'],
  ['en', '/en/supersets/'],
  ['es', '/es/principios-weider/'],
  ['en', '/en/weider-principles/'],
  ['es', '/es/repeticiones-forzadas/'],
  ['en', '/en/forced-reps/'],
  ['es', '/es/repeticiones-parciales/'],
  ['en', '/en/partial-reps/'],
  ['es', '/es/entrenamiento-superlento/'],
  ['en', '/en/super-slow-training/'],
  ['es', '/es/repeticiones-con-trampa/'],
  ['en', '/en/cheat-reps/'],
  ['es', '/es/series-descendentes/'],
  ['en', '/en/drop-sets/'],
  ['es', '/es/prefatiga/'],
  ['en', '/en/pre-fatigue/'],
  ['es', '/es/triseries/'],
  ['en', '/en/tri-sets/'],
  ['es', '/es/tecnica-descanso-pausa/'],
  ['en', '/en/rest-pause/'],
  ['es', '/es/series-alternativas/'],
  ['en', '/en/alternating-sets/'],
  ['es', '/es/repeticiones-negativas/'],
  ['en', '/en/negative-reps/'],
  ['es', '/es/ejercicios-de-alta-intensidad/'],
  ['en', '/en/high-intensity-exercises/'],
  ['es', '/es/principio-de-contraccion-maxima/'],
  ['en', '/en/peak-contraction-principle/'],
  ['es', '/es/cuando-ir-al-traumatologo-experiencia-personal/'],
  ['en', '/en/when-to-see-a-sports-doctor/'],
  ['es', '/es/como-mantener-y-mejorar-tu-forma-fisica-durante-el-verano/'],
  ['en', '/en/maintain-fitness-in-summer/'],
  ['es', '/es/ejercicios-de-gimnasio-mas-lesivos/'],
  ['en', '/en/most-injurious-gym-exercises/'],
  ['es', '/es/lesiones-comunes-en-el-gimnasio-prevencion/'],
  ['en', '/en/common-gym-injuries/'],
  ['es', '/es/la-postura-correcta-un-factor-importante-en-nuestro-deporte/'],
  ['en', '/en/correct-posture-for-training/'],
  ['es', '/es/dolor-cronico-y-fisioterapia-tratamientos-que-funcionan/'],
  ['en', '/en/chronic-pain-physiotherapy/'],
  ['es', '/es/agujetas-causas-y-como-hacer-que-desaparezcan/'],
  ['en', '/en/delayed-onset-muscle-soreness/'],
  ['es', '/es/sobreentrenamiento/'],
  ['en', '/en/overtraining/'],
  ['es', '/es/recuperacion-activa-entrenamiento/'],
  ['en', '/en/active-recovery/'],
  ['es', '/es/fatiga-del-sistema-nervioso-central-snc/'],
  ['en', '/en/central-nervous-system-fatigue/'],
  ['es', '/es/epicondilitis/'],
  ['en', '/en/tennis-elbow/'],
  ['es', '/es/sindrome-tunel-carpiano/'],
  ['en', '/en/carpal-tunnel-syndrome/'],
  ['es', '/es/tendinitis-tendon-aquiles/'],
  ['en', '/en/achilles-tendinopathy/'],
  ['es', '/es/fascitis-plantar-causas-y-tratamiento/'],
  ['en', '/en/plantar-fasciitis/'],
  ['es', '/es/entrenamiento-problemas-espalda/'],
  ['en', '/en/training-with-back-pain/'],
  ['es', '/es/tendinitis-rotuliana/'],
  ['en', '/en/patellar-tendinopathy/'],
  ['es', '/es/consejos-entrenar-deltoides-posterior/'],
  ['en', '/en/rear-delt-training/'],
  ['es', '/es/entrenamiento-trapecios/'],
  ['en', '/en/trapezius-training/'],
  ['es', '/es/press-militar-contra-press-tras-nuca/'],
  ['en', '/en/military-press-vs-behind-neck-press/'],
  ['es', '/es/anatomia-hombros/'],
  ['en', '/en/shoulder-anatomy/'],
  ['es', '/es/estiramiento-de-la-parte-posterior-de-los-hombros/'],
  ['en', '/en/shoulder-stretches/'],
  ['es', '/es/rutina-para-trabajar-tus-hombros-de-forma-completa/'],
  ['en', '/en/complete-shoulder-workout/'],
  ['es', '/es/los-trucos-de-arnold-para-desarrollar-sus-hombros/'],
  ['en', '/en/arnold-shoulder-training/'],
  ['es', '/es/entrenar-los-trapecios-con-los-hombros-o-con-la-espalda/'],
  ['en', '/en/trap-training-placement/'],
  ['es', '/es/remo-de-pie-agarre-amplitud/'],
  ['en', '/en/upright-row-grip-width/'],
  ['es', '/es/rutina-de-femorales/'],
  ['en', '/en/jay-cutler-hamstring-routine/'],
  ['es', '/es/franco-columbu-dieta-y-entrenamiento/'],
  ['en', '/en/franco-columbu-diet-and-training/'],
  ['es', '/es/ronnie-coleman-rutina-y-dieta-tributo/'],
  ['en', '/en/ronnie-coleman-routine-and-diet/'],
  ['es', '/es/mike-mentzer-heavy-duty-entrena-menos-y-crece-mas/'],
  ['en', '/en/mike-mentzer-heavy-duty/'],
  ['es', '/es/ganadores-mr-olympia/'],
  ['en', '/en/mr-olympia-winners/'],
  ['es', '/es/rutina-y-dieta-de-jeff-seid/'],
  ['en', '/en/jeff-seid-routine-and-diet/'],
  ['es', '/es/simeon-panda-rutina-de-entrenamiento-y-dieta/'],
  ['en', '/en/simeon-panda-routine-and-diet/'],
  ['es', '/es/andreia-brazier-dieta-y-rutina-de-entrenamiento/'],
  ['en', '/en/andreia-brazier-diet-and-routine/'],
  ['es', '/es/larry-scott/'],
  ['en', '/en/larry-scott/'],
  ['es', '/es/ejercicios-de-arnold-schwarzenegger/'],
  ['en', '/en/arnold-schwarzenegger-exercises/'],
  ['es', '/es/shawn-ray-preparando-la-competicion/'],
  ['en', '/en/shawn-ray-competition-prep/'],
  ['es', '/es/serie-dorian-yates/'],
  ['en', '/en/dorian-yates-series/'],
  ['es', '/es/sentadilla-con-caja-alturas/'],
  ['en', '/en/box-squat-heights/'],
  ['es', '/es/beneficios-hip-thrust/'],
  ['en', '/en/hip-thrust-benefits/'],
  ['es', '/es/entrenamiento-del-femoral-o-tendon-de-la-corva/'],
  ['en', '/en/hamstring-training-guide/'],
  ['es', '/es/anatomia-del-cuadriceps/'],
  ['en', '/en/quadriceps-anatomy/'],
  ['es', '/es/entrenamiento-del-cuadriceps-mitos/'],
  ['en', '/en/quadriceps-training-myths/'],
  ['es', '/es/mejores-ejercicios-cuadriceps/'],
  ['en', '/en/best-quadriceps-exercises/'],
  ['es', '/es/como-calentar-para-tu-entrenamiento-de-gluteos/'],
  ['en', '/en/glute-workout-warm-up/'],
  ['es', '/es/anatomia-femorales/'],
  ['en', '/en/hamstring-anatomy/'],
  ['es', '/es/prensa-posicion-pies/'],
  ['en', '/en/leg-press-foot-position/'],
  ['es', '/es/sentadilla-mirada-al-frente/'],
  ['en', '/en/squat-head-position/'],
  ['es', '/es/grandes-gemelos-elevaciones-de-pie-o-sentado/'],
  ['en', '/en/standing-vs-seated-calf-raises/'],
  ['es', '/es/sentadilla-prensa/'],
  ['en', '/en/squat-vs-leg-press/'],
  ['es', '/es/anatomia-gemelo-soleo/'],
  ['en', '/en/calf-anatomy/'],
  ['es', '/es/como-proteger-tus-rodillas-en-el-entrenamiento-de-cuadriceps/'],
  ['en', '/en/protect-knees-quad-training/'],
  ['es', '/es/anatomia-y-entrenamiento-del-tibial-anterior/'],
  ['en', '/en/tibialis-anterior/'],
  ['es', '/es/zancadas-estaticas-zancadas-caminando-cual-es-mas-efectiva/'],
  ['en', '/en/static-vs-walking-lunges/'],
  ['es', '/es/anatomia-de-la-cadera-gluteos/'],
  ['en', '/en/hip-anatomy/'],
  ['es', '/es/como-ganar-volumen-en-los-gemelos/'],
  ['en', '/en/calf-growth/'],
  ['es', '/es/press-de-banca-mas-efectivo-con-mancuernas-o-con-barra/'],
  ['en', '/en/dumbbell-vs-barbell-bench-press/'],
  ['es', '/es/anatomia-del-pecho/'],
  ['en', '/en/chest-anatomy/'],
  ['es', '/es/ejercicios-inclinados-para-pecho/'],
  ['en', '/en/incline-chest-exercises/'],
  ['es', '/es/consejos-ganar-musculo-pectoral/'],
  ['en', '/en/build-pectoral-muscle/'],
  ['es', '/es/maquinas-pesos-libres-al-entrenar-el-pecho/'],
  ['en', '/en/machines-vs-free-weights-chest/'],
  ['es', '/es/mancuernas-entrenando-pecho/'],
  ['en', '/en/dumbbells-for-chest/'],
  ['es', '/es/flexion-brazos-compartida/'],
  ['en', '/en/partner-biceps-curl/'],
  ['es', '/es/rutinas-biceps/'],
  ['en', '/en/biceps-routines/'],
  ['es', '/es/biceps-grandes/'],
  ['en', '/en/bigger-biceps/'],
  ['es', '/es/anatomia-biceps-antebrazo/'],
  ['en', '/en/biceps-forearm-anatomy/'],
  ['es', '/es/posicion-de-muneca-en-el-curl-de-biceps/'],
  ['en', '/en/wrist-position-biceps-curl/'],
  ['es', '/es/consigue-grandes-brazos/'],
  ['en', '/en/build-big-arms/'],
  ['es', '/es/aumentar-biceps/'],
  ['en', '/en/grow-biceps/'],
  ['es', '/es/rutinas-triceps/'],
  ['en', '/en/triceps-routines/'],
  ['es', '/es/cabeza-larga-del-triceps/'],
  ['en', '/en/triceps-long-head/'],
  ['es', '/es/anatomia-triceps/'],
  ['en', '/en/triceps-anatomy/'],
  ['es', '/es/entrenamiento-abdominal-por-dorian-yates/'],
  ['en', '/en/dorian-yates-abs/'],
  ['es', '/es/encogimientos-sobre-balon-ejercicio/'],
  ['en', '/en/swiss-ball-crunches/'],
  ['es', '/es/giros-en-disco/'],
  ['en', '/en/plate-twists/'],
  ['es', '/es/rutinas-ejercicios-abdominales/'],
  ['en', '/en/ab-workout-routines/'],
  ['es', '/es/abdominales-isometricos/'],
  ['en', '/en/isometric-abs/'],
  ['es', '/es/abdominales-ejercicios-colgado/'],
  ['en', '/en/hanging-ab-exercises/'],
  ['es', '/es/abdominales-cambiatufisico/'],
  ['en', '/en/four-day-ab-routine/'],
  ['es', '/es/ejercicios-de-abdominales/'],
  ['en', '/en/ab-exercises/'],
  ['es', '/es/perder-grasa-abdominal-con-abdominales/'],
  ['en', '/en/spot-reduction-myth/'],
  ['es', '/es/rutina-abdominales-para-culturismo/'],
  ['en', '/en/abs-hypertrophy-routine/'],
  ['es', '/es/rutina-abdominales-ab/'],
  ['en', '/en/ab-routine-a-b/'],
  ['es', '/es/encogimientos-banco-inclinado/'],
  ['en', '/en/decline-bench-crunches/'],
  ['es', '/es/encogimientos-maquina/'],
  ['en', '/en/machine-crunches/'],
  ['es', '/es/encogimientos-polea-2/'],
  ['en', '/en/kneeling-cable-crunches/'],
  ['es', '/es/rodar-con-barra/'],
  ['en', '/en/barbell-ab-rollout/'],
  ['es', '/es/encogimientos-abdominales-suelo/'],
  ['en', '/en/floor-crunches/'],
  ['es', '/es/encogimientos-en-polea-de-pie/'],
  ['en', '/en/standing-cable-crunches/'],
  ['es', '/es/bicicleta-oblicuos/'],
  ['en', '/en/bicycle-crunches/'],
  ['es', '/es/encogimientos-laterales-dedos-tobillos/'],
  ['en', '/en/finger-to-heel-crunches/'],
  ['es', '/es/encogimientos-oblicuos/'],
  ['en', '/en/side-crunch/'],
  ['es', '/es/encogimientos-oblicuos-banco-declinado/'],
  ['en', '/en/decline-oblique-crunches/'],
  ['es', '/es/encogimiento-lateral-mancuerna-de-pie/'],
  ['en', '/en/dumbbell-side-bend/'],
  ['es', '/es/elevaciones-piernas-oblicuos-tumbado/'],
  ['en', '/en/side-jackknife/'],
  ['es', '/es/inclinacion-lateral-polea/'],
  ['en', '/en/cable-side-bend/'],
  ['es', '/es/encogimientos-oblicuos-polea/'],
  ['en', '/en/kneeling-cable-oblique-crunch/'],
  ['es', '/es/cortar-troncos-en-polea/'],
  ['en', '/en/cable-woodchop/'],
  ['es', '/es/elevacion-lateral-de-piernas-colgado/'],
  ['en', '/en/hanging-side-leg-raises/'],
  ['es', '/es/press-pallof/'],
  ['en', '/en/pallof-press/'],
  ['es', '/es/plancha-con-peso/'],
  ['en', '/en/weighted-plank/'],
  ['es', '/es/encogimientos-invertidos-banco-inclinado/'],
  ['en', '/en/bench-reverse-crunches/'],
  ['es', '/es/pull-in-banco-plano/'],
  ['en', '/en/seated-knee-tucks/'],
  ['es', '/es/elevaciones-piernas-banco-plano/'],
  ['en', '/en/bench-leg-raises/'],
  ['es', '/es/elevaciones-piernas-colgado/'],
  ['en', '/en/hanging-leg-raises/'],
  ['es', '/es/elevaciones-piernas-paralelas/'],
  ['en', '/en/captains-chair-leg-raises/'],
  ['es', '/es/tijeras-de-piernas/'],
  ['en', '/en/scissor-kicks/'],
  ['es', '/es/encogimientos-invertidos/'],
  ['en', '/en/reverse-crunches/'],
  ['es', '/es/encogimientos-uve/'],
  ['en', '/en/v-crunches/'],
  ['es', '/es/plancha-lateral-tecnica-y-beneficios/'],
  ['en', '/en/side-plank/'],
  ['es', '/es/plancha-abdominal-ejercicio-de-core/'],
  ['en', '/en/front-plank/'],
  ['es', '/es/rutina-hombros-pesos-libres/'],
  ['en', '/en/free-weight-shoulder-routines/'],
  ['es', '/es/rutina-de-especializacion-de-hombros/'],
  ['en', '/en/shoulder-specialization-routine/'],
  ['es', '/es/rutinas-hombros/'],
  ['en', '/en/shoulder-routines/'],
  ['es', '/es/rutina-de-hombro-para-deltoides-frontales-retrasados/'],
  ['en', '/en/front-delts-shoulder-routine/'],
  ['es', '/es/face-pull/'],
  ['en', '/en/face-pull/'],
  ['es', '/es/rutina-de-especializacion-de-brazos-con-series-antagonistas/'],
  ['en', '/en/antagonist-arm-specialization/'],
  ['es', '/es/programa-entrenamiento-brazos-lee-haney/'],
  ['en', '/en/lee-haney-arm-program/'],
  ['es', '/es/rutina-de-antebrazos/'],
  ['en', '/en/forearm-routine/'],
  ['es', '/es/rutina-de-ejercicios-para-desarrollar-los-biceps/'],
  ['en', '/en/negative-biceps-routine/'],
  ['es', '/es/rutina-de-biceps-tecnica-estricta/'],
  ['en', '/en/strict-biceps-routine/'],
  ['es', '/es/biceps-culturistas/'],
  ['en', '/en/bodybuilder-biceps-training/'],
  ['es', '/es/rutina-desarrollar-brazos/'],
  ['en', '/en/arm-building-routine/'],
  ['es', '/es/rutinas-pecho/'],
  ['en', '/en/chest-routines/'],
  ['es', '/es/fondos-pecho-triceps/'],
  ['en', '/en/arnold-dips-chest-triceps/'],
  ['es', '/es/mejorar-fuerza-press-de-banca/'],
  ['en', '/en/bench-press-strength/'],
  ['es', '/es/rutinas-de-pecho-principiantes/'],
  ['en', '/en/beginner-chest-routines/'],
  ['es', '/es/rutina-de-pecho-alternativa-al-press-de-banca/'],
  ['en', '/en/chest-routine-without-bench-press/'],
  ['es', '/es/entrena-tu-pecho-alternando-ejercicios-compuestos-y-de-aislamiento/'],
  ['en', '/en/compound-isolation-chest/'],
  ['es', '/es/rutina-de-pecho-para-pectoral-superior-breve-pero-intensa/'],
  ['en', '/en/upper-chest-routine/'],
  ['es', '/es/rutina-de-especializacion-de-pecho/'],
  ['en', '/en/chest-specialization-routine/'],
  ['es', '/es/programa-de-pecho-con-sistema-de-piramide/'],
  ['en', '/en/pyramid-chest-program/'],
  ['es', '/es/rutina-de-piernas-con-dia-ligero-y-dia-pesado/'],
  ['en', '/en/light-heavy-leg-routine/'],
  ['es', '/es/rutina-de-especializacion-para-las-piernas/'],
  ['en', '/en/leg-specialization-routine/'],
  ['es', '/es/revienta-tus-piernas-en-15-minutos/'],
  ['en', '/en/fifteen-minute-leg-workout/'],
  ['es', '/es/rutina-de-gemelos-sin-maquinas/'],
  ['en', '/en/calf-routine-no-machines/'],
  ['es', '/es/rutinas-de-gemelos-para-pantorrillas-esteticas-tonificadas/'],
  ['en', '/en/calf-routines/'],
  ['es', '/es/rutina-volumen-pierna-completa/'],
  ['en', '/en/leg-routine-for-mass/'],
  ['es', '/es/rutina-de-piernas-de-doble-division/'],
  ['en', '/en/two-day-leg-split/'],
  ['es', '/es/rutinas-pierna/'],
  ['en', '/en/leg-routines/'],
  ['es', '/es/entrenamiento-de-gemelos-diferente/'],
  ['en', '/en/unconventional-calf-training/'],
  ['es', '/es/entrenar-femorales/'],
  ['en', '/en/eccentric-hamstring-training/'],
  ['es', '/es/rutinas-cuadriceps-objetivos/'],
  ['en', '/en/quad-routines-by-goal/'],
  ['es', '/es/rutina-de-piernas-con-sentadillas-de-la-vieja-escuela/'],
  ['en', '/en/old-school-squat-leg-routine/'],
  ['es', '/es/rutina-de-volumen-para-triceps-como-herraduras/'],
  ['en', '/en/triceps-mass-routine/'],
  ['es', '/es/rutina-de-pecho-de-dos-dias-a-la-semana-con-tecnica-descanso-pausa/'],
  ['en', '/en/rest-pause-chest-routine/'],
  ['es', '/es/rutina-para-sorprender-a-tus-triceps/'],
  ['en', '/en/triceps-shock-routine/'],
  ['es', '/es/rutinas-de-fuerza/'],
  ['en', '/en/strength-routines/'],
  ['es', '/es/metodo-bilbo-rutina-de-fuerza/'],
  ['en', '/en/bilbo-method/'],
  ['es', '/es/rutina-de-fuerza-jim-wendler/'],
  ['en', '/en/wendler-531/'],
  ['es', '/es/rutina-5x5-fuerza-stronglifts-y-madcow/'],
  ['en', '/en/stronglifts-madcow-5x5/'],
  ['es', '/es/programa-de-entrenamiento-para-fuerza-del-tren-superior/'],
  ['en', '/en/upper-body-strength-program/'],
  ['es', '/es/rutina-starting-strength-guia/'],
  ['en', '/en/starting-strength-guide/'],
  ['es', '/es/entrenamiento-powerlifting/'],
  ['en', '/en/powerlifting-training/'],
  ['es', '/es/fuerza-3x2-6-semanas/'],
  ['en', '/en/six-week-strength-ramp/'],
  ['es', '/es/rutina-fuerza-3x3-de-stephan-korte/'],
  ['en', '/en/korte-3x3/'],
  ['es', '/es/entrenamiento-aleman/'],
  ['en', '/en/german-volume-training/'],
  ['es', '/es/rutina-de-tiron-empujon/'],
  ['en', '/en/push-pull-routine/'],
  ['es', '/es/rutina-volumen-arnold-schwarzenegger/'],
  ['en', '/en/arnold-volume-routine/'],
  ['es', '/es/rutina-entrenamiento/'],
  ['en', '/en/five-month-training-plan/'],
  ['es', '/es/rutina-volumen-alta-intensidad/'],
  ['en', '/en/high-volume-four-day-routine/'],
  ['es', '/es/rutina-masa-muscular-triple-division/'],
  ['en', '/en/three-way-split/'],
  ['es', '/es/plan-de-entrenamiento-de-gimnasio-anual/'],
  ['en', '/en/annual-training-plan/'],
  ['es', '/es/rutinas-de-volumen/'],
  ['en', '/en/volume-routines/'],
  ['es', '/es/rutina-hipertrofia-total-tres-meses/'],
  ['en', '/en/twelve-week-hypertrophy-plan/'],
  ['es', '/es/sistema-anti-culturismo-abbh1/'],
  ['en', '/en/abbh1-program/'],
  ['es', '/es/rutina-con-superseries-musculos-antagonistas/'],
  ['en', '/en/antagonist-supersets-routine/'],
  ['es', '/es/rutina-con-multipower/'],
  ['en', '/en/smith-machine-routine/'],
  ['es', '/es/rutinas-pesas-casa/'],
  ['en', '/en/home-dumbbell-routines/'],
  ['es', '/es/series-infinitas-rutina-de-pesas-de-alta-intensidad/'],
  ['en', '/en/infinite-sets-routine/'],
  ['es', '/es/como-ganar-peso/'],
  ['en', '/en/how-to-gain-weight/'],
  ['es', '/es/tablas-de-entrenamiento-de-volumen-masa-muscular/'],
  ['en', '/en/volume-training-tables/'],
  ['es', '/es/rutina-volumen-muscular-intermedios/'],
  ['en', '/en/intermediate-volume-routine/'],
  ['es', '/es/rutina-y-dieta-gemelos-harrison/'],
  ['en', '/en/harrison-twins-routine/'],
  ['es', '/es/rutinas-heavy-duty/'],
  ['en', '/en/heavy-duty-routines/'],
  ['es', '/es/rutina-volumen-ectomorfos/'],
  ['en', '/en/ectomorph-volume-routine/'],
  ['es', '/es/rutina-ganar-masa-muscular/'],
  ['en', '/en/natural-muscle-building-routine/'],
  ['es', '/es/rutina-volumen-pecho-hombro-espalda/'],
  ['en', '/en/torso-volume-routine/'],
  ['es', '/es/rutina-volumen-alta-frecuencia/'],
  ['en', '/en/high-frequency-volume-routine/'],
  ['es', '/es/rutina-volumen-progresiva-cuatro-dias/'],
  ['en', '/en/progressive-four-day-routine/'],
  ['es', '/es/rutina-weider-principiantes-intermedios/'],
  ['en', '/en/weider-beginner-routine/'],
  ['es', '/es/volumen-muscular-estancamiento/'],
  ['en', '/en/muscle-plateau-routine/'],
  ['es', '/es/rutina-pesas-tras-inactividad/'],
  ['en', '/en/return-to-training-routine/'],
  ['es', '/es/entrenamiento-de-hipertrofia-hst/'],
  ['en', '/en/hst-training/'],
  ['es', '/es/programa-hormona-crecimiento/'],
  ['en', '/en/growth-hormone-program/'],
  ['es', '/es/rutina-definicion-altos-kilajes/'],
  ['en', '/en/heavy-load-cutting-routine/'],
  ['es', '/es/rutina-definicion-pesas-cardio/'],
  ['en', '/en/weights-and-cardio-cutting-routine/'],
  ['es', '/es/rutina-de-definicion-con-series-compuestas/'],
  ['en', '/en/compound-set-cutting-routine/'],
  ['es', '/es/como-orientar-tu-rutina-de-pesas-para-perder-grasa/'],
  ['en', '/en/weight-training-for-fat-loss/'],
  ['es', '/es/rutinas-de-definicion/'],
  ['en', '/en/cutting-routines/'],
  ['es', '/es/rutinas-torso-pierna/'],
  ['en', '/en/torso-legs-split/'],
  ['es', '/es/metodo-tabata/'],
  ['en', '/en/tabata-method/'],
  ['es', '/es/entrenamiento-perder-grasa/'],
  ['en', '/en/fat-loss-superset-workout/'],
  ['es', '/es/entrenamiento-ahorrar-tiempo/'],
  ['en', '/en/time-saving-workouts/'],
  ['es', '/es/rutina-de-choque-alta-frecuencia/'],
  ['en', '/en/high-frequency-shock-routine/'],
  ['es', '/es/entrenamiento-cien-repeticiones/'],
  ['en', '/en/hundred-rep-routine/'],
  ['es', '/es/rutina-definicion-avanzada-3-meses/'],
  ['en', '/en/advanced-cutting-plan/'],
  ['es', '/es/entrenamiento-espartano/'],
  ['en', '/en/spartan-workout/'],
  ['es', '/es/ponte-en-forma-en-28-dias/'],
  ['en', '/en/get-fit-in-28-days/'],
  ['es', '/es/rutina-definicion-ectomorfos/'],
  ['en', '/en/ectomorph-cutting-routine/'],
  ['es', '/es/rutina-quema-grasa-sin-hacer-aerobicos/'],
  ['en', '/en/fat-loss-without-cardio/'],
  ['es', '/es/rutinas-definicion-grupos-musculares/'],
  ['en', '/en/cutting-routines-by-muscle/'],
  ['es', '/es/rutina-quemar-grasa-vacaciones/'],
  ['en', '/en/vacation-fat-loss-routine/'],
  ['es', '/es/definicion-muscular-seis-dias/'],
  ['en', '/en/six-day-cutting-routine/'],
  ['es', '/es/rutina-de-series-descendentes/'],
  ['en', '/en/drop-set-routine/'],
  ['es', '/es/rutina-full-body-dias-pesados/'],
  ['en', '/en/heavy-day-full-body-routine/'],
  ['es', '/es/rutina-de-cuerpo-completo-para-recuperar-la-forma/'],
  ['en', '/en/three-day-full-body-return/'],
  ['es', '/es/rutina-masa-muscular-cuerpo-completo/'],
  ['en', '/en/full-body-mass-routine/'],
  ['es', '/es/rutina-sobreentrenamiento-controlado/'],
  ['en', '/en/controlled-overtraining-routine/'],
  ['es', '/es/rutinas-cuerpo-completo/'],
  ['en', '/en/full-body-routines/'],
  ['es', '/es/rutina-de-entrenamiento-para-tenis-padel/'],
  ['en', '/en/tennis-padel-training/'],
  ['es', '/es/rutina-futbol/'],
  ['en', '/en/football-strength-routine/'],
  ['es', '/es/entrenamiento-de-fuerza-para-boxeadores-alcanza-tu-maximo-potencial/'],
  ['en', '/en/boxing-strength-training/'],
  ['es', '/es/rutina-pesas-ciclismo/'],
  ['en', '/en/cycling-strength-training/'],
  ['es', '/es/rutina-pesas-corredores-atletismo/'],
  ['en', '/en/running-strength-training/'],
  ['es', '/es/rutina-dieta-natacion/'],
  ['en', '/en/swimming-strength-and-diet/'],
  ['es', '/es/rutinas-deportes/'],
  ['en', '/en/sport-routines/'],
  ['es', '/es/rutina-dieta-baloncesto/'],
  ['en', '/en/basketball-strength-and-diet/'],
  ['es', '/es/rutina-mantenimiento/'],
  ['en', '/en/maintenance-routine/'],
  ['es', '/es/rutinas-full-body/'],
  ['en', '/en/full-body-training-levels/'],
  ['es', '/es/rutina-de-entrenamiento-primer-mes-en-el-gimnasio/'],
  ['en', '/en/first-three-months-gym/'],
  ['es', '/es/rutinas-pesas-principiantes-pdf/'],
  ['en', '/en/beginner-routines-printable/'],
  ['es', '/es/rutina-principiantes-abab/'],
  ['en', '/en/beginner-abab-routine/'],
  ['es', '/es/rutinas-pesas-principiantes/'],
  ['en', '/en/beginner-weight-routines/'],
  ['es', '/es/programa-principiantes/'],
  ['en', '/en/beginner-volume-program/'],
  ['es', '/es/rutina-principiantes-cinco-semanas/'],
  ['en', '/en/five-week-beginner-routine/'],
  ['es', '/es/programa-de-ejercicio-intensivo-para-principiantes/'],
  ['en', '/en/intensive-beginner-program/'],
  ['es', '/es/jalones-barra-recta/'],
  ['en', '/en/cable-triceps-pushdown/'],
  ['es', '/es/patadas-triceps-polea/'],
  ['en', '/en/cable-triceps-kickback/'],
  ['es', '/es/patadas-con-mancuerna/'],
  ['en', '/en/dumbbell-triceps-kickback/'],
  ['es', '/es/press-banca-agarre-cerrado/'],
  ['en', '/en/close-grip-bench-press/'],
  ['es', '/es/extensiones-triceps-en-polea-baja/'],
  ['en', '/en/low-pulley-triceps-extension/'],
  ['es', '/es/fondos/'],
  ['en', '/en/triceps-dips/'],
  ['es', '/es/press-frances/'],
  ['en', '/en/lying-triceps-extension/'],
  ['es', '/es/extensiones-mancuerna-tumbado/'],
  ['en', '/en/lying-dumbbell-triceps-extension/'],
  ['es', '/es/jalones-polea-agarre-inverso/'],
  ['en', '/en/reverse-grip-triceps-pushdown/'],
  ['es', '/es/press-banca-agarre-cerrado-en-multipower/'],
  ['en', '/en/smith-machine-close-grip-bench/'],
  ['es', '/es/extensiones-mancuerna-sentado/'],
  ['en', '/en/overhead-dumbbell-triceps-extension/'],
  ['es', '/es/jalones-cuerda/'],
  ['en', '/en/rope-triceps-pushdown/'],
  ['es', '/es/extensiones-triceps-maquina/'],
  ['en', '/en/machine-triceps-extension/'],
  ['es', '/es/fondos-entre-bancos/'],
  ['en', '/en/bench-dips/'],
  ['es', '/es/fondos-maquina-triceps/'],
  ['en', '/en/assisted-dip-machine/'],
  ['es', '/es/extension-tumbado-con-barra-z-y-press-de-banca-con-agarre-cerrado/'],
  ['en', '/en/triceps-superset-extension-close-grip/'],
  ['es', '/es/flexiones-para-triceps-en-suelo/'],
  ['en', '/en/triceps-push-ups/'],
  ['es', '/es/ejercicios-pecho/'],
  ['en', '/en/chest-exercises/'],
  ['es', '/es/ejercicios-antebrazo/'],
  ['en', '/en/forearm-exercises/'],
  ['es', '/es/ejercicios-triceps/'],
  ['en', '/en/triceps-exercises/'],
  ['es', '/es/ejercicios-pierna/'],
  ['en', '/en/leg-exercises/'],
  ['es', '/es/ejercicios-biceps/'],
  ['en', '/en/biceps-exercises/'],
  ['es', '/es/ejercicios-trapecios/'],
  ['en', '/en/trap-exercises/'],
  ['es', '/es/manguito-rotadores-hombro/'],
  ['en', '/en/rotator-cuff-exercises/'],
  ['es', '/es/femoral-maquina-tumbado-2/'],
  ['en', '/en/lying-leg-curl/'],
  ['es', '/es/puentes-gluteo-2/'],
  ['en', '/en/glute-bridge/'],
  ['es', '/es/extension-de-cadera-gluteos/'],
  ['en', '/en/hip-extension-glutes/'],
  ['es', '/es/sentadilla-hack-inversa/'],
  ['en', '/en/reverse-hack-squat/'],
  ['es', '/es/extensiones-gluteos-polea-2/'],
  ['en', '/en/cable-glute-kickback/'],
  ['es', '/es/femoral-maquina-de-pie-2/'],
  ['en', '/en/standing-leg-curl/'],
  ['es', '/es/femoral-maquina-sentado-2/'],
  ['en', '/en/seated-leg-curl/'],
  ['es', '/es/abductores-maquina-2/'],
  ['en', '/en/hip-abduction-machine/'],
  ['es', '/es/peso-muerto-rumano-mancuernas/'],
  ['en', '/en/dumbbell-romanian-deadlift/'],
  ['es', '/es/flexion-femoral-acostado-con-mancuerna/'],
  ['en', '/en/dumbbell-lying-leg-curl/'],
  ['es', '/es/sentadillas-con-mancuerna-por-encima-de-la-cabeza/'],
  ['en', '/en/overhead-dumbbell-squat/'],
  ['es', '/es/peso-muerto-rumano/'],
  ['en', '/en/romanian-deadlift/'],
  ['es', '/es/fondos-pecho/'],
  ['en', '/en/chest-dips/'],
  ['es', '/es/press-banca-barra/'],
  ['en', '/en/barbell-bench-press/'],
  ['es', '/es/aperturas-inclinadas-polea/'],
  ['en', '/en/incline-cable-fly/'],
  ['es', '/es/press-inclinado-multipower/'],
  ['en', '/en/smith-machine-incline-press/'],
  ['es', '/es/press-inclinado-mancuernas/'],
  ['en', '/en/incline-dumbbell-press/'],
  ['es', '/es/press-inclinado-barra/'],
  ['en', '/en/incline-barbell-press/'],
  ['es', '/es/aperturas-mancuernas-banco-inclinado/'],
  ['en', '/en/incline-dumbbell-fly/'],
  ['es', '/es/press-declinado-mancuernas/'],
  ['en', '/en/decline-dumbbell-press/'],
  ['es', '/es/aperturas-mancuernas-banco-declinado/'],
  ['en', '/en/decline-dumbbell-fly/'],
  ['es', '/es/press-declinado-barra/'],
  ['en', '/en/decline-barbell-press/'],
  ['es', '/es/aperturas-planas-mancuernas/'],
  ['en', '/en/flat-dumbbell-fly/'],
  ['es', '/es/press-plano-mancuernas/'],
  ['en', '/en/flat-dumbbell-press/'],
  ['es', '/es/cruces-polea/'],
  ['en', '/en/high-cable-crossover/'],
  ['es', '/es/aperturas-peck-deck/'],
  ['en', '/en/pec-deck-fly/'],
  ['es', '/es/press-vertical-aparato/'],
  ['en', '/en/vertical-chest-press-machine/'],
  ['es', '/es/flexiones/'],
  ['en', '/en/push-ups/'],
  ['es', '/es/press-banca-multipower/'],
  ['en', '/en/smith-machine-bench-press/'],
  ['es', '/es/press-banca-cuello/'],
  ['en', '/en/guillotine-press/'],
  ['es', '/es/aperturas-pecho-maquina/'],
  ['en', '/en/machine-chest-fly/'],
  ['es', '/es/aperturas-polea-banco-plano/'],
  ['en', '/en/flat-bench-cable-fly/'],
  ['es', '/es/press-inclinado-maquina-discos/'],
  ['en', '/en/plate-loaded-incline-press/'],
  ['es', '/es/press-declinado-en-multipower/'],
  ['en', '/en/smith-machine-decline-press/'],
  ['es', '/es/press-de-pecho-en-maquina-horizontal/'],
  ['en', '/en/horizontal-chest-press-machine/'],
  ['es', '/es/cruces-en-polea-baja/'],
  ['en', '/en/low-cable-crossover/'],
  ['es', '/es/pullover-con-mancuerna-en-banco-inclinado/'],
  ['en', '/en/incline-bench-dumbbell-pullover/'],
  ['es', '/es/elevaciones-posteriores-con-mancuerna/'],
  ['en', '/en/dumbbell-rear-delt-raise/'],
  ['es', '/es/press-militar-barra-de-pie/'],
  ['en', '/en/standing-barbell-military-press/'],
  ['es', '/es/remo-al-menton/'],
  ['en', '/en/upright-row/'],
  ['es', '/es/aperturas-invertidas-contractora/'],
  ['en', '/en/reverse-pec-deck/'],
  ['es', '/es/elevacion-posterior-tumbado-una-mano/'],
  ['en', '/en/side-lying-one-arm-rear-delt-raise/'],
  ['es', '/es/elevacion-posterior-una-mano-polea/'],
  ['en', '/en/one-arm-cable-rear-delt-raise/'],
  ['es', '/es/pajaros-en-banco-inclinado/'],
  ['en', '/en/incline-bench-rear-delt-raise/'],
  ['es', '/es/pajaros-sentado-mancuernas/'],
  ['en', '/en/seated-dumbbell-rear-delt-raise/'],
  ['es', '/es/press-tras-nuca-multipower/'],
  ['en', '/en/smith-machine-behind-the-neck-press/'],
  ['es', '/es/elevaciones-laterales/'],
  ['en', '/en/standing-dumbbell-lateral-raise/'],
  ['es', '/es/elevaciones-una-mano-polea/'],
  ['en', '/en/one-arm-cable-lateral-raise/'],
  ['es', '/es/press-arnold-2/'],
  ['en', '/en/arnold-press/'],
  ['es', '/es/press-hombro-mancuernas-sentado/'],
  ['en', '/en/seated-dumbbell-shoulder-press/'],
  ['es', '/es/press-hombros-maquina/'],
  ['en', '/en/machine-shoulder-press/'],
  ['es', '/es/press-mancuernas-de-pie/'],
  ['en', '/en/standing-dumbbell-shoulder-press/'],
  ['es', '/es/press-hombros-polea/'],
  ['en', '/en/cable-shoulder-press/'],
  ['es', '/es/elevaciones-frontales-mancuerna-alterno/'],
  ['en', '/en/alternating-dumbbell-front-raise/'],
  ['es', '/es/elevaciones-frontales-disco/'],
  ['en', '/en/plate-front-raise/'],
  ['es', '/es/elevaciones-frontales-barra/'],
  ['en', '/en/barbell-front-raise/'],
  ['es', '/es/elevaciones-frontales-banco-inclinado/'],
  ['en', '/en/incline-bench-dumbbell-front-raise/'],
  ['es', '/es/press-hombros-multipower/'],
  ['en', '/en/smith-machine-shoulder-press/'],
  ['es', '/es/press-cubano/'],
  ['en', '/en/cuban-press/'],
  ['es', '/es/elevaciones-frontales-polea-una-mano/'],
  ['en', '/en/one-arm-cable-front-raise/'],
  ['es', '/es/elevacion-lateral-inclinada/'],
  ['en', '/en/leaning-cable-lateral-raise/'],
  ['es', '/es/pajaros-polea-de-pie/'],
  ['en', '/en/standing-cable-reverse-fly/'],
  ['es', '/es/elevaciones-laterales-maquina/'],
  ['en', '/en/machine-lateral-raise/'],
  ['es', '/es/press-tras-nuca-barra/'],
  ['en', '/en/behind-the-neck-barbell-press/'],
  ['es', '/es/elevaciones-frontales-con-barra-en-banco-inclinado/'],
  ['en', '/en/incline-bench-barbell-front-raise/'],
  ['es', '/es/ejercicios-hombro/'],
  ['en', '/en/shoulder-exercises/'],
  ['es', '/es/ejercicios-basicos/'],
  ['en', '/en/compound-exercises/'],
  ['es', '/es/masa-muscular-peso-muerto/'],
  ['en', '/en/deadlift-for-muscle/'],
  ['es', '/es/press-con-impulso-power-jerk/'],
  ['en', '/en/power-jerk/'],
  ['es', '/es/cargadas-en-dos-tiempos/'],
  ['en', '/en/clean-and-jerk/'],
  ['es', '/es/cargada-clean/'],
  ['en', '/en/clean/'],
  ['es', '/es/arrancada/'],
  ['en', '/en/snatch/'],
  ['es', '/es/power-cleans/'],
  ['en', '/en/power-clean/'],
  ['es', '/es/sentadillas-mancuerna-estilo-sumo/'],
  ['en', '/en/dumbbell-sumo-squat/'],
  ['es', '/es/sentadilla-barra/'],
  ['en', '/en/barbell-squat/'],
  ['es', '/es/aductores-polea/'],
  ['en', '/en/cable-hip-adduction/'],
  ['es', '/es/sentadilla-barra-piernas-abiertas/'],
  ['en', '/en/sumo-barbell-squat/'],
  ['es', '/es/sentadilla-frontal-barra/'],
  ['en', '/en/front-squat/'],
  ['es', '/es/sentadilla-hack-2/'],
  ['en', '/en/hack-squat/'],
  ['es', '/es/sentadilla-multipower/'],
  ['en', '/en/smith-machine-squat/'],
  ['es', '/es/zancadas-laterales-barra/'],
  ['en', '/en/barbell-lateral-lunge/'],
  ['es', '/es/zancadas-hacia-atras-mancuernas/'],
  ['en', '/en/dumbbell-reverse-lunge/'],
  ['es', '/es/zancadas-mancuernas/'],
  ['en', '/en/dumbbell-lunge/'],
  ['es', '/es/extensiones-cuadriceps-maquina/'],
  ['en', '/en/leg-extension/'],
  ['es', '/es/prensa-inclinada/'],
  ['en', '/en/incline-leg-press/'],
  ['es', '/es/prensa-horizontal/'],
  ['en', '/en/horizontal-leg-press/'],
  ['es', '/es/prensa-inclinada-a-una-pierna/'],
  ['en', '/en/single-leg-leg-press/'],
  ['es', '/es/sentadilla-sissy/'],
  ['en', '/en/sissy-squat/'],
  ['es', '/es/sentadilla-jefferson/'],
  ['en', '/en/jefferson-squat/'],
  ['es', '/es/prensa-vertical/'],
  ['en', '/en/vertical-leg-press/'],
  ['es', '/es/sentadilla-hack-con-barra/'],
  ['en', '/en/barbell-hack-squat/'],
  ['es', '/es/sentadilla-profunda/'],
  ['en', '/en/deep-squat/'],
  ['es', '/es/sentadilla-con-barra-por-encima-de-la-cabeza/'],
  ['en', '/en/overhead-barbell-squat/'],
  ['es', '/es/sentadilla-con-salto/'],
  ['en', '/en/jump-squat/'],
  ['es', '/es/sentadilla-con-el-peso-corporal/'],
  ['en', '/en/bodyweight-squat/'],
  ['es', '/es/aductores-en-maquina/'],
  ['en', '/en/hip-adduction-machine/'],
  ['es', '/es/hip-thrust-guia-completa-de-entrenamiento/'],
  ['en', '/en/barbell-hip-thrust/'],
  ['es', '/es/hip-thrust-en-maquina/'],
  ['en', '/en/hip-thrust-machine/'],
  ['es', '/es/sentadilla-bulgara/'],
  ['en', '/en/bulgarian-split-squat/'],
  ['es', '/es/sentadilla-zercher/'],
  ['en', '/en/zercher-squat/'],
  ['es', '/es/sentadilla-con-mancuernas/'],
  ['en', '/en/dumbbell-squat/'],
  ['es', '/es/gemelo-prensa/'],
  ['en', '/en/calf-press/'],
  ['es', '/es/elevacion-gemelo-una-pierna/'],
  ['en', '/en/single-leg-calf-raise/'],
  ['es', '/es/elevacion-gemelo-maquina-sentado/'],
  ['en', '/en/seated-calf-raise-machine/'],
  ['es', '/es/elevacion-gemelos-maquina-hack/'],
  ['en', '/en/hack-squat-calf-raise/'],
  ['es', '/es/elevacion-gemelos-barra/'],
  ['en', '/en/barbell-calf-raise/'],
  ['es', '/es/gemelo-maquina-depie/'],
  ['en', '/en/standing-calf-raise-machine/'],
  ['es', '/es/elevaciones-de-gemelo-burro/'],
  ['en', '/en/donkey-calf-raise/'],
  ['es', '/es/elevacion-de-gemelos-con-mancuernas-sentado/'],
  ['en', '/en/seated-dumbbell-calf-raise/'],
  ['es', '/es/curl-de-tibiales/'],
  ['en', '/en/tibialis-curl/'],
  ['es', '/es/curl-barra/'],
  ['en', '/en/barbell-curl/'],
  ['es', '/es/curl-barra-z/'],
  ['en', '/en/ez-bar-curl/'],
  ['es', '/es/curl-arana/'],
  ['en', '/en/spider-curl/'],
  ['es', '/es/curl-scott-barraz/'],
  ['en', '/en/preacher-curl-ez-bar/'],
  ['es', '/es/curl-cuerda-agarre-martillo/'],
  ['en', '/en/rope-hammer-curl/'],
  ['es', '/es/curl-polea-alta-tumbado-banco/'],
  ['en', '/en/high-cable-lying-curl/'],
  ['es', '/es/curl-maquina-predicador/'],
  ['en', '/en/preacher-curl-machine/'],
  ['es', '/es/curl-polea-de-pie/'],
  ['en', '/en/standing-cable-curl/'],
  ['es', '/es/curl-alterno-mancuerna/'],
  ['en', '/en/alternating-dumbbell-curl/'],
  ['es', '/es/curl-concentracion/'],
  ['en', '/en/concentration-curl/'],
  ['es', '/es/curl-mancuernas-banco-inclinado-a-dos-manos/'],
  ['en', '/en/incline-dumbbell-curl/'],
  ['es', '/es/curl-mancuernas-agarre-martillo/'],
  ['en', '/en/dumbbell-hammer-curl/'],
  ['es', '/es/curl-predicador-mancuernas-agarre-martillo/'],
  ['en', '/en/preacher-hammer-curl/'],
  ['es', '/es/curl-mancuernas-sentado-adosmanos/'],
  ['en', '/en/seated-dumbbell-curl/'],
  ['es', '/es/curl-predicador-mancuernas-a-dos-manos/'],
  ['en', '/en/two-arm-preacher-curl/'],
  ['es', '/es/curl-zottman-mancuernas-de-pie/'],
  ['en', '/en/zottman-curl/'],
  ['es', '/es/curl-invertido-barra/'],
  ['en', '/en/reverse-barbell-curl/'],
  ['es', '/es/curl-arrastre-barra/'],
  ['en', '/en/drag-curl/'],
  ['es', '/es/curl-con-barra-sentado/'],
  ['en', '/en/seated-barbell-curl/'],
  ['es', '/es/curl-concentrado-polea/'],
  ['en', '/en/cable-concentration-curl/'],
  ['es', '/es/curl-inclinado-polea/'],
  ['en', '/en/incline-cable-curl/'],
  ['es', '/es/curl-en-polea-alta/'],
  ['en', '/en/high-cable-curl/'],
  ['es', '/es/remo-menton-barra/'],
  ['en', '/en/close-grip-upright-row/'],
  ['es', '/es/encogimientos-mancuernas/'],
  ['en', '/en/dumbbell-shrug/'],
  ['es', '/es/encogimientos-barra/'],
  ['en', '/en/barbell-shrug/'],
  ['es', '/es/encogimientos-tras-nuca-barra/'],
  ['en', '/en/behind-the-back-barbell-shrug/'],
  ['es', '/es/encogimientos-trapecio-polea/'],
  ['en', '/en/cable-shrug/'],
  ['es', '/es/encogimientos-multipower/'],
  ['en', '/en/smith-machine-shrug/'],
  ['es', '/es/errores-al-tomar-suplementos/'],
  ['en', '/en/supplement-mistakes/'],
  ['es', '/es/carnitina/'],
  ['en', '/en/carnitine/'],
  ['es', '/es/bloquear-miostatina/'],
  ['en', '/en/myostatin-inhibition/'],
  ['es', '/es/comprar-proteinas/'],
  ['en', '/en/protein-powder-guide/'],
  ['es', '/es/hmb-protector-de-masa-muscular/'],
  ['en', '/en/hmb-supplement/'],
  ['es', '/es/suplementos-proteina/'],
  ['en', '/en/protein-supplements/'],
  ['es', '/es/suplementos-creatina/'],
  ['en', '/en/creatine-supplement/'],
  ['es', '/es/proteina-de-suero-elaboracion/'],
  ['en', '/en/whey-protein-production/'],
  ['es', '/es/pros-y-contras-de-las-proteinas/'],
  ['en', '/en/protein-pros-and-cons/'],
  ['es', '/es/mejor-proteina-nocturna/'],
  ['en', '/en/casein-protein/'],
  ['es', '/es/proteinas-de-liberacion-sostenida-mezclas-proteicas/'],
  ['en', '/en/sustained-release-protein/'],
  ['es', '/es/proteina-de-soja-contra-proteina-de-leche/'],
  ['en', '/en/soy-vs-milk-protein/'],
  ['es', '/es/suplementos-de-proteina-vegana/'],
  ['en', '/en/vegan-protein/'],
  ['es', '/es/creatina-la-verdad/'],
  ['en', '/en/creatine-evidence/'],
  ['es', '/es/creatina-calambres-musculares/'],
  ['en', '/en/creatine-and-cramps/'],
  ['es', '/es/creatina-cafeina/'],
  ['en', '/en/creatine-and-caffeine/'],
  ['es', '/es/alcohol-creatina/'],
  ['en', '/en/creatine-and-alcohol/'],
  ['es', '/es/creatina-rinon/'],
  ['en', '/en/creatine-and-kidneys/'],
  ['es', '/es/aceite-de-cbd-beneficios-para-el-deportista/'],
  ['en', '/en/cbd-oil-for-athletes/'],
  ['es', '/es/como-empezar-a-tomar-suplementos-deportivos/'],
  ['en', '/en/how-to-start-taking-supplements/'],
  ['es', '/es/como-mejorar-tus-fisico-con-estos-batidos/'],
  ['en', '/en/pre-and-post-workout-shakes/'],
  ['es', '/es/suplementos-dieteticos/'],
  ['en', '/en/best-supplements-for-the-gym/'],
  ['es', '/es/los-dos-mejores-suplementos-para-ganar-masa-muscular/'],
  ['en', '/en/best-supplements-for-muscle-growth/'],
  ['es', '/es/suplementos-glutamina/'],
  ['en', '/en/glutamine-supplement/'],
  ['es', '/es/tribulus-terrestris/'],
  ['en', '/en/tribulus-terrestris/'],
  ['es', '/es/aminoacidos-bcaas/'],
  ['en', '/en/bcaa-supplements/'],
  ['es', '/es/reemplazo-comidas/'],
  ['en', '/en/meal-replacement-shakes/'],
  ['es', '/es/glucosamina/'],
  ['en', '/en/glucosamine-for-joints/'],
  ['es', '/es/esteroides/'],
  ['en', '/en/steroids/'],
  ['es', '/es/bloqueadores-de-carbohidratos/'],
  ['en', '/en/carb-blockers/'],
  ['es', '/es/gaba-neotropico-para-la-calma-y-relajacion/'],
  ['en', '/en/gaba-supplement/'],
  ['es', '/es/vitargo/'],
  ['en', '/en/vitargo/'],
  ['es', '/es/ganadores-de-peso-mass-gainers/'],
  ['en', '/en/mass-gainers/'],
  ['es', '/es/cafeina-suplemento/'],
  ['en', '/en/caffeine-supplement/'],
  ['es', '/es/aminoacidos/'],
  ['en', '/en/amino-acids/'],
  ['es', '/es/almuerzos-saludables-altos-en-proteinas/'],
  ['en', '/en/high-protein-lunches/'],
  ['es', '/es/combinar-proteinas-carbohidratos/'],
  ['en', '/en/protein-and-carbs-together/'],
  ['es', '/es/cenar-verdura/'],
  ['en', '/en/vegetables-or-fruit-for-dinner/'],
  ['es', '/es/carbohidratos/'],
  ['en', '/en/carbohydrates/'],
  ['es', '/es/guia-definitiva-de-recomposicion-corporal/'],
  ['en', '/en/body-recomposition-guide/'],
  ['es', '/es/culturismo-la-cura-para-el-envejecimiento/'],
  ['en', '/en/bodybuilding-and-aging/'],
  ['es', '/es/suplementacion-deportiva-alcanzar-objetivos/'],
  ['en', '/en/sports-supplementation-guide/'],
  ['es', '/es/engordan-los-hidratos-en-las-cenas/'],
  ['en', '/en/carbs-at-night-and-fat-gain/'],
  ['es', '/es/sistema-inmune-con-vitaminas/'],
  ['en', '/en/immune-system-vitamins/'],
  ['es', '/es/quieres-perder-grasa-no-solo-perder-peso/'],
  ['en', '/en/lose-fat-not-weight/'],
  ['es', '/es/ayuno-intermitente/'],
  ['en', '/en/intermittent-fasting-and-weights/'],
  ['es', '/es/insulina-y-culturismo-aliada-ganar-masa-muscular/'],
  ['en', '/en/insulin-and-bodybuilding/'],
  ['es', '/es/vino-es-realmente-saludable/'],
  ['en', '/en/is-wine-healthy/'],
  ['es', '/es/efecto-rebote-perder-peso/'],
  ['en', '/en/weight-rebound-after-dieting/'],
  ['es', '/es/anabolismo-muscular/'],
  ['en', '/en/muscle-anabolism/'],
  ['es', '/es/utilizar-la-ventana-anabolica/'],
  ['en', '/en/anabolic-window/'],
  ['es', '/es/dieta-ideal-para-adelgazar-perder-peso/'],
  ['en', '/en/ideal-diet-for-weight-loss/'],
  ['es', '/es/deficit-calorico-clave-para-perder-peso/'],
  ['en', '/en/calorie-deficit-for-weight-loss/'],
  ['es', '/es/legumbres-beneficiosas-dieta/'],
  ['en', '/en/legumes-in-your-diet/'],
  ['es', '/es/calculo-calorias-masa-muscular/'],
  ['en', '/en/calories-for-muscle-gain/'],
  ['es', '/es/cocinar-pollo-jugoso/'],
  ['en', '/en/juicy-chicken/'],
  ['es', '/es/como-llevar-un-estilo-de-vida-fitness/'],
  ['en', '/en/fitness-lifestyle/'],
  ['es', '/es/nutricion-en-el-deporte-rendimiento-optimo/'],
  ['en', '/en/sports-nutrition-for-performance/'],
  ['es', '/es/dieta-antiinflamatoria-claves-y-beneficios/'],
  ['en', '/en/anti-inflammatory-diet/'],
  ['es', '/es/proteina-de-clara-de-huevo-aliada-para-mas-fuerza-y-menos-grasa/'],
  ['en', '/en/egg-white-protein/'],
  ['es', '/es/que-comer-para-ganar-masa-muscular/'],
  ['en', '/en/what-to-eat-to-build-muscle/'],
  ['es', '/es/agua-hidratacion-deporte/'],
  ['en', '/en/hydration-for-training/'],
  ['es', '/es/requieren-los-deportistas-mas-proteinas/'],
  ['en', '/en/do-athletes-need-more-protein/'],
  ['es', '/es/calculo-calorico-mantenimiento/'],
  ['en', '/en/maintenance-calories/'],
  ['es', '/es/elaborar-dieta/'],
  ['en', '/en/how-to-build-a-diet/'],
  ['es', '/es/carne-culturismo/'],
  ['en', '/en/meat-and-bodybuilding/'],
  ['es', '/es/construir-masa-muscular-limpia/'],
  ['en', '/en/lean-muscle-gain/'],
  ['es', '/es/toque-final-competir/'],
  ['en', '/en/pre-competition-week/'],
  ['es', '/es/nutricion-culturista-reglas-basicas/'],
  ['en', '/en/bodybuilding-nutrition-basics/'],
  ['es', '/es/comida-segun-hora-entrenar/'],
  ['en', '/en/meal-timing-around-training/'],
  ['es', '/es/comida-pre-entrenamiento/'],
  ['en', '/en/pre-workout-meal/'],
  ['es', '/es/comida-post-entrenamiento/'],
  ['en', '/en/post-workout-meal/'],
  ['es', '/es/como-ser-disciplinado-dieta/'],
  ['en', '/en/diet-discipline/'],
  ['es', '/es/comida-trampa/'],
  ['en', '/en/cheat-meals/'],
  ['es', '/es/guia-basica-de-nutricion-culturista/'],
  ['en', '/en/bodybuilding-nutrition-guide/'],
  ['es', '/es/ganar-musculo-vegetarianos/'],
  ['en', '/en/vegetarian-muscle-gain/'],
  ['es', '/es/remediar-intolerancia-lactosa/'],
  ['en', '/en/lactose-intolerance-and-training/'],
  ['es', '/es/cerezas-post-entrenamiento/'],
  ['en', '/en/cherries-after-training/'],
  ['es', '/es/verdura-masa-muscular/'],
  ['en', '/en/vegetables-for-muscle/'],
  ['es', '/es/errores-a-evitar-en-la-dieta/'],
  ['en', '/en/diet-mistakes-to-avoid/'],
  ['es', '/es/dieta-culturista-ocho-semanas/'],
  ['en', '/en/eight-week-bodybuilding-diet/'],
  ['es', '/es/vitaminas-minerales-para-el-gimnasio/'],
  ['en', '/en/vitamins-and-minerals-for-the-gym/'],
  ['es', '/es/como-limitar-el-sodio/'],
  ['en', '/en/how-to-limit-sodium/'],
  ['es', '/es/bebida-isotonica-casera/'],
  ['en', '/en/homemade-sports-drink/'],
  ['es', '/es/batidos-para-volumen-muscular/'],
  ['en', '/en/muscle-gain-shakes/'],
  ['es', '/es/comidas-perfectas-culturistas/'],
  ['en', '/en/bodybuilding-meals/'],
  ['es', '/es/nutricion-para-estar-en-forma/'],
  ['en', '/en/nutrition-to-get-in-shape/'],
  ['es', '/es/prepara-tu-cocina-para-una-dieta-anabolica/'],
  ['en', '/en/anabolic-diet-kitchen/'],
  ['es', '/es/sushi-alimento-saludable-alto-en-proteinas/'],
  ['en', '/en/sushi-and-protein/'],
  ['es', '/es/comer-carne-positivo-por-esteroides/'],
  ['en', '/en/clenbuterol-in-meat/'],
  ['es', '/es/dietas-muy-bajas-en-carbohidratos-culturismo/'],
  ['en', '/en/low-carb-diets-for-bodybuilding/'],
  ['es', '/es/mejores-embutidos-para-la-dieta/'],
  ['en', '/en/cold-cuts-on-a-diet/'],
  ['es', '/es/proteinas/'],
  ['en', '/en/protein-guide/'],
  ['es', '/es/caseina-suero-leche/'],
  ['en', '/en/casein-and-whey/'],
  ['es', '/es/consumo-excesivo-de-proteinas/'],
  ['en', '/en/too-much-protein/'],
  ['es', '/es/ciclado-carbohidratos/'],
  ['en', '/en/carb-cycling/'],
  ['es', '/es/exceso-de-carbohidratos-se-convierte-en-grasa/'],
  ['en', '/en/carbs-into-fat/'],
  ['es', '/es/carga-descarga-carbohidratos/'],
  ['en', '/en/carb-loading-and-depletion/'],
  ['es', '/es/mezcla-de-carbohidratos-post-entrenamiento/'],
  ['en', '/en/post-workout-carb-mix/'],
  ['es', '/es/enfermedades-exceso-grasa/'],
  ['en', '/en/diseases-from-excess-fat/'],
  ['es', '/es/grasa-y-testosterona/'],
  ['en', '/en/fat-and-testosterone/'],
  ['es', '/es/grasas-transaturadas/'],
  ['en', '/en/trans-fats/'],
  ['es', '/es/grasas/'],
  ['en', '/en/dietary-fats/'],
  ['es', '/es/lenteja-dieta/'],
  ['en', '/en/lentils-in-your-diet/'],
  ['es', '/es/guia-productos-light/'],
  ['en', '/en/light-products-guide/'],
  ['es', '/es/necesitas-desintoxicarte/'],
  ['en', '/en/do-you-need-a-detox/'],
  ['es', '/es/pizza-saludable/'],
  ['en', '/en/healthy-pizza/'],
  ['es', '/es/evitar-estrias/'],
  ['en', '/en/prevent-stretch-marks/'],
  ['es', '/es/mejores-diureticos-naturales/'],
  ['en', '/en/natural-diuretics/'],
  ['es', '/es/protegete-con-el-acido-fitico/'],
  ['en', '/en/phytic-acid/'],
  ['es', '/es/menu-saludable-con-carbohidratos-y-proteinas/'],
  ['en', '/en/healthy-menu-carbs-protein/'],
  ['es', '/es/dieta-vegetariana-para-adelgazar-sin-pasar-hambre/'],
  ['en', '/en/vegetarian-diet-for-weight-loss/'],
  ['es', '/es/comer-limpio/'],
  ['en', '/en/clean-eating/'],
  ['es', '/es/diferencias-entre-verduras-y-hortalizas/'],
  ['en', '/en/vegetables-vs-greens/'],
  ['es', '/es/deporte-cafe-de-especialidad/'],
  ['en', '/en/specialty-coffee-and-exercise/'],
  ['es', '/es/la-mejor-forma-de-controlar-lo-que-comes/'],
  ['en', '/en/how-to-track-what-you-eat/'],
  ['es', '/es/radicales-libres/'],
  ['en', '/en/free-radicals/'],
  ['es', '/es/evita-los-agentes-cancerigenos-de-la-carne/'],
  ['en', '/en/meat-carcinogens/'],
  ['es', '/es/tortas-de-arroz/'],
  ['en', '/en/rice-cakes/'],
  ['es', '/es/alimentos-transgenicos/'],
  ['en', '/en/gmo-foods/'],
  ['es', '/es/comer-deprisa-engorda/'],
  ['en', '/en/eating-fast-and-weight/'],
  ['es', '/es/alcohol-el-enemigo-a-evitar/'],
  ['en', '/en/alcohol-and-training/'],
  ['es', '/es/sexo-rendimiento-deportivo/'],
  ['en', '/en/sex-and-athletic-performance/'],
  ['es', '/es/dividir-comidas-dieta/'],
  ['en', '/en/how-to-split-meals/'],
  ['es', '/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/'],
  ['en', '/en/daily-energy-needs/'],
  ['es', '/es/fruta-cortada-propiedades/'],
  ['en', '/en/cut-fruit-nutrients/'],
  ['es', '/es/antioxidantes-sinteticos-veneno-alimentos/'],
  ['en', '/en/synthetic-antioxidants/'],
  ['es', '/es/alimentos-congelados-son-beneficiosos/'],
  ['en', '/en/frozen-foods/'],
  ['es', '/es/alimentos-con-vitamina-d/'],
  ['en', '/en/vitamin-d-foods/'],
  ['es', '/es/vitamina-b6-piridoxina/'],
  ['en', '/en/vitamin-b6/'],
  ['es', '/es/vitamina-b3-niacina/'],
  ['en', '/en/vitamin-b3/'],
  ['es', '/es/guia-basica-belleza-masculina/'],
  ['en', '/en/mens-grooming-basics/'],
  ['es', '/es/nunca-es-tarde-para-empezar-a-hacer-ejercicio/'],
  ['en', '/en/never-too-late-to-exercise/'],
  ['es', '/es/el-complejo-de-adonis-un-problema-de-nuestro-tiempo/'],
  ['en', '/en/adonis-complex/'],
  ['es', '/es/ginecomastia-lo-que-debes-saber/'],
  ['en', '/en/gynecomastia/'],
  ['es', '/es/mitos-dieta-saludable/'],
  ['en', '/en/healthy-diet-myths/'],
  ['es', '/es/la-piramide-alimentaria-falla/'],
  ['en', '/en/food-pyramid/'],
  ['es', '/es/guia-definitiva-sobre-el-consumo-de-pescado/'],
  ['en', '/en/fish-consumption-guide/'],
  ['es', '/es/marisco-minerales-proteinas/'],
  ['en', '/en/shellfish-nutrition/'],
  ['es', '/es/problema-raciones-de-comida/'],
  ['en', '/en/portion-sizes/'],
  ['es', '/es/como-identificar-y-evitar-una-dieta-milagro/'],
  ['en', '/en/fad-diets/'],
  ['es', '/es/sustituir-batidos-por-comida-natural/'],
  ['en', '/en/shakes-vs-whole-foods/'],
  ['es', '/es/frutos-secos/'],
  ['en', '/en/nuts-nutrition/'],
  ['es', '/es/combinaciones-de-alimentos-saludables-y-no-saludables/'],
  ['en', '/en/food-combinations/'],
  ['es', '/es/alubias-excelente-alimento-para-tus-musculos/'],
  ['en', '/en/beans-for-muscle/'],
  ['es', '/es/comer-carne-roja/'],
  ['en', '/en/red-meat/'],
  ['es', '/es/programa-de-entrenamiento-para-aumentar-testosterona/'],
  ['en', '/en/testosterone-training/'],
  ['es', '/es/dieta-de-hipertrofia-muscular/'],
  ['en', '/en/muscle-hypertrophy-diet/'],
  ['es', '/es/rutina-y-dieta-de-nick-olsen/'],
  ['en', '/en/nick-olsen-routine-diet/'],
  ['es', '/es/ganar-musculo-ectomorfos/'],
  ['en', '/en/ectomorph-muscle-gain/'],
  ['es', '/es/dietas-ganar-masa-muscular/'],
  ['en', '/en/diets-to-build-muscle/'],
  ['es', '/es/dieta-volumen-muscular-3000-calorias/'],
  ['en', '/en/3000-calorie-bulking-diet/'],
  ['es', '/es/dieta-volumen-phil-heath/'],
  ['en', '/en/phil-heath-diet/'],
  ['es', '/es/dieta-lee-haney/'],
  ['en', '/en/lee-haney-diet/'],
  ['es', '/es/dieta-muscular-dorian-yates/'],
  ['en', '/en/dorian-yates-diet/'],
  ['es', '/es/dieta-herculea/'],
  ['en', '/en/herculean-diet/'],
  ['es', '/es/dieta-hiperproteica-ganar-musculo/'],
  ['en', '/en/high-protein-diet-for-muscle/'],
  ['es', '/es/dieta-ganar-musculo-limpio/'],
  ['en', '/en/clean-bulk-diet/'],
  ['es', '/es/dieta-de-volumen-con-alimentos-para-maxima-energia/'],
  ['en', '/en/high-energy-bulking-foods/'],
  ['es', '/es/definicion-muscular/'],
  ['en', '/en/muscle-definition/'],
  ['es', '/es/dietas-definicion-muscular/'],
  ['en', '/en/cutting-diets/'],
  ['es', '/es/quemar-grasa/'],
  ['en', '/en/fat-burning/'],
  ['es', '/es/perder-peso/'],
  ['en', '/en/weight-loss-guide/'],
  ['es', '/es/dieta-dash-guia-completa/'],
  ['en', '/en/dash-diet/'],
  ['es', '/es/dieta-baja-en-grasas/'],
  ['en', '/en/low-fat-diet/'],
  ['es', '/es/ejemplos-de-dietas-de-definicion-muscular-para-culturistas/'],
  ['en', '/en/bodybuilder-cutting-diet/'],
  ['es', '/es/dieta-maxima-definicion-muscular/'],
  ['en', '/en/maximum-definition-diet/'],
  ['es', '/es/dieta-estacional/'],
  ['en', '/en/diet-by-goals/'],
  ['es', '/es/dietas-culturistas-segun-objetivos-volumen-definicion-y-mantenimiento/'],
  ['en', '/en/bodybuilding-diet-by-goal/'],
  ['es', '/es/dieta-definicion-culturista/'],
  ['en', '/en/contest-cutting-diet/'],
  ['es', '/es/dieta-disociada/'],
  ['en', '/en/food-combining-diet/'],
  ['es', '/es/dieta-sencilla-para-vida-fitness/'],
  ['en', '/en/simple-fitness-diet/'],
  ['es', '/es/definicion-muscular-dieta/'],
  ['en', '/en/definition-diet-without-counting/'],
  ['es', '/es/dieta-eliminar-exceso-grasa/'],
  ['en', '/en/fat-loss-diet/'],
  ['es', '/es/dieta-culturismo-profesional/'],
  ['en', '/en/pro-bodybuilding-diet/'],
  ['es', '/es/dieta-sana-sin-errores-controlando-el-indice-glucemico/'],
  ['en', '/en/glycemic-index-diet/'],
  ['es', '/es/guacamole-como-comerlo-sin-engordar/'],
  ['en', '/en/guacamole-calories/'],
  ['es', '/es/pan-de-wasa/'],
  ['en', '/en/crispbread/'],
  ['es', '/es/salvado-de-avena-perder-peso/'],
  ['en', '/en/oat-bran-for-weight-loss/'],
  ['es', '/es/boniato-carbohidrato-perfecto/'],
  ['en', '/en/sweet-potato/'],
  ['es', '/es/crema-de-cacahuete/'],
  ['en', '/en/peanut-butter/'],
  ['es', '/es/aguacate-en-dieta-fitness-por-que-se-ha-ganado-su-sitio/'],
  ['en', '/en/avocado-in-your-diet/'],
  ['es', '/es/sepia-excelente-fuente-de-proteinas-para-el-culturista/'],
  ['en', '/en/cuttlefish/'],
  ['es', '/es/avena/'],
  ['en', '/en/oats/'],
  ['es', '/es/pan-y-musculos/'],
  ['en', '/en/bread-and-muscle/'],
  ['es', '/es/huevos-un-poderoso-alimento-para-tu-dieta/'],
  ['en', '/en/eggs/'],
  ['es', '/es/sardina-dieta-fitness/'],
  ['en', '/en/sardines/'],
  ['es', '/es/sulforafano/'],
  ['en', '/en/sulforaphane/'],
  ['es', '/es/dieta-paleo-que-es-beneficios-reales/'],
  ['en', '/en/paleo-diet/'],
  ['es', '/es/tentempies-para-dieta-de-definicion-muscular/'],
  ['en', '/en/cutting-snacks/'],
  ['es', '/es/psicologia-de-la-definicion/'],
  ['en', '/en/diet-psychology/'],
  ['es', '/es/rutina-piernas-mujeres/'],
  ['en', '/en/women-leg-workout/'],
  ['es', '/es/rutina-gimnasio-para-mujer/'],
  ['en', '/en/women-gym-workout/'],
  ['es', '/es/entrenamiento-para-mujer-fitness/'],
  ['en', '/en/womens-fitness-training/'],
  ['es', '/es/entrenamiento-de-fuerza-y-ciclo-menstrual/'],
  ['en', '/en/strength-training-and-menstrual-cycle/'],
  ['es', '/es/rutinas-para-mujer/'],
  ['en', '/en/women-weight-routines/'],
  ['es', '/es/pesas-y-la-mujer/'],
  ['en', '/en/women-and-weights/'],
  ['es', '/es/dietas-para-mujer/'],
  ['en', '/en/womens-diet-guide/'],
  ['es', '/es/cuerpo-completo/'],
  ['en', '/en/full-body-womens-workout/'],
  ['es', '/es/como-redondear-tus-gluteos/'],
  ['en', '/en/round-glutes/'],
  ['es', '/es/ejercicios-gluteos-mujeres/'],
  ['en', '/en/glute-exercises-for-women/'],
  ['es', '/es/rutina-gluteos-duros-tonificados/'],
  ['en', '/en/glute-routine/'],
  ['es', '/es/entrenamiento-de-piernas-mujer/'],
  ['en', '/en/womens-leg-training/'],
  ['es', '/es/entrenamiento-pesas-circuito/'],
  ['en', '/en/circuit-training/'],
  ['es', '/es/rutina-de-media-hora/'],
  ['en', '/en/30-minute-workout/'],
  ['es', '/es/rutina-dividida/'],
  ['en', '/en/3-day-split-for-women/'],
  ['es', '/es/ejercicios-mujer/'],
  ['en', '/en/exercises-for-women/'],
  ['es', '/es/ejercicio-pechos-firmes/'],
  ['en', '/en/firm-breasts-exercise/'],
  ['es', '/es/retencion-de-liquidos-en-mujeres/'],
  ['en', '/en/water-retention/'],
  ['es', '/es/tipos-de-genetica-mujer/'],
  ['en', '/en/female-body-types/'],
  ['es', '/es/tacones-celulitis-y-otros-problemas/'],
  ['en', '/en/high-heels/'],
  ['es', '/es/fitness-mujeres-principiantes/'],
  ['en', '/en/beginner-women-fitness/'],
  ['es', '/es/chicas-fitness/'],
  ['en', '/en/womens-fitness-culture/'],
  ['es', '/es/eliminar-grasa-localizada-de-los-gluteos/'],
  ['en', '/en/glute-spot-reduction/'],
];

// Content routes, keyed by a stable id with the slug each locale publishes. The
// locales do not share slugs, so the alternates are resolved through this table
// instead of swapping the locale prefix.
const ROUTES = {
  home: { es: '/', en: '/' },
  privacy: { es: '/privacidad', en: '/privacidad' },
  terms: { es: '/terminos', en: '/terminos' },
  oneRm: { es: '/calculadora-1rm', en: '/one-rep-max-calculator' },
  bmi: { es: '/calculadora-imc', en: '/bmi-calculator' },
  calories: { es: '/calcular-calorias', en: '/calorie-calculator' },
  guides: { es: '/guias', en: '/guides' },
  backRoutines: { es: '/rutinas-espalda', en: '/back-routines' },
  backExercises: { es: '/ejercicios-espalda', en: '/back-exercises' },
  backAnatomy: { es: '/anatomia-de-la-espalda', en: '/back-anatomy' },
  pullUpWidth: {
    es: '/elige-las-dominadas-adecuadas-para-mejorar-tu-espalda',
    en: '/best-pull-ups-for-back-width',
  },
  dumbbellBack: {
    es: '/mejores-ejercicios-con-mancuernas-para-espalda',
    en: '/dumbbell-back-exercises',
  },
  backTips: {
    es: '/consejos-para-desarrollar-espalda',
    en: '/how-to-build-back-muscle',
  },
  lowerBack: { es: '/espalda-baja-fuerte', en: '/strong-lower-back' },
  latGrips: { es: '/agarres-jalones-dorsales', en: '/lat-pulldown-grips' },
  latWidth: { es: '/como-ampliar-tus-dorsales', en: '/how-to-widen-your-lats' },
  lowerLat: {
    es: '/mejores-jalones-para-trabajar-la-parte-inferior-del-dorsal',
    en: '/lower-lat-pulldowns',
  },
  pullUps: { es: '/dominadas', en: '/pull-ups' },
  widePullUps: { es: '/dominadas-agarre-ancho', en: '/wide-grip-pull-ups' },
  closePullUps: { es: '/dominadas-agarre-cerrado', en: '/close-grip-pull-ups' },
  barbellRow: { es: '/remo-barra', en: '/barbell-row' },
  oneArmRow: { es: '/remo-mancuerna-una-mano', en: '/one-arm-dumbbell-row' },
  tBarRow: { es: '/remo-barra-t', en: '/t-bar-row' },
  frontLatPulldowns: { es: '/jalones-frontales-2', en: '/front-lat-pulldowns' },
  closeGripPulldowns: { es: '/jalones-agarre-cerrado', en: '/close-grip-lat-pulldowns' },
  vGripPulldowns: { es: '/jalones-agarre-v', en: '/v-grip-lat-pulldowns' },
  behindNeckPulldowns: {
    es: '/jalones-tras-nuca',
    en: '/behind-the-neck-lat-pulldowns',
  },
  backExtensions: { es: '/hiperextensiones-espalda', en: '/back-extensions' },
  dumbbellPullover: { es: '/pullover-mancuerna', en: '/dumbbell-pullover' },
  barbellPullover: { es: '/pullover-barra', en: '/barbell-pullover' },
  backWidthRoutine: {
    es: '/rutina-espalda-amplitud-densidad',
    en: '/back-width-and-thickness-routine',
  },
  fifteenMinuteBack: {
    es: '/como-entrenar-la-espalda-en-quince-minutos',
    en: '/15-minute-back-workout',
  },
  biggerLatsRoutine: {
    es: '/rutina-de-espalda-para-dorsales-mas-grandes-y-musculados',
    en: '/back-routine-for-bigger-lats',
  },
  assistedPullUps: { es: '/dominadas-asistidas', en: '/assisted-pull-ups' },
  weightedPullUps: {
    es: '/dominadas-con-peso-multipower',
    en: '/weighted-pull-ups-machine',
  },
  behindNeckPullUps: {
    es: '/dominadas-tras-nuca',
    en: '/behind-the-neck-pull-ups',
  },
  oneArmPulldown: { es: '/jalon-dorsal-a-una-mano', en: '/one-arm-lat-pulldown' },
  machinePulldowns: { es: '/jalones-en-maquina', en: '/machine-lat-pulldowns' },
  straightArmPulldowns: {
    es: '/jalones-frontales-brazos-rectos',
    en: '/straight-arm-lat-pulldowns',
  },
  seatedCableRow: { es: '/remo-polea-sentado', en: '/seated-cable-row' },
  pendlayRow: { es: '/remo-pendley', en: '/pendlay-row' },
  reverseGripRow: {
    es: '/remo-barra-agarre-invertido',
    en: '/reverse-grip-barbell-row',
  },
  advancedPullUp: { es: '/dominadas-programa-avanzado', en: '/advanced-pull-up-program' },
  standingGoodMornings: { es: '/buenos-dias-barra-de-pie', en: '/standing-good-mornings' },
  seatedGoodMornings: { es: '/buenos-dias-barra-sentado', en: '/seated-good-mornings' },
  wideGoodMornings: {
    es: '/buenos-dias-con-barra-piernas-separadas',
    en: '/wide-stance-good-mornings',
  },
  stiffLegBarbell: {
    es: '/peso-muerto-piernas-rigidas-barra',
    en: '/stiff-leg-deadlift-barbell',
  },
  stiffLegDumbbells: {
    es: '/peso-muerto-piernas-rigidas-mancuernas',
    en: '/stiff-leg-deadlift-dumbbells',
  },
  sumoDeadlift: { es: '/peso-muerto-sumo', en: '/sumo-deadlift' },
  declinePullover: { es: '/pullover-en-banco-declinado', en: '/decline-bench-pullover' },
  oneArmCableRow: {
    es: '/remo-en-polea-a-una-mano-de-pie',
    en: '/one-arm-cable-row',
  },
  invertedRow: { es: '/remo-invertido', en: '/inverted-row' },
  machineRow: { es: '/remo-maquina', en: '/machine-row' },
  smithMachineRow: { es: '/remo-multipower', en: '/smith-machine-row' },
  backSupersetFinisher: {
    es: '/superserie-de-espalda-para-terminar-tu-rutina',
    en: '/back-superset-finisher',
  },
  workoutTemplate: { es: '/plantilla-entrenamiento', en: '/workout-template' },
  flexibilityTest: { es: '/prueba-flexibilidad', en: '/flexibility-test' },
  squatSafety: { es: '/sentadilla-sin-lesiones', en: '/squat-safety' },
  muscleBuildingMistakes: {
    es: '/lo-que-no-hay-que-hacer-para-ganar-musculo',
    en: '/muscle-building-mistakes',
  },
  trainingFrequency: {
    es: '/frecuencia-entrenar-cada-musculo',
    en: '/training-frequency',
  },
  bodybuildingMyths: {
    es: '/mentiras-del-culturismo-que-os-impediran-progresar',
    en: '/bodybuilding-myths',
  },
  buildMuscle: { es: '/ganar-masa-muscular', en: '/build-muscle' },
  crossTraining: { es: '/cross-training', en: '/cross-training' },
  onlinePersonalTrainer: {
    es: '/beneficios-de-contratar-un-entrenador-personal-online',
    en: '/online-personal-trainer-benefits',
  },
  homePersonalTraining: {
    es: '/entrenamiento-personalizado-en-casa-ventajas-reales',
    en: '/home-personal-training-benefits',
  },
  musclePump: { es: '/ejercicios-maxima-congestion-muscular', en: '/maximum-muscle-pump-exercises' },
  gymExercises: { es: '/ejercicios-gimnasio', en: '/gym-exercises' },
  muscleGrowth: { es: '/motivos-por-los-que-tus-musculos-no-crecen', en: '/why-muscles-dont-grow' },
  resistanceBands: {
    es: '/ejercicios-con-bandas-de-resistencia-tubulares',
    en: '/resistance-band-exercises',
  },
  trainingConsistency: {
    es: '/como-ser-constante-en-el-entrenamiento',
    en: '/how-to-stay-consistent-working-out',
  },
  progressiveOverload: {
    es: '/principio-adaptacion-sobrecarga-progresiva',
    en: '/progressive-overload-principle',
  },
  workoutSplit: { es: '/distribucion-rutina-entrenamiento', en: '/workout-split-guide' },
  beginnerGuide: { es: '/guia-musculacion-principiantes', en: '/beginner-gym-guide' },
  backPainExercises: { es: '/ejercicios-dolor-de-espalda', en: '/back-pain-exercises' },
  stretching: { es: '/estiramientos', en: '/stretching' },
  gymStretchingCircuit: {
    es: '/circuito-de-estiramientos-para-musculacion',
    en: '/gym-stretching-circuit',
  },
  muscleFailure: { es: '/fallo-muscular', en: '/muscle-failure-training' },
  trainingPeriodization: {
    es: '/periodizacion-entrenamiento',
    en: '/training-periodization',
  },
  exerciseImmuneSystem: {
    es: '/potencia-tu-sistema-inmunologico-con-el-entrenamiento',
    en: '/exercise-and-immune-system',
  },
  deloadWeek: { es: '/semana-de-descarga', en: '/deload-week' },
  sleepForMuscleGrowth: {
    es: '/cuanto-dormir-para-progresar-en-el-gimnasio',
    en: '/sleep-for-muscle-growth',
  },
  trainingPlanning: { es: '/planificacion-del-entrenamiento', en: '/training-planning' },
  muscleRecovery: { es: '/regeneracion-muscular', en: '/muscle-recovery' },
  firstDayAtTheGym: {
    es: '/tu-primer-dia-en-el-gimnasio-como-superarlo-y-querer-volver',
    en: '/first-day-at-the-gym',
  },
  pronatedVsSupinatedGrip: {
    es: '/agarres-prono-y-supino-diferencias-y-principales-beneficios',
    en: '/pronated-vs-supinated-grip',
  },
  musclePlateau: { es: '/estancamiento-muscular', en: '/muscle-plateau' },
  homeGymEquipment: {
    es: '/mejor-equipamiento-para-entrenar-en-casa',
    en: '/best-home-gym-equipment',
  },
  weightliftingBelt: { es: '/cinturon-entrenamiento', en: '/weightlifting-belt' },
  charlesPoliquinTraining: {
    es: '/entrenamiento-charles-poliquin',
    en: '/charles-poliquin-training',
  },
  gripTypes: { es: '/tipos-agarre', en: '/grip-types' },
  bodybuildingLifestyle: {
    es: '/culturismo-mas-que-musculo',
    en: '/bodybuilding-lifestyle',
  },
  anaerobicPowerTest: {
    es: '/prueba-potencia-anaerobia',
    en: '/anaerobic-power-test',
  },
  optimalRepRange: { es: '/repeticiones-entrenamiento', en: '/optimal-rep-range' },
  howMuchWeight: {
    es: '/cuanto-peso-cargar-en-el-gimnasio',
    en: '/how-much-weight-to-lift',
  },
  gymEquipmentGuide: {
    es: '/instrumentos-del-gimnasio',
    en: '/gym-equipment-guide',
  },
  restBetweenSets: { es: '/tiempo-de-descanso-entre-series', en: '/rest-between-sets' },
  cableExerciseBenefits: {
    es: '/ejercicios-en-polea-ventajas',
    en: '/cable-exercise-benefits',
  },
  compoundVsIsolation: {
    es: '/ejercicios-multiarticulares-y-ejercicios-de-aislamiento',
    en: '/compound-vs-isolation-exercises',
  },
  bodyAdaptation: {
    es: '/como-se-adapta-el-cuerpo-al-entrenamiento-con-pesas',
    en: '/how-the-body-adapts-to-weight-training',
  },
  gripStrengthTraining: {
    es: '/entrenamiento-del-agarre',
    en: '/grip-strength-training',
  },
  deadliftGrip: { es: '/peso-muerto-mejor-agarre', en: '/deadlift-grip' },
  oldSchoolGym: { es: '/gimnasio-de-la-vieja-escuela', en: '/old-school-gym-training' },
  pyramidTraining: { es: '/entrenamiento-piramidal', en: '/pyramid-training' },
  trainingVolume: { es: '/volumen-de-entrenamiento', en: '/training-volume' },
  musclePumpGuide: { es: '/congestion-muscular', en: '/muscle-pump' },
  routineWeakPoints: {
    es: '/elaboracion-de-rutinas-puntos-debiles',
    en: '/routine-weak-points',
  },
  liftMoreWeight: { es: '/levantar-aumentar-peso', en: '/lift-more-weight-5-percent' },
  backToTheGym: {
    es: '/escoger-actividad-en-tu-vuelta-al-gimnasio',
    en: '/back-to-the-gym-choosing-activity',
  },
  stabilityBall: { es: '/ejercicios-sobre-balon', en: '/stability-ball-exercises' },
  unbalancedTraining: {
    es: '/los-peligros-de-entrenar-como-un-preplaya',
    en: '/unbalanced-training-dangers',
  },
  repTempo: { es: '/tiempos-entrenamiento', en: '/rep-tempo' },
  eightReps: { es: '/8-repeticiones-entrenando', en: '/eight-reps-debate' },
  gymChoice: { es: '/elegir-gimnasio', en: '/choosing-a-gym' },
  bulgarianMethod: { es: '/metodo-bulgaro', en: '/bulgarian-method' },
  oneRepMax: { es: '/repeticion-maxima', en: '/calculate-one-rep-max' },
  somatotypes: {
    es: '/tipos-somaticos-endomorfos-ectomorfos-y-mesomorfos',
    en: '/somatotypes',
  },
  muscleFiberTypes: { es: '/tipos-de-fibras-musculares', en: '/muscle-fiber-types' },
  pushUpChallenge: { es: '/desafio-100-flexiones', en: '/100-push-up-challenge' },
  trainingMistakes: { es: '/errores-entrenamiento', en: '/common-training-mistakes' },
  fitnessTests: { es: '/tests-evaluar-estado-fisico', en: '/fitness-tests' },
  oxygenationTraining: {
    es: '/entrenamiento-oxigenacion',
    en: '/muscle-oxygenation-training',
  },
  ballisticTraining: { es: '/entrenamiento-balistico', en: '/ballistic-training' },
  trainingFrequencyMyth: {
    es: '/mitos-estupidos-debes-entrenar-cada-musculo-solo-una-vez-por-semana',
    en: '/training-frequency-myth',
  },
  heavyDays: { es: '/dias-entrenamiento-pesado', en: '/heavy-training-days' },
  splitRoutineTips: { es: '/consejos-para-crear-tu-rutina-dividida', en: '/split-routine-tips' },
  fiberRecruitment: {
    es: '/fibras-musculares-ejercicios',
    en: '/exercises-that-recruit-muscle-fibers',
  },
  oneRepMaxVolume: {
    es: '/repeticion-maxima-rutinas-volumen',
    en: '/one-rep-max-volume-training',
  },
  exerciseTechnique: { es: '/tecnica-ejecucion-ejercicios', en: '/exercise-technique' },
  muscleContractions: {
    es: '/contracciones-musculares-excentrica-concentrica-isometricas',
    en: '/muscle-contractions',
  },
  naturalMuscleGrowth: { es: '/grandes-musculos-de-forma-natural', en: '/natural-muscle-growth' },
  trainingMusic: {
    es: '/entrena-con-musica-para-ser-mas-fuerte-en-el-gimnasio',
    en: '/training-with-music',
  },
  gymEtiquette: {
    es: '/normas-para-hacer-del-gimnasio-un-lugar-mejor-y-sentirte-agusto',
    en: '/gym-etiquette',
  },
  trainingHotWeather: {
    es: '/como-entrenar-con-altas-temperaturas',
    en: '/training-in-hot-weather',
  },
  smithMachineStickingPoints: {
    es: '/multipower-para-superar-puntos-de-estancamiento',
    en: '/smith-machine-sticking-points',
  },
  rangeOfMotion: { es: '/rango-completo-de-movimiento-rom', en: '/range-of-motion-training' },
  muscleSoreness: { es: '/dolor-crecimiento-muscular', en: '/muscle-soreness-and-growth' },
  breathingWhileLifting: {
    es: '/como-respirar-mientras-entrenamos',
    en: '/breathing-while-lifting',
  },
  loseFatGainMuscle: { es: '/menos-grasa-mas-musculo', en: '/lose-fat-gain-muscle' },
  trainingPartner: { es: '/entrenamiento-con-companero', en: '/training-partner-benefits' },
  hiitGuide: { es: '/guia-de-entrenamiento-hitt', en: '/hiit-training-guide' },
  swimmingRoutine: { es: '/rutina-entrenamiento-natacion', en: '/swimming-workout-routine' },
  runningPopularRaces: {
    es: '/como-disfrutar-del-running-y-conseguir-acabar-cualquier-carrera-popular',
    en: '/enjoy-running-popular-races',
  },
  lowImpactCardio: { es: '/cardio-de-bajo-impacto-para-quemar-grasa', en: '/low-impact-cardio' },
  swimmingAndWeights: {
    es: '/como-combinar-natacion-y-pesas-sin-perder-musculo',
    en: '/swimming-and-weights',
  },
  cardioWeightsWomen: {
    es: '/como-combinar-cardio-y-pesas-para-mujeres',
    en: '/cardio-and-weights-for-women',
  },
  lissCardio: {
    es: '/cardio-liss-baja-intensidad-larga-duracion',
    en: '/liss-cardio-guide',
  },
  electricBikes: { es: '/bicicletas-electricas-para-perder-peso', en: '/electric-bikes-weight-loss' },
  kayakPaddleSurf: { es: '/kayak-paddle-surf-beneficios', en: '/kayak-paddleboarding-benefits' },
  ellipticalVsStationary: {
    es: '/bicicleta-eliptica-vs-bicicleta-estatica-cual-es-mejor',
    en: '/elliptical-vs-stationary-bike',
  },
  bikeVsTreadmill: {
    es: '/bicicleta-estatica-vs-cinta-de-correr',
    en: '/stationary-bike-vs-treadmill',
  },
  airBike: {
    es: '/beneficios-de-la-bicicleta-de-aire-y-como-entrenar-con-ella',
    en: '/air-bike-benefits',
  },
  aerobicExercise: { es: '/ejercicio-aerobico', en: '/aerobic-exercise' },
  cardioInProgram: {
    es: '/entrenamiento-cardiovascular-en-tu-programa-de-fitness',
    en: '/cardiovascular-training-in-your-program',
  },
  aerobicRoutines: { es: '/rutinas-ejercicio-aerobico', en: '/aerobic-exercise-routines' },
  weightsCardioHealth: {
    es: '/pesas-salud-cardiovascular',
    en: '/weights-and-cardiovascular-health',
  },
  fastedCardio: { es: '/cardio-ayunas', en: '/fasted-cardio' },
  continuousAerobic: {
    es: '/metodos-continuos-ejercicio-aerobico',
    en: '/continuous-aerobic-methods',
  },
  aerobicMachines: { es: '/maquinas-ejercicio-aerobico', en: '/aerobic-machines' },
  aerobicAdaptations: {
    es: '/adaptaciones-cuerpo-ejercicio-aerobico',
    en: '/aerobic-adaptations',
  },
  aerobicMuscleLoss: {
    es: '/ejercicio-aerobico-perder-masa-muscular',
    en: '/aerobic-exercise-muscle-loss',
  },
  tooMuchCardio: {
    es: '/demasiado-aerobico-puede-ser-malo-para-perder-grasa',
    en: '/too-much-cardio-fat-loss',
  },
  maxHeartRate: { es: '/calcular-frecuencia-cardiaca-maxima', en: '/max-heart-rate' },
  cardioClothing: {
    es: '/ropa-y-calzado-para-el-ejercicio-cardiovascular',
    en: '/clothing-and-shoes-for-cardio',
  },
  jumpRope: { es: '/saltar-comba', en: '/jump-rope-training' },
  sideStitch: { es: '/flato-prevenirlo-eliminarlo', en: '/side-stitch-prevention' },
  treadmillVsBike: {
    es: '/cinta-correr-vs-bicicleta-para-quemar-grasa',
    en: '/treadmill-vs-bike-fat-burning',
  },
  cooperTest: { es: '/test-de-cooper', en: '/cooper-test' },
  run30Minutes: { es: '/consigue-correr-30-minutos-seguidos', en: '/run-30-minutes-nonstop' },
  walkingFatLoss: {
    es: '/caminar-como-metodo-para-perder-grasa-y-estar-en-forma',
    en: '/walking-for-fat-loss',
  },
  cyclingFatLoss: { es: '/bicicleta-para-perder-grasa', en: '/cycling-for-fat-loss' },
  spinningTips: { es: '/spinning-mejores-consejos-por-nivel', en: '/spinning-tips-by-level' },
  highIntensityTraining: {
    es: '/entrenamiento-alta-intensidad',
    en: '/high-intensity-training',
  },
  giantSets: { es: '/series-gigantes', en: '/giant-sets' },
  muscleMemory: { es: '/memoria-muscular-que-es-como-funciona', en: '/muscle-memory' },
  machineExercises: {
    es: '/mejores-ejercicios-en-maquina-de-musculacion',
    en: '/best-machine-exercises',
  },
  functionalTraining: { es: '/entrenamiento-funcional', en: '/functional-training' },
  gymWarmUp: { es: '/calentamiento-y-estiramientos', en: '/gym-warm-up' },
  yogaBodybuilding: {
    es: '/como-aplicar-los-beneficios-del-yoga-al-culturismo',
    en: '/yoga-for-bodybuilding',
  },
  supersets: { es: '/superseries', en: '/supersets' },
  weiderPrinciples: { es: '/principios-weider', en: '/weider-principles' },
  forcedReps: { es: '/repeticiones-forzadas', en: '/forced-reps' },
  partialReps: { es: '/repeticiones-parciales', en: '/partial-reps' },
  superSlowTraining: { es: '/entrenamiento-superlento', en: '/super-slow-training' },
  cheatReps: { es: '/repeticiones-con-trampa', en: '/cheat-reps' },
  dropSets: { es: '/series-descendentes', en: '/drop-sets' },
  preFatigue: { es: '/prefatiga', en: '/pre-fatigue' },
  triSets: { es: '/triseries', en: '/tri-sets' },
  restPause: { es: '/tecnica-descanso-pausa', en: '/rest-pause' },
  alternatingSets: { es: '/series-alternativas', en: '/alternating-sets' },
  negativeReps: { es: '/repeticiones-negativas', en: '/negative-reps' },
  highIntensityExercises: {
    es: '/ejercicios-de-alta-intensidad',
    en: '/high-intensity-exercises',
  },
  peakContraction: {
    es: '/principio-de-contraccion-maxima',
    en: '/peak-contraction-principle',
  },
  whenToSeeSportsDoctor: {
    es: '/cuando-ir-al-traumatologo-experiencia-personal',
    en: '/when-to-see-a-sports-doctor',
  },
  maintainFitnessSummer: {
    es: '/como-mantener-y-mejorar-tu-forma-fisica-durante-el-verano',
    en: '/maintain-fitness-in-summer',
  },
  injuriousGymExercises: {
    es: '/ejercicios-de-gimnasio-mas-lesivos',
    en: '/most-injurious-gym-exercises',
  },
  commonGymInjuries: {
    es: '/lesiones-comunes-en-el-gimnasio-prevencion',
    en: '/common-gym-injuries',
  },
  correctPosture: {
    es: '/la-postura-correcta-un-factor-importante-en-nuestro-deporte',
    en: '/correct-posture-for-training',
  },
  chronicPainPhysiotherapy: {
    es: '/dolor-cronico-y-fisioterapia-tratamientos-que-funcionan',
    en: '/chronic-pain-physiotherapy',
  },
  delayedOnsetSoreness: {
    es: '/agujetas-causas-y-como-hacer-que-desaparezcan',
    en: '/delayed-onset-muscle-soreness',
  },
  overtraining: { es: '/sobreentrenamiento', en: '/overtraining' },
  activeRecovery: {
    es: '/recuperacion-activa-entrenamiento',
    en: '/active-recovery',
  },
  cnsFatigue: {
    es: '/fatiga-del-sistema-nervioso-central-snc',
    en: '/central-nervous-system-fatigue',
  },
  tennisElbow: { es: '/epicondilitis', en: '/tennis-elbow' },
  carpalTunnel: {
    es: '/sindrome-tunel-carpiano',
    en: '/carpal-tunnel-syndrome',
  },
  achillesTendinopathy: {
    es: '/tendinitis-tendon-aquiles',
    en: '/achilles-tendinopathy',
  },
  plantarFasciitis: {
    es: '/fascitis-plantar-causas-y-tratamiento',
    en: '/plantar-fasciitis',
  },
  backPainTraining: {
    es: '/entrenamiento-problemas-espalda',
    en: '/training-with-back-pain',
  },
  patellarTendinopathy: {
    es: '/tendinitis-rotuliana',
    en: '/patellar-tendinopathy',
  },
  rearDeltTraining: {
    es: '/consejos-entrenar-deltoides-posterior',
    en: '/rear-delt-training',
  },
  trapeziusTraining: {
    es: '/entrenamiento-trapecios',
    en: '/trapezius-training',
  },
  pressBehindNeck: {
    es: '/press-militar-contra-press-tras-nuca',
    en: '/military-press-vs-behind-neck-press',
  },
  shoulderAnatomy: { es: '/anatomia-hombros', en: '/shoulder-anatomy' },
  shoulderStretches: {
    es: '/estiramiento-de-la-parte-posterior-de-los-hombros',
    en: '/shoulder-stretches',
  },
  completeShoulderWorkout: {
    es: '/rutina-para-trabajar-tus-hombros-de-forma-completa',
    en: '/complete-shoulder-workout',
  },
  arnoldShoulders: {
    es: '/los-trucos-de-arnold-para-desarrollar-sus-hombros',
    en: '/arnold-shoulder-training',
  },
  trapPlacement: {
    es: '/entrenar-los-trapecios-con-los-hombros-o-con-la-espalda',
    en: '/trap-training-placement',
  },
  uprightRowGrip: {
    es: '/remo-de-pie-agarre-amplitud',
    en: '/upright-row-grip-width',
  },
  cutlerHamstrings: {
    es: '/rutina-de-femorales',
    en: '/jay-cutler-hamstring-routine',
  },
  francoColumbu: {
    es: '/franco-columbu-dieta-y-entrenamiento',
    en: '/franco-columbu-diet-and-training',
  },
  ronnieColeman: {
    es: '/ronnie-coleman-rutina-y-dieta-tributo',
    en: '/ronnie-coleman-routine-and-diet',
  },
  mentzerHeavyDuty: {
    es: '/mike-mentzer-heavy-duty-entrena-menos-y-crece-mas',
    en: '/mike-mentzer-heavy-duty',
  },
  mrOlympiaWinners: { es: '/ganadores-mr-olympia', en: '/mr-olympia-winners' },
  jeffSeid: { es: '/rutina-y-dieta-de-jeff-seid', en: '/jeff-seid-routine-and-diet' },
  simeonPanda: {
    es: '/simeon-panda-rutina-de-entrenamiento-y-dieta',
    en: '/simeon-panda-routine-and-diet',
  },
  andreiaBrazier: {
    es: '/andreia-brazier-dieta-y-rutina-de-entrenamiento',
    en: '/andreia-brazier-diet-and-routine',
  },
  larryScott: { es: '/larry-scott', en: '/larry-scott' },
  arnoldExercises: {
    es: '/ejercicios-de-arnold-schwarzenegger',
    en: '/arnold-schwarzenegger-exercises',
  },
  shawnRay: {
    es: '/shawn-ray-preparando-la-competicion',
    en: '/shawn-ray-competition-prep',
  },
  dorianYates: { es: '/serie-dorian-yates', en: '/dorian-yates-series' },
  boxSquatHeights: {
    es: '/sentadilla-con-caja-alturas',
    en: '/box-squat-heights',
  },
  hipThrust: { es: '/beneficios-hip-thrust', en: '/hip-thrust-benefits' },
  hamstringTraining: {
    es: '/entrenamiento-del-femoral-o-tendon-de-la-corva',
    en: '/hamstring-training-guide',
  },
  quadricepsAnatomy: {
    es: '/anatomia-del-cuadriceps',
    en: '/quadriceps-anatomy',
  },
  quadricepsMyths: {
    es: '/entrenamiento-del-cuadriceps-mitos',
    en: '/quadriceps-training-myths',
  },
  quadricepsExercises: {
    es: '/mejores-ejercicios-cuadriceps',
    en: '/best-quadriceps-exercises',
  },
  gluteWarmUp: {
    es: '/como-calentar-para-tu-entrenamiento-de-gluteos',
    en: '/glute-workout-warm-up',
  },
  hamstringAnatomy: {
    es: '/anatomia-femorales',
    en: '/hamstring-anatomy',
  },
  legPressFootPosition: {
    es: '/prensa-posicion-pies',
    en: '/leg-press-foot-position',
  },
  squatGaze: {
    es: '/sentadilla-mirada-al-frente',
    en: '/squat-head-position',
  },
  calfPosition: {
    es: '/grandes-gemelos-elevaciones-de-pie-o-sentado',
    en: '/standing-vs-seated-calf-raises',
  },
  squatVsPress: { es: '/sentadilla-prensa', en: '/squat-vs-leg-press' },
  calfAnatomy: { es: '/anatomia-gemelo-soleo', en: '/calf-anatomy' },
  kneeWarmUp: {
    es: '/como-proteger-tus-rodillas-en-el-entrenamiento-de-cuadriceps',
    en: '/protect-knees-quad-training',
  },
  tibialisAnterior: {
    es: '/anatomia-y-entrenamiento-del-tibial-anterior',
    en: '/tibialis-anterior',
  },
  lungeComparison: {
    es: '/zancadas-estaticas-zancadas-caminando-cual-es-mas-efectiva',
    en: '/static-vs-walking-lunges',
  },
  hipAnatomy: { es: '/anatomia-de-la-cadera-gluteos', en: '/hip-anatomy' },
  calfGrowth: { es: '/como-ganar-volumen-en-los-gemelos', en: '/calf-growth' },
  benchComparison: {
    es: '/press-de-banca-mas-efectivo-con-mancuernas-o-con-barra',
    en: '/dumbbell-vs-barbell-bench-press',
  },
  chestAnatomy: { es: '/anatomia-del-pecho', en: '/chest-anatomy' },
  inclineChest: {
    es: '/ejercicios-inclinados-para-pecho',
    en: '/incline-chest-exercises',
  },
  buildPectoral: {
    es: '/consejos-ganar-musculo-pectoral',
    en: '/build-pectoral-muscle',
  },
  machinesVsFreeWeights: {
    es: '/maquinas-pesos-libres-al-entrenar-el-pecho',
    en: '/machines-vs-free-weights-chest',
  },
  dumbbellsForChest: {
    es: '/mancuernas-entrenando-pecho',
    en: '/dumbbells-for-chest',
  },
  partnerCurl: { es: '/flexion-brazos-compartida', en: '/partner-biceps-curl' },
  bicepsRoutines: { es: '/rutinas-biceps', en: '/biceps-routines' },
  biggerBiceps: { es: '/biceps-grandes', en: '/bigger-biceps' },
  bicepsForearmAnatomy: {
    es: '/anatomia-biceps-antebrazo',
    en: '/biceps-forearm-anatomy',
  },
  wristPositionCurl: {
    es: '/posicion-de-muneca-en-el-curl-de-biceps',
    en: '/wrist-position-biceps-curl',
  },
  buildBigArms: { es: '/consigue-grandes-brazos', en: '/build-big-arms' },
  growBiceps: { es: '/aumentar-biceps', en: '/grow-biceps' },
  tricepsRoutines: { es: '/rutinas-triceps', en: '/triceps-routines' },
  tricepsLongHead: {
    es: '/cabeza-larga-del-triceps',
    en: '/triceps-long-head',
  },
  tricepsAnatomy: { es: '/anatomia-triceps', en: '/triceps-anatomy' },
  dorianAbs: {
    es: '/entrenamiento-abdominal-por-dorian-yates',
    en: '/dorian-yates-abs',
  },
  swissBallCrunch: {
    es: '/encogimientos-sobre-balon-ejercicio',
    en: '/swiss-ball-crunches',
  },
  plateTwists: { es: '/giros-en-disco', en: '/plate-twists' },
  abRoutines: {
    es: '/rutinas-ejercicios-abdominales',
    en: '/ab-workout-routines',
  },
  isometricAbs: { es: '/abdominales-isometricos', en: '/isometric-abs' },
  hangingAbs: {
    es: '/abdominales-ejercicios-colgado',
    en: '/hanging-ab-exercises',
  },
  fourDayAbs: { es: '/abdominales-cambiatufisico', en: '/four-day-ab-routine' },
  abExercises: { es: '/ejercicios-de-abdominales', en: '/ab-exercises' },
  spotReduction: {
    es: '/perder-grasa-abdominal-con-abdominales',
    en: '/spot-reduction-myth',
  },
  absHypertrophy: {
    es: '/rutina-abdominales-para-culturismo',
    en: '/abs-hypertrophy-routine',
  },
  abRoutineAB: { es: '/rutina-abdominales-ab', en: '/ab-routine-a-b' },
  declineBenchCrunch: {
    es: '/encogimientos-banco-inclinado',
    en: '/decline-bench-crunches',
  },
  machineCrunch: { es: '/encogimientos-maquina', en: '/machine-crunches' },
  kneelingCableCrunch: {
    es: '/encogimientos-polea-2',
    en: '/kneeling-cable-crunches',
  },
  barbellRollout: { es: '/rodar-con-barra', en: '/barbell-ab-rollout' },
  floorCrunch: { es: '/encogimientos-abdominales-suelo', en: '/floor-crunches' },
  standingCableCrunch: {
    es: '/encogimientos-en-polea-de-pie',
    en: '/standing-cable-crunches',
  },
  bicycleCrunch: { es: '/bicicleta-oblicuos', en: '/bicycle-crunches' },
  fingerToHeel: {
    es: '/encogimientos-laterales-dedos-tobillos',
    en: '/finger-to-heel-crunches',
  },
  sideCrunch: { es: '/encogimientos-oblicuos', en: '/side-crunch' },
  declineObliqueCrunch: {
    es: '/encogimientos-oblicuos-banco-declinado',
    en: '/decline-oblique-crunches',
  },
  dumbbellSideBend: {
    es: '/encogimiento-lateral-mancuerna-de-pie',
    en: '/dumbbell-side-bend',
  },
  sideJackknife: {
    es: '/elevaciones-piernas-oblicuos-tumbado',
    en: '/side-jackknife',
  },
  cableSideBend: { es: '/inclinacion-lateral-polea', en: '/cable-side-bend' },
  cableObliqueCrunch: {
    es: '/encogimientos-oblicuos-polea',
    en: '/kneeling-cable-oblique-crunch',
  },
  cableWoodchop: { es: '/cortar-troncos-en-polea', en: '/cable-woodchop' },
  hangingSideLegRaise: {
    es: '/elevacion-lateral-de-piernas-colgado',
    en: '/hanging-side-leg-raises',
  },
  pallofPress: { es: '/press-pallof', en: '/pallof-press' },
  weightedPlank: { es: '/plancha-con-peso', en: '/weighted-plank' },
  benchReverseCrunch: {
    es: '/encogimientos-invertidos-banco-inclinado',
    en: '/bench-reverse-crunches',
  },
  seatedKneeTuck: { es: '/pull-in-banco-plano', en: '/seated-knee-tucks' },
  benchLegRaise: {
    es: '/elevaciones-piernas-banco-plano',
    en: '/bench-leg-raises',
  },
  hangingLegRaise: {
    es: '/elevaciones-piernas-colgado',
    en: '/hanging-leg-raises',
  },
  captainsChairLegRaise: {
    es: '/elevaciones-piernas-paralelas',
    en: '/captains-chair-leg-raises',
  },
  scissorKicks: { es: '/tijeras-de-piernas', en: '/scissor-kicks' },
  reverseCrunch: { es: '/encogimientos-invertidos', en: '/reverse-crunches' },
  vCrunch: { es: '/encogimientos-uve', en: '/v-crunches' },
  sidePlank: { es: '/plancha-lateral-tecnica-y-beneficios', en: '/side-plank' },
  frontPlank: { es: '/plancha-abdominal-ejercicio-de-core', en: '/front-plank' },
  freeWeightShoulders: {
    es: '/rutina-hombros-pesos-libres',
    en: '/free-weight-shoulder-routines',
  },
  shoulderSpecialization: {
    es: '/rutina-de-especializacion-de-hombros',
    en: '/shoulder-specialization-routine',
  },
  shoulderRoutines: { es: '/rutinas-hombros', en: '/shoulder-routines' },
  frontDeltsRoutine: {
    es: '/rutina-de-hombro-para-deltoides-frontales-retrasados',
    en: '/front-delts-shoulder-routine',
  },
  facePull: { es: '/face-pull', en: '/face-pull' },
  antagonistArms: {
    es: '/rutina-de-especializacion-de-brazos-con-series-antagonistas',
    en: '/antagonist-arm-specialization',
  },
  leeHaneyArms: { es: '/programa-entrenamiento-brazos-lee-haney', en: '/lee-haney-arm-program' },
  forearmRoutine: { es: '/rutina-de-antebrazos', en: '/forearm-routine' },
  negativeBiceps: {
    es: '/rutina-de-ejercicios-para-desarrollar-los-biceps',
    en: '/negative-biceps-routine',
  },
  strictBiceps: { es: '/rutina-de-biceps-tecnica-estricta', en: '/strict-biceps-routine' },
  bodybuilderBiceps: { es: '/biceps-culturistas', en: '/bodybuilder-biceps-training' },
  armBuilding: { es: '/rutina-desarrollar-brazos', en: '/arm-building-routine' },
  chestRoutines: { es: '/rutinas-pecho', en: '/chest-routines' },
  arnoldDips: { es: '/fondos-pecho-triceps', en: '/arnold-dips-chest-triceps' },
  benchStrength: { es: '/mejorar-fuerza-press-de-banca', en: '/bench-press-strength' },
  beginnerChest: { es: '/rutinas-de-pecho-principiantes', en: '/beginner-chest-routines' },
  noBenchChest: {
    es: '/rutina-de-pecho-alternativa-al-press-de-banca',
    en: '/chest-routine-without-bench-press',
  },
  compoundIsolation: {
    es: '/entrena-tu-pecho-alternando-ejercicios-compuestos-y-de-aislamiento',
    en: '/compound-isolation-chest',
  },
  upperChest: {
    es: '/rutina-de-pecho-para-pectoral-superior-breve-pero-intensa',
    en: '/upper-chest-routine',
  },
  chestSpecialization: {
    es: '/rutina-de-especializacion-de-pecho',
    en: '/chest-specialization-routine',
  },
  pyramidChest: { es: '/programa-de-pecho-con-sistema-de-piramide', en: '/pyramid-chest-program' },
  lightHeavyLegs: {
    es: '/rutina-de-piernas-con-dia-ligero-y-dia-pesado',
    en: '/light-heavy-leg-routine',
  },
  legSpecialization: {
    es: '/rutina-de-especializacion-para-las-piernas',
    en: '/leg-specialization-routine',
  },
  fifteenMinuteLegs: {
    es: '/revienta-tus-piernas-en-15-minutos',
    en: '/fifteen-minute-leg-workout',
  },
  calfNoMachines: { es: '/rutina-de-gemelos-sin-maquinas', en: '/calf-routine-no-machines' },
  calfRoutines: {
    es: '/rutinas-de-gemelos-para-pantorrillas-esteticas-tonificadas',
    en: '/calf-routines',
  },
  legRoutineForMass: { es: '/rutina-volumen-pierna-completa', en: '/leg-routine-for-mass' },
  twoDayLegSplit: { es: '/rutina-de-piernas-de-doble-division', en: '/two-day-leg-split' },
  legRoutines: { es: '/rutinas-pierna', en: '/leg-routines' },
  unconventionalCalfTraining: {
    es: '/entrenamiento-de-gemelos-diferente',
    en: '/unconventional-calf-training',
  },
  eccentricHamstringTraining: { es: '/entrenar-femorales', en: '/eccentric-hamstring-training' },
  quadRoutinesByGoal: { es: '/rutinas-cuadriceps-objetivos', en: '/quad-routines-by-goal' },
  oldSchoolSquatLegRoutine: {
    es: '/rutina-de-piernas-con-sentadillas-de-la-vieja-escuela',
    en: '/old-school-squat-leg-routine',
  },
  tricepsMassRoutine: {
    es: '/rutina-de-volumen-para-triceps-como-herraduras',
    en: '/triceps-mass-routine',
  },
  restPauseChestRoutine: {
    es: '/rutina-de-pecho-de-dos-dias-a-la-semana-con-tecnica-descanso-pausa',
    en: '/rest-pause-chest-routine',
  },
  tricepsShockRoutine: { es: '/rutina-para-sorprender-a-tus-triceps', en: '/triceps-shock-routine' },
  strengthRoutines: { es: '/rutinas-de-fuerza', en: '/strength-routines' },
  bilboMethod: { es: '/metodo-bilbo-rutina-de-fuerza', en: '/bilbo-method' },
  wendler531: { es: '/rutina-de-fuerza-jim-wendler', en: '/wendler-531' },
  strongliftsMadcow: {
    es: '/rutina-5x5-fuerza-stronglifts-y-madcow',
    en: '/stronglifts-madcow-5x5',
  },
  upperBodyStrengthProgram: {
    es: '/programa-de-entrenamiento-para-fuerza-del-tren-superior',
    en: '/upper-body-strength-program',
  },
  startingStrengthGuide: { es: '/rutina-starting-strength-guia', en: '/starting-strength-guide' },
  powerliftingTraining: { es: '/entrenamiento-powerlifting', en: '/powerlifting-training' },
  sixWeekStrengthRamp: { es: '/fuerza-3x2-6-semanas', en: '/six-week-strength-ramp' },
  korte3x3: { es: '/rutina-fuerza-3x3-de-stephan-korte', en: '/korte-3x3' },
  germanVolumeTraining: { es: '/entrenamiento-aleman', en: '/german-volume-training' },
  pushPullRoutine: { es: '/rutina-de-tiron-empujon', en: '/push-pull-routine' },
  arnoldVolumeRoutine: {
    es: '/rutina-volumen-arnold-schwarzenegger',
    en: '/arnold-volume-routine',
  },
  fiveMonthTrainingPlan: { es: '/rutina-entrenamiento', en: '/five-month-training-plan' },
  highVolumeFourDayRoutine: {
    es: '/rutina-volumen-alta-intensidad',
    en: '/high-volume-four-day-routine',
  },
  threeWaySplit: { es: '/rutina-masa-muscular-triple-division', en: '/three-way-split' },
  annualTrainingPlan: {
    es: '/plan-de-entrenamiento-de-gimnasio-anual',
    en: '/annual-training-plan',
  },
  volumeRoutines: { es: '/rutinas-de-volumen', en: '/volume-routines' },
  twelveWeekHypertrophyPlan: {
    es: '/rutina-hipertrofia-total-tres-meses',
    en: '/twelve-week-hypertrophy-plan',
  },
  abbh1Program: { es: '/sistema-anti-culturismo-abbh1', en: '/abbh1-program' },
  antagonistSupersetsRoutine: {
    es: '/rutina-con-superseries-musculos-antagonistas',
    en: '/antagonist-supersets-routine',
  },
  smithMachineRoutine: { es: '/rutina-con-multipower', en: '/smith-machine-routine' },
  homeDumbbellRoutines: { es: '/rutinas-pesas-casa', en: '/home-dumbbell-routines' },
  infiniteSetsRoutine: {
    es: '/series-infinitas-rutina-de-pesas-de-alta-intensidad',
    en: '/infinite-sets-routine',
  },
  howToGainWeight: { es: '/como-ganar-peso', en: '/how-to-gain-weight' },
  volumeTrainingTables: {
    es: '/tablas-de-entrenamiento-de-volumen-masa-muscular',
    en: '/volume-training-tables',
  },
  intermediateVolumeRoutine: {
    es: '/rutina-volumen-muscular-intermedios',
    en: '/intermediate-volume-routine',
  },
  harrisonTwinsRoutine: { es: '/rutina-y-dieta-gemelos-harrison', en: '/harrison-twins-routine' },
  heavyDutyRoutines: { es: '/rutinas-heavy-duty', en: '/heavy-duty-routines' },
  ectomorphVolumeRoutine: { es: '/rutina-volumen-ectomorfos', en: '/ectomorph-volume-routine' },
  naturalMuscleBuildingRoutine: {
    es: '/rutina-ganar-masa-muscular',
    en: '/natural-muscle-building-routine',
  },
  torsoVolumeRoutine: { es: '/rutina-volumen-pecho-hombro-espalda', en: '/torso-volume-routine' },
  highFrequencyVolumeRoutine: {
    es: '/rutina-volumen-alta-frecuencia',
    en: '/high-frequency-volume-routine',
  },
  progressiveFourDayRoutine: {
    es: '/rutina-volumen-progresiva-cuatro-dias',
    en: '/progressive-four-day-routine',
  },
  weiderBeginnerRoutine: {
    es: '/rutina-weider-principiantes-intermedios',
    en: '/weider-beginner-routine',
  },
  musclePlateauRoutine: { es: '/volumen-muscular-estancamiento', en: '/muscle-plateau-routine' },
  returnToTrainingRoutine: {
    es: '/rutina-pesas-tras-inactividad',
    en: '/return-to-training-routine',
  },
  hstTraining: { es: '/entrenamiento-de-hipertrofia-hst', en: '/hst-training' },
  growthHormoneProgram: { es: '/programa-hormona-crecimiento', en: '/growth-hormone-program' },
  heavyLoadCuttingRoutine: {
    es: '/rutina-definicion-altos-kilajes',
    en: '/heavy-load-cutting-routine',
  },
  weightsAndCardioCuttingRoutine: {
    es: '/rutina-definicion-pesas-cardio',
    en: '/weights-and-cardio-cutting-routine',
  },
  compoundSetCuttingRoutine: {
    es: '/rutina-de-definicion-con-series-compuestas',
    en: '/compound-set-cutting-routine',
  },
  weightTrainingForFatLoss: {
    es: '/como-orientar-tu-rutina-de-pesas-para-perder-grasa',
    en: '/weight-training-for-fat-loss',
  },
  cuttingRoutines: { es: '/rutinas-de-definicion', en: '/cutting-routines' },
  torsoLegsSplit: { es: '/rutinas-torso-pierna', en: '/torso-legs-split' },
  tabataMethod: { es: '/metodo-tabata', en: '/tabata-method' },
  fatLossSupersetWorkout: {
    es: '/entrenamiento-perder-grasa',
    en: '/fat-loss-superset-workout',
  },
  timeSavingWorkouts: { es: '/entrenamiento-ahorrar-tiempo', en: '/time-saving-workouts' },
  highFrequencyShockRoutine: {
    es: '/rutina-de-choque-alta-frecuencia',
    en: '/high-frequency-shock-routine',
  },
  hundredRepRoutine: { es: '/entrenamiento-cien-repeticiones', en: '/hundred-rep-routine' },
  advancedCuttingPlan: { es: '/rutina-definicion-avanzada-3-meses', en: '/advanced-cutting-plan' },
  spartanWorkout: { es: '/entrenamiento-espartano', en: '/spartan-workout' },
  getFitIn28Days: { es: '/ponte-en-forma-en-28-dias', en: '/get-fit-in-28-days' },
  ectomorphCuttingRoutine: {
    es: '/rutina-definicion-ectomorfos',
    en: '/ectomorph-cutting-routine',
  },
  fatLossWithoutCardio: {
    es: '/rutina-quema-grasa-sin-hacer-aerobicos',
    en: '/fat-loss-without-cardio',
  },
  cuttingRoutinesByMuscle: {
    es: '/rutinas-definicion-grupos-musculares',
    en: '/cutting-routines-by-muscle',
  },
  vacationFatLossRoutine: {
    es: '/rutina-quemar-grasa-vacaciones',
    en: '/vacation-fat-loss-routine',
  },
  sixDayCuttingRoutine: { es: '/definicion-muscular-seis-dias', en: '/six-day-cutting-routine' },
  dropSetRoutine: { es: '/rutina-de-series-descendentes', en: '/drop-set-routine' },
  heavyDayFullBodyRoutine: {
    es: '/rutina-full-body-dias-pesados',
    en: '/heavy-day-full-body-routine',
  },
  threeDayFullBodyReturn: {
    es: '/rutina-de-cuerpo-completo-para-recuperar-la-forma',
    en: '/three-day-full-body-return',
  },
  fullBodyMassRoutine: { es: '/rutina-masa-muscular-cuerpo-completo', en: '/full-body-mass-routine' },
  controlledOvertrainingRoutine: {
    es: '/rutina-sobreentrenamiento-controlado',
    en: '/controlled-overtraining-routine',
  },
  fullBodyRoutines: { es: '/rutinas-cuerpo-completo', en: '/full-body-routines' },
  tennisPadelTraining: {
    es: '/rutina-de-entrenamiento-para-tenis-padel',
    en: '/tennis-padel-training',
  },
  footballStrengthRoutine: { es: '/rutina-futbol', en: '/football-strength-routine' },
  boxingStrengthTraining: {
    es: '/entrenamiento-de-fuerza-para-boxeadores-alcanza-tu-maximo-potencial',
    en: '/boxing-strength-training',
  },
  cyclingStrengthTraining: { es: '/rutina-pesas-ciclismo', en: '/cycling-strength-training' },
  runningStrengthTraining: {
    es: '/rutina-pesas-corredores-atletismo',
    en: '/running-strength-training',
  },
  swimmingStrengthAndDiet: { es: '/rutina-dieta-natacion', en: '/swimming-strength-and-diet' },
  sportRoutines: { es: '/rutinas-deportes', en: '/sport-routines' },
  basketballStrengthAndDiet: {
    es: '/rutina-dieta-baloncesto',
    en: '/basketball-strength-and-diet',
  },
  maintenanceRoutine: { es: '/rutina-mantenimiento', en: '/maintenance-routine' },
  fullBodyTrainingLevels: { es: '/rutinas-full-body', en: '/full-body-training-levels' },
  firstThreeMonthsGym: {
    es: '/rutina-de-entrenamiento-primer-mes-en-el-gimnasio',
    en: '/first-three-months-gym',
  },
  beginnerRoutinesPrintable: {
    es: '/rutinas-pesas-principiantes-pdf',
    en: '/beginner-routines-printable',
  },
  beginnerAbabRoutine: { es: '/rutina-principiantes-abab', en: '/beginner-abab-routine' },
  beginnerWeightRoutines: { es: '/rutinas-pesas-principiantes', en: '/beginner-weight-routines' },
  beginnerVolumeProgram: { es: '/programa-principiantes', en: '/beginner-volume-program' },
  fiveWeekBeginnerRoutine: {
    es: '/rutina-principiantes-cinco-semanas',
    en: '/five-week-beginner-routine',
  },
  intensiveBeginnerProgram: {
    es: '/programa-de-ejercicio-intensivo-para-principiantes',
    en: '/intensive-beginner-program',
  },
  cableTricepsPushdown: { es: '/jalones-barra-recta', en: '/cable-triceps-pushdown' },
  cableTricepsKickback: { es: '/patadas-triceps-polea', en: '/cable-triceps-kickback' },
  dumbbellTricepsKickback: { es: '/patadas-con-mancuerna', en: '/dumbbell-triceps-kickback' },
  closeGripBenchPress: { es: '/press-banca-agarre-cerrado', en: '/close-grip-bench-press' },
  lowPulleyTricepsExtension: {
    es: '/extensiones-triceps-en-polea-baja',
    en: '/low-pulley-triceps-extension',
  },
  tricepsDips: { es: '/fondos', en: '/triceps-dips' },
  lyingTricepsExtension: { es: '/press-frances', en: '/lying-triceps-extension' },
  lyingDumbbellTricepsExtension: {
    es: '/extensiones-mancuerna-tumbado',
    en: '/lying-dumbbell-triceps-extension',
  },
  reverseGripTricepsPushdown: {
    es: '/jalones-polea-agarre-inverso',
    en: '/reverse-grip-triceps-pushdown',
  },
  smithMachineCloseGripBench: {
    es: '/press-banca-agarre-cerrado-en-multipower',
    en: '/smith-machine-close-grip-bench',
  },
  overheadDumbbellTricepsExtension: {
    es: '/extensiones-mancuerna-sentado',
    en: '/overhead-dumbbell-triceps-extension',
  },
  ropeTricepsPushdown: { es: '/jalones-cuerda', en: '/rope-triceps-pushdown' },
  machineTricepsExtension: { es: '/extensiones-triceps-maquina', en: '/machine-triceps-extension' },
  benchDips: { es: '/fondos-entre-bancos', en: '/bench-dips' },
  assistedDipMachine: { es: '/fondos-maquina-triceps', en: '/assisted-dip-machine' },
  tricepsSupersetExtensionCloseGrip: {
    es: '/extension-tumbado-con-barra-z-y-press-de-banca-con-agarre-cerrado',
    en: '/triceps-superset-extension-close-grip',
  },
  tricepsPushUps: { es: '/flexiones-para-triceps-en-suelo', en: '/triceps-push-ups' },
  chestExercises: { es: '/ejercicios-pecho', en: '/chest-exercises' },
  forearmExercises: { es: '/ejercicios-antebrazo', en: '/forearm-exercises' },
  tricepsExercises: { es: '/ejercicios-triceps', en: '/triceps-exercises' },
  legExercises: { es: '/ejercicios-pierna', en: '/leg-exercises' },
  bicepsExercises: { es: '/ejercicios-biceps', en: '/biceps-exercises' },
  trapExercises: { es: '/ejercicios-trapecios', en: '/trap-exercises' },
  rotatorCuffExercises: { es: '/manguito-rotadores-hombro', en: '/rotator-cuff-exercises' },
  lyingLegCurl: { es: '/femoral-maquina-tumbado-2', en: '/lying-leg-curl' },
  gluteBridge: { es: '/puentes-gluteo-2', en: '/glute-bridge' },
  hipExtensionGlutes: { es: '/extension-de-cadera-gluteos', en: '/hip-extension-glutes' },
  reverseHackSquat: { es: '/sentadilla-hack-inversa', en: '/reverse-hack-squat' },
  cableGluteKickback: { es: '/extensiones-gluteos-polea-2', en: '/cable-glute-kickback' },
  standingLegCurl: { es: '/femoral-maquina-de-pie-2', en: '/standing-leg-curl' },
  seatedLegCurl: { es: '/femoral-maquina-sentado-2', en: '/seated-leg-curl' },
  hipAbductionMachine: { es: '/abductores-maquina-2', en: '/hip-abduction-machine' },
  dumbbellRomanianDeadlift: { es: '/peso-muerto-rumano-mancuernas', en: '/dumbbell-romanian-deadlift' },
  dumbbellLyingLegCurl: { es: '/flexion-femoral-acostado-con-mancuerna', en: '/dumbbell-lying-leg-curl' },
  overheadDumbbellSquat: { es: '/sentadillas-con-mancuerna-por-encima-de-la-cabeza', en: '/overhead-dumbbell-squat' },
  romanianDeadlift: { es: '/peso-muerto-rumano', en: '/romanian-deadlift' },
  chestDips: { es: '/fondos-pecho', en: '/chest-dips' },
  barbellBenchPress: { es: '/press-banca-barra', en: '/barbell-bench-press' },
  inclineCableFly: { es: '/aperturas-inclinadas-polea', en: '/incline-cable-fly' },
  smithMachineInclinePress: { es: '/press-inclinado-multipower', en: '/smith-machine-incline-press' },
  inclineDumbbellPress: { es: '/press-inclinado-mancuernas', en: '/incline-dumbbell-press' },
  inclineBarbellPress: { es: '/press-inclinado-barra', en: '/incline-barbell-press' },
  inclineDumbbellFly: { es: '/aperturas-mancuernas-banco-inclinado', en: '/incline-dumbbell-fly' },
  declineDumbbellPress: { es: '/press-declinado-mancuernas', en: '/decline-dumbbell-press' },
  declineDumbbellFly: { es: '/aperturas-mancuernas-banco-declinado', en: '/decline-dumbbell-fly' },
  declineBarbellPress: { es: '/press-declinado-barra', en: '/decline-barbell-press' },
  flatDumbbellFly: { es: '/aperturas-planas-mancuernas', en: '/flat-dumbbell-fly' },
  flatDumbbellPress: { es: '/press-plano-mancuernas', en: '/flat-dumbbell-press' },
  highCableCrossover: { es: '/cruces-polea', en: '/high-cable-crossover' },
  pecDeckFly: { es: '/aperturas-peck-deck', en: '/pec-deck-fly' },
  verticalChestPressMachine: { es: '/press-vertical-aparato', en: '/vertical-chest-press-machine' },
  pushUps: { es: '/flexiones', en: '/push-ups' },
  smithMachineBenchPress: { es: '/press-banca-multipower', en: '/smith-machine-bench-press' },
  guillotinePress: { es: '/press-banca-cuello', en: '/guillotine-press' },
  machineChestFly: { es: '/aperturas-pecho-maquina', en: '/machine-chest-fly' },
  flatBenchCableFly: { es: '/aperturas-polea-banco-plano', en: '/flat-bench-cable-fly' },
  plateLoadedInclinePress: { es: '/press-inclinado-maquina-discos', en: '/plate-loaded-incline-press' },
  smithMachineDeclinePress: { es: '/press-declinado-en-multipower', en: '/smith-machine-decline-press' },
  horizontalChestPressMachine: { es: '/press-de-pecho-en-maquina-horizontal', en: '/horizontal-chest-press-machine' },
  lowCableCrossover: { es: '/cruces-en-polea-baja', en: '/low-cable-crossover' },
  inclineBenchDumbbellPullover: { es: '/pullover-con-mancuerna-en-banco-inclinado', en: '/incline-bench-dumbbell-pullover' },
  dumbbellRearDeltRaise: { es: '/elevaciones-posteriores-con-mancuerna', en: '/dumbbell-rear-delt-raise' },
  standingBarbellMilitaryPress: { es: '/press-militar-barra-de-pie', en: '/standing-barbell-military-press' },
  uprightRow: { es: '/remo-al-menton', en: '/upright-row' },
  reversePecDeck: { es: '/aperturas-invertidas-contractora', en: '/reverse-pec-deck' },
  sideLyingOneArmRearDeltRaise: { es: '/elevacion-posterior-tumbado-una-mano', en: '/side-lying-one-arm-rear-delt-raise' },
  oneArmCableRearDeltRaise: { es: '/elevacion-posterior-una-mano-polea', en: '/one-arm-cable-rear-delt-raise' },
  inclineBenchRearDeltRaise: { es: '/pajaros-en-banco-inclinado', en: '/incline-bench-rear-delt-raise' },
  seatedDumbbellRearDeltRaise: { es: '/pajaros-sentado-mancuernas', en: '/seated-dumbbell-rear-delt-raise' },
  smithMachineBehindTheNeckPress: { es: '/press-tras-nuca-multipower', en: '/smith-machine-behind-the-neck-press' },
  standingDumbbellLateralRaise: { es: '/elevaciones-laterales', en: '/standing-dumbbell-lateral-raise' },
  oneArmCableLateralRaise: { es: '/elevaciones-una-mano-polea', en: '/one-arm-cable-lateral-raise' },
  arnoldPress: { es: '/press-arnold-2', en: '/arnold-press' },
  seatedDumbbellShoulderPress: { es: '/press-hombro-mancuernas-sentado', en: '/seated-dumbbell-shoulder-press' },
  machineShoulderPress: { es: '/press-hombros-maquina', en: '/machine-shoulder-press' },
  standingDumbbellShoulderPress: { es: '/press-mancuernas-de-pie', en: '/standing-dumbbell-shoulder-press' },
  cableShoulderPress: { es: '/press-hombros-polea', en: '/cable-shoulder-press' },
  alternatingDumbbellFrontRaise: { es: '/elevaciones-frontales-mancuerna-alterno', en: '/alternating-dumbbell-front-raise' },
  plateFrontRaise: { es: '/elevaciones-frontales-disco', en: '/plate-front-raise' },
  barbellFrontRaise: { es: '/elevaciones-frontales-barra', en: '/barbell-front-raise' },
  inclineBenchDumbbellFrontRaise: { es: '/elevaciones-frontales-banco-inclinado', en: '/incline-bench-dumbbell-front-raise' },
  smithMachineShoulderPress: { es: '/press-hombros-multipower', en: '/smith-machine-shoulder-press' },
  cubanPress: { es: '/press-cubano', en: '/cuban-press' },
  oneArmCableFrontRaise: { es: '/elevaciones-frontales-polea-una-mano', en: '/one-arm-cable-front-raise' },
  leaningCableLateralRaise: { es: '/elevacion-lateral-inclinada', en: '/leaning-cable-lateral-raise' },
  standingCableReverseFly: { es: '/pajaros-polea-de-pie', en: '/standing-cable-reverse-fly' },
  machineLateralRaise: { es: '/elevaciones-laterales-maquina', en: '/machine-lateral-raise' },
  behindTheNeckBarbellPress: { es: '/press-tras-nuca-barra', en: '/behind-the-neck-barbell-press' },
  inclineBenchBarbellFrontRaise: { es: '/elevaciones-frontales-con-barra-en-banco-inclinado', en: '/incline-bench-barbell-front-raise' },
  shoulderExercisesHub: { es: '/ejercicios-hombro', en: '/shoulder-exercises' },
  basicExercises: { es: '/ejercicios-basicos', en: '/compound-exercises' },
  deadliftForMuscle: { es: '/masa-muscular-peso-muerto', en: '/deadlift-for-muscle' },
  powerJerk: { es: '/press-con-impulso-power-jerk', en: '/power-jerk' },
  cleanAndJerk: { es: '/cargadas-en-dos-tiempos', en: '/clean-and-jerk' },
  clean: { es: '/cargada-clean', en: '/clean' },
  snatch: { es: '/arrancada', en: '/snatch' },
  powerClean: { es: '/power-cleans', en: '/power-clean' },
  dumbbellSumoSquat: { es: '/sentadillas-mancuerna-estilo-sumo', en: '/dumbbell-sumo-squat' },
  barbellSquat: { es: '/sentadilla-barra', en: '/barbell-squat' },
  cableHipAdduction: { es: '/aductores-polea', en: '/cable-hip-adduction' },
  sumoBarbellSquat: { es: '/sentadilla-barra-piernas-abiertas', en: '/sumo-barbell-squat' },
  frontSquat: { es: '/sentadilla-frontal-barra', en: '/front-squat' },
  hackSquat: { es: '/sentadilla-hack-2', en: '/hack-squat' },
  smithMachineSquat: { es: '/sentadilla-multipower', en: '/smith-machine-squat' },
  barbellLateralLunge: { es: '/zancadas-laterales-barra', en: '/barbell-lateral-lunge' },
  dumbbellReverseLunge: { es: '/zancadas-hacia-atras-mancuernas', en: '/dumbbell-reverse-lunge' },
  dumbbellLunge: { es: '/zancadas-mancuernas', en: '/dumbbell-lunge' },
  legExtension: { es: '/extensiones-cuadriceps-maquina', en: '/leg-extension' },
  inclineLegPress: { es: '/prensa-inclinada', en: '/incline-leg-press' },
  horizontalLegPress: { es: '/prensa-horizontal', en: '/horizontal-leg-press' },
  singleLegLegPress: { es: '/prensa-inclinada-a-una-pierna', en: '/single-leg-leg-press' },
  sissySquat: { es: '/sentadilla-sissy', en: '/sissy-squat' },
  jeffersonSquat: { es: '/sentadilla-jefferson', en: '/jefferson-squat' },
  verticalLegPress: { es: '/prensa-vertical', en: '/vertical-leg-press' },
  barbellHackSquat: { es: '/sentadilla-hack-con-barra', en: '/barbell-hack-squat' },
  deepSquat: { es: '/sentadilla-profunda', en: '/deep-squat' },
  overheadBarbellSquat: { es: '/sentadilla-con-barra-por-encima-de-la-cabeza', en: '/overhead-barbell-squat' },
  jumpSquat: { es: '/sentadilla-con-salto', en: '/jump-squat' },
  bodyweightSquat: { es: '/sentadilla-con-el-peso-corporal', en: '/bodyweight-squat' },
  hipAdductionMachine: { es: '/aductores-en-maquina', en: '/hip-adduction-machine' },
  barbellHipThrust: { es: '/hip-thrust-guia-completa-de-entrenamiento', en: '/barbell-hip-thrust' },
  hipThrustMachine: { es: '/hip-thrust-en-maquina', en: '/hip-thrust-machine' },
  bulgarianSplitSquat: { es: '/sentadilla-bulgara', en: '/bulgarian-split-squat' },
  zercherSquat: { es: '/sentadilla-zercher', en: '/zercher-squat' },
  dumbbellSquat: { es: '/sentadilla-con-mancuernas', en: '/dumbbell-squat' },
  calfPress: { es: '/gemelo-prensa', en: '/calf-press' },
  singleLegCalfRaise: { es: '/elevacion-gemelo-una-pierna', en: '/single-leg-calf-raise' },
  seatedCalfRaiseMachine: { es: '/elevacion-gemelo-maquina-sentado', en: '/seated-calf-raise-machine' },
  hackSquatCalfRaise: { es: '/elevacion-gemelos-maquina-hack', en: '/hack-squat-calf-raise' },
  barbellCalfRaise: { es: '/elevacion-gemelos-barra', en: '/barbell-calf-raise' },
  standingCalfRaiseMachine: { es: '/gemelo-maquina-depie', en: '/standing-calf-raise-machine' },
  donkeyCalfRaise: { es: '/elevaciones-de-gemelo-burro', en: '/donkey-calf-raise' },
  seatedDumbbellCalfRaise: { es: '/elevacion-de-gemelos-con-mancuernas-sentado', en: '/seated-dumbbell-calf-raise' },
  tibialisCurl: { es: '/curl-de-tibiales', en: '/tibialis-curl' },
  barbellCurl: { es: '/curl-barra', en: '/barbell-curl' },
  ezBarCurl: { es: '/curl-barra-z', en: '/ez-bar-curl' },
  spiderCurl: { es: '/curl-arana', en: '/spider-curl' },
  preacherCurlEzBar: { es: '/curl-scott-barraz', en: '/preacher-curl-ez-bar' },
  ropeHammerCurl: { es: '/curl-cuerda-agarre-martillo', en: '/rope-hammer-curl' },
  highCableLyingCurl: { es: '/curl-polea-alta-tumbado-banco', en: '/high-cable-lying-curl' },
  preacherCurlMachine: { es: '/curl-maquina-predicador', en: '/preacher-curl-machine' },
  standingCableCurl: { es: '/curl-polea-de-pie', en: '/standing-cable-curl' },
  alternatingDumbbellCurl: { es: '/curl-alterno-mancuerna', en: '/alternating-dumbbell-curl' },
  concentrationCurl: { es: '/curl-concentracion', en: '/concentration-curl' },
  inclineDumbbellCurl: { es: '/curl-mancuernas-banco-inclinado-a-dos-manos', en: '/incline-dumbbell-curl' },
  dumbbellHammerCurl: { es: '/curl-mancuernas-agarre-martillo', en: '/dumbbell-hammer-curl' },
  preacherHammerCurl: { es: '/curl-predicador-mancuernas-agarre-martillo', en: '/preacher-hammer-curl' },
  seatedDumbbellCurl: { es: '/curl-mancuernas-sentado-adosmanos', en: '/seated-dumbbell-curl' },
  twoArmPreacherCurl: { es: '/curl-predicador-mancuernas-a-dos-manos', en: '/two-arm-preacher-curl' },
  zottmanCurl: { es: '/curl-zottman-mancuernas-de-pie', en: '/zottman-curl' },
  reverseBarbellCurl: { es: '/curl-invertido-barra', en: '/reverse-barbell-curl' },
  dragCurl: { es: '/curl-arrastre-barra', en: '/drag-curl' },
  seatedBarbellCurl: { es: '/curl-con-barra-sentado', en: '/seated-barbell-curl' },
  cableConcentrationCurl: { es: '/curl-concentrado-polea', en: '/cable-concentration-curl' },
  inclineCableCurl: { es: '/curl-inclinado-polea', en: '/incline-cable-curl' },
  highCableCurl: { es: '/curl-en-polea-alta', en: '/high-cable-curl' },
  closeGripUprightRow: { es: '/remo-menton-barra', en: '/close-grip-upright-row' },
  dumbbellShrug: { es: '/encogimientos-mancuernas', en: '/dumbbell-shrug' },
  barbellShrug: { es: '/encogimientos-barra', en: '/barbell-shrug' },
  behindTheBackBarbellShrug: { es: '/encogimientos-tras-nuca-barra', en: '/behind-the-back-barbell-shrug' },
  cableShrug: { es: '/encogimientos-trapecio-polea', en: '/cable-shrug' },
  smithMachineShrug: { es: '/encogimientos-multipower', en: '/smith-machine-shrug' },
  supplementMistakes: { es: '/errores-al-tomar-suplementos', en: '/supplement-mistakes' },
  carnitine: { es: '/carnitina', en: '/carnitine' },
  myostatinInhibition: { es: '/bloquear-miostatina', en: '/myostatin-inhibition' },
  proteinPowderGuide: { es: '/comprar-proteinas', en: '/protein-powder-guide' },
  hmbSupplement: { es: '/hmb-protector-de-masa-muscular', en: '/hmb-supplement' },
  proteinSupplements: { es: '/suplementos-proteina', en: '/protein-supplements' },
  creatineSupplement: { es: '/suplementos-creatina', en: '/creatine-supplement' },
  wheyProteinProduction: { es: '/proteina-de-suero-elaboracion', en: '/whey-protein-production' },
  proteinProsAndCons: { es: '/pros-y-contras-de-las-proteinas', en: '/protein-pros-and-cons' },
  caseinProtein: { es: '/mejor-proteina-nocturna', en: '/casein-protein' },
  sustainedReleaseProtein: { es: '/proteinas-de-liberacion-sostenida-mezclas-proteicas', en: '/sustained-release-protein' },
  soyVsMilkProtein: { es: '/proteina-de-soja-contra-proteina-de-leche', en: '/soy-vs-milk-protein' },
  veganProtein: { es: '/suplementos-de-proteina-vegana', en: '/vegan-protein' },
  creatineEvidence: { es: '/creatina-la-verdad', en: '/creatine-evidence' },
  creatineAndCramps: { es: '/creatina-calambres-musculares', en: '/creatine-and-cramps' },
  creatineAndCaffeine: { es: '/creatina-cafeina', en: '/creatine-and-caffeine' },
  creatineAndAlcohol: { es: '/alcohol-creatina', en: '/creatine-and-alcohol' },
  creatineAndKidneys: { es: '/creatina-rinon', en: '/creatine-and-kidneys' },
  cbdOil: { es: '/aceite-de-cbd-beneficios-para-el-deportista', en: '/cbd-oil-for-athletes' },
  howToStartSupplements: { es: '/como-empezar-a-tomar-suplementos-deportivos', en: '/how-to-start-taking-supplements' },
  prePostWorkoutShakes: { es: '/como-mejorar-tus-fisico-con-estos-batidos', en: '/pre-and-post-workout-shakes' },
  bestSupplements: { es: '/suplementos-dieteticos', en: '/best-supplements-for-the-gym' },
  bestSupplementsMuscle: { es: '/los-dos-mejores-suplementos-para-ganar-masa-muscular', en: '/best-supplements-for-muscle-growth' },
  glutamineSupplement: { es: '/suplementos-glutamina', en: '/glutamine-supplement' },
  tribulus: { es: '/tribulus-terrestris', en: '/tribulus-terrestris' },
  bcaaSupplement: { es: '/aminoacidos-bcaas', en: '/bcaa-supplements' },
  mealReplacement: { es: '/reemplazo-comidas', en: '/meal-replacement-shakes' },
  glucosamine: { es: '/glucosamina', en: '/glucosamine-for-joints' },
  steroids: { es: '/esteroides', en: '/steroids' },
  carbBlockers: { es: '/bloqueadores-de-carbohidratos', en: '/carb-blockers' },
  gabaSupplement: { es: '/gaba-neotropico-para-la-calma-y-relajacion', en: '/gaba-supplement' },
  vitargo: { es: '/vitargo', en: '/vitargo' },
  massGainers: { es: '/ganadores-de-peso-mass-gainers', en: '/mass-gainers' },
  caffeineSupplement: { es: '/cafeina-suplemento', en: '/caffeine-supplement' },
  aminoAcids: { es: '/aminoacidos', en: '/amino-acids' },
  highProteinLunches: { es: '/almuerzos-saludables-altos-en-proteinas', en: '/high-protein-lunches' },
  proteinAndCarbs: { es: '/combinar-proteinas-carbohidratos', en: '/protein-and-carbs-together' },
  dinnerVegetables: { es: '/cenar-verdura', en: '/vegetables-or-fruit-for-dinner' },
  carbohydrates: { es: '/carbohidratos', en: '/carbohydrates' },
  bodyRecomposition: { es: '/guia-definitiva-de-recomposicion-corporal', en: '/body-recomposition-guide' },
  bodybuildingAging: { es: '/culturismo-la-cura-para-el-envejecimiento', en: '/bodybuilding-and-aging' },
  sportsSupplementation: { es: '/suplementacion-deportiva-alcanzar-objetivos', en: '/sports-supplementation-guide' },
  carbsAtNight: { es: '/engordan-los-hidratos-en-las-cenas', en: '/carbs-at-night-and-fat-gain' },
  immuneVitamins: { es: '/sistema-inmune-con-vitaminas', en: '/immune-system-vitamins' },
  loseFatNotWeight: { es: '/quieres-perder-grasa-no-solo-perder-peso', en: '/lose-fat-not-weight' },
  intermittentFasting: { es: '/ayuno-intermitente', en: '/intermittent-fasting-and-weights' },
  insulinBodybuilding: { es: '/insulina-y-culturismo-aliada-ganar-masa-muscular', en: '/insulin-and-bodybuilding' },
  wineHealth: { es: '/vino-es-realmente-saludable', en: '/is-wine-healthy' },
  weightRebound: { es: '/efecto-rebote-perder-peso', en: '/weight-rebound-after-dieting' },
  muscleAnabolism: { es: '/anabolismo-muscular', en: '/muscle-anabolism' },
  anabolicWindow: { es: '/utilizar-la-ventana-anabolica', en: '/anabolic-window' },
  idealDiet: { es: '/dieta-ideal-para-adelgazar-perder-peso', en: '/ideal-diet-for-weight-loss' },
  calorieDeficit: { es: '/deficit-calorico-clave-para-perder-peso', en: '/calorie-deficit-for-weight-loss' },
  legumes: { es: '/legumbres-beneficiosas-dieta', en: '/legumes-in-your-diet' },
  caloriesMuscleGain: { es: '/calculo-calorias-masa-muscular', en: '/calories-for-muscle-gain' },
  juicyChicken: { es: '/cocinar-pollo-jugoso', en: '/juicy-chicken' },
  fitnessLifestyle: { es: '/como-llevar-un-estilo-de-vida-fitness', en: '/fitness-lifestyle' },
  sportsNutrition: { es: '/nutricion-en-el-deporte-rendimiento-optimo', en: '/sports-nutrition-for-performance' },
  antiInflammatoryDiet: { es: '/dieta-antiinflamatoria-claves-y-beneficios', en: '/anti-inflammatory-diet' },
  eggWhiteProtein: { es: '/proteina-de-clara-de-huevo-aliada-para-mas-fuerza-y-menos-grasa', en: '/egg-white-protein' },
  whatToEatMuscle: { es: '/que-comer-para-ganar-masa-muscular', en: '/what-to-eat-to-build-muscle' },
  hydrationTraining: { es: '/agua-hidratacion-deporte', en: '/hydration-for-training' },
  proteinNeeds: { es: '/requieren-los-deportistas-mas-proteinas', en: '/do-athletes-need-more-protein' },
  maintenanceCalories: { es: '/calculo-calorico-mantenimiento', en: '/maintenance-calories' },
  buildDiet: { es: '/elaborar-dieta', en: '/how-to-build-a-diet' },
  meatBodybuilding: { es: '/carne-culturismo', en: '/meat-and-bodybuilding' },
  leanMuscleGain: { es: '/construir-masa-muscular-limpia', en: '/lean-muscle-gain' },
  preCompetitionWeek: { es: '/toque-final-competir', en: '/pre-competition-week' },
  nutritionBasics: { es: '/nutricion-culturista-reglas-basicas', en: '/bodybuilding-nutrition-basics' },
  mealTiming: { es: '/comida-segun-hora-entrenar', en: '/meal-timing-around-training' },
  preWorkoutMeal: { es: '/comida-pre-entrenamiento', en: '/pre-workout-meal' },
  postWorkoutMeal: { es: '/comida-post-entrenamiento', en: '/post-workout-meal' },
  dietDiscipline: { es: '/como-ser-disciplinado-dieta', en: '/diet-discipline' },
  cheatMeals: { es: '/comida-trampa', en: '/cheat-meals' },
  nutritionGuide: { es: '/guia-basica-de-nutricion-culturista', en: '/bodybuilding-nutrition-guide' },
  vegetarianGain: { es: '/ganar-musculo-vegetarianos', en: '/vegetarian-muscle-gain' },
  lactoseIntolerance: { es: '/remediar-intolerancia-lactosa', en: '/lactose-intolerance-and-training' },
  cherriesRecovery: { es: '/cerezas-post-entrenamiento', en: '/cherries-after-training' },
  vegetablesMuscle: { es: '/verdura-masa-muscular', en: '/vegetables-for-muscle' },
  dietMistakes: { es: '/errores-a-evitar-en-la-dieta', en: '/diet-mistakes-to-avoid' },
  eightWeekDiet: { es: '/dieta-culturista-ocho-semanas', en: '/eight-week-bodybuilding-diet' },
  vitaminsMinerals: { es: '/vitaminas-minerales-para-el-gimnasio', en: '/vitamins-and-minerals-for-the-gym' },
  limitSodium: { es: '/como-limitar-el-sodio', en: '/how-to-limit-sodium' },
  homemadeIsotonic: { es: '/bebida-isotonica-casera', en: '/homemade-sports-drink' },
  muscleGainShakes: { es: '/batidos-para-volumen-muscular', en: '/muscle-gain-shakes' },
  bodybuildingMeals: { es: '/comidas-perfectas-culturistas', en: '/bodybuilding-meals' },
  getInShape: { es: '/nutricion-para-estar-en-forma', en: '/nutrition-to-get-in-shape' },
  anabolicKitchen: { es: '/prepara-tu-cocina-para-una-dieta-anabolica', en: '/anabolic-diet-kitchen' },
  sushiProtein: { es: '/sushi-alimento-saludable-alto-en-proteinas', en: '/sushi-and-protein' },
  clenbuterolMeat: { es: '/comer-carne-positivo-por-esteroides', en: '/clenbuterol-in-meat' },
  lowCarbBodybuilding: { es: '/dietas-muy-bajas-en-carbohidratos-culturismo', en: '/low-carb-diets-for-bodybuilding' },
  coldCuts: { es: '/mejores-embutidos-para-la-dieta', en: '/cold-cuts-on-a-diet' },
  proteinGuide: { es: '/proteinas', en: '/protein-guide' },
  caseinWhey: { es: '/caseina-suero-leche', en: '/casein-and-whey' },
  excessProtein: { es: '/consumo-excesivo-de-proteinas', en: '/too-much-protein' },
  carbCycling: { es: '/ciclado-carbohidratos', en: '/carb-cycling' },
  carbsIntoFat: { es: '/exceso-de-carbohidratos-se-convierte-en-grasa', en: '/carbs-into-fat' },
  carbLoadingDepletion: { es: '/carga-descarga-carbohidratos', en: '/carb-loading-and-depletion' },
  postWorkoutCarbMix: { es: '/mezcla-de-carbohidratos-post-entrenamiento', en: '/post-workout-carb-mix' },
  diseasesExcessFat: { es: '/enfermedades-exceso-grasa', en: '/diseases-from-excess-fat' },
  fatTestosterone: { es: '/grasa-y-testosterona', en: '/fat-and-testosterone' },
  transFats: { es: '/grasas-transaturadas', en: '/trans-fats' },
  dietaryFats: { es: '/grasas', en: '/dietary-fats' },
  lentilsDiet: { es: '/lenteja-dieta', en: '/lentils-in-your-diet' },
  lightProducts: { es: '/guia-productos-light', en: '/light-products-guide' },
  detox: { es: '/necesitas-desintoxicarte', en: '/do-you-need-a-detox' },
  healthyPizza: { es: '/pizza-saludable', en: '/healthy-pizza' },
  stretchMarks: { es: '/evitar-estrias', en: '/prevent-stretch-marks' },
  naturalDiuretics: { es: '/mejores-diureticos-naturales', en: '/natural-diuretics' },
  phyticAcid: { es: '/protegete-con-el-acido-fitico', en: '/phytic-acid' },
  healthyMenu: { es: '/menu-saludable-con-carbohidratos-y-proteinas', en: '/healthy-menu-carbs-protein' },
  vegetarianWeightLoss: { es: '/dieta-vegetariana-para-adelgazar-sin-pasar-hambre', en: '/vegetarian-diet-for-weight-loss' },
  cleanEating: { es: '/comer-limpio', en: '/clean-eating' },
  vegetablesVsGreens: { es: '/diferencias-entre-verduras-y-hortalizas', en: '/vegetables-vs-greens' },
  specialtyCoffee: { es: '/deporte-cafe-de-especialidad', en: '/specialty-coffee-and-exercise' },
  trackFood: { es: '/la-mejor-forma-de-controlar-lo-que-comes', en: '/how-to-track-what-you-eat' },
  freeRadicals: { es: '/radicales-libres', en: '/free-radicals' },
  meatCarcinogens: { es: '/evita-los-agentes-cancerigenos-de-la-carne', en: '/meat-carcinogens' },
  riceCakes: { es: '/tortas-de-arroz', en: '/rice-cakes' },
  gmoFoods: { es: '/alimentos-transgenicos', en: '/gmo-foods' },
  eatingFast: { es: '/comer-deprisa-engorda', en: '/eating-fast-and-weight' },
  alcoholTraining: { es: '/alcohol-el-enemigo-a-evitar', en: '/alcohol-and-training' },
  sexPerformance: { es: '/sexo-rendimiento-deportivo', en: '/sex-and-athletic-performance' },
  splitMeals: { es: '/dividir-comidas-dieta', en: '/how-to-split-meals' },
  energyNeeds: { es: '/cuanta-energia-calorias-necesita-nuestro-cuerpo', en: '/daily-energy-needs' },
  cutFruit: { es: '/fruta-cortada-propiedades', en: '/cut-fruit-nutrients' },
  syntheticAntioxidants: { es: '/antioxidantes-sinteticos-veneno-alimentos', en: '/synthetic-antioxidants' },
  frozenFoods: { es: '/alimentos-congelados-son-beneficiosos', en: '/frozen-foods' },
  vitaminDFoods: { es: '/alimentos-con-vitamina-d', en: '/vitamin-d-foods' },
  vitaminB6: { es: '/vitamina-b6-piridoxina', en: '/vitamin-b6' },
  vitaminB3: { es: '/vitamina-b3-niacina', en: '/vitamin-b3' },
  groomingBasics: { es: '/guia-basica-belleza-masculina', en: '/mens-grooming-basics' },
  neverTooLate: { es: '/nunca-es-tarde-para-empezar-a-hacer-ejercicio', en: '/never-too-late-to-exercise' },
  adonisComplex: { es: '/el-complejo-de-adonis-un-problema-de-nuestro-tiempo', en: '/adonis-complex' },
  gynecomastia: { es: '/ginecomastia-lo-que-debes-saber', en: '/gynecomastia' },
  dietMyths: { es: '/mitos-dieta-saludable', en: '/healthy-diet-myths' },
  foodPyramid: { es: '/la-piramide-alimentaria-falla', en: '/food-pyramid' },
  fishGuide: { es: '/guia-definitiva-sobre-el-consumo-de-pescado', en: '/fish-consumption-guide' },
  shellfishNutrition: { es: '/marisco-minerales-proteinas', en: '/shellfish-nutrition' },
  portionSizes: { es: '/problema-raciones-de-comida', en: '/portion-sizes' },
  fadDiets: { es: '/como-identificar-y-evitar-una-dieta-milagro', en: '/fad-diets' },
  shakesVsFood: { es: '/sustituir-batidos-por-comida-natural', en: '/shakes-vs-whole-foods' },
  nutsNutrition: { es: '/frutos-secos', en: '/nuts-nutrition' },
  foodCombinations: {
    es: '/combinaciones-de-alimentos-saludables-y-no-saludables',
    en: '/food-combinations',
  },
  beansForMuscle: { es: '/alubias-excelente-alimento-para-tus-musculos', en: '/beans-for-muscle' },
  redMeat: { es: '/comer-carne-roja', en: '/red-meat' },
  testosteroneTraining: {
    es: '/programa-de-entrenamiento-para-aumentar-testosterona',
    en: '/testosterone-training',
  },
  hypertrophyDiet: { es: '/dieta-de-hipertrofia-muscular', en: '/muscle-hypertrophy-diet' },
  nickOlsen: { es: '/rutina-y-dieta-de-nick-olsen', en: '/nick-olsen-routine-diet' },
  ectomorphGain: { es: '/ganar-musculo-ectomorfos', en: '/ectomorph-muscle-gain' },
  buildMuscleDiets: { es: '/dietas-ganar-masa-muscular', en: '/diets-to-build-muscle' },
  bulking3000: {
    es: '/dieta-volumen-muscular-3000-calorias',
    en: '/3000-calorie-bulking-diet',
  },
  philHeathDiet: { es: '/dieta-volumen-phil-heath', en: '/phil-heath-diet' },
  leeHaneyDiet: { es: '/dieta-lee-haney', en: '/lee-haney-diet' },
  dorianYatesDiet: { es: '/dieta-muscular-dorian-yates', en: '/dorian-yates-diet' },
  herculeanDiet: { es: '/dieta-herculea', en: '/herculean-diet' },
  highProteinDiet: { es: '/dieta-hiperproteica-ganar-musculo', en: '/high-protein-diet-for-muscle' },
  cleanBulkDiet: { es: '/dieta-ganar-musculo-limpio', en: '/clean-bulk-diet' },
  highEnergyBulking: {
    es: '/dieta-de-volumen-con-alimentos-para-maxima-energia',
    en: '/high-energy-bulking-foods',
  },
  muscleDefinition: { es: '/definicion-muscular', en: '/muscle-definition' },
  cuttingDiets: { es: '/dietas-definicion-muscular', en: '/cutting-diets' },
  fatBurning: { es: '/quemar-grasa', en: '/fat-burning' },
  weightLossGuide: { es: '/perder-peso', en: '/weight-loss-guide' },
  dashDiet: { es: '/dieta-dash-guia-completa', en: '/dash-diet' },
  lowFatDiet: { es: '/dieta-baja-en-grasas', en: '/low-fat-diet' },
  bodybuilderCutting: {
    es: '/ejemplos-de-dietas-de-definicion-muscular-para-culturistas',
    en: '/bodybuilder-cutting-diet',
  },
  maximumDefinition: { es: '/dieta-maxima-definicion-muscular', en: '/maximum-definition-diet' },
  dietByGoals: { es: '/dieta-estacional', en: '/diet-by-goals' },
  bodybuildingByGoal: {
    es: '/dietas-culturistas-segun-objetivos-volumen-definicion-y-mantenimiento',
    en: '/bodybuilding-diet-by-goal',
  },
  contestCutting: { es: '/dieta-definicion-culturista', en: '/contest-cutting-diet' },
  combiningDiet: { es: '/dieta-disociada', en: '/food-combining-diet' },
  simpleFitnessDiet: { es: '/dieta-sencilla-para-vida-fitness', en: '/simple-fitness-diet' },
  definitionDiet: { es: '/definicion-muscular-dieta', en: '/definition-diet-without-counting' },
  fatLossDiet: { es: '/dieta-eliminar-exceso-grasa', en: '/fat-loss-diet' },
  proBodybuilding: { es: '/dieta-culturismo-profesional', en: '/pro-bodybuilding-diet' },
  glycemicIndexDiet: {
    es: '/dieta-sana-sin-errores-controlando-el-indice-glucemico',
    en: '/glycemic-index-diet',
  },
  guacamoleCalories: { es: '/guacamole-como-comerlo-sin-engordar', en: '/guacamole-calories' },
  crispbread: { es: '/pan-de-wasa', en: '/crispbread' },
  oatBran: { es: '/salvado-de-avena-perder-peso', en: '/oat-bran-for-weight-loss' },
  sweetPotato: { es: '/boniato-carbohidrato-perfecto', en: '/sweet-potato' },
  peanutButter: { es: '/crema-de-cacahuete', en: '/peanut-butter' },
  avocadoDiet: {
    es: '/aguacate-en-dieta-fitness-por-que-se-ha-ganado-su-sitio',
    en: '/avocado-in-your-diet',
  },
  cuttlefish: {
    es: '/sepia-excelente-fuente-de-proteinas-para-el-culturista',
    en: '/cuttlefish',
  },
  oats: { es: '/avena', en: '/oats' },
  breadAndMuscle: { es: '/pan-y-musculos', en: '/bread-and-muscle' },
  eggs: { es: '/huevos-un-poderoso-alimento-para-tu-dieta', en: '/eggs' },
  sardines: { es: '/sardina-dieta-fitness', en: '/sardines' },
  sulforaphane: { es: '/sulforafano', en: '/sulforaphane' },
  paleoDiet: { es: '/dieta-paleo-que-es-beneficios-reales', en: '/paleo-diet' },
  cuttingSnacks: { es: '/tentempies-para-dieta-de-definicion-muscular', en: '/cutting-snacks' },
  dietPsychology: { es: '/psicologia-de-la-definicion', en: '/diet-psychology' },
  womenLegWorkout: { es: '/rutina-piernas-mujeres', en: '/women-leg-workout' },
  womenGymWorkout: { es: '/rutina-gimnasio-para-mujer', en: '/women-gym-workout' },
  womensFitnessTraining: {
    es: '/entrenamiento-para-mujer-fitness',
    en: '/womens-fitness-training',
  },
  cycleStrength: {
    es: '/entrenamiento-de-fuerza-y-ciclo-menstrual',
    en: '/strength-training-and-menstrual-cycle',
  },
  womenRoutines: { es: '/rutinas-para-mujer', en: '/women-weight-routines' },
  womenAndWeights: { es: '/pesas-y-la-mujer', en: '/women-and-weights' },
  womensDiet: { es: '/dietas-para-mujer', en: '/womens-diet-guide' },
  fullBodyWomen: { es: '/cuerpo-completo', en: '/full-body-womens-workout' },
  roundGlutes: { es: '/como-redondear-tus-gluteos', en: '/round-glutes' },
  gluteExercises: { es: '/ejercicios-gluteos-mujeres', en: '/glute-exercises-for-women' },
  gluteRoutine: { es: '/rutina-gluteos-duros-tonificados', en: '/glute-routine' },
  womensLegTraining: { es: '/entrenamiento-de-piernas-mujer', en: '/womens-leg-training' },
  circuitTraining: { es: '/entrenamiento-pesas-circuito', en: '/circuit-training' },
  thirtyMinuteWorkout: { es: '/rutina-de-media-hora', en: '/30-minute-workout' },
  threeDaySplitWomen: { es: '/rutina-dividida', en: '/3-day-split-for-women' },
  exercisesForWomen: { es: '/ejercicios-mujer', en: '/exercises-for-women' },
  firmBreasts: { es: '/ejercicio-pechos-firmes', en: '/firm-breasts-exercise' },
  waterRetention: { es: '/retencion-de-liquidos-en-mujeres', en: '/water-retention' },
  femaleBodyTypes: { es: '/tipos-de-genetica-mujer', en: '/female-body-types' },
  highHeels: { es: '/tacones-celulitis-y-otros-problemas', en: '/high-heels' },
  beginnerWomenFitness: { es: '/fitness-mujeres-principiantes', en: '/beginner-women-fitness' },
  womensFitnessCulture: { es: '/chicas-fitness', en: '/womens-fitness-culture' },
  gluteSpotReduction: {
    es: '/eliminar-grasa-localizada-de-los-gluteos',
    en: '/glute-spot-reduction',
  },
};

const routeId = (path) => {
  const [locale, ...rest] = path.replace(/^\/+|\/+$/g, '').split('/');
  const bare = `/${rest.join('/')}`;
  return Object.keys(ROUTES).find((id) => ROUTES[id][locale] === bare);
};

// Spanish words that must never reach an English page.
const SPANISH_SENTINELS = [
  'Última actualización',
  'Deja de entrenar',
  'Avísame cuando llegue a las tiendas',
  'Funciones',
  'Capturas',
  'Responsable del tratamiento',
  'Términos y Condiciones',
];

// CTA offer contract shared by the landing, the articles and the calculators.
// The browser app is the offer that works today; the stores keep a waitlist.
const APP_CTA = { es: 'Abrir la app', en: 'Open the app' };
const APP_TRUST = {
  es: 'Sin cuenta · Gratis · Tus datos en tu teléfono',
  en: 'No account · Free · Your data stays on your phone',
};
const LANDING_OFFER = {
  es: {
    primary: 'Probar en el navegador',
    webStatus: 'Disponible ahora en el navegador',
    storeStatus: 'Próximamente en Google Play',
    waitlist: 'Avísame cuando llegue a las tiendas',
    waitlistTarget: '#cierre',
  },
  en: {
    primary: 'Try it in the browser',
    webStatus: 'Available now in the browser',
    storeStatus: 'Coming soon to Google Play',
    waitlist: 'Let me know when it reaches the stores',
    waitlistTarget: '#closing',
  },
};

const failures = [];
const checks = [];

function check(name, ok, detail = '') {
  checks.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
}

const fileFor = (path) => join(DIST, path.replace(/^\/|\/$/g, ''), 'index.html');

function alternatesFor(path) {
  const locale = path.startsWith('/en/') ? 'en' : 'es';
  const id = routeId(path);
  const withSlash = (lang, slug) => `${ORIGIN}/${lang}${slug === '/' ? '/' : `${slug}/`}`;
  return { locale, es: withSlash('es', ROUTES[id].es), en: withSlash('en', ROUTES[id].en) };
}

for (const [lang, path] of PAGES) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`${path} exists`, false);
    continue;
  }
  check(`${path} exists`, true);

  const html = readFileSync(file, 'utf8');
  const expected = alternatesFor(path);

  check(`${path} html lang`, new RegExp(`<html[^>]*\\slang="${lang}"`).test(html));
  check(
    `${path} canonical`,
    html.includes(`<link rel="canonical" href="${ORIGIN}${path}">`),
    `expected ${ORIGIN}${path}`,
  );
  for (const [code, url] of [
    ['es', expected.es],
    ['en', expected.en],
    ['x-default', expected.es],
  ]) {
    check(
      `${path} alternate ${code}`,
      html.includes(`<link rel="alternate" hreflang="${code}" href="${url}">`),
      `expected ${url}`,
    );
  }
  check(`${path} og:locale`, html.includes(`content="${lang === 'en' ? 'en_GB' : 'es_ES'}"`));

  // The header switch must land on the pair, not on the same slug in the other
  // locale. Articles use different slugs per language, so this is the check that
  // catches a link to /en/<spanish-slug>/ (a 404).
  const switchLinks = [...html.matchAll(/<a href="([^"]+)" class="lang-switch__link"[^>]*hreflang="(es|en)"/g)];
  for (const code of ['es', 'en']) {
    const link = switchLinks.find((match) => match[2] === code);
    const expectedPath = (code === 'es' ? expected.es : expected.en).replace(ORIGIN, '');
    check(
      `${path} language switch ${code}`,
      link?.[1] === expectedPath,
      `expected ${expectedPath}, got ${link?.[1] ?? 'no link'}`,
    );
  }

  if (lang === 'en') {
    for (const sentinel of SPANISH_SENTINELS) {
      check(`${path} has no "${sentinel}"`, !html.includes(sentinel));
    }
  }
}

// Legacy paths are redirect stubs in dev, never indexed content.
for (const path of ['/', '/privacidad/', '/terminos/']) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`stub ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  check(`stub ${path} is noindex`, html.includes('name="robots" content="noindex"'));
  check(`stub ${path} never canonicalises to itself`, !html.includes(`href="${ORIGIN}${path}"`));
}

const redirects = readFileSync(join(DIST, '_redirects'), 'utf8');
for (const rule of [
  '/ /es/ 302',
  '/privacidad /es/privacidad/ 301',
  '/terminos /es/terminos/ 301',
  '/sitemap.xml /sitemap-index.xml 301',
  '/en/calculadora-1rm/ /en/one-rep-max-calculator/ 301',
  '/en/calculadora-imc/ /en/bmi-calculator/ 301',
  '/en/calcular-calorias/ /en/calorie-calculator/ 301',
]) {
  check(`_redirects "${rule}"`, redirects.includes(rule));
}

const headers = readFileSync(join(DIST, '_headers'), 'utf8');
check(
  '_headers caches /content/*',
  /^\/content\/\*\r?\n\s+Cache-Control: public, max-age=604800$/m.test(headers),
);

const sitemapFile = join(DIST, 'sitemap-0.xml');
if (!existsSync(sitemapFile)) {
  check('sitemap-0.xml exists', false);
} else {
  const sitemap = readFileSync(sitemapFile, 'utf8');
  for (const [, path] of PAGES) {
    check(`sitemap has ${path}`, sitemap.includes(`<loc>${ORIGIN}${path}</loc>`));
  }
  check('sitemap has hreflang alternates', sitemap.includes('xhtml:link'));
  for (const stub of ['<loc>https://gymlab.dev/</loc>', `${ORIGIN}/privacidad/`, `${ORIGIN}/terminos/`]) {
    check(`sitemap excludes ${stub}`, !sitemap.includes(stub));
  }
}

// The sitemap and the markup must publish the same hreflang annotations: same
// codes and same targets. Region subtags on one side and not the other, or a
// missing x-default, leaves two competing sets instead of one reinforced set.
if (existsSync(sitemapFile)) {
  const xml = readFileSync(sitemapFile, 'utf8');
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const body = match[1];
    return {
      loc: /<loc>([^<]+)<\/loc>/.exec(body)?.[1],
      links: [...body.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)]
        .map((link) => `${link[1]}=${link[2]}`)
        .sort(),
    };
  });

  for (const [lang, path] of PAGES) {
    const html = readFileSync(fileFor(path), 'utf8');
    const htmlLinks = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
      .map((link) => `${link[1]}=${link[2]}`)
      .sort();
    const entry = entries.find((candidate) => candidate.loc === `${ORIGIN}${path}`);

    check(`sitemap has an entry for ${path}`, Boolean(entry));
    check(
      `${path} hreflang annotations match the sitemap`,
      entry !== undefined && JSON.stringify(entry.links) === JSON.stringify(htmlLinks),
      `markup [${htmlLinks.join(' ')}] vs sitemap [${(entry?.links ?? []).join(' ')}]`,
    );
  }
}

// llms.txt is the machine-facing map of the public site. Every absolute site URL
// in it must open a built file, or the crawler learns a 404 from the file that
// exists to prevent them.
const llmsFile = join(DIST, 'llms.txt');
if (!existsSync(llmsFile)) {
  check('llms.txt exists', false);
} else {
  check('llms.txt exists', true);
  const llms = readFileSync(llmsFile, 'utf8');
  check(
    'llms.txt has one exact "# GymLab" H1',
    llms.startsWith('# GymLab\n') && (llms.match(/^# /gm) ?? []).length === 1,
  );

  for (const path of [
    '/es/guias/',
    '/en/guides/',
    '/es/calculadora-imc/',
    '/es/calculadora-1rm/',
    '/es/calcular-calorias/',
    '/en/bmi-calculator/',
    '/en/one-rep-max-calculator/',
    '/en/calorie-calculator/',
    '/es/privacidad/',
    '/es/terminos/',
    '/en/privacidad/',
    '/en/terminos/',
  ]) {
    check(`llms.txt links ${path}`, llms.includes(`](${ORIGIN}${path})`));
  }

  for (const hub of ['/es/guias/', '/en/guides/']) {
    for (const block of [
      'entrenamiento',
      'por-musculo',
      'rutinas',
      'ejercicios',
      'nutricion',
      'mujer-fitness',
    ]) {
      check(
        `llms.txt links ${hub}#${block}`,
        llms.includes(`](${ORIGIN}${hub}#${block})`),
      );
    }
  }

  for (const [url] of llms.matchAll(/https:\/\/gymlab\.dev\/[^\s)"'<>]*/g)) {
    const path = url.slice(ORIGIN.length).replace(/[?#].*$/, '');
    const page = fileFor(path);
    // `fileFor` maps directories to index.html; the search indexes are files.
    const built = existsSync(page) ? page : join(DIST, path.replace(/^\/|\/$/g, ''));
    check(`llms.txt ${url} resolves`, existsSync(built), `no built file for ${path}`);
  }
}

// Landing SEO contract: the meta description, the visible FAQ and the JSON-LD
// graphs must describe the same page. Only the landing carries structured data.
const LANDINGS = [
  {
    path: '/es/',
    inLanguage: 'es-ES',
    terms: ['app de entrenamiento', 'gratis', 'sin conexión'],
    questions: ['¿GymLab es gratis?', '¿Necesito crear una cuenta?'],
  },
  {
    path: '/en/',
    inLanguage: 'en-GB',
    terms: ['training app', 'free', 'offline'],
    questions: ['Is GymLab free?', 'Do I need an account?'],
  },
];

for (const landing of LANDINGS) {
  const { path } = landing;
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`seo ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const lang = path.startsWith('/en/') ? 'en' : 'es';
  const offer = LANDING_OFFER[lang];

  // The hero sells the browser app that works today; the stores keep a separate
  // waitlist. The trust line rides with the app CTA, never with the waitlist.
  const actionsStart = html.indexOf('<div class="floor-hero__actions"');
  const actionsEnd = html.indexOf('</div>', actionsStart);
  const heroActions = actionsStart === -1 ? '' : html.slice(actionsStart, actionsEnd);
  const primary = /<a\b[^>]*href="https:\/\/app\.gymlab\.dev"[^>]*>([\s\S]*?)<\/a>/
    .exec(heroActions)?.[1]
    ?.replace(/\s+/g, ' ')
    .trim();
  check(`cta ${path} hero primary text`, primary === offer.primary, `got ${primary}`);
  check(`cta ${path} hero trust line`, heroActions.includes(APP_TRUST[lang]));

  const statusList = /<ul class="floor-hero__status"[^>]*>([\s\S]*?)<\/ul>/.exec(html)?.[1] ?? '';
  check(`cta ${path} status says the web app is available`, statusList.includes(offer.webStatus));
  check(`cta ${path} status says the stores are upcoming`, statusList.includes(offer.storeStatus));

  const waitlistArea = html.slice(
    html.indexOf('</ul>', html.indexOf('<ul class="floor-hero__status"')),
    html.indexOf('<aside class="station-rail"'),
  );
  check(`cta ${path} store waitlist text`, waitlistArea.includes(offer.waitlist));
  check(
    `cta ${path} store waitlist target`,
    waitlistArea.includes(`href="${offer.waitlistTarget}"`),
    `expected href="${offer.waitlistTarget}"`,
  );

  // Description: 150-160 characters and carrying the primary keyword.
  const metaDescription = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
  check(
    `seo ${path} description length`,
    metaDescription.length >= 150 && metaDescription.length <= 160,
    `got ${metaDescription.length} characters`,
  );
  for (const term of landing.terms) {
    check(
      `seo ${path} description mentions "${term}"`,
      metaDescription.toLowerCase().includes(term.toLowerCase()),
    );
  }

  // Both new FAQ entries must reach the rendered page.
  for (const question of landing.questions) {
    check(`seo ${path} renders FAQ "${question}"`, html.includes(question));
  }

  // Social card completeness: the alt is the only thing a screen reader gets from
  // the image, and the type lets consumers skip a content sniff.
  check(
    `seo ${path} has twitter:image:alt`,
    /<meta name="twitter:image:alt" content="[^"]+">/.test(html),
  );
  check(
    `seo ${path} has og:image:type`,
    /<meta property="og:image:type" content="image\/jpeg">/.test(html),
  );
  check(
    `seo ${path} has og:locale:alternate`,
    /<meta property="og:locale:alternate" content="(?:es_ES|en_GB)">/.test(html),
  );

  // One graph per page. A second block was the old shape; the site now composes
  // every node into a single `@graph` so references resolve inside the document.
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => match[1]);
  check(`seo ${path} has 1 json-ld block`, blocks.length === 1, `got ${blocks.length}`);

  let graph = null;
  try {
    graph = JSON.parse(blocks[0] ?? '{}');
  } catch (error) {
    check(`seo ${path} json-ld parses`, false, String(error));
  }
  check(`seo ${path} json-ld parses`, Boolean(graph));

  const nodes = graph?.['@graph'] ?? [];
  const byType = (type) => nodes.find((node) => node['@type'] === type);
  const app = byType('SoftwareApplication');
  const site = byType('WebSite');
  const org = byType('Organization');

  check(`seo ${path} has Organization`, Boolean(org));
  check(`seo ${path} has WebSite`, Boolean(site));
  check(`seo ${path} has SoftwareApplication`, Boolean(app));

  // The FAQ rich result was retired in May 2026. The page still renders the
  // questions; the schema node is the part that no longer earns anything.
  check(`seo ${path} ships no FAQPage`, !html.includes('"FAQPage"'));

  if (site && org) {
    check(
      `seo ${path} WebSite.publisher resolves to Organization`,
      site.publisher?.['@id'] === org['@id'],
      `got ${site.publisher?.['@id']}`,
    );
  }

  if (app) {
    check(`seo ${path} offer price is "0"`, app.offers?.price === '0', `got ${app.offers?.price}`);
    check(
      `seo ${path} has no aggregateRating`,
      !Object.hasOwn(app, 'aggregateRating'),
    );
    // The stores are announced, not shipped. Web is the only honest platform.
    check(
      `seo ${path} operatingSystem is "Web"`,
      app.operatingSystem === 'Web',
      `got ${app.operatingSystem}`,
    );
    check(
      `seo ${path} inLanguage is ${landing.inLanguage}`,
      app.inLanguage === landing.inLanguage,
      `got ${app.inLanguage}`,
    );
  }
}

// Calculator pages: the same metadata rule as the landing, one H1 (a single topic)
// and a live CTA. Each entry names the term its own copy has to match; the BMI
// descriptions spell the concept out, so the term follows the copy, not the slug.
const CALC_PAGES = [
  { path: '/es/calculadora-1rm/', term: '1rm', guide: '/es/repeticion-maxima/' },
  {
    path: '/en/one-rep-max-calculator/',
    term: 'one rep max',
    guide: '/en/calculate-one-rep-max/',
  },
  {
    path: '/es/calculadora-imc/',
    term: 'índice de masa corporal',
    guide: '/es/quieres-perder-grasa-no-solo-perder-peso/',
  },
  { path: '/en/bmi-calculator/', term: 'body mass index', guide: '/en/lose-fat-not-weight/' },
  {
    path: '/es/calcular-calorias/',
    term: 'calorías',
    guide: '/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/',
  },
  { path: '/en/calorie-calculator/', term: 'calories', guide: '/en/daily-energy-needs/' },
];

for (const { path, term, guide } of CALC_PAGES) {
  const file = fileFor(path);
  if (!existsSync(file)) {
    check(`calc ${path} exists`, false);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const lang = path.startsWith('/en/') ? 'en' : 'es';
  const metaDescription = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';

  const actionGroup = /<div class="calc-page__actions"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
  check(`calc ${path} action says "${APP_CTA[lang]}"`, actionGroup.includes(APP_CTA[lang]));
  check(`calc ${path} action carries the trust line`, actionGroup.includes(APP_TRUST[lang]));

  check(
    `calc ${path} description length`,
    metaDescription.length >= 150 && metaDescription.length <= 160,
    `got ${metaDescription.length} characters`,
  );
  check(`calc ${path} description mentions "${term}"`, metaDescription.toLowerCase().includes(term));
  check(`calc ${path} has exactly one h1`, (html.match(/<h1[\s>]/g) ?? []).length === 1);
  check(`calc ${path} links to the app`, html.includes('https://app.gymlab.dev'));

  // Depth contract: the calculator answers the reader's follow-up questions, not
  // only the formula. The prose block carries the definition, the formula with its
  // variables, a worked example, a comparison table, 4–6 FAQs and the limits, and
  // links the guide that explains the same metric in this locale.
  const prose =
    /<div class="calc-page__prose"[^>]*>([\s\S]*?)<div class="calc-page__actions"/.exec(html)?.[1] ??
    '';
  const proseWords = prose
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:[a-z]+|#\d+);/gi, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  check(`calc ${path} prose has 800+ words`, proseWords >= 800, `got ${proseWords}`);
  for (const section of ['definition', 'formula', 'example', 'comparison', 'faqs', 'limits']) {
    check(
      `calc ${path} prose has the ${section} section`,
      prose.includes(`data-calc-section="${section}"`),
    );
  }
  check(`calc ${path} prose has a comparison table`, /<table\b/.test(prose));
  const faqCount = (prose.match(/<details\b[^>]*\bdata-calc-faq\b/g) ?? []).length;
  check(`calc ${path} prose has 4–6 FAQs`, faqCount >= 4 && faqCount <= 6, `got ${faqCount}`);
  check(`calc ${path} prose links its guide`, prose.includes(`href="${guide}"`), `expected ${guide}`);
  // A unit or label placed on its own line after <output> loses its space: the
  // built page renders "90kg" instead of "90 kg".
  check(
    `calc ${path} keeps a space after every output`,
    !/<\/output>[0-9A-Za-zÀ-ÿ]/.test(html),
  );

  // Each calculator composes its own graph: the site nodes travel with it so no
  // `@id` reference points at a node that lives on another page.
  const schemaBlocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => match[1]);
  check(
    `calc ${path} has 1 json-ld block`,
    schemaBlocks.length === 1,
    `got ${schemaBlocks.length}`,
  );

  let calcNodes = [];
  try {
    calcNodes = JSON.parse(schemaBlocks[0] ?? '{}')['@graph'] ?? [];
  } catch (error) {
    check(`calc ${path} json-ld parses`, false, String(error));
  }
  check(`calc ${path} json-ld parses`, calcNodes.length > 0);

  const calcTypes = calcNodes.map((node) => node['@type']);
  check(`calc ${path} has WebApplication`, calcTypes.includes('WebApplication'));
  check(`calc ${path} has BreadcrumbList`, calcTypes.includes('BreadcrumbList'));
  check(`calc ${path} ships no FAQPage`, !html.includes('"FAQPage"'));

  const calcApp = calcNodes.find((node) => node['@type'] === 'WebApplication');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)">/)?.[1];
  if (calcApp) {
    check(
      `calc ${path} operatingSystem is "Web"`,
      calcApp.operatingSystem === 'Web',
      `got ${calcApp.operatingSystem}`,
    );
    check(
      `calc ${path} app url matches canonical`,
      calcApp.url === canonical,
      `${calcApp.url} vs ${canonical}`,
    );
  }

  const calcIds = new Set(calcNodes.map((node) => node['@id']).filter(Boolean));
  const refs = [];
  const collect = (value) => {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }
    if (Object.keys(value).length === 1 && typeof value['@id'] === 'string') refs.push(value['@id']);
    Object.values(value).forEach(collect);
  };
  calcNodes.forEach(collect);
  const dangling = refs.filter((ref) => !calcIds.has(ref));
  check(`calc ${path} has no dangling @id`, dangling.length === 0, dangling.join(', '));
}

// Every non-site route in ROUTES is a bilingual article. Compare dateModified
// with the matching collection entry for each locale.
const NON_ARTICLE_ROUTE_IDS = new Set([
  'home',
  'privacy',
  'terms',
  'oneRm',
  'bmi',
  'calories',
  'guides',
]);

for (const [id, route] of Object.entries(ROUTES)) {
  if (NON_ARTICLE_ROUTE_IDS.has(id)) continue;

  for (const lang of ['es', 'en']) {
    const path = `/${lang}${route[lang]}/`;
    const sourcePath = join('src', 'content', 'articles', lang, `${route[lang].slice(1)}.md`);
    const source = readFileSync(sourcePath, 'utf8');
    const expectedUpdated = /^updated:\s*"([^"]+)"$/m.exec(source)?.[1];
    const html = readFileSync(fileFor(path), 'utf8');
    const articleEnd = /<aside class="article-end"[^>]*>([\s\S]*?)<\/aside>/.exec(html)?.[0] ?? '';
    check(
      `article ${path} end CTA`,
      articleEnd.includes('href="https://app.gymlab.dev"') && articleEnd.includes(APP_CTA[lang]),
    );
    check(`article ${path} end trust line`, articleEnd.includes(APP_TRUST[lang]));
    const canonical = `${ORIGIN}${path}`;
    const blocks = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map((match) => match[1]);
    let nodes = [];
    let parseError = '';

    try {
      nodes = JSON.parse(blocks[0] ?? '{}')['@graph'] ?? [];
    } catch (error) {
      parseError = String(error);
    }

    const articles = nodes.filter((node) => node['@type'] === 'Article');
    const organizations = nodes.filter((node) => node['@type'] === 'Organization');
    const breadcrumbs = nodes.filter((node) => node['@type'] === 'BreadcrumbList');
    const article = articles[0];
    const organization = organizations[0];
    const breadcrumb = breadcrumbs[0];
    const breadcrumbItems = breadcrumb?.itemListElement ?? [];
    const expectedHub = `${ORIGIN}/${lang}/${lang === 'en' ? 'guides' : 'guias'}/`;
    const problems = [];

    if (blocks.length !== 1 || !nodes.length) problems.push(parseError || `got ${blocks.length} graph blocks`);
    if (articles.length !== 1) problems.push(`expected one Article, got ${articles.length}`);
    if (organizations.length !== 1) problems.push(`expected one Organization, got ${organizations.length}`);
    if (breadcrumbs.length !== 1) problems.push(`expected one BreadcrumbList, got ${breadcrumbs.length}`);
    if (article) {
      if (article.author?.['@id'] !== organization?.['@id']) problems.push('author does not reference Organization');
      if (Object.hasOwn(article, 'datePublished')) problems.push('datePublished must be absent');
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(expectedUpdated ?? '') ||
        article.dateModified !== expectedUpdated
      ) {
        problems.push(`dateModified ${article.dateModified} does not match updated ${expectedUpdated}`);
      }
      if (article.mainEntityOfPage?.['@id'] !== canonical) {
        problems.push(
          `mainEntityOfPage ${article.mainEntityOfPage?.['@id']} does not match ${canonical}`,
        );
      }
    }
    if (
      breadcrumbItems.length !== 3 ||
      breadcrumbItems[0]?.position !== 1 ||
      breadcrumbItems[0]?.name !== 'GymLab' ||
      breadcrumbItems[0]?.item !== `${ORIGIN}/${lang}/` ||
      breadcrumbItems[1]?.position !== 2 ||
      breadcrumbItems[1]?.name !== (lang === 'en' ? 'Guides' : 'Guías') ||
      breadcrumbItems[1]?.item !== expectedHub ||
      breadcrumbItems[2]?.position !== 3 ||
      breadcrumbItems[2]?.name !== article?.headline ||
      breadcrumbItems[2]?.item !== canonical
    ) {
      problems.push(`unexpected breadcrumb ${JSON.stringify(breadcrumbItems)}`);
    }

    check(`article ${path} structured data`, problems.length === 0, problems.join('; '));

    const visibleBreadcrumb = /<nav class="article-breadcrumb" aria-label="([^"]+)"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
    const visibleNav = visibleBreadcrumb?.[2] ?? '';
    const visibleLinks = [...visibleNav.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const visibleItems = [...visibleNav.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
    const currentPage = /<li aria-current="page"[^>]*>([\s\S]*?)<\/li>/.exec(visibleNav)?.[1];
    const visibleTitle = /<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/.exec(html)?.[1];
    const expectedHome = `/${lang}/`;
    const expectedHubPath = `/${lang}${lang === 'en' ? '/guides/' : '/guias/'}`;
    const visibleProblems = [];

    if (!visibleBreadcrumb) visibleProblems.push('missing visible breadcrumb navigation');
    if (visibleBreadcrumb?.[1] !== (lang === 'en' ? 'Breadcrumb navigation' : 'Ruta de navegación')) {
      visibleProblems.push(`unexpected accessible label ${visibleBreadcrumb?.[1]}`);
    }
    if (!/^\s*<ol\b[^>]*>/.test(visibleNav)) visibleProblems.push('breadcrumb must use an ordered list');
    if (visibleItems.length !== 3 || !/^<li aria-current="page"/.test(visibleItems[2]?.[0] ?? '')) {
      visibleProblems.push('breadcrumb must have three ordered entries with the current article last');
    }
    if (
      visibleLinks.length !== 2 ||
      visibleLinks[0]?.[1] !== expectedHome ||
      visibleLinks[0]?.[2] !== 'GymLab' ||
      visibleLinks[1]?.[1] !== expectedHubPath ||
      visibleLinks[1]?.[2] !== (lang === 'en' ? 'Guides' : 'Guías')
    ) {
      visibleProblems.push(`unexpected visible breadcrumb links ${JSON.stringify(visibleLinks)}`);
    }
    if (!currentPage || currentPage.includes('<a ') || currentPage !== visibleTitle) {
      visibleProblems.push('current article must be plain text marked aria-current="page"');
    }

    check(`article ${path} visible breadcrumb`, visibleProblems.length === 0, visibleProblems.join('; '));

    const relatedSection = /<section class="related-guides"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
    const relatedPaths = [...relatedSection.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
      .map((match) => match[1]);
    check(`article ${path} has RelatedGuides`, relatedSection.length > 0);
    check(`article ${path} has six related links`, relatedPaths.length === 6, `got ${relatedPaths.length}`);
    check(
      `article ${path} related links stay in ${lang}`,
      relatedPaths.every((relatedPath) => relatedPath.startsWith(`/${lang}/`)),
      relatedPaths.join(', '),
    );
    check(
      `article ${path} related links exclude itself`,
      relatedPaths.every((relatedPath) => relatedPath !== path),
      relatedPaths.join(', '),
    );
    check(
      `article ${path} related destinations are built`,
      relatedPaths.every((relatedPath) => existsSync(fileFor(relatedPath))),
      relatedPaths.filter((relatedPath) => !existsSync(fileFor(relatedPath))).join(', '),
    );
  }
}

// Orphan pages are invisible: the landing must link to every calculator, and the
// calculators must link to each other, or the surface exists but nobody reaches it.
const CALC_ROUTES = [
  { id: 'oneRm', es: '/calculadora-1rm', en: '/one-rep-max-calculator' },
  { id: 'bmi', es: '/calculadora-imc', en: '/bmi-calculator' },
  { id: 'calories', es: '/calcular-calorias', en: '/calorie-calculator' },
];

// The calculator pair only works both ways: each guide must open its calculator.
const GUIDE_CALC_LINKS = [
  { guide: '/es/repeticion-maxima/', href: '/es/calculadora-1rm/' },
  { guide: '/en/calculate-one-rep-max/', href: '/en/one-rep-max-calculator/' },
  { guide: '/es/cuanta-energia-calorias-necesita-nuestro-cuerpo/', href: '/es/calcular-calorias/' },
  { guide: '/en/daily-energy-needs/', href: '/en/calorie-calculator/' },
  { guide: '/es/quieres-perder-grasa-no-solo-perder-peso/', href: '/es/calculadora-imc/' },
  { guide: '/en/lose-fat-not-weight/', href: '/en/bmi-calculator/' },
];

for (const { guide, href } of GUIDE_CALC_LINKS) {
  const html = readFileSync(fileFor(guide), 'utf8');
  // The Explore panel already links every calculator on every page, so only the
  // article body counts as the guide's own link.
  const bodyStart = html.indexOf('class="article-body"');
  const bodyEnd = html.indexOf('class="article-end"', bodyStart);
  const body = bodyStart === -1 || bodyEnd === -1 ? '' : html.slice(bodyStart, bodyEnd);
  check(`links ${guide} → ${href}`, body.includes(`href="${href}"`), `expected href="${href}" in the article body`);
}

for (const landing of LANDINGS) {
  const html = readFileSync(fileFor(landing.path), 'utf8');
  const lang = landing.path.startsWith('/en/') ? 'en' : 'es';
  const prefix = `/${lang}`;
  const anchor = lang === 'en' ? 'id="calculators"' : 'id="calculadoras"';

  check(`links ${landing.path} anchors the calculators`, html.includes(anchor));
  for (const route of CALC_ROUTES) {
    check(
      `links ${landing.path} → ${route[lang]}`,
      html.includes(`href="${prefix}${route[lang]}/"`),
      `expected href="${prefix}${route[lang]}/"`,
    );
  }
}

for (const lang of ['es', 'en']) {
  for (const route of CALC_ROUTES) {
    const file = fileFor(`/${lang}${route[lang]}/`);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    for (const other of CALC_ROUTES) {
      if (other.id === route.id) continue;
      check(
        `links ${lang}${route[lang]} → ${other[lang]}`,
        html.includes(`href="/${lang}${other[lang]}/"`),
        `expected href="/${lang}${other[lang]}/"`,
      );
    }
  }
}

for (const lang of ['es', 'en']) {
  const file = join(DIST, 'search', `${lang}.json`);
  if (!existsSync(file)) {
    check(`search/${lang}.json exists`, false);
    continue;
  }
  check(`search/${lang}.json exists`, true);

  let entries;
  try {
    entries = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    check(`search/${lang}.json parses`, false, String(error));
    continue;
  }
  check(`search/${lang}.json parses`, true);
  check(`search/${lang}.json is an array`, Array.isArray(entries));

  const list = Array.isArray(entries) ? entries : [];
  for (const group of ['guide', 'section', 'page']) {
    check(
      `search/${lang}.json has ${group} entries`,
      list.some((entry) => entry.group === group),
    );
  }

  // Every page link must open a built file; hub anchors are checked by hand
  // because `fileFor` only resolves full paths.
  for (const entry of list) {
    const href = entry.href;
    if (
      typeof href !== 'string' ||
      href.startsWith('mailto:') ||
      href.includes('#') ||
      !href.startsWith('/')
    ) {
      continue;
    }
    check(`search/${lang}.json href ${href} resolves`, existsSync(fileFor(href)));
  }
}

// The bar is the only site navigation now: every landing must ship the trigger
// and the desktop search, and must not carry section anchors in the header.
for (const landing of LANDINGS) {
  const html = readFileSync(fileFor(landing.path), 'utf8');
  const lang = landing.path.startsWith('/en/') ? 'en' : 'es';
  const start = html.indexOf('<header');
  const header = html.slice(start, html.indexOf('</header>', start));

  check(`header ${landing.path} has the Explorar trigger`, header.includes('data-explore-trigger'));
  check(`header ${landing.path} has the search bar`, header.includes('data-search="bar"'));
  check(`header ${landing.path} has no landing anchors`, !header.includes(`href="/${lang}/#`));

  const shortCta = { es: 'La app', en: 'Open app' }[lang];
  const longLabel = /<span class="site-header__cta-long"[^>]*>([^<]*)<\/span>/.exec(header)?.[1]?.trim();
  const shortLabel = /<span class="site-header__cta-short"[^>]*>([^<]*)<\/span>/.exec(header)?.[1]?.trim();
  check(
    `header ${landing.path} app CTA`,
    header.includes('href="https://app.gymlab.dev"') &&
      longLabel === APP_CTA[lang] &&
      shortLabel === shortCta,
    `got "${longLabel}" / "${shortLabel}"`,
  );
}

const failed = checks.filter((c) => !c.ok);
for (const c of checks) {
  if (!c.ok) console.log(`FAIL  ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
}
console.log(
  `\n${checks.length - failed.length}/${checks.length} i18n checks passed` +
    (failed.length ? ` — ${failed.length} failed` : ''),
);
process.exit(failed.length ? 1 : 0);
