// Spanish copy — the reference version of the site.
// Moved verbatim from the landing components: reword only with owner approval.
export const es = {
  meta: {
    home: {
      title: 'GymLab — App de entrenamiento y progreso',
      description:
        'App de entrenamiento gratis y sin conexión. Planifica tu rutina de gimnasio, registra cada serie y mira tu progreso en gráficos. Pruébala en el navegador.',
    },
    ogImageAlt: 'GymLab — Deja de entrenar de memoria',
  },

  // Shared by every app call to action; the store waitlist keeps its own copy.
  appTrust: 'Sin cuenta · Gratis · Tus datos en tu teléfono',

  header: {
    brandLabel: 'GymLab — inicio',
    navLabel: 'Secciones',
    nav: {
      features: 'Funciones',
      screens: 'Capturas',
      calculators: 'Calculadoras',
      faq: 'FAQ',
    },
    contact: 'Contacto',
    cta: 'Abrir la app',
    ctaShort: 'La app',
    language: {
      label: 'Idioma',
      es: 'Español',
      en: 'English',
    },
  },

  hero: {
    titleLine1: 'Deja de entrenar',
    titleLine2: 'de memoria',
    sub: 'GymLab organiza tu rutina, registra cada serie mientras entrenas y te muestra tu progreso en gráficos. Funciona sin conexión, incluso donde no hay señal.',
    kicker: 'Sin cuenta · Sin conexión · En el navegador',
    caption: 'App real, hoy',
    primaryCta: 'Probar en el navegador',
    secondaryCta: 'Ver funciones',
    statusLabel: 'Disponibilidad',
    availability: [
      { label: 'Disponible', detail: 'App web, sin instalación' },
      { label: 'En preparación', detail: 'Google Play' },
      { label: 'En preparación', detail: 'App Store' },
    ],
  },

  proof: {
    label: 'Datos de GymLab',
    stats: [
      { label: 'Ejercicios con foto', value: '873', word: false },
      { label: 'Plantillas', value: '68', word: false },
      { label: 'Calculadoras', value: '9', word: false },
    ],
  },

  features: {
    anchor: 'features',
    label: 'Funciones',
    title: 'La app de entrenamiento, de la rutina al gráfico',
    // Etiquetas del instrumento de catálogo (decorativo, aria-hidden).
    mini: {
      catalogue: { filters: ['Músculo', 'Equipo', 'Categoría'] },
    },
    items: [
      {
        n: '01',
        title: 'Llega con la rutina lista',
        text: 'Elige objetivo y nivel, parte de una de las 68 plantillas y ajusta días, ejercicios y series a tu semana.',
      },
      {
        n: '02',
        title: 'Registra sin cortar el ritmo',
        text: 'Peso, repeticiones y descanso con temporizador integrado. La siguiente serie empieza con un solo toque.',
      },
      {
        n: '03',
        title: 'Mira qué sube y qué se estancó',
        text: 'Gráficos por ejercicio, grupo muscular y periodo. Ves el progreso y también los meses sin avance.',
      },
      {
        n: '04',
        title: 'Calculadoras con las cuentas de la app',
        text: 'IMC, calorías y macros, 1RM, grasa corporal, agua y medidas. Las mismas fórmulas, en la web y dentro de la app.',
      },
      {
        n: '05',
        title: '873 ejercicios con foto',
        text: 'Catálogo completo con filtros por músculo, equipo y categoría. Encuentras el ejercicio antes de la primera serie.',
      },
      {
        n: '06',
        title: 'Tu espejo, con memoria',
        text: 'Guarda fotos de progreso y compara cómo cambió tu físico con el tiempo.',
      },
      {
        n: '07',
        title: 'Pasos y dispositivos, conectados',
        text: 'Pasos diarios, widgets para Android y sincronización con tus dispositivos. El movimiento fuera del gimnasio también suma.',
      },
      {
        n: '08',
        title: 'Logros que sostienen la constancia',
        text: 'Rachas, objetivos y logros. Un empujón para volver el día que no tienes ganas.',
      },
    ],
  },

  showcase: {
    anchor: 'capturas',
    label: 'Capturas',
    title: 'Así se ve mientras entrenas',
    shots: [
      {
        caption: 'Tu plan activo, la racha y la semana en curso',
        alt: 'Captura de GymLab: pantalla de entrenamiento con el plan activo, la racha actual y el calendario de la semana.',
      },
      {
        caption: 'Rutina armada por objetivo, nivel y días',
        alt: 'Captura de GymLab: rutinas con el plan armado por objetivo, nivel y días disponibles.',
      },
      {
        caption: 'Progreso real, en gráficas',
        alt: 'Captura de GymLab: estadísticas con el volumen semanal, la racha y el objetivo de la semana a partir de tu historial.',
      },
    ],
  },

  privacy: {
    anchor: 'privacidad',
    label: 'Privacidad',
    title: 'Tus datos viven en tu teléfono',
    text: 'GymLab guarda tu historial en el dispositivo. Entrenas sin crear una cuenta y tus datos no se comparten con terceros.',
    link: 'Leer la política de privacidad →',
    tags: {
      top: 'Sin cuenta',
      bottom: 'En el dispositivo',
      topDetail: 'Sin registro',
      bottomDetail: 'Sin servidores',
    },
  },

  faq: {
    anchor: 'faq',
    label: 'FAQ',
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Funciona sin conexión?',
        a: 'Sí. Puedes entrenar, registrar series y consultar tu historial sin internet. Todo queda guardado en tu teléfono.',
      },
      {
        q: '¿Dónde se guardan mis datos?',
        a: 'En tu teléfono. GymLab no te pide una cuenta para entrenar y tu historial no se sube a servidores de terceros. El detalle está en la política de privacidad.',
      },
      {
        q: '¿Sirve si estoy empezando?',
        a: 'Sí. Eliges nivel y objetivo, y una plantilla te marca por dónde empezar. También puedes crear tu rutina desde cero.',
      },
      {
        q: '¿Qué incluye el catálogo de ejercicios?',
        a: '873 ejercicios con foto, filtrables por músculo, categoría y equipamiento.',
      },
      {
        q: '¿Cuándo y en qué tiendas sale?',
        a: 'La app web ya funciona en app.gymlab.dev y no necesita instalación. Estamos preparando el lanzamiento en Google Play y App Store; si quieres enterarte el día uno, escríbenos a gymlab@gymlab.dev.',
      },
      {
        q: '¿GymLab es gratis?',
        a: 'Sí. GymLab es gratis: puedes entrenar, registrar tus series y consultar tu historial sin pagar nada.',
      },
      {
        q: '¿Necesito crear una cuenta?',
        a: 'No. Abres la app y entrenas: sin registro, sin correo y sin contraseña.',
      },
    ],
  },

  closing: {
    anchor: 'cierre',
    label: 'Cierre',
    title: 'Deja de entrenar de memoria',
    text: 'La app web ya funciona en el navegador. Google Play y App Store todavía están en preparación; si quieres enterarte el día que llegue a las tiendas, escríbenos a gymlab@gymlab.dev.',
    cta: 'Avísame cuando llegue a las tiendas',
    mailtoSubject: 'GymLab: avísame cuando llegue a las tiendas',
    stamp: 'Próximamente',
    mark: 'GYMLAB',
  },

  footer: {
    brandLabel: 'GymLab — inicio',
    tagline: 'Entrena con un plan. Mira tu progreso.',
    navLabel: 'Legal y contacto',
    links: {
      privacy: 'Privacidad',
      terms: 'Términos',
      cookies: 'Cookies',
      contact: 'Contacto',
    },
    meta: 'Piso 1 · GymLab.dev',
  },

  calc: {
    oneRepMax: {
      meta: {
        title: 'Calculadora de 1RM (repetición máxima) — GymLab',
        description:
          'Calcula tu 1RM con las fórmulas de Epley y Brzycki. Introduce el peso y las repeticiones y obtén tu repetición máxima estimada al instante. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de 1RM',
      sub: 'Tu repetición máxima estimada con dos fórmulas, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus datos',
        weight: 'Peso levantado',
        weightUnit: 'kg',
        weightHint: 'El peso de una serie que hayas completado con buena técnica.',
        reps: 'Repeticiones',
        repsUnit: 'reps',
        repsHint: 'Entre 1 y 10 da la mejor estimación.',
      },
      result: {
        legend: 'Repetición máxima estimada',
        epley: 'Epley',
        brzycki: 'Brzycki',
        delta: 'Diferencia',
        deltaHint: 'Brzycki menos Epley.',
        unit: 'kg',
        empty: 'Introduce el peso y las repeticiones.',
        invalid: 'Revisa los datos: el peso y las repeticiones deben ser mayores que cero.',
        unreachable: 'Con 37 repeticiones o más, la fórmula de Brzycki no es válida.',
      },
      definition: {
        title: 'Qué es el 1RM',
        body: [
          'La repetición máxima, o 1RM, es el peso más alto que puedes levantar una sola vez con buena técnica. Responde a una pregunta concreta: cuánta fuerza tienes en un ejercicio y un día determinados. El 1RM de press de banca no dice nada del de sentadilla, y el de una máquina no se traslada tal cual a la barra libre.',
          'Se usa sobre todo para programar cargas. Si tu 1RM estimado en press de banca son 93,5 kg, una serie al 80 % ronda los 75 kg y una al 70 % ronda los 65 kg. Esa proporción te deja elegir el peso sin probar un máximo real cada semana. El cálculo parte de una serie submáxima que ya has completado, así que no añade riesgo a la sesión.',
        ],
      },
      guide: {
        label: 'Cómo calcular y usar tu repetición máxima',
        text: 'explica los rangos de repeticiones que funcionan, cómo repartir los porcentajes en una rutina y cuándo conviene probar el máximo de verdad.',
      },
      formula: {
        title: 'Las dos fórmulas y sus variables',
        body: [
          'La calculadora aplica dos estimaciones clásicas sobre el mismo par de datos y muestra las dos para que veas cuánto se separan. Epley es la más simple; Brzycki es la que usa el registro de récords de la app.',
        ],
        expression:
          'Epley: 1RM = peso × (1 + repeticiones / 30) · Brzycki: 1RM = peso × 36 / (37 − repeticiones)',
        variables: [
          'peso: la carga en kilos de una serie completada con buena técnica, no el peso de un intento fallido.',
          'repeticiones: las repeticiones completas de esa serie. Entre 1 y 10 dan la mejor estimación.',
          '1RM: el resultado en kilos. Epley se redondea al medio kilo más cercano y Brzycki a una décima.',
          'La diferencia del resultado es Brzycki menos Epley, en kilos.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Tomemos el ejemplo que aparece al abrir la página: 80 kg levantados durante 5 repeticiones.',
          'Epley: 5 / 30 = 0,1667, así que 1 + 0,1667 = 1,1667. Después, 80 × 1,1667 = 93,33, que se redondea a 93,5 kg.',
          'Brzycki: 37 − 5 = 32, así que 36 / 32 = 1,125. Después, 80 × 1,125 = 90 kg exactos.',
          'La diferencia es 90 − 93,5 = −3,5 kg: con cinco repeticiones, Brzycki queda 3,5 kg por debajo de Epley. La página muestra 93,5, 90 y −3,5 nada más cargar. A partir de ahí, el 80 % de 93,5 kg son 74,8 kg, que en la práctica se redondean a la placa más cercana.',
        ],
      },
      comparison: {
        title: 'Epley, Brzycki o probar el máximo',
        intro:
          'Las tres vías terminan en un número en kilos. Se diferencian en el coste, el riesgo y la distancia hasta el peso que podrías levantar una vez.',
        head: ['Método', 'Qué mide', 'Cuándo ayuda', 'Dónde engaña'],
        rows: [
          [
            'Epley',
            '1RM estimado con peso × (1 + repeticiones / 30).',
            'Estimación rápida con una serie de 3 a 10 repeticiones; tiende a quedar algo por encima.',
            'Se aleja por encima de 10 repeticiones y el resultado se redondea al medio kilo.',
          ],
          [
            'Brzycki',
            '1RM estimado con peso × 36 / (37 − repeticiones).',
            'El rango de 3 a 10 repeticiones que usa el registro de la app; suele ser algo conservadora.',
            'Deja de existir a las 37 repeticiones, y con series muy ligeras subestima el máximo.',
          ],
          [
            'Prueba directa',
            'El peso máximo levantado una vez de verdad.',
            'Es el número real; útil en competición, con jueces y personas de apoyo.',
            'Cansa mucho, exige un calentamiento completo y buena técnica, y un mal día da un máximo falso.',
          ],
        ],
      },
      percentages: {
        title: 'Qué significa cada porcentaje de tu 1RM',
        intro:
          'Con el número en la mano, lo útil es la tabla. Redondea al disco que puedas cargar y toma las repeticiones como aproximaciones, no como reglas.',
        head: ['Porcentaje del 1RM', 'Repeticiones aproximadas', 'Para qué sirve'],
        rows: [
          ['100 %', '1', 'El máximo: un intento de competición o una prueba controlada.'],
          ['95 %', '2', 'Series de una y dos repeticiones para ganar fuerza.'],
          ['90 %', '4', 'El rango de trabajo más rentable para fuerza.'],
          ['85 %', '6', 'Hipertrofia pesada con pocas repeticiones.'],
          ['80 %', '8', 'La mezcla en la que vive la mayoría de los programas de fuerza.'],
          ['75 %', '10', 'Volumen clásico de hipertrofia.'],
          ['70 %', '12', 'Acumular volumen sin castigar las articulaciones.'],
          ['65 %', '15', 'Series metabólicas y trabajo de técnica.'],
          ['60 %', '20', 'Resistencia muscular y series de calentamiento.'],
        ],
        note: 'Las repeticiones por porcentaje cambian con el ejercicio, el descanso y tu proporción de fibras. Ocho repeticiones al 80 % en press de banca es normal; las mismas en sentadilla son una sesión dura.',
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Para qué sirve el 1RM si no compito?',
            a: 'Marca la carga de todas las demás series. Con el máximo puedes trabajar al 70, 80 o 90 % y saber qué poner en la barra. También te da una fuerza relativa: divide el 1RM entre tu peso corporal y compara ese cociente contigo mismo meses después.',
          },
          {
            q: '¿Cuántas repeticiones conviene usar?',
            a: 'Entre 3 y 5 está el rango más fiable: la serie pesa lo suficiente para parecerse al máximo y lo suficiente para completarla con técnica. Hasta 10 repeticiones la estimación sigue siendo útil. Por encima de 10, el cansancio y la resistencia pesan más que la fuerza y las dos fórmulas se separan de la realidad.',
          },
          {
            q: '¿Por qué Epley y Brzycki dan números distintos?',
            a: 'Porque las curvas no son iguales. Con 100 kg y 10 repeticiones, Epley da 133,5 kg y Brzycki 133,3 kg, casi lo mismo. Por debajo de 10 repeticiones Epley queda algo por encima; a partir de 11 ocurre lo contrario. Ninguna es la verdad exacta: son dos estimaciones con errores distintos.',
          },
          {
            q: '¿Cada cuánto conviene actualizar el 1RM?',
            a: 'Cada 4 u 8 semanas, o cuando una serie con el mismo peso te salga con dos repeticiones más. Repite con el mismo ejercicio, un calentamiento parecido y descanso completo. Un cambio de 2 o 3 kilos entra dentro del ruido diario.',
          },
          {
            q: '¿Es lo mismo una calculadora de 1RM que una de repetición máxima?',
            a: 'Sí. Repetición máxima, 1RM y una repetición máxima nombran el mismo número, y cualquiera de esas calculadoras hace lo mismo: toma una serie que hayas completado y estima la repetición más pesada que podrías levantar. Esta página muestra dos fórmulas a la vez para que veas la diferencia entre ambas.',
          },
          {
            q: '¿A qué porcentaje de mi 1RM conviene entrenar?',
            a: 'La fuerza se trabaja sobre todo entre el 80 y el 90 %, la hipertrofia entre el 65 y el 80 %. Por debajo del 60 % el límite es la resistencia y no la fuerza, así que el porcentaje deja de orientar la sesión.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Por encima de 10 repeticiones las dos fórmulas se separan de la realidad y la estimación deja de ser fiable.',
          'La fórmula de Brzycki pierde sentido al acercarse a 37 repeticiones; a partir de ahí el resultado es 0.',
          'Una estimación no sustituye una prueba presencial con supervisión.',
          'El número cambia con el ejercicio, la máquina, el recorrido y la fatiga del día; úsalo como referencia de programación, no como marca oficial.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },

    imc: {
      meta: {
        title: 'Calculadora de IMC (índice de masa corporal) — GymLab',
        description:
          'Calcula tu índice de masa corporal y mira en qué rango de la OMS estás. Solo necesitas peso y altura, y el resultado sale al instante. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de IMC',
      sub: 'Índice de masa corporal con los rangos de la OMS, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus datos',
        weight: 'Peso',
        weightUnit: 'kg',
        weightHint: 'El peso que marca la balanza, sin redondear.',
        height: 'Altura',
        heightUnit: 'cm',
        heightHint: 'En centímetros. Por ejemplo, 178.',
      },
      result: {
        legend: 'Tu índice de masa corporal',
        value: 'IMC',
        category: 'Rango OMS',
        unit: '',
        invalid: 'Revisa los datos: el peso y la altura deben ser mayores que cero.',
        categories: {
          underweight: 'Bajo peso',
          normal: 'Peso normal',
          overweight: 'Sobrepeso',
          obese: 'Obesidad',
        },
      },
      definition: {
        title: 'Qué mide el IMC',
        body: [
          'El índice de masa corporal (IMC) es una cifra que relaciona el peso con la altura. Responde a una pregunta concreta: si tu peso es bajo, normal, alto o muy alto para tu estatura. Se calcula con dos datos que cualquiera puede medir en casa y se compara con los rangos de la OMS. No describe la composición corporal.',
          'Para un adulto, los cuatro rangos son: por debajo de 18,5 bajo peso; de 18,5 a 24,9 peso normal; de 25 a 29,9 sobrepeso; y 30 o más obesidad. Los límites importan. Un 18,5 entra en peso normal y un 25,0 ya es sobrepeso.',
          'La fórmula es antigua: Adolphe Quetelet la propuso en el siglo XIX para describir poblaciones, y la OMS adoptó los rangos para el cribado de adultos. Ese origen explica por qué solo necesita peso y altura.',
        ],
      },
      guide: {
        label: 'Cómo perder grasa y no solo peso',
        text: 'explica cómo leer el IMC junto a la cintura y el porcentaje de grasa cuando el número no cuadra con lo que ves.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'El IMC divide el peso en kilos entre la altura en metros elevada al cuadrado. La altura se introduce en centímetros porque es como se mide en casa, y la calculadora la convierte antes de operar.',
        ],
        expression: 'IMC = peso (kg) / altura (m)²',
        variables: [
          'peso: el peso en kilos que marca la báscula, sin redondear.',
          'altura: la altura en centímetros. Se divide entre 100 para pasarla a metros.',
          'altura²: la altura en metros multiplicada por sí misma, en metros cuadrados.',
          'IMC: el resultado en kg/m², redondeado a una décima.',
          'Comprobación de unidades: 80 kg y 1,80 m dan 80 / 3,24 = 24,7 kg/m².',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Tomemos el ejemplo que aparece al abrir la página: 80 kg y 180 cm.',
          'Primero, la altura en metros: 180 / 100 = 1,80 m. Después, el cuadrado: 1,80 × 1,80 = 3,24 m². Ahora el peso entre esa superficie: 80 / 3,24 = 24,69. Redondeado a una décima, 24,7.',
          'Con los rangos de la OMS, 24,7 es peso normal porque se queda por debajo de 25. El mismo peso con 170 cm daría 80 / 2,89 = 27,7, ya en sobrepeso. Diez centímetros mueven la categoría sin que cambie ni un kilo.',
        ],
      },
      comparison: {
        title: 'IMC frente a otras medidas',
        intro:
          'El IMC es una primera pregunta barata y rápida. Cuando el número no cuadra con lo que ves, estas tres medidas se complementan: una dice cuánto peso llevas para tu altura, otra dónde está la grasa y otra cuánta tienes.',
        head: ['Método', 'Qué mide', 'Cuándo ayuda', 'Dónde engaña'],
        rows: [
          [
            'IMC',
            'Peso en relación con la altura, en kg/m².',
            'Cribado rápido en adultos y seguimiento de una tendencia con la misma báscula.',
            'No separa músculo de grasa ni dice dónde se acumula; una persona muy musculosa puede salir en sobrepeso.',
          ],
          [
            'Índice cintura-altura',
            'Perímetro de la cintura dividido por la altura, en la misma unidad.',
            'Añade la grasa abdominal, que el IMC no localiza; basta una cinta métrica.',
            'Depende de dónde se coloque la cinta y de la postura; en cinturas muy anchas o muy estrechas pierde precisión.',
          ],
          [
            'Porcentaje de grasa corporal',
            'Proporción del peso que corresponde a grasa, según el método usado.',
            'Describe la composición y permite seguir el cambio durante una definición.',
            'Cada método tiene su error: los pliegues dependen de la técnica, la bioimpedancia del agua y la hora, y la DEXA es la referencia más cara.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿El IMC sirve si entreno con pesas?',
            a: 'Sirve como punto de partida, pero no como veredicto. Un hombre de 80 kg y 180 cm con bastante músculo sale en 24,7 y puede estar en su mejor forma. Otro con la misma altura y menos músculo puede repetir ese número con más grasa. Antes de sacar conclusiones, suma la cintura y el porcentaje de grasa.',
          },
          {
            q: '¿Qué peso me corresponde con mi altura?',
            a: 'El IMC no da un peso único: da una banda. Con 180 cm, el rango normal va de 59,9 kg (18,5 × 3,24) a 80,7 kg (24,9 × 3,24). Cualquier peso dentro de esa franja produce un IMC entre 18,5 y 24,9, y el número exacto no distingue grasa de músculo.',
          },
          {
            q: '¿Por qué no se usa en menores de 18 años?',
            a: 'Porque el cuerpo cambia de composición mientras crece. En niños y adolescentes se usan percentiles de IMC por edad y sexo; los rangos de adulto no se aplican tal cual.',
          },
          {
            q: '¿Cada cuánto conviene medirlo?',
            a: 'Una vez por semana o por mes, siempre en las mismas condiciones: por la mañana, después de ir al baño, con la misma báscula y sin ropa de abrigo. El peso cambia un kilo o más a lo largo del día por agua y comida, y ese ruido no dice nada del progreso.',
          },
          {
            q: '¿Un IMC alto es un diagnóstico?',
            a: 'No. Es una señal para mirar más allá. El profesional sanitario valora la cintura, la tensión, una analítica y los hábitos; la calculadora solo ordena el primer dato.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No distingue músculo de grasa: alguien con mucha masa muscular puede salir «obesidad» con un porcentaje de grasa bajo.',
          'No está pensado para menores de 18 años, embarazo ni personas con amputaciones.',
          'Si entrenas en serio, el porcentaje de grasa dice mucho más que el IMC.',
          'No dice dónde se acumula la grasa: dos personas con el mismo IMC pueden tener cinturas muy distintas.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },

    calories: {
      meta: {
        title: 'Calculadora de calorías diarias (TDEE) — GymLab',
        description:
          'Calcula tus calorías diarias con Mifflin-St Jeor: mantenimiento, déficit y superávit según tu nivel de actividad. Es gratis, sin cuenta y sin conexión.',
      },
      label: 'Calculadora',
      title: 'Calcular calorías diarias',
      sub: 'Gasto energético diario con Mifflin-St Jeor, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus datos',
        weight: 'Peso',
        weightUnit: 'kg',
        weightHint: 'El peso que marca la balanza.',
        height: 'Altura',
        heightUnit: 'cm',
        heightHint: 'En centímetros. Por ejemplo, 178.',
        age: 'Edad',
        ageUnit: 'años',
        ageHint: 'En años cumplidos.',
        sex: 'Sexo',
        sexHint: 'La ecuación usa un término distinto para cada uno.',
        sexOptions: {
          male: 'Hombre',
          female: 'Mujer',
        },
        activity: 'Nivel de actividad',
        activityOptions: {
          sedentary: 'Sedentario (poco o nada de ejercicio)',
          light: 'Ligeramente activo (1–3 días/semana)',
          moderate: 'Moderadamente activo (3–5 días/semana)',
          active: 'Activo (6–7 días/semana)',
          veryActive: 'Muy activo (entrenamiento intenso diario)',
        },
      },
      result: {
        legend: 'Tus calorías diarias',
        bmr: 'Metabolismo basal',
        tdee: 'Mantenimiento',
        deficit: 'Déficit',
        surplus: 'Superávit',
        unit: 'kcal',
        invalid: 'Revisa los datos: peso, altura y edad deben ser mayores que cero.',
      },
      definition: {
        title: 'Qué es el gasto energético diario',
        body: [
          'El gasto energético diario total (TDEE, por sus siglas en inglés) es la energía que usas en un día completo. Incluye el metabolismo basal, el coste de digerir la comida, el movimiento espontáneo y el entrenamiento. Responde a la pregunta de cuántas calorías necesitas para mantener el peso, y de ahí salen el déficit y el superávit.',
          'La calculadora estima primero el metabolismo basal (BMR): lo que gastarías tumbado todo el día. Después lo multiplica por un factor de actividad. El resultado se redondea a kcal enteras, y el déficit y el superávit se calculan sobre ese número.',
        ],
      },
      guide: {
        label: 'Cuánta energía necesita tu cuerpo',
        text: 'recorre el gasto diario con más detalle y explica de dónde sale cada caloría y cómo ajustar la estimación con la báscula.',
      },
      formula: {
        title: 'La ecuación, los factores y las variables',
        body: [
          'La ecuación de Mifflin-St Jeor usa el peso, la altura, la edad y el sexo para estimar el metabolismo basal. La calculadora aplica esta misma versión, con coeficientes separados para hombre y mujer.',
        ],
        expression:
          'Hombre: BMR = 10 × peso + 6,25 × altura − 5 × edad + 5 · Mujer: BMR = 10 × peso + 6,25 × altura − 5 × edad − 161',
        variables: [
          'peso: en kilos.',
          'altura: en centímetros.',
          'edad: en años cumplidos.',
          'BMR: en kcal por día.',
          'TDEE = BMR × factor de actividad. Factores: 1,2 sedentario; 1,375 ligero; 1,55 moderado; 1,725 activo; 1,9 muy activo.',
          'Déficit = TDEE − min(20 % del TDEE, 500 kcal). Superávit = TDEE × 1,15.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Tomemos el ejemplo que aparece al abrir la página: 80 kg, 180 cm, 30 años, hombre y actividad moderada.',
          'Metabolismo basal: 10 × 80 = 800; 6,25 × 180 = 1125; 5 × 30 = 150. La suma es 800 + 1125 − 150 + 5 = 1780 kcal.',
          'Gasto diario: 1780 × 1,55 = 2759 kcal. Ese es el mantenimiento.',
          'Déficit: el 20 % de 2759 son 551,8, que se redondean a 552; el tope de 500 manda, así que la resta es 2759 − 500 = 2259 kcal.',
          'Superávit: 2759 × 1,15 = 3172,85, redondeado a 3173 kcal.',
          'El término del sexo es la única diferencia entre las dos ecuaciones. Con los mismos datos y el término femenino, el metabolismo basal baja a 1614 kcal y el mantenimiento a 2502 kcal, 257 kcal menos.',
        ],
      },
      comparison: {
        title: 'Mifflin-St Jeor, Harris-Benedict y el multiplicador',
        intro:
          'Las tres piezas se usan juntas: una ecuación estima el metabolismo, un multiplicador lo convierte en gasto diario y la báscula corrige el conjunto. Ninguna de las tres mide tu cuerpo directamente.',
        head: ['Método', 'Qué mide', 'Cuándo ayuda', 'Dónde engaña'],
        rows: [
          [
            'Mifflin-St Jeor',
            'Metabolismo basal a partir de peso, altura, edad y sexo.',
            'Punto de partida para adultos; es la ecuación que usa la app.',
            'No mira la composición corporal; en personas muy musculares suele quedarse corta.',
          ],
          [
            'Harris-Benedict (revisada)',
            'Lo mismo, con los coeficientes actualizados en 1984.',
            'Comparar con cálculos antiguos o con herramientas que aún la usan.',
            'Tiende a sobreestimar el gasto en la población actual y suele quedar por encima de Mifflin.',
          ],
          [
            'Multiplicador de actividad',
            'Convierte el BMR en TDEE con un factor de 1,2 a 1,9.',
            'Traduce una semana normal en un número manejable.',
            'Es una media de población, no tu gasto: dos personas con el mismo trabajo y el mismo gimnasio pueden diferir en cientos de kcal.',
          ],
        ],
      },
      targets: {
        title: 'Cuántas calorías según tu objetivo',
        intro:
          'El mantenimiento no es el resultado final: es el punto desde el que se mueve el número según lo que busques. Estos ajustes son los rangos habituales, y la báscula corrige lo que la fórmula no sabe de ti.',
        head: ['Objetivo', 'Ajuste sobre el mantenimiento', 'Qué esperar'],
        rows: [
          ['Perder grasa rápido', '20 a 25 % menos', 'Medio kilo a un kilo por semana; con más déficit empieza a costar músculo.'],
          ['Perder grasa sin prisa', '10 a 15 % menos', 'Medio kilo por semana y mejor rendimiento en el entrenamiento.'],
          ['Mantener', 'Sin ajuste', 'El peso se queda igual y el trabajo va a la composición corporal.'],
          ['Ganar masa muscular', '10 a 15 % más', 'Medio kilo al mes en un intermedio; con más superávit, la mayor parte se va a grasa.'],
        ],
        note: 'Un kilo de grasa son unas 7.700 kcal, pero el organismo no es una calculadora: se corrige con la tendencia de la báscula en dos o tres semanas, no con la lectura de un día.',
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Qué diferencia hay entre metabolismo basal y gasto diario?',
            a: 'El basal es lo que gastas en reposo absoluto, tumbado y sin moverte. El gasto diario añade la digestión, el movimiento espontáneo y el entrenamiento. En el ejemplo de la página, el basal son 1780 kcal y el gasto diario 2759: la diferencia son 979 kcal de actividad.',
          },
          {
            q: '¿Por qué mi resultado no coincide con lo que como?',
            a: 'Porque es una estimación poblacional. Cambian el movimiento diario, la eficiencia al entrenar y el error al contar raciones. Usa el número como punto de partida durante dos o tres semanas y corrígelo con la tendencia del peso.',
          },
          {
            q: '¿Cuánto déficit puedo sostener?',
            a: 'La calculadora aplica un 20 % con un tope de 500 kcal, que es un ritmo moderado. Un déficit menor es más lento y más fácil de mantener; uno mayor exige seguimiento profesional. Si el peso baja muy rápido o el entrenamiento se desploma, el déficit es demasiado grande.',
          },
          {
            q: '¿Qué nivel de actividad elijo?',
            a: 'El que refleje tu semana completa, incluido el trabajo y los desplazamientos. Si dudas entre dos, elige el menor y ajusta con la báscula: es más fácil subir 150 kcal que descubrir que el déficit era falso.',
          },
          {
            q: '¿La edad cambia mucho el resultado?',
            a: 'Cada año resta 5 kcal al metabolismo basal. Diez años son 50 kcal al día con el mismo peso y la misma altura, una diferencia pequeña frente al error del multiplicador. El movimiento y la masa muscular pesan más que la edad.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Es una estimación poblacional: tu gasto real puede desviarse y se corrige con lo que marque la báscula en dos o tres semanas.',
          'El déficit se corta en 500 kcal para no comprometer el músculo.',
          'No sustituye una valoración dietética profesional.',
          'No tiene en cuenta embarazo, medicación ni enfermedades; en esos casos la estimación no basta.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    water: {
      meta: {
        title: 'Calculadora de agua diaria — GymLab',
        description:
          'Calcula cuánta agua beber al día según tu peso y los minutos de ejercicio. Base de 30 ml/kg, recarga de 0,6 L por hora y vasos de 250 ml. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de agua diaria',
      sub: 'Cuánta agua beber al día según tu peso y el ejercicio, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus datos',
        weight: 'Peso',
        weightUnit: 'kg',
        weightHint: 'El peso que marca la báscula, sin redondear.',
        minutes: 'Ejercicio intenso',
        minutesUnit: 'min',
        minutesHint: 'Minutos de ejercicio que te hacen sudar. Si no entrenas, deja 0.',
      },
      result: {
        legend: 'Tu agua diaria',
        liters: 'Agua al día',
        glasses: 'Vasos de 250 ml',
        unitL: 'L',
        unitGlass: 'vasos',
        invalid: 'Revisa el peso: debe ser mayor que cero.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La calculadora estima el agua que necesitas al día a partir de dos datos: tu peso y los minutos de ejercicio intenso. La base son 30 ml por kilo de peso corporal, el extremo bajo del rango de 30 a 35 ml/kg que usan las guías de hidratación para adultos activos. Encima se suma una recarga de 0,6 litros por cada hora de ejercicio que te hace sudar.',
          'El resultado es una referencia de partida, no una orden. La sed, el color de la orina, el clima, la ropa y la tasa de sudor cambian la cuenta. Dos personas del mismo peso pueden necesitar cantidades distintas en la misma sesión, y la misma persona no necesita lo mismo un día de descanso que una tarde de calor.',
          'La página separa el agua de las bebidas deportivas y del resto de líquidos. Un café o una infusión cuentan para el total; el alcohol y las bebidas muy azucaradas no son una buena base. Si sudas mucho o entrenas más de una hora, la reposición de sales también entra en juego y conviene consultar una guía específica.',
        ],
      },
      guide: {
        label: 'Hidratación y entrenamiento',
        text: 'explica cómo reponer líquidos antes, durante y después de una sesión, y cómo leer la sed y el color de la orina.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'La base se calcula en litros: 30 ml por kilo equivalen a 0,03 litros por kilo. Para 80 kg, la base son 2,4 litros. La recarga usa 0,6 litros por hora, así que 60 minutos añaden 0,6 litros y 30 minutos añaden 0,3.',
          'La calculadora redondea el resultado a una décima de litro. Los vasos son de 250 ml y se redondean hacia arriba, porque no tiene sentido partir un vaso a la mitad para cumplir una cifra.',
        ],
        expression: 'Agua = 30 ml × peso (kg) / 1000 + 0,6 L × horas de ejercicio',
        variables: [
          'peso: el peso corporal en kilos. La base son 30 ml por kilo.',
          'minutos: el tiempo de ejercicio intenso. Se divide entre 60 para pasarlo a horas.',
          '0,6 L/h: la recarga por hora de ejercicio que produce sudor.',
          'vaso: 250 ml. El número de vasos se redondea hacia arriba.',
          'Comprobación de unidades: 80 kg y 60 minutos dan 2,4 + 0,6 = 3,0 litros.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Tomemos el ejemplo que aparece al abrir la página: 80 kg y 60 minutos de ejercicio. La base es 80 × 30 = 2400 ml, es decir, 2,4 litros. La recarga es 1 hora × 0,6 = 0,6 litros. El total son 3,0 litros al día.',
          'En vasos de 250 ml, 3,0 litros son 12 vasos exactos. Si el mismo peso no entrena, el resultado baja a 2,4 litros y 10 vasos. Con 60 kg y 30 minutos, la base es 1,8 litros y la recarga 0,3: 2,1 litros, que son 9 vasos porque 8,4 se redondea hacia arriba.',
          'La diferencia entre los tres casos muestra lo importante: el peso manda en la base y el ejercicio manda en la recarga. Cambiar 20 kg mueve 0,6 litros de base; una hora de sudor mueve otros 0,6. Ninguno de los dos datos justifica beber de más por costumbre.',
        ],
      },
      comparison: {
        title: 'Agua, sed y bebidas deportivas',
        intro:
          'La cifra de la calculadora es una base. Estas tres referencias ayudan a ajustarla sin convertir la hidratación en una obsesión.',
        head: ['Referencia', 'Qué aporta', 'Cuándo ayuda', 'Dónde falla'],
        rows: [
          [
            'Cálculo por peso',
            'Una base de 30 ml/kg más la recarga por ejercicio.',
            'Da un punto de partida en días normales y con una rutina estable.',
            'No conoce tu sudor, el clima ni la ropa; se queda corto o largo en días extremos.',
          ],
          [
            'Sed y color de orina',
            'La señal más directa de que el cuerpo pide líquido.',
            'Ajusta la base durante el día, sobre todo en descansos y comidas.',
            'La sed llega tarde en personas mayores o muy concentradas; la orina también cambia por vitaminas y alimentos.',
          ],
          [
            'Bebida deportiva',
            'Agua, sales y azúcar en una proporción pensada para esfuerzos largos.',
            'Sesiones de más de una hora con sudor abundante o calor.',
            'En una sesión corta o en reposo suma azúcar y calorías sin necesidad.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿El café o el té cuentan para el agua diaria?',
            a: 'Sí. La mayor parte del café y del té es agua, y en cantidades habituales la cafeína no compensa la hidratación. Lo que no cuenta igual es el alcohol: no es una buena base para reponer líquidos y puede aumentar la pérdida.',
          },
          {
            q: '¿Puedo beber toda el agua de una vez?',
            a: 'No es lo ideal. Reparte la cantidad entre las comidas, el entrenamiento y el resto del día. Los riñones gestionan bien el agua que llega de forma gradual; un litro de golpe solo molesta y no mejora la hidratación.',
          },
          {
            q: '¿Qué hago si sudo mucho?',
            a: 'Pésate antes y después de una sesión: cada kilo perdido son aproximadamente un litro de líquido. Repón con agua y, si la sesión pasa de una hora o el sudor es muy salado, valora una bebida con sales. La calculadora no puede adivinar tu tasa de sudor.',
          },
          {
            q: '¿Sirve para niños, embarazo o personas mayores?',
            a: 'No está pensada para esos casos. Las necesidades cambian con la edad, el embarazo, la lactancia y algunas enfermedades. En esos grupos conviene seguir la indicación de un profesional en lugar de una fórmula general.',
          },
          {
            q: '¿Se puede beber demasiada agua?',
            a: 'Sí. Beber más de lo que los riñones pueden eliminar diluye el sodio y, en casos extremos, produce hiponatremia. La calculadora es una referencia, no un objetivo que haya que superar. Si entrenas muchas horas, reparte y añade sales.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No conoce tu tasa de sudor, el clima, la humedad ni la ropa: en olas de calor o sesiones muy largas puede quedarse corta.',
          'No sustituye una valoración médica en embarazo, lactancia, enfermedad renal, cardíaca o cualquier condición que limite los líquidos.',
          'El alcohol y las bebidas muy azucaradas no son una base de hidratación aunque cuenten como líquido.',
          'No es una prescripción: si la sed, el peso o el color de la orina cambian de forma llamativa, consulta a un profesional.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    macros: {
      meta: {
        title: 'Calculadora de macros — GymLab',
        description:
          'Calcula tus macros: calorías, proteína, grasa y carbohidratos según tu objetivo. Usa Mifflin-St Jeor y 1,8–2,2 g de proteína por kilo. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de macronutrientes',
      sub: 'Cuántas calorías, proteína, grasa y carbohidratos te tocan según tu objetivo, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus datos',
        weight: 'Peso',
        weightUnit: 'kg',
        weightHint: 'El peso que marca la báscula, sin redondear.',
        height: 'Altura',
        heightUnit: 'cm',
        heightHint: 'Altura sin calzado.',
        age: 'Edad',
        ageUnit: 'años',
        ageHint: 'La edad cumplida.',
        sex: 'Sexo',
        sexHint: 'La ecuación usa el sexo biológico porque así está validada.',
        sexOptions: {
          male: 'Hombre',
          female: 'Mujer',
        },
        activity: 'Actividad',
        activityHint: 'La semana completa, no solo el gimnasio.',
        activityOptions: {
          sedentary: 'Sedentario (poco o nada de ejercicio)',
          light: 'Ligero (1–3 días por semana)',
          moderate: 'Moderado (3–5 días por semana)',
          active: 'Activo (6–7 días por semana)',
          veryActive: 'Muy activo (entrenamiento intenso diario)',
        },
        objective: 'Objetivo',
        objectiveHint: 'Volumen suma un 10 %; definición resta un 20 % con un tope de 500 kcal.',
        objectiveOptions: {
          mantenimiento: 'Mantenimiento',
          volumen: 'Volumen (superávit)',
          definicion: 'Definición (déficit)',
        },
      },
      result: {
        legend: 'Tus macros',
        calories: 'Calorías al día',
        protein: 'Proteína',
        fat: 'Grasa',
        carbs: 'Carbohidratos',
        unitKcal: 'kcal',
        unitG: 'g',
        invalid: 'Revisa peso, altura y edad: deben ser mayores que cero.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La calculadora estima el gasto diario con Mifflin-St Jeor y reparte esas calorías en tres bloques: proteína, grasa y carbohidratos. Primero calcula el gasto basal con peso, altura, edad y sexo, y lo multiplica por un factor de actividad de 1,2 a 1,9. Después aplica el objetivo: mantenimiento deja las calorías del gasto diario, volumen suma un 10 % y definición resta un 20 % con un tope de 500 kcal.',
          'El reparto sigue una regla simple. La proteína se calcula por kilo de peso: 1,8 g en mantenimiento y volumen, 2,2 g en definición. La grasa se queda en 0,8 g por kilo. Los carbohidratos reciben las calorías que sobran, porque son el bloque más flexible. Cada gramo de proteína y de carbohidrato aporta 4 kcal; cada gramo de grasa, 9.',
          'El resultado es un punto de partida, no un menú. Dos dietas con las mismas calorías y la misma proteína pueden repartir grasa y carbohidratos de forma distinta y funcionar igual. Lo que más mueve la aguja es el total de calorías y una proteína suficiente; el resto se ajusta al gusto, al horario y al entrenamiento.',
        ],
      },
      guide: {
        label: 'Combinar proteínas y carbohidratos',
        text: 'explica cómo repartir ambos grupos en las comidas y por qué el orden importa menos que el total del día.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'El primer paso es el gasto diario. Mifflin-St Jeor usa el peso en kilos, la altura en centímetros, la edad en años y el sexo: 10 × peso + 6,25 × altura − 5 × edad, más 5 si es hombre o menos 161 si es mujer. Para 80 kg, 180 cm y 30 años sale un basal de 1780 kcal; con actividad moderada (× 1,55) el gasto diario son 2759 kcal.',
          'El segundo paso es el reparto. La proteína y la grasa se calculan por kilo de peso y los carbohidratos reciben el resto: (calorías − proteína × 4 − grasa × 9) / 4. La calculadora redondea los gramos al entero más cercano, así que la suma de los tres bloques puede diferir del total en una o dos kcal.',
        ],
        expression:
          'Calorías = TDEE × objetivo · Proteína = peso × 1,8–2,2 g · Grasa = peso × 0,8 g · Carbohidratos = (calorías − proteína × 4 − grasa × 9) / 4',
        variables: [
          'peso: peso corporal en kilos. La proteína y la grasa se calculan por kilo.',
          'altura, edad y sexo: alimentan la ecuación de Mifflin-St Jeor.',
          'actividad: multiplica el basal entre 1,2 (sedentario) y 1,9 (muy activo).',
          'objetivo: mantenimiento deja el TDEE intacto; volumen lo multiplica por 1,1; definición resta el 20 % con un tope de 500 kcal.',
          '1,8–2,2 g/kg: proteína según objetivo, con 2,2 g en definición.',
          '0,8 g/kg: grasa orientativa; el resto de las calorías va a carbohidratos.',
          'Comprobación: 80 kg, 180 cm, 30 años, hombre, actividad moderada y mantenimiento dan 2759 kcal, 144 g de proteína, 64 g de grasa y 402 g de carbohidratos.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Usemos el ejemplo que aparece al abrir la página: 80 kg, 180 cm, 30 años, hombre, actividad moderada y mantenimiento. El gasto diario son 2759 kcal. La proteína es 80 × 1,8 = 144 g, la grasa 80 × 0,8 = 64 g, y los carbohidratos (2759 − 576 − 576) / 4 = 402 g.',
          'Con el mismo perfil en definición, el 20 % de 2759 son 552 kcal, pero el tope lo deja en 500: el objetivo baja a 2259 kcal. La proteína sube a 2,2 g por kilo, 176 g, y la grasa sigue en 64. Los carbohidratos caen a (2259 − 704 − 576) / 4 = 245 g.',
          'En volumen, el 10 % lleva las calorías a 3035. La proteína vuelve a 144 g y la grasa a 64; los carbohidratos suben a (3035 − 576 − 576) / 4 = 471 g. Un último caso: 60 kg, 165 cm, 35 años, mujer, actividad ligera y definición dan 1781 kcal de gasto, 1425 kcal de objetivo, 132 g de proteína, 48 g de grasa y 116 g de carbohidratos.',
        ],
      },
      comparison: {
        title: 'Mantenimiento, déficit y superávit',
        intro:
          'Los tres objetivos parten del mismo gasto diario del ejemplo, 2759 kcal. Cambian las calorías y la proteína; la grasa se queda igual porque se calcula por kilo.',
        head: ['Objetivo', 'Calorías', 'Proteína', 'Cuándo ayuda', 'Dónde falla'],
        rows: [
          [
            'Mantenimiento',
            '2759 kcal',
            '144 g',
            'Cuando el peso y el rendimiento ya están donde quieres.',
            'No se adapta: si cambias de rutina, la cifra se queda vieja.',
          ],
          [
            'Definición',
            '2259 kcal',
            '176 g',
            'Para perder grasa despacio manteniendo fuerza.',
            'El tope de 500 kcal puede ser poco en gastos altos y mucho en los bajos.',
          ],
          [
            'Volumen',
            '3035 kcal',
            '144 g',
            'Para subir peso con margen de entrenamiento.',
            'Un 10 % de superávit se acumula rápido si el gasto real es menor.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿La proteína se calcula sobre el peso total o sobre la masa magra?',
            a: 'Sobre el peso total, que es lo que hace la calculadora. En personas con mucha grasa corporal eso sobreestima la proteína necesaria; en ese caso conviene calcular sobre un peso objetivo razonable. La diferencia no es peligrosa, pero puede hacer la dieta más cara y menos cómoda.',
          },
          {
            q: '¿Puedo cambiar el reparto si prefiero más grasa o más carbohidratos?',
            a: 'Sí. Mantén la proteína y la grasa mínima y mueve el resto. Un gramo de grasa aporta 9 kcal y uno de carbohidrato 4, así que cambiar 20 g de grasa por 45 g de carbohidratos deja las calorías casi iguales. El reparto importa menos que el total y la proteína.',
          },
          {
            q: '¿Por qué la definición usa más proteína que el volumen?',
            a: 'Porque en déficit el cuerpo tiene menos energía y pierde músculo con más facilidad. La evidencia sitúa la proteína en 2,2 g por kilo como margen razonable para conservar masa. En volumen, 1,8 g por kilo suele bastar y deja más calorías para carbohidratos.',
          },
          {
            q: '¿Qué pasa si los carbohidratos salen negativos?',
            a: 'La calculadora los deja en cero. Ocurre cuando la proteína y la grasa ya superan las calorías del objetivo, algo posible en déficits muy bajos con pesos altos. En ese caso sube las calorías, baja la grasa a 0,6 g por kilo o replantea el objetivo con ayuda profesional.',
          },
          {
            q: '¿Tengo que sumar las calorías del entrenamiento?',
            a: 'No. El nivel de actividad ya incluye el entrenamiento de la semana. Sumar además las kcal de cada sesión cuenta el mismo trabajo dos veces y suele llevar a comer de más. Si cambias la frecuencia o la duración, ajusta el nivel de actividad.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No elige alimentos ni horarios: reparte calorías, no arma un menú.',
          'La proteína por kilo de peso total sobreestima en personas con mucha grasa corporal.',
          'No sustituye una valoración en embarazo, lactancia, enfermedad renal o trastornos de la conducta alimentaria.',
          'El gasto diario es una estimación poblacional: la cifra real puede diferir en cientos de kcal.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    navy: {
      meta: {
        title: 'Calculadora de grasa corporal Navy — GymLab',
        description:
          'Estima tu grasa corporal con el método Navy usando cuello, cintura y cadera. Incluye masa magra, masa grasa y una banda de clasificación. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de grasa corporal (Navy)',
      sub: 'Tu porcentaje de grasa estimado con cinta métrica, más masa magra y masa grasa, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus medidas',
        sex: 'Sexo',
        sexHint: 'La fórmula cambia según el sexo.',
        sexOptions: {
          male: 'Hombre',
          female: 'Mujer',
        },
        height: 'Altura',
        heightUnit: 'cm',
        heightHint: 'Altura sin calzado.',
        neck: 'Cuello',
        neckUnit: 'cm',
        neckHint: 'Perímetro del cuello en su parte más estrecha, sin apretar.',
        waist: 'Cintura',
        waistUnit: 'cm',
        waistHint: 'A la altura del ombligo, al final de una exhalación normal.',
        hip: 'Cadera',
        hipUnit: 'cm',
        hipHint: 'En la parte más ancha. Solo se usa si eliges Mujer.',
        weight: 'Peso',
        weightUnit: 'kg',
        weightHint: 'Opcional: con el peso se calculan la masa magra y la masa grasa.',
      },
      result: {
        legend: 'Tu composición',
        fatPct: 'Grasa corporal',
        classification: 'Clasificación',
        lean: 'Masa magra',
        fatMass: 'Masa grasa',
        unitPct: '%',
        unitKg: 'kg',
        categories: {
          essential: 'Esencial',
          athletic: 'Atleta',
          fitness: 'En forma',
          average: 'Promedio',
          obese: 'Elevado',
        },
        invalid:
          'Revisa las medidas: la cintura debe superar al cuello y todos los valores deben ser mayores que cero.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La calculadora estima el porcentaje de grasa corporal con el método de la Marina de Estados Unidos. Usa cuatro perímetros tomados con cinta métrica: altura, cuello, cintura y, en el caso de las mujeres, cadera. Con el peso opcional convierte el porcentaje en kilos de masa magra y de masa grasa, y coloca el resultado en una banda de clasificación.',
          'El método Navy nació para medir a grandes grupos sin instrumental caro: una cinta basta. No mide grasa directamente, sino que la deduce del reparto de volumen entre el tronco y el cuello. Por eso dos personas con la misma cintura pueden obtener resultados distintos si cambia la altura, y por eso el número se mueve cuando se toma mal una medida.',
          'La cifra es una estimación, no un diagnóstico. La página la presenta con su banda y separa la masa magra de la masa grasa para que se pueda seguir en el tiempo. Lo útil no es el valor aislado de hoy, sino la tendencia cuando las medidas se toman siempre igual: misma cinta, misma postura y mismo momento del día.',
        ],
      },
      guide: {
        label: 'Guía de recomposición corporal',
        text: 'explica cómo cambiar grasa por músculo y cómo seguir el progreso cuando la báscula no se mueve.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'La fórmula usa logaritmos decimales y los perímetros en centímetros. En hombres: 495 / (1,0324 − 0,19077 × log10(cintura − cuello) + 0,15456 × log10(altura)) − 450. En mujeres, la resta del cuello se hace sobre la suma de cintura y cadera: 495 / (1,29579 − 0,35004 × log10(cintura + cadera − cuello) + 0,22100 × log10(altura)) − 450.',
          'Las constantes son la forma métrica del método. Convertir antes a pulgadas cambia el resultado varios puntos, así que la cinta debe ir en centímetros. La calculadora redondea el porcentaje a una décima y los kilos a una décima.',
        ],
        expression:
          'Hombres: 495 / (1,0324 − 0,19077 × log10(cintura − cuello) + 0,15456 × log10(altura)) − 450 · Mujeres: 495 / (1,29579 − 0,35004 × log10(cintura + cadera − cuello) + 0,22100 × log10(altura)) − 450',
        variables: [
          'cintura: perímetro a la altura del ombligo, al final de una exhalación normal.',
          'cuello: parte más estrecha, sin apretar la cinta.',
          'cadera: parte más ancha de los glúteos; solo entra en la fórmula de mujeres.',
          'altura: talla sin calzado, en centímetros.',
          'peso: opcional; multiplica el porcentaje para dar masa grasa y masa magra.',
          'Comprobación: 180 cm, cuello 40, cintura 90 y 80 kg dan 18,4 %, 65,3 kg de masa magra y 14,7 kg de grasa, en la banda Promedio.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'Tomemos el ejemplo que aparece al abrir la página: hombre de 180 cm, cuello 40 cm, cintura 90 cm y 80 kg. La resta cintura − cuello son 50 cm; el logaritmo de 50 es 1,699 y el de 180 es 2,255. El denominador queda 1,0324 − 0,3241 + 0,3486 = 1,0569 y el porcentaje 495 / 1,0569 − 450 = 18,4 %.',
          'Con ese porcentaje, la masa grasa son 80 × 0,184 = 14,7 kg y la masa magra 80 − 14,7 = 65,3 kg. La banda es Promedio, porque en hombres el rango de 17 a 24 % corresponde a esa categoría. Si la cintura sube a 100 cm, el porcentaje pasa a 25,2 % y la banda a Elevado: diez centímetros de cintura mueven casi siete puntos.',
          'En mujeres la fórmula suma cadera y resta cuello. Para 165 cm, cuello 32, cintura 70, cadera 95 y 60 kg: la suma son 133 cm, el denominador 1,0425 y el resultado 24,9 %. La masa magra queda en 45,1 kg y la grasa en 14,9 kg, en la banda Promedio. Con cintura 80 y cadera 105, el mismo peso sube a 34,8 % y la banda pasa a Elevado.',
        ],
      },
      comparison: {
        title: 'Navy, pliegues y báscula',
        intro:
          'Tres formas habituales de estimar grasa corporal. Ninguna mide la grasa directamente; cambian el instrumental y el error típico.',
        head: ['Método', 'Qué mide', 'Cuándo ayuda', 'Dónde falla'],
        rows: [
          [
            'Método Navy',
            'Perímetros de cuello, cintura y cadera con cinta.',
            'Seguimiento frecuente sin material caro ni personal entrenado.',
            'Depende de la cinta y de la postura; cambia con la ropa y con quien mide.',
          ],
          [
            'Pliegues (Jackson-Pollock)',
            'Grosor de la grasa subcutánea en 3 o 7 puntos.',
            'Cuando hay un medidor entrenado y se busca más detalle por zonas.',
            'El error crece con la obesidad y con la técnica; requiere práctica.',
          ],
          [
            'Bioimpedancia',
            'Resistencia del cuerpo al paso de una corriente débil.',
            'Básculas de casa y seguimiento cómodo.',
            'Se altera con la hidratación, la comida y el ejercicio reciente.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Dónde se mide la cintura?',
            a: 'A la altura del ombligo, con la cinta horizontal y sin apretar, al final de una exhalación normal. No es la cintura del pantalón ni el punto más estrecho: el método Navy usa el perímetro abdominal a esa altura. Medir siempre en el mismo punto hace comparables las lecturas.',
          },
          {
            q: '¿Por qué la cadera solo cuenta en mujeres?',
            a: 'Porque la fórmula original de la Marina usa dos ecuaciones distintas. En hombres el reparto de grasa se deduce de cintura y cuello; en mujeres la cadera aporta la información que el cuerpo femenino guarda en glúteos y muslos. La calculadora ignora la cadera cuando eliges Hombre.',
          },
          {
            q: '¿Qué precisión tiene el método?',
            a: 'En población general el error típico ronda 3 o 4 puntos frente a una medición de referencia, y crece en personas muy musculadas o con mucha grasa. Sirve para seguir tendencias, no para comparar tu número con el de otra persona. Si necesitas precisión clínica, busca DEXA o un profesional.',
          },
          {
            q: '¿Por qué me sale un valor distinto al de mi báscula?',
            a: 'Porque usan métodos distintos. La bioimpedancia estima a partir de la resistencia del cuerpo y cambia con la hidratación; el método Navy usa perímetros. Dos técnicas pueden diferir varios puntos sin que ninguna esté rota. Elige una y repítela en las mismas condiciones.',
          },
          {
            q: '¿Puedo usar la calculadora si tengo mucha masa muscular?',
            a: 'Sí, pero interpreta el resultado con cuidado. Un culturista con cuello y cintura anchos puede salir más alto de lo que su grasa real indica, porque la fórmula no distingue músculo de grasa en el perímetro. En ese caso sirve más la tendencia que el valor absoluto.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No mide grasa: la estima a partir de perímetros y falla en cuerpos muy musculares o con obesidad marcada.',
          'Una cinta mal colocada mueve el resultado varios puntos; la técnica importa tanto como la fórmula.',
          'No sustituye una valoración clínica ni sirve para decidir sobre salud, embarazo o enfermedad.',
          'La banda de clasificación es orientativa y no es un diagnóstico médico.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    bodyComp: {
      meta: {
        title: 'Calculadora de composición corporal — GymLab',
        description:
          'Calcula los ratios cintura-altura y cintura-cadera y su banda de riesgo. Solo necesitas altura, cintura y cadera, sin báscula. Gratis, sin cuenta ni conexión.',
      },
      label: 'Calculadora',
      title: 'Composición corporal por ratios',
      sub: 'Tu riesgo por cintura con dos ratios: cintura-altura y cintura-cadera, sin cuenta y sin conexión.',
      form: {
        legend: 'Tus medidas',
        sex: 'Sexo',
        sexHint: 'El ratio cintura-cadera usa umbrales distintos en hombres y mujeres.',
        sexOptions: {
          male: 'Hombre',
          female: 'Mujer',
        },
        height: 'Altura',
        heightUnit: 'cm',
        heightHint: 'Altura sin calzado.',
        waist: 'Cintura',
        waistUnit: 'cm',
        waistHint: 'A la altura del ombligo, al final de una exhalación normal.',
        hip: 'Cadera',
        hipUnit: 'cm',
        hipHint: 'En la parte más ancha de los glúteos.',
      },
      result: {
        legend: 'Tus ratios',
        whtr: 'Cintura-altura',
        whr: 'Cintura-cadera',
        categories: {
          saludable: 'Saludable',
          riesgoAumentado: 'Riesgo aumentado',
          riesgoAlto: 'Riesgo alto',
          bajo: 'Riesgo bajo',
          moderado: 'Riesgo moderado',
          alto: 'Riesgo alto',
        },
        invalid:
          'Revisa las medidas: altura, cintura y cadera deben ser mayores que cero.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La calculadora reparte el riesgo de la grasa abdominal en dos ratios. El primero, cintura-altura, divide el perímetro de la cintura por la altura. El segundo, cintura-cadera, divide la cintura por la cadera y describe dónde se acumula la grasa: más en el tronco o más en la cadera y los muslos.',
          'Ambos ratios se calculan con una cinta y sin báscula. El cintura-altura es el que mejor funciona como criba en población general: un valor por encima de 0,5 significa que la cintura supera la mitad de la altura, y el riesgo sube a partir de 0,6. El cintura-cadera cambia de umbral según el sexo, porque el cuerpo femenino guarda más grasa en la cadera.',
          'La página devuelve el número con dos decimales y su banda. No mide grasa corporal ni sustituye una analítica: es una señal barata y repetible para seguir en el tiempo. Si el valor se mueve, se mueve despacio; una semana no cambia nada, tres meses sí.',
        ],
      },
      guide: {
        label: 'Enfermedades del exceso de grasa',
        text: 'explica por qué la grasa abdominal pesa más que el peso total y qué marcadores conviene vigilar.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'El ratio cintura-altura es cintura / altura, con las dos medidas en centímetros. Para 180 cm y 90 cm de cintura, el resultado es 0,5. La banda es saludable hasta 0,5, riesgo aumentado hasta 0,6 y riesgo alto por encima de 0,6.',
          'El ratio cintura-cadera es cintura / cadera. Para 90 y 100 cm, el resultado es 0,9. En hombres la banda es riesgo bajo por debajo de 0,9, moderado hasta 1,0 y alto desde 1,0; en mujeres los cortes bajan a 0,8 y 0,9. La calculadora redondea ambos ratios a dos decimales.',
        ],
        expression:
          'Cintura-altura = cintura / altura · Cintura-cadera = cintura / cadera · Bandas WHtR: ≤0,5 saludable · ≤0,6 riesgo aumentado · >0,6 riesgo alto',
        variables: [
          'cintura: perímetro a la altura del ombligo, al final de una exhalación normal.',
          'altura: talla sin calzado, en centímetros.',
          'cadera: parte más ancha de los glúteos, con la cinta horizontal.',
          'sexo: cambia los cortes del ratio cintura-cadera, no los del cintura-altura.',
          'Comprobación: 180 cm, cintura 90 y cadera 100 dan 0,5 (saludable) y 0,9 (riesgo moderado en hombres).',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'El ejemplo que aparece al abrir la página es un hombre de 180 cm con cintura de 90 cm y cadera de 100 cm. El ratio cintura-altura es 90 / 180 = 0,5, justo en el límite de la banda saludable. El ratio cintura-cadera es 90 / 100 = 0,9, que en hombres cae en riesgo moderado.',
          'Si la cintura sube a 110 cm y la cadera a 105, el cintura-altura pasa a 0,61 y el cintura-cadera a 1,05: las dos bandas cambian a riesgo alto. Diez centímetros de cintura mueven el primer ratio seis centésimas, suficiente para cruzar el corte de 0,6.',
          'En una mujer de 165 cm, cintura 80 y cadera 105, el cintura-altura es 0,48 (saludable) y el cintura-cadera 0,76, que en mujeres es riesgo bajo porque queda por debajo de 0,8. El mismo 0,76 en un hombre también sería bajo, pero el corte del moderado está en 0,9: por eso el sexo cambia la lectura del segundo ratio.',
        ],
      },
      comparison: {
        title: 'Dos ratios y la báscula',
        intro:
          'Tres formas de mirar el riesgo sin análisis de laboratorio. Ninguna mide grasa directamente; cada una responde a una pregunta distinta.',
        head: ['Medida', 'Qué pregunta responde', 'Cuándo ayuda', 'Dónde falla'],
        rows: [
          [
            'Cintura-altura (WHtR)',
            '¿La grasa abdominal es grande para tu talla?',
            'Criba rápida y seguimiento con una cinta, sin báscula.',
            'No distingue masa muscular de grasa en el perímetro.',
          ],
          [
            'Cintura-cadera (WHR)',
            '¿Dónde se acumula la grasa, tronco o cadera?',
            'Para ver el patrón de distribución y su cambio con el tiempo.',
            'Cambia con la postura y con el punto donde se mide la cadera.',
          ],
          [
            'Peso y IMC',
            '¿Cuánto pesas para tu altura?',
            'Contexto general y comparación con el histórico propio.',
            'No distingue músculo de grasa ni dónde está la grasa.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Por qué la cintura-altura es mejor que el IMC?',
            a: 'Porque el IMC reparte el peso entre la altura sin saber dónde está la grasa. Dos personas con el mismo IMC pueden tener riesgos distintos si una acumula grasa en el abdomen. El ratio cintura-altura mira justo esa zona, que es la que más se asocia al riesgo metabólico, y se calcula con una cinta.',
          },
          {
            q: '¿Dónde se mide exactamente la cintura?',
            a: 'A la altura del ombligo, con la cinta horizontal y sin apretar, al final de una exhalación normal. No sirve la cintura del pantalón. Si el abdomen es muy prominente, la cinta puede quedar algo inclinada; mantén el mismo punto y la misma postura para que las lecturas sean comparables.',
          },
          {
            q: '¿Qué ratio importa más?',
            a: 'Para una criba rápida, el cintura-altura. Para entender el patrón de distribución, el cintura-cadera. Los dos juntos dan más información que cualquiera por separado, pero ninguno es un diagnóstico. Si uno sale alto y el otro normal, la señal de alarma es la cintura.',
          },
          {
            q: '¿Los umbrales valen para todas las personas?',
            a: 'Son umbrales poblacionales y pueden no ajustarse a personas muy musculadas, embarazadas o con condiciones que alteran la distribución de grasa. En esos casos el número sirve como referencia, no como veredicto. Un profesional puede interpretarlo con más contexto.',
          },
          {
            q: '¿Cuánto tengo que esperar para ver un cambio?',
            a: 'Los ratios se mueven despacio. Una pérdida de grasa real de uno o dos kilos puede no cambiar el número en dos semanas; en tres meses suele notarse. Mide siempre en las mismas condiciones y compara tendencias, no lecturas aisladas.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No mide grasa corporal: estima riesgo a partir de perímetros y falla en cuerpos muy musculares o edematosos.',
          'Una cinta mal colocada o una exhalación distinta cambian el resultado; la técnica importa.',
          'No sustituye una analítica ni una valoración clínica del riesgo cardiometabólico.',
          'Las bandas son orientativas y no son un diagnóstico médico.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    plates: {
      meta: {
        title: 'Calculadora de discos — GymLab',
        description:
          'Calcula qué discos poner en cada lado de la barra para llegar al peso objetivo. Elige el peso y la barra; el reparto sale al instante. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Calculadora de discos',
      sub: 'Qué discos van en cada lado de la barra para llegar a tu peso objetivo, sin cuenta y sin conexión.',
      form: {
        legend: 'Tu carga',
        weight: 'Peso objetivo',
        weightUnit: 'kg',
        weightHint: 'El peso total con barra, no el de cada lado.',
        bar: 'Barra',
        barUnit: 'kg',
        barHint: 'La barra olímpica estándar pesa 20 kg.',
      },
      result: {
        legend: 'Reparto por lado',
        perSide: 'Discos por lado',
        total: 'Peso total',
        status: 'Estado',
        exact: 'Carga exacta',
        missingPrefix: 'Faltan',
        none: 'Sin discos',
        unitKg: 'kg',
        invalid: 'El peso objetivo debe ser igual o mayor que el peso de la barra.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La calculadora reparte los discos que van en cada lado de la barra para llegar a un peso objetivo. Resta el peso de la barra, divide lo que queda entre dos y elige los discos del set estándar de mayor a menor: 25, 20, 15, 10, 5, 2,5 y 1,25 kg.',
          'El reparto es el mismo que hace la app cuando no has declarado inventario: se toma siempre el disco más grande que aún quepa. Por eso el resultado no es una lista de todos los discos posibles, sino la combinación más corta con el set estándar. Para 100 kg con barra de 20, cada lado lleva 25 + 15.',
          'La página también dice si la carga es exacta. Si el peso objetivo no se puede alcanzar con el set estándar —por ejemplo, 100,1 kg—, muestra el total real y los kilos que faltan. Saber que faltan 100 gramos evita cargar mal la barra y creer que el peso es otro.',
        ],
      },
      guide: {
        label: 'Plan de fuerza de seis semanas',
        text: 'explica cómo subir cargas sesión a sesión sin quedarte corto ni pasarte.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'El cálculo tiene dos pasos. Primero, el peso que va a cada lado: (peso objetivo − peso de la barra) / 2. Segundo, el reparto: se elige el disco más grande que quepa, se resta y se repite con el resto. Para 100 kg y barra de 20, el lado es 40; caben 25 y quedan 15; caben 15 y quedan 0.',
          'La calculadora redondea el total a medios kilos y no usa decimales más finos que 1,25 kg, el disco más pequeño del set estándar. Si el objetivo tiene más precisión, el resultado se queda en el disco más cercano por debajo y el estado indica cuánto falta.',
        ],
        expression:
          'Discos por lado = (peso objetivo − barra) / 2 · Se elige el disco más grande que quepa y se repite con el resto',
        variables: [
          'peso objetivo: el total con barra, no el peso de un lado.',
          'barra: 20 kg en una olímpica estándar; algunas salas usan 15 o 10.',
          'set estándar: 25, 20, 15, 10, 5, 2,5 y 1,25 kg.',
          'estado: exacto si la suma coincide; si no, muestra cuánto falta.',
          'Comprobación: 100 kg con barra de 20 dan 25 + 15 por lado y un total de 100 kg.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'El ejemplo que aparece al abrir la página es 100 kg con barra de 20. El lado es (100 − 20) / 2 = 40 kg. El disco más grande que cabe es 25; quedan 15. El siguiente es 15; quedan 0. El reparto es 25 + 15 por lado y el total cargado, 100 kg exactos.',
          'Con 102,5 kg el lado es 41,25. Cabe 25, quedan 16,25; cabe 15, quedan 1,25; cabe 1,25 y queda 0. La carga es exacta con 25 + 15 + 1,25. Con 105 kg el lado es 42,5 y el reparto 25 + 15 + 2,5.',
          'Con 100,1 kg el lado es 40,05. Cabe 25, quedan 15,05; cabe 15, quedan 0,05, y ahí se acaba el set: el total cargado es 100 kg y el estado avisa de que faltan 0,1 kg. La barra no se puede cargar a cien gramos con discos de 1,25; la página lo dice en lugar de redondear a escondidas.',
        ],
      },
      comparison: {
        title: 'Set estándar, inventario y libras',
        intro:
          'Tres situaciones reales al cargar una barra. La calculadora resuelve la primera y avisa de las otras dos.',
        head: ['Situación', 'Qué asume', 'Cuándo encaja', 'Dónde falla'],
        rows: [
          [
            'Set estándar en kg',
            'Tienes todos los discos de 25 a 1,25 kg.',
            'Gimnasios comerciales y la mayoría de las barras olímpicas.',
            'Si falta un disco, el reparto no se puede completar aunque el número sea correcto.',
          ],
          [
            'Inventario propio',
            'Solo hay ciertos pares de cada medida.',
            'Salas pequeñas, garajes o equipos compartidos.',
            'Necesita declarar el inventario; la app lo hace, esta página no.',
          ],
          [
            'Discos en libras',
            'El peso está en kilos y el set en kg.',
            'Gimnasios con discos métricos.',
            'Con discos en libras hay que convertir; 45 lb no es 20 kg.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿El peso objetivo incluye la barra?',
            a: 'Sí. Escribe el peso total que quieres levantar, no lo que va en cada lado. La calculadora resta la barra y divide el resto entre dos. Si en tu gimnasio cuentan solo los discos, suma la barra antes de usar la página.',
          },
          {
            q: '¿Cuánto pesa la barra?',
            a: 'La barra olímpica estándar pesa 20 kg. Las barras de mujeres y algunas técnicas pesan 15 kg, y las de iniciación pueden rondar 10. Comprueba la tuya: dos barras del mismo largo pueden pesar distinto, y un error de 5 kg se nota en la serie.',
          },
          {
            q: '¿Por qué el reparto no usa el disco más pequeño?',
            a: 'Porque el reparto elige siempre el disco más grande que quepa. Con 100 kg exactos no hace falta el de 1,25: 25 + 15 ya llega. El disco pequeño aparece cuando el resto lo pide, como en 102,5 kg, donde el lado acaba en 41,25.',
          },
          {
            q: '¿Qué pasa si mi peso no se puede alcanzar?',
            a: 'La página muestra el peso real que queda cargado y los kilos que faltan. Por ejemplo, 100,1 kg se queda en 100 y avisa de 0,1 kg. Sirve para no creer que la barra está a un peso que no está; ajusta el objetivo a un múltiplo de 1,25 por lado.',
          },
          {
            q: '¿Los discos se cuentan por lado o en total?',
            a: 'La lista es por lado: eso es lo que cargas en cada extremo. El peso total es la barra más el doble de lo que suma un lado. Por eso 25 + 15 por lado con barra de 20 da 100 kg, no 60.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Asume el set estándar en kilos; no conoce los discos que hay en tu sala.',
          'No convierte libras: con discos de 45 lb el reparto en kilos no coincide.',
          'No cuenta el peso de los collares ni de las placas de seguridad.',
          'No sustituye la comprobación de la barra: revisa que los discos estén bien puestos antes de levantar.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
    converter: {
      meta: {
        title: 'Conversor de peso — GymLab',
        description:
          'Convierte kilos a libras y libras a kilos, y redondea el peso al disco disponible. Útil para pasar una rutina entera de libras a kilos. Gratis y sin cuenta.',
      },
      label: 'Calculadora',
      title: 'Conversor de peso',
      sub: 'Kilos a libras y libras a kilos, con el peso redondeado al disco disponible, sin cuenta y sin conexión.',
      form: {
        legend: 'Tu peso',
        weight: 'Peso',
        weightHint: 'El número que quieres convertir.',
        unit: 'Unidad',
        unitHint: 'Elige la unidad del número que escribes.',
        unitOptions: {
          kg: 'Kilos (kg)',
          lb: 'Libras (lb)',
        },
        plate: 'Disco',
        plateUnit: 'kg',
        plateHint: 'El salto con el que redondear: 2,5 kg es lo habitual en una barra olímpica.',
        plateOptions: {
          p125: '1,25 kg',
          p25: '2,5 kg',
          p5: '5 kg',
        },
      },
      result: {
        legend: 'Tu conversión',
        equivalent: 'Equivalencia',
        rounded: 'Redondeado al disco',
        invalid: 'Escribe un peso mayor que cero.',
      },
      definition: {
        title: 'Qué calcula esta página',
        body: [
          'La página convierte un peso entre kilos y libras y, además, lo redondea al múltiplo del disco que elijas. Es útil cuando una rutina viene en libras y el gimnasio tiene discos en kilos, o al contrario: el número exacto dice cuánto es, y el redondeo dice qué puedes cargar de verdad.',
          'La conversión usa el factor exacto de la libra internacional: 1 lb = 0,45359237 kg. La calculadora redondea a un decimal, que es la precisión con la que se leen las básculas y los discos. El redondeo al disco lleva el peso al múltiplo más cercano de 1,25, 2,5 o 5 kg, según lo que elijas.',
          'Los dos números responden preguntas distintas. La equivalencia es una referencia; el redondeo es una decisión de carga. Si la equivalencia es 20,4 kg y el disco es de 2,5, el redondeo baja a 20: la barra no puede quedar en 20,4 con ese set. La página muestra ambos para que no confundas lo que pesa con lo que puedes montar.',
        ],
      },
      guide: {
        label: 'Cuánto peso cargar en el gimnasio',
        text: 'explica cómo elegir la carga de una serie sin quedarte corto ni pasarte.',
      },
      formula: {
        title: 'La fórmula y sus variables',
        body: [
          'Para pasar de libras a kilos se multiplica por 0,45359237. Para pasar de kilos a libras se divide por el mismo factor. La calculadora redondea el resultado a un decimal, así que 100 kg son 220,5 lb y 45 lb son 20,4 kg.',
          'El redondeo al disco trabaja siempre en kilos: si el peso está en libras, primero se convierte. Después divide el peso entre el salto elegido, redondea al entero más cercano y vuelve a multiplicar. Con un salto de 2,5 kg, 20,4 queda en 20 y 21,3 queda en 21,25. El resultado puede subir o bajar respecto al original: es el múltiplo más cercano, no el más bajo.',
        ],
        expression:
          'kg = lb × 0,45359237 · lb = kg / 0,45359237 · redondeado = round(peso / disco) × disco',
        variables: [
          'peso: el número que escribes, en la unidad que elijas.',
          'unidad: kilos o libras; cambia el sentido de la conversión.',
          'disco: el salto de redondeo, 1,25, 2,5 o 5 kg.',
          'factor: 0,45359237 kg por libra, el valor exacto de la libra internacional.',
          'Comprobación: 100 kg son 220,5 lb y el redondeo a 2,5 deja 100 kg; 45 lb son 20,4 kg y el redondeo deja 20 kg.',
        ],
      },
      example: {
        title: 'Un ejemplo paso a paso',
        body: [
          'El ejemplo que aparece al abrir la página es 100 kg. Al pasar a libras, 100 / 0,45359237 = 220,46, que redondeado a un decimal son 220,5 lb. El redondeo a 2,5 kg deja el peso en 100 kg, porque ya es múltiplo exacto.',
          'En el otro sentido, 45 lb son 45 × 0,45359237 = 20,41 kg, que se redondea a 20,4. Al redondear al disco de 2,5 kg, 20,4 queda en 20 kg: el múltiplo más cercano por debajo. Con un disco de 5 kg, el mismo peso queda en 20; con uno de 1,25, en 20.',
          'Un caso con más diferencia: 225 lb son 102,06 kg, que se leen como 102,1. Redondeado a 2,5 kg queda en 102,5, porque 102,1 está más cerca de 102,5 que de 100. La diferencia entre la equivalencia y la carga real es de 0,4 kg, y eso es exactamente lo que la página quiere que veas.',
        ],
      },
      comparison: {
        title: 'Kilos, libras y discos',
        intro:
          'Tres números que suelen confundirse al cambiar de gimnasio o de rutina. Cada uno responde a una pregunta distinta.',
        head: ['Número', 'Qué significa', 'Cuándo ayuda', 'Dónde falla'],
        rows: [
          [
            'Kilos',
            'La unidad del sistema métrico que usan la mayoría de los discos.',
            'Gimnasios con discos métricos y básculas en kg.',
            'Una rutina en libras necesita conversión antes de cargar.',
          ],
          [
            'Libras',
            'La unidad habitual en gimnasios de Estados Unidos y en muchos planes.',
            'Para leer un plan o un récord escrito en libras.',
            '45 lb no son 20 kg exactos: la diferencia se acumula en series pesadas.',
          ],
          [
            'Redondeo al disco',
            'El múltiplo de disco más cercano al peso convertido.',
            'Para saber qué puedes montar con los discos que hay.',
            'No conoce el inventario real ni los discos de libra.',
          ],
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Cuántos kilos tiene una libra?',
            a: 'Una libra son 0,45359237 kg. En la práctica, medio kilo son 1,1 lb y un kilo son 2,2 lb. La calculadora usa el factor exacto y redondea a un decimal, que es suficiente para leer una báscula o un disco.',
          },
          {
            q: '¿Por qué el resultado tiene solo un decimal?',
            a: 'Porque es la precisión útil en el gimnasio. Los discos y las básculas no distinguen centésimas, y un número con cinco decimales da una falsa sensación de exactitud. Si necesitas más precisión para un cálculo, multiplica por el factor completo.',
          },
          {
            q: '¿Qué disco elijo para redondear?',
            a: '2,5 kg es lo habitual en una barra olímpica con discos métricos. 1,25 kg sirve para saltos finos, y 5 kg para cargas grandes o mancuernas. Elige el salto que exista en tu sala: redondear a un disco que no tienes no sirve de nada.',
          },
          {
            q: '¿La conversión vale para discos de libra?',
            a: 'Los números sí, los discos no. Un disco de 45 lb pesa 20,4 kg, no 20, y una barra cargada con discos de libra no coincide con el redondeo métrico. Convierte el total y luego comprueba qué discos hay realmente en la sala.',
          },
          {
            q: '¿El redondeo sube o baja el peso?',
            a: 'Al múltiplo más cercano, así que puede subir o bajar. 102,1 kg redondeado a 2,5 queda en 102,5 (sube); 20,4 redondeado a 2,5 queda en 20 (baja). Si necesitas no pasarte de una carga, usa el múltiplo por debajo.',
          },
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Redondea a un decimal: no es una conversión de laboratorio ni sirve para dosificación.',
          'No conoce los discos de tu gimnasio ni si son métricos o de libra.',
          'No convierte otras unidades, como stones o arrobas.',
          'El redondeo al disco no sustituye la comprobación de la barra antes de levantar.',
        ],
      },
      cta: 'Abrir la app',
      back: 'Volver al inicio',
    },
  },

  calculators: {
    anchor: 'calculadoras',
    label: 'Calculadoras',
    title: 'Calcula antes de entrenar',
    sub: 'Las mismas cuentas que hace la app, sin instalar nada.',
    linkLabel: 'Abrir calculadora',
    items: [
      {
        title: 'Calculadora de 1RM',
        text: 'Tu repetición máxima estimada con Epley y Brzycki.',
      },
      {
        title: 'Calculadora de IMC',
        text: 'Índice de masa corporal y rango de la OMS.',
      },
      {
        title: 'Calcular calorías diarias',
        text: 'Mantenimiento, déficit y superávit con Mifflin-St Jeor.',
      },
      {
        title: 'Calculadora de agua',
        text: 'Hidratación diaria según peso y ejercicio.',
      },
      {
        title: 'Calculadora de macros',
        text: 'Calorías y reparto de proteína, grasa y carbohidratos.',
      },
      {
        title: 'Calculadora de grasa Navy',
        text: 'Porcentaje de grasa con cintura, cuello y cadera.',
      },
      {
        title: 'Calculadora de composición corporal',
        text: 'Ratios cintura-altura y cintura-cadera.',
      },
      {
        title: 'Calculadora de discos',
        text: 'Discos por lado para un peso objetivo.',
      },
      {
        title: 'Conversor de peso',
        text: 'Kilos, libras y redondeo al disco.',
      },
    ],
  },

  guidesHub: {
    meta: {
      title: 'Guías de entrenamiento y nutrición — GymLab',
      description:
        'La biblioteca de GymLab: musculación, rutinas, ejercicios y nutrición, ordenados por bloque y sección.',
    },
    label: 'Guías',
    title: 'Todas las guías de GymLab',
    sub: 'Musculación, rutinas, ejercicios y nutrición, por bloque y sección.',
    tocLabel: 'Bloques',
    openBlock: 'Abrir bloque',
    unitOne: 'guía',
    unitMany: 'guías',
  },

  search: {
    placeholder: 'Buscar guías, secciones y páginas…',
    label: 'Buscar en el sitio',
    explore: 'Explorar',
    menuLabel: 'Menú del sitio',
    library: 'Biblioteca',
    pages: 'Páginas',
    allGuides: 'Ver todas las guías',
    guides: 'Guías',
    sections: 'Secciones',
    pagesGroup: 'Páginas',
    page: 'Página',
    empty: 'Sin resultados',
    loading: 'Buscando…',
    close: 'Cerrar',
  },

  legalChrome: {
    kicker: 'Legal',
    updated: 'Última actualización',
    disclaimer: 'Documento informativo; no constituye asesoramiento legal.',
    // The courtesy-translation note belongs to translations only; empty in the
    // reference version, so the Spanish pages render nothing extra.
    courtesy: '',
  },
};
