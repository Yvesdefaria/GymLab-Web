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
    primaryCta: 'Probar en el navegador',
    secondaryCta: 'Ver funciones',
    statusLabel: 'Disponibilidad',
    status: [
      'Disponible ahora en el navegador',
      'Próximamente en Google Play',
      'Próximamente en App Store',
    ],
    railLabel: 'Estaciones del entrenamiento',
    railHeading: 'Estaciones',
    stations: [
      { n: '01', name: 'Calentamiento' },
      { n: '02', name: 'Fuerza' },
      { n: '03', name: 'Registro' },
      { n: '04', name: 'Progreso' },
    ],
    railFoot: 'App de entrenamiento · Piso 1 · 873 ejercicios',
  },

  proof: {
    label: 'Datos de GymLab',
    stats: [
      { label: 'Ejercicios con foto', value: '873', word: false },
      { label: 'Calculadoras', value: '9', word: false },
      { label: 'Plantillas', value: '68', word: false },
      { label: 'Funciona sin conexión', value: 'Offline', word: true },
    ],
  },

  features: {
    anchor: 'features',
    label: 'Funciones',
    title: 'La app de entrenamiento, de la rutina al gráfico',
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
        title: '9 calculadoras donde entrenas',
        text: 'IMC, calorías y macros, 1RM, grasa corporal, agua y medidas. Los cálculos resueltos en la misma app.',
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
    mini: {
      week: {
        label: 'Semana',
        meta: 'Ejemplo',
        days: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
      },
      sets: {
        label: 'Serie',
        meta: 'Ejemplo',
        columns: ['#', 'kg', 'reps'],
        currentLoad: '82,5',
      },
      volume: {
        label: 'Volumen',
        meta: 'Ejemplo',
      },
      calculators: {
        label: 'Calculadoras',
        meta: '9',
        items: ['IMC', '1RM', 'Agua', 'Macros', 'Grasa', 'Medidas'],
      },
      catalogue: {
        label: 'Catálogo',
        meta: '873',
        filters: ['Músculo', 'Equipo', 'Categoría'],
      },
      compare: {
        label: 'Comparar',
        meta: 'Fotos',
      },
      steps: {
        label: 'Pasos',
        meta: 'Widget',
      },
      streak: {
        label: 'Racha',
        meta: 'Logros',
      },
    },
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
        caption: 'Sesión en vivo, con temporizador de descanso',
        alt: 'Captura de GymLab: sesión en vivo con una serie registrada y el temporizador de descanso en marcha.',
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
      explain: {
        title: 'Cómo se calcula',
        body: [
          'El 1RM es el peso máximo que puedes levantar una sola vez con buena técnica. Probarlo directamente es arriesgado, así que se estima a partir de una serie submáxima.',
          'Epley usa peso × (1 + repeticiones / 30). Brzycki usa peso × 36 / (37 − repeticiones) y suele ser más precisa entre 3 y 10 repeticiones, que es el rango en el que se apoya el registro de récords de la app.',
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Por encima de 10 repeticiones las dos fórmulas se separan de la realidad y la estimación deja de ser fiable.',
          'La fórmula de Brzycki pierde sentido al acercarse a 37 repeticiones; a partir de ahí el resultado es 0.',
          'Una estimación no sustituye una prueba presencial con supervisión.',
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
      explain: {
        title: 'Cómo se calcula',
        body: [
          'El IMC relaciona tu peso con tu altura: los kilos divididos por la altura en metros al cuadrado. Es un cribado poblacional, no un diagnóstico.',
          'La OMS marca cuatro rangos: por debajo de 18,5 bajo peso; de 18,5 a 24,9 peso normal; de 25 a 29,9 sobrepeso; y 30 o más obesidad.',
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'No distingue músculo de grasa: alguien con mucha masa muscular puede salir «obesidad» con un porcentaje de grasa bajo.',
          'No está pensado para menores de 18 años, embarazo ni personas con amputaciones.',
          'Si entrenas en serio, el porcentaje de grasa dice mucho más que el IMC.',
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
      explain: {
        title: 'Cómo se calcula',
        body: [
          'Mifflin-St Jeor estima tu metabolismo basal a partir del peso, la altura, la edad y el sexo. Es más precisa que Harris-Benedict, y es la que usa la app.',
          'El gasto diario multiplica ese metabolismo por tu nivel de actividad. El déficit aplica un 20 % con un tope de 500 kcal; el superávit suma un 15 %.',
        ],
      },
      limits: {
        title: 'Cuándo no sirve',
        items: [
          'Es una estimación poblacional: tu gasto real puede desviarse y se corrige con lo que marque la báscula en dos o tres semanas.',
          'El déficit se corta en 500 kcal para no comprometer el músculo.',
          'No sustituye una valoración dietética profesional.',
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
    ],
  },

  guidesHub: {
    meta: {
      title: 'Guías de entrenamiento y nutrición — GymLab',
      description:
        'La biblioteca de GymLab: musculación, rutinas, ejercicios y nutrición, ordenados por bloque y sección.',
    },
    label: 'Guías',
    title: 'Todas las guías de entrenamiento',
    sub: 'Musculación, rutinas, ejercicios y nutrición, ordenados por bloque y sección. El índice completo de la biblioteca.',
    tocLabel: 'Bloques',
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
