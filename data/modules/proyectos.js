const modulo = {
  name: "Gestión de Proyectos (PMBOK, ITIL)",
  questions: [
    {
      id: 1,
      question: "Según el PMBOK, ¿cuáles son los cinco grupos de procesos de la dirección de proyectos?",
      options: {
        a: "Inicio, Planificación, Ejecución, Monitoreo y Control, Cierre",
        b: "Inicio, Diseño, Desarrollo, Pruebas, Implementación",
        c: "Análisis, Planificación, Ejecución, Revisión, Entrega",
        d: "Inicio, Análisis, Construcción, Verificación, Cierre"
      },
      correct: "a",
      explanation: "El PMBOK define cinco grupos de procesos: Inicio, Planificación, Ejecución, Monitoreo y Control, y Cierre. Estos grupos representan la secuencia lógica en que se realizan las actividades de dirección del proyecto."
    },
    {
      id: 2,
      question: "¿Cuántas áreas de conocimiento reconoce el PMBOK en su sexta edición?",
      options: {
        a: "8 áreas de conocimiento",
        b: "9 áreas de conocimiento",
        c: "10 áreas de conocimiento",
        d: "12 áreas de conocimiento"
      },
      correct: "c",
      explanation: "El PMBOK 6.ª edición define 10 áreas de conocimiento: Integración, Alcance, Cronograma, Costos, Calidad, Recursos, Comunicaciones, Riesgos, Adquisiciones e Interesados."
    },
    {
      id: 3,
      question: "El Acta de Constitución del Proyecto (Project Charter) es el documento que:",
      options: {
        a: "Detalla todas las tareas del proyecto con sus duraciones y responsables",
        b: "Autoriza formalmente la existencia del proyecto y confiere al director la autoridad para aplicar recursos",
        c: "Define el presupuesto detallado por fase y entregable del proyecto",
        d: "Describe los criterios de aceptación de cada entregable del proyecto"
      },
      correct: "b",
      explanation: "El Acta de Constitución es el documento que autoriza formalmente el proyecto, nombra al director del proyecto y le otorga la autoridad para asignar recursos organizacionales. Es el resultado del proceso «Desarrollar el Acta de Constitución del Proyecto»."
    },
    {
      id: 4,
      question: "En una Estructura de Desglose del Trabajo (EDT/WBS), el nivel más bajo de descomposición se denomina:",
      options: {
        a: "Entregable principal",
        b: "Paquete de trabajo (work package)",
        c: "Actividad de cronograma",
        d: "Hito del proyecto"
      },
      correct: "b",
      explanation: "El paquete de trabajo (work package) es el nivel más bajo de la EDT. Representa el trabajo que puede ser estimado, programado, monitoreado y controlado de forma independiente. A partir de él se descomponen las actividades del cronograma."
    },
    {
      id: 5,
      question: "¿Cuál es el propósito principal de la EDT/WBS en la gestión de proyectos?",
      options: {
        a: "Mostrar la secuencia temporal de las actividades del proyecto",
        b: "Asignar roles y responsabilidades a los miembros del equipo",
        c: "Descomponer jerárquicamente el alcance total del proyecto en entregables manejables",
        d: "Identificar los riesgos asociados a cada fase del proyecto"
      },
      correct: "c",
      explanation: "La EDT descompone jerárquicamente el alcance total del proyecto (productos, servicios o resultados) en componentes más pequeños y manejables, facilitando la planificación, estimación y control. No representa secuencia temporal ni responsabilidades."
    },
    {
      id: 6,
      question: "En el Método de la Ruta Crítica (CPM), la holgura total de una actividad se define como:",
      options: {
        a: "La diferencia entre la duración pesimista y la duración optimista de la actividad",
        b: "El tiempo máximo que puede retrasarse una actividad sin retrasar la fecha de finalización del proyecto",
        c: "El tiempo que separa dos hitos consecutivos en el cronograma del proyecto",
        d: "La diferencia entre el costo presupuestado y el costo real de la actividad"
      },
      correct: "b",
      explanation: "La holgura total (float) es el tiempo que puede retrasarse el inicio o la finalización de una actividad sin afectar la fecha de término del proyecto. Las actividades en la ruta crítica tienen holgura total igual a cero."
    },
    {
      id: 7,
      question: "En una red de actividades, la ruta crítica es aquella que:",
      options: {
        a: "Contiene las actividades de mayor costo del proyecto",
        b: "Tiene la menor suma de duraciones entre todas las rutas posibles",
        c: "Tiene la mayor suma de duraciones y determina la duración mínima del proyecto",
        d: "Incluye todas las actividades con holgura total mayor a cero"
      },
      correct: "c",
      explanation: "La ruta crítica es la secuencia de actividades con la duración total más larga, lo que determina la duración mínima posible del proyecto. Cualquier retraso en una actividad de la ruta crítica retrasa el proyecto completo."
    },
    {
      id: 8,
      question: "En la técnica PERT, la duración esperada (te) de una actividad se calcula con la fórmula:",
      options: {
        a: "te = (O + M + P) / 3",
        b: "te = (O + 4M + P) / 6",
        c: "te = (O + 2M + P) / 4",
        d: "te = (O + 3M + P) / 5"
      },
      correct: "b",
      explanation: "La fórmula PERT pondera la estimación más probable con mayor peso: te = (Optimista + 4 × Más probable + Pesimista) / 6. Esta distribución beta otorga cuatro veces más importancia a la estimación más probable que a las extremas."
    },
    {
      id: 9,
      question: "Una actividad tiene duración optimista de 4 días, más probable de 7 días y pesimista de 16 días. ¿Cuál es su duración esperada según PERT?",
      options: {
        a: "7.0 días",
        b: "8.0 días",
        c: "8.5 días",
        d: "9.0 días"
      },
      correct: "b",
      explanation: "Aplicando la fórmula PERT: te = (4 + 4×7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 días. La estimación más probable (7 días) es ponderada cuatro veces más que los valores extremos."
    },
    {
      id: 10,
      question: "En la Gestión del Valor Ganado (EVM), el Valor Planificado (PV) representa:",
      options: {
        a: "El costo real incurrido hasta la fecha de corte del proyecto",
        b: "El valor del trabajo completado hasta la fecha según el presupuesto autorizado",
        c: "El costo presupuestado del trabajo programado para completarse hasta la fecha",
        d: "La diferencia entre el presupuesto total y los costos reales acumulados"
      },
      correct: "c",
      explanation: "El Valor Planificado (PV, Planned Value) es el costo presupuestado del trabajo que se tenía programado completar hasta la fecha de corte. Representa lo que se planeó gastar, no lo que se gastó ni lo que se completó."
    },
    {
      id: 11,
      question: "En EVM, el Valor Ganado (EV) se define como:",
      options: {
        a: "El monto total del presupuesto aprobado para el proyecto",
        b: "El costo real de todo el trabajo realizado hasta la fecha",
        c: "El valor presupuestado del trabajo efectivamente completado hasta la fecha",
        d: "La estimación del costo total al completar el proyecto"
      },
      correct: "c",
      explanation: "El Valor Ganado (EV, Earned Value) es el valor del presupuesto correspondiente al trabajo que realmente se ha completado. EV = % completado × BAC (Presupuesto a la conclusión). Es la métrica central del EVM."
    },
    {
      id: 12,
      question: "El Índice de Desempeño del Costo (CPI) en EVM se calcula como:",
      options: {
        a: "CPI = PV / EV",
        b: "CPI = EV / AC",
        c: "CPI = AC / EV",
        d: "CPI = EV / PV"
      },
      correct: "b",
      explanation: "CPI = EV / AC (Valor Ganado / Costo Real). Un CPI > 1 indica eficiencia: se obtiene más valor del que se gasta. Un CPI < 1 indica sobrecosto. Es el indicador de eficiencia en costos más utilizado en EVM."
    },
    {
      id: 13,
      question: "Si un proyecto tiene EV = $80,000, AC = $100,000 y PV = $90,000, ¿cuál es el CPI y qué indica?",
      options: {
        a: "CPI = 1.125, el proyecto está bajo presupuesto",
        b: "CPI = 0.80, el proyecto está sobre presupuesto",
        c: "CPI = 0.89, el proyecto está adelantado en cronograma",
        d: "CPI = 1.25, el proyecto está ahorrando costos"
      },
      correct: "b",
      explanation: "CPI = EV / AC = $80,000 / $100,000 = 0.80. Un CPI de 0.80 significa que por cada dólar gastado solo se está obteniendo $0.80 de valor planificado; el proyecto está sobre presupuesto (se gasta más de lo que se avanza)."
    },
    {
      id: 14,
      question: "El Índice de Desempeño del Cronograma (SPI) en EVM se calcula como:",
      options: {
        a: "SPI = PV / AC",
        b: "SPI = AC / PV",
        c: "SPI = EV / PV",
        d: "SPI = PV / EV"
      },
      correct: "c",
      explanation: "SPI = EV / PV (Valor Ganado / Valor Planificado). Un SPI > 1 indica que el proyecto está adelantado respecto al cronograma; SPI < 1 indica retraso. SPI = 1 significa que el avance es exactamente el planificado."
    },
    {
      id: 15,
      question: "En un diagrama de Gantt, un hito (milestone) se representa como:",
      options: {
        a: "Una barra horizontal de duración igual a la fase más larga del proyecto",
        b: "Un punto o rombo que indica un evento significativo con duración cero",
        c: "Una flecha que conecta dos actividades predecesoras",
        d: "Un rectángulo sombreado que agrupa actividades relacionadas"
      },
      correct: "b",
      explanation: "Un hito en el diagrama de Gantt es un evento significativo del proyecto (entrega, aprobación, fin de fase) representado con duración cero, generalmente como un rombo o punto. No consume recursos ni tiempo, solo marca un momento clave."
    },
    {
      id: 16,
      question: "En un diagrama de Gantt, la dependencia Fin a Inicio (FS) significa que:",
      options: {
        a: "Ambas actividades deben iniciar al mismo tiempo",
        b: "La actividad sucesora puede iniciar solo después de que la predecesora haya terminado",
        c: "La actividad sucesora debe finalizar antes de que la predecesora termine",
        d: "Ambas actividades deben finalizar simultáneamente"
      },
      correct: "b",
      explanation: "Fin a Inicio (FS, Finish-to-Start) es el tipo de dependencia más común: la actividad sucesora no puede comenzar hasta que la actividad predecesora haya concluido. Por ejemplo, no se puede probar un módulo hasta que haya sido desarrollado."
    },
    {
      id: 17,
      question: "En la gestión de riesgos del PMBOK, la estrategia de «transferir» un riesgo negativo implica:",
      options: {
        a: "Eliminar la causa raíz del riesgo modificando el plan del proyecto",
        b: "Aceptar las consecuencias del riesgo sin tomar ninguna acción preventiva",
        c: "Trasladar el impacto negativo del riesgo a un tercero, como mediante seguros o contratos",
        d: "Reducir la probabilidad o el impacto del riesgo mediante acciones preventivas"
      },
      correct: "c",
      explanation: "Transferir un riesgo consiste en desplazar el impacto negativo a una tercera parte junto con la responsabilidad de la respuesta. Instrumentos típicos incluyen seguros, garantías, contratos a precio fijo y subcontratación. No elimina el riesgo, solo cambia de propietario."
    },
    {
      id: 18,
      question: "La estrategia de respuesta a riesgos negativos denominada «mitigar» consiste en:",
      options: {
        a: "Eliminar completamente el riesgo del registro de riesgos del proyecto",
        b: "Reducir la probabilidad de ocurrencia y/o el impacto del riesgo a un nivel aceptable",
        c: "Trasladar el riesgo a un proveedor externo mediante un contrato de precio fijo",
        d: "Aceptar el riesgo y crear una reserva de contingencia para manejarlo si ocurre"
      },
      correct: "b",
      explanation: "Mitigar un riesgo implica adoptar acciones para reducir su probabilidad de ocurrencia o su impacto potencial (o ambos) a un umbral aceptable. Por ejemplo, usar tecnología probada reduce el riesgo técnico, aunque rara vez lo elimina por completo."
    },
    {
      id: 19,
      question: "En la Matriz RACI, la letra «A» (Accountable) representa:",
      options: {
        a: "La persona que ejecuta físicamente la tarea asignada",
        b: "La persona que debe aprobar el trabajo y rinde cuentas por su correcta realización",
        c: "Las personas que deben ser consultadas antes de tomar decisiones",
        d: "Las personas que solo deben recibir información sobre el avance de la tarea"
      },
      correct: "b",
      explanation: "En la Matriz RACI, A (Accountable/Responsable último) es la persona que rinde cuentas por la correcta ejecución de la tarea y tiene la autoridad para aprobarla. Solo puede haber un «A» por tarea. Es diferente de R (Responsible), quien ejecuta el trabajo."
    },
    {
      id: 20,
      question: "En la Matriz RACI, ¿qué rol corresponde a «C» (Consulted)?",
      options: {
        a: "La persona que debe ser notificada sobre los resultados pero no aporta al trabajo",
        b: "La persona cuya opinión y conocimiento se solicita antes o durante la ejecución de la tarea",
        c: "La persona responsable de ejecutar el trabajo de manera directa",
        d: "El patrocinador que aprueba el presupuesto de la tarea"
      },
      correct: "b",
      explanation: "C (Consulted) son las personas cuya opinión o experiencia se solicita durante la ejecución de la tarea. La comunicación es bidireccional. Su aportación enriquece el trabajo antes de que se finalice, a diferencia de I (Informed), que solo recibe notificaciones."
    },
    {
      id: 21,
      question: "La triple restricción en la gestión de proyectos se refiere a la relación interdependiente entre:",
      options: {
        a: "Calidad, recursos humanos y comunicaciones del proyecto",
        b: "Alcance, tiempo (cronograma) y costo (presupuesto)",
        c: "Riesgos, adquisiciones e interesados del proyecto",
        d: "Integración, planificación y control del proyecto"
      },
      correct: "b",
      explanation: "La triple restricción (triángulo de hierro) establece que alcance, tiempo y costo son las tres dimensiones fundamentales que definen el equilibrio del proyecto. Cambiar una afecta a las demás: aumentar el alcance suele requerir más tiempo y/o más presupuesto."
    },
    {
      id: 22,
      question: "En el contexto del PMBOK, el Enunciado del Alcance del Proyecto (Project Scope Statement) incluye principalmente:",
      options: {
        a: "El cronograma detallado con fechas de inicio y fin de cada actividad",
        b: "La descripción del alcance, entregables, criterios de aceptación y exclusiones del proyecto",
        c: "El presupuesto desglosado por paquetes de trabajo y categorías de costo",
        d: "La identificación y análisis de todos los interesados del proyecto"
      },
      correct: "b",
      explanation: "El Enunciado del Alcance del Proyecto describe en detalle los entregables del proyecto, el trabajo necesario para crearlos, los criterios de aceptación y lo que queda explícitamente fuera del alcance. Es la línea base del alcance junto con la EDT."
    },
    {
      id: 23,
      question: "La técnica de estimación de costos «Análoga» (top-down) se caracteriza por:",
      options: {
        a: "Estimar el costo de cada actividad individualmente a partir de recursos y tarifas específicas",
        b: "Usar el costo real de proyectos similares previos como base para estimar el proyecto actual",
        c: "Desarrollar modelos matemáticos estadísticos basados en parámetros del proyecto",
        d: "Solicitar cotizaciones formales a proveedores para cada componente del proyecto"
      },
      correct: "b",
      explanation: "La estimación análoga (top-down) utiliza el costo real de proyectos anteriores similares como referencia para estimar el proyecto actual. Es rápida y económica pero menos precisa. Se usa especialmente cuando hay poca información detallada en fases tempranas."
    },
    {
      id: 24,
      question: "La estimación paramétrica de costos se basa en:",
      options: {
        a: "La opinión de expertos en el área técnica del proyecto",
        b: "Relaciones estadísticas entre datos históricos y variables del proyecto (parámetros)",
        c: "La suma de estimaciones detalladas de cada paquete de trabajo de la EDT",
        d: "El promedio de las estimaciones optimista, más probable y pesimista"
      },
      correct: "b",
      explanation: "La estimación paramétrica usa relaciones estadísticas entre variables (ej.: costo por línea de código, costo por metro cuadrado). Por ejemplo: si desarrollar 100 casos de uso cuesta $50,000, estimar 250 casos de uso costaría ~$125,000. Es más precisa que la análoga si los parámetros son confiables."
    },
    {
      id: 25,
      question: "En gestión de la calidad del proyecto, el proceso «Controlar la Calidad» se diferencia de «Gestionar la Calidad» en que:",
      options: {
        a: "Controlar la Calidad establece los estándares de calidad mientras que Gestionar la Calidad los verifica",
        b: "Controlar la Calidad verifica los entregables para asegurar que cumplan los estándares; Gestionar la Calidad audita los procesos de calidad",
        c: "Controlar la Calidad se realiza solo al cierre del proyecto y Gestionar la Calidad durante la ejecución",
        d: "Controlar la Calidad es responsabilidad del patrocinador y Gestionar la Calidad del equipo del proyecto"
      },
      correct: "b",
      explanation: "Controlar la Calidad es una actividad de inspección (¿el entregable cumple los requisitos?), mientras que Gestionar la Calidad (antes llamado Aseguramiento de Calidad) audita y mejora los procesos de calidad utilizados. Uno se enfoca en el producto, el otro en el proceso."
    },
    {
      id: 26,
      question: "El ITIL (Information Technology Infrastructure Library) define la gestión de servicios de TI alrededor de un ciclo de vida compuesto por:",
      options: {
        a: "Planificar, Hacer, Verificar, Actuar",
        b: "Estrategia, Diseño, Transición, Operación y Mejora Continua del Servicio",
        c: "Inicio, Planificación, Ejecución, Control y Cierre del servicio",
        d: "Requerimientos, Arquitectura, Implementación, Pruebas y Mantenimiento"
      },
      correct: "b",
      explanation: "El ciclo de vida del servicio ITIL v3 comprende cinco fases: Estrategia del Servicio, Diseño del Servicio, Transición del Servicio, Operación del Servicio y Mejora Continua del Servicio. ITIL v4 lo reformuló como el Sistema de Valor del Servicio (SVS)."
    },
    {
      id: 27,
      question: "En ITIL, la gestión de incidentes tiene como objetivo principal:",
      options: {
        a: "Identificar la causa raíz de los fallos recurrentes para eliminarlos permanentemente",
        b: "Restaurar la operación normal del servicio lo más rápido posible minimizando el impacto al negocio",
        c: "Controlar el ciclo de vida de todos los cambios en la infraestructura de TI",
        d: "Gestionar el inventario de activos de hardware y software de la organización"
      },
      correct: "b",
      explanation: "La gestión de incidentes (Incident Management) en ITIL busca restaurar el servicio normal lo antes posible con el menor impacto al negocio. No se ocupa de encontrar la causa raíz (eso es gestión de problemas), sino de restablecer el servicio rápidamente."
    },
    {
      id: 28,
      question: "En ITIL, la diferencia fundamental entre un «incidente» y un «problema» es:",
      options: {
        a: "Un incidente es causado por un fallo de hardware y un problema por un fallo de software",
        b: "Un incidente es una interrupción no planificada del servicio; un problema es la causa raíz desconocida de uno o más incidentes",
        c: "Un incidente requiere un cambio en la infraestructura y un problema no",
        d: "Un incidente afecta a múltiples usuarios y un problema solo a un usuario específico"
      },
      correct: "b",
      explanation: "Un incidente es cualquier interrupción o degradación no planificada de un servicio de TI. Un problema es la causa raíz subyacente que origina uno o más incidentes. La gestión de problemas investiga y elimina la causa raíz para prevenir la recurrencia de incidentes."
    },
    {
      id: 29,
      question: "En ITIL, el proceso de gestión de cambios (Change Management) tiene como propósito:",
      options: {
        a: "Gestionar el ciclo de vida de los proyectos de TI desde su inicio hasta su cierre",
        b: "Controlar el ciclo de vida de todos los cambios en servicios de TI con el mínimo riesgo e interrupción",
        c: "Documentar y mantener actualizado el catálogo de todos los servicios de TI disponibles",
        d: "Asegurar que los niveles de servicio acordados con el cliente se cumplan de manera consistente"
      },
      correct: "b",
      explanation: "La gestión de cambios en ITIL controla el ciclo de vida de todos los cambios (RFC - Request for Change) para que los cambios beneficiosos se implementen con el mínimo riesgo de interrupciones. Incluye la evaluación, autorización y registro de cambios."
    },
    {
      id: 30,
      question: "En el proceso de identificación de riesgos del PMBOK, la técnica de lluvia de ideas (brainstorming) se clasifica dentro de:",
      options: {
        a: "Análisis de documentos del proyecto",
        b: "Técnicas de recopilación de datos",
        c: "Análisis cuantitativo de riesgos",
        d: "Herramientas de planificación de respuesta"
      },
      correct: "b",
      explanation: "La lluvia de ideas (brainstorming) es una técnica de recopilación de datos utilizada en el proceso de identificación de riesgos. Permite al equipo generar una lista amplia de riesgos potenciales de forma creativa y colaborativa, sin juicio crítico inicial."
    },
    {
      id: 31,
      question: "La Matriz de Probabilidad e Impacto en gestión de riesgos se utiliza para:",
      options: {
        a: "Calcular el valor monetario esperado de los riesgos identificados",
        b: "Priorizar los riesgos según su probabilidad de ocurrencia y su impacto potencial en los objetivos del proyecto",
        c: "Asignar responsables para cada riesgo identificado en el registro de riesgos",
        d: "Documentar las lecciones aprendidas sobre riesgos en proyectos anteriores"
      },
      correct: "b",
      explanation: "La Matriz de Probabilidad e Impacto clasifica y prioriza los riesgos combinando su probabilidad de ocurrencia con su nivel de impacto en los objetivos del proyecto (costo, cronograma, alcance, calidad). Facilita enfocar los esfuerzos en los riesgos de mayor exposición."
    },
    {
      id: 32,
      question: "En el análisis cuantitativo de riesgos, el Valor Monetario Esperado (VME) de un riesgo se calcula como:",
      options: {
        a: "VME = Impacto + Probabilidad",
        b: "VME = Impacto / Probabilidad",
        c: "VME = Probabilidad × Impacto (en valor monetario)",
        d: "VME = (Impacto máximo + Impacto mínimo) / 2"
      },
      correct: "c",
      explanation: "El Valor Monetario Esperado (VME/EMV) multiplica la probabilidad de ocurrencia (0 a 1) por el impacto monetario. Ejemplo: riesgo con 30% de probabilidad y $50,000 de impacto tiene VME = $15,000. Es la base para la simulación de Monte Carlo y el árbol de decisiones."
    },
    {
      id: 33,
      question: "Según el PMBOK, la gestión de los interesados (stakeholders) comienza con el proceso de:",
      options: {
        a: "Planificar el Involucramiento de los Interesados",
        b: "Identificar a los Interesados",
        c: "Gestionar el Involucramiento de los Interesados",
        d: "Monitorear el Involucramiento de los Interesados"
      },
      correct: "b",
      explanation: "El primer proceso del área de conocimiento de Gestión de Interesados es «Identificar a los Interesados». Ocurre en el grupo de procesos de Inicio. Es fundamental identificarlos temprano porque su influencia es mayor al inicio del proyecto y su participación temprana previene resistencia posterior."
    },
    {
      id: 34,
      question: "Una herramienta útil para clasificar a los interesados según su nivel de poder e interés en el proyecto es:",
      options: {
        a: "La Matriz RACI de responsabilidades",
        b: "La Estructura de Desglose del Trabajo (EDT)",
        c: "La Matriz Poder/Interés o Rejilla de Interesados",
        d: "El Diagrama de Red del Cronograma"
      },
      correct: "c",
      explanation: "La Matriz Poder/Interés (también llamada rejilla de interesados) clasifica a los interesados según dos ejes: nivel de autoridad (poder) e interés en el proyecto. Los cuadrantes orientan las estrategias: gestionar de cerca (alto poder/alto interés), mantener satisfechos (alto poder/bajo interés), etc."
    },
    {
      id: 35,
      question: "En la gestión de las comunicaciones del proyecto, un plan de comunicaciones define:",
      options: {
        a: "Los requisitos técnicos del sistema de información del proyecto",
        b: "Las necesidades de información de los interesados: qué, quién, cuándo, cómo y con qué frecuencia",
        c: "Los canales formales de escalamiento ante conflictos entre el equipo del proyecto",
        d: "Los criterios de aceptación de los entregables del proyecto"
      },
      correct: "b",
      explanation: "El Plan de Gestión de las Comunicaciones establece cómo se planifican, estructuran, monitorean y controlan las comunicaciones del proyecto. Especifica qué información se comunica, a quién, por quién, cuándo, con qué frecuencia y a través de qué medio o formato."
    },
    {
      id: 36,
      question: "La fórmula para calcular el número de canales de comunicación en un proyecto con n interesados es:",
      options: {
        a: "Canales = n × 2",
        b: "Canales = n × (n - 1)",
        c: "Canales = n × (n - 1) / 2",
        d: "Canales = n! / 2"
      },
      correct: "c",
      explanation: "El número de canales de comunicación potenciales = n(n-1)/2, donde n es el número de personas. Si un equipo tiene 5 miembros: 5×4/2 = 10 canales. Al agregar una persona más (6): 6×5/2 = 15 canales. Esto ilustra cómo la complejidad de comunicación crece exponencialmente."
    },
    {
      id: 37,
      question: "En CPM, si la red de actividades tiene el siguiente recorrido: A(3)-B(5)-D(4) y A(3)-C(7)-D(4), ¿cuál es la ruta crítica y la duración del proyecto?",
      options: {
        a: "Ruta crítica: A-B-D con duración de 12 días",
        b: "Ruta crítica: A-C-D con duración de 14 días",
        c: "Ruta crítica: A-B-D con duración de 14 días",
        d: "Ruta crítica: A-C-D con duración de 12 días"
      },
      correct: "b",
      explanation: "Ruta A-B-D: 3+5+4 = 12 días. Ruta A-C-D: 3+7+4 = 14 días. La ruta crítica es A-C-D con 14 días, pues es la ruta de mayor duración y determina la duración mínima del proyecto. La actividad B tiene holgura de 2 días (14-12)."
    },
    {
      id: 38,
      question: "La técnica de compresión del cronograma denominada «intensificación» (crashing) consiste en:",
      options: {
        a: "Solapar actividades que normalmente se ejecutarían de forma secuencial",
        b: "Agregar más recursos a actividades de la ruta crítica para reducir su duración, generalmente aumentando el costo",
        c: "Eliminar del alcance actividades no esenciales para acortar el cronograma",
        d: "Redistribuir los recursos existentes del equipo para optimizar el cronograma"
      },
      correct: "b",
      explanation: "El crashing (intensificación) añade recursos (personas, equipo, turnos extra) a actividades de la ruta crítica para acortar su duración. Siempre implica un aumento de costos. Se analiza la relación costo-beneficio para determinar el crashing óptimo."
    },
    {
      id: 39,
      question: "La técnica de compresión del cronograma denominada «ejecución rápida» (fast tracking) consiste en:",
      options: {
        a: "Contratar personal más experimentado para ejecutar las actividades más rápido",
        b: "Realizar en paralelo actividades que normalmente se ejecutarían de forma secuencial",
        c: "Reducir la calidad de los entregables para disminuir el tiempo de ejecución",
        d: "Aumentar el presupuesto para poder completar el proyecto antes de lo planificado"
      },
      correct: "b",
      explanation: "El fast tracking solapá (paraleliza) actividades que en el plan original son secuenciales. Por ejemplo, iniciar la construcción antes de completar todos los planos. Comprime el cronograma pero aumenta el riesgo de retrabajo. No necesariamente aumenta el costo."
    },
    {
      id: 40,
      question: "En ITIL, el Acuerdo de Nivel de Servicio (SLA, Service Level Agreement) es:",
      options: {
        a: "Un contrato interno entre dos departamentos de la misma organización",
        b: "Un acuerdo entre el proveedor de servicios de TI y el cliente que define los niveles de servicio esperados",
        c: "Un documento técnico que especifica la arquitectura de los servicios de TI",
        d: "Un plan de continuidad del negocio ante desastres o interrupciones graves"
      },
      correct: "b",
      explanation: "El SLA es un acuerdo formal entre el proveedor de servicios de TI y el cliente (negocio) que define los niveles de servicio comprometidos (disponibilidad, tiempo de respuesta, tiempos de restauración, etc.). Los acuerdos internos entre departamentos de TI se llaman OLA (Operational Level Agreements)."
    },
    {
      id: 41,
      question: "El proceso de «Cerrar el Proyecto o Fase» en el PMBOK incluye como actividad principal:",
      options: {
        a: "Definir los criterios de aceptación de los entregables del proyecto",
        b: "Obtener la aceptación formal de los entregables y documentar las lecciones aprendidas",
        c: "Desarrollar el plan para la dirección del proyecto",
        d: "Identificar y analizar a los interesados del proyecto"
      },
      correct: "b",
      explanation: "El proceso de cierre incluye obtener la aceptación formal del cliente/patrocinador, completar el cierre de contratos, archivar la documentación del proyecto y, fundamentalmente, documentar las lecciones aprendidas para beneficiar proyectos futuros."
    },
    {
      id: 42,
      question: "La reserva de contingencia en un presupuesto de proyecto está destinada a:",
      options: {
        a: "Cubrir costos de cambios en el alcance solicitados por los interesados",
        b: "Cubrir riesgos conocidos identificados y analizados en el registro de riesgos",
        c: "Cubrir riesgos desconocidos o imprevistos que no pudieron identificarse",
        d: "Financiar mejoras opcionales al alcance del proyecto"
      },
      correct: "b",
      explanation: "La reserva de contingencia cubre los riesgos conocidos-desconocidos: riesgos identificados en el registro de riesgos que podrían materializarse. Es parte de la línea base de costos. La reserva de gestión cubre los riesgos desconocidos-desconocidos y está fuera de la línea base."
    },
    {
      id: 43,
      question: "En la gestión del alcance, el fenómeno conocido como «corrupción del alcance» (scope creep) se refiere a:",
      options: {
        a: "La reducción no autorizada del alcance del proyecto para cumplir con el presupuesto",
        b: "La expansión gradual y no controlada del alcance del proyecto sin ajustes en tiempo, costo o recursos",
        c: "El incumplimiento de los criterios de aceptación por parte del equipo del proyecto",
        d: "La duplicación de entregables en diferentes paquetes de trabajo de la EDT"
      },
      correct: "b",
      explanation: "El scope creep es la adición continua de pequeños cambios al alcance del proyecto sin pasar por el proceso de control integrado de cambios. Cada cambio individual parece menor, pero la acumulación impacta significativamente el costo y el cronograma."
    },
    {
      id: 44,
      question: "En ITIL, la Base de Datos de Gestión de la Configuración (CMDB) almacena:",
      options: {
        a: "Los incidentes y problemas reportados por los usuarios del servicio",
        b: "Información sobre los elementos de configuración (CI) y sus relaciones e interdependencias",
        c: "Los acuerdos de nivel de servicio firmados con los clientes",
        d: "Los registros de cambios aprobados e implementados en la infraestructura"
      },
      correct: "b",
      explanation: "La CMDB almacena información sobre los Elementos de Configuración (CI: Configuration Items) como servidores, software, contratos, etc., y sus relaciones. Es fundamental para la gestión de cambios, incidentes y problemas, ya que permite entender el impacto de los cambios en la infraestructura."
    },
    {
      id: 45,
      question: "El proceso de «Validar el Alcance» en el PMBOK se distingue de «Controlar la Calidad» en que:",
      options: {
        a: "Validar el Alcance verifica la calidad técnica de los entregables; Controlar la Calidad obtiene la aceptación formal",
        b: "Validar el Alcance obtiene la aceptación formal del cliente sobre los entregables; Controlar la Calidad verifica que los entregables cumplan los requisitos de calidad",
        c: "Validar el Alcance es ejecutado por el equipo interno; Controlar la Calidad requiere auditores externos",
        d: "Ambos procesos son equivalentes y pertenecen al mismo área de conocimiento"
      },
      correct: "b",
      explanation: "Controlar la Calidad verifica internamente que los entregables cumplen los estándares de calidad (¿está bien hecho?). Validar el Alcance obtiene la aceptación formal del cliente (¿es lo que pedías?). Primero se controla la calidad y luego se valida el alcance con el cliente."
    },
    {
      id: 46,
      question: "En el área de conocimiento de Gestión de Recursos del PMBOK, el Calendario de Recursos se utiliza para:",
      options: {
        a: "Definir los roles y responsabilidades de cada miembro del equipo del proyecto",
        b: "Identificar la disponibilidad, capacidad y períodos de trabajo de los recursos del proyecto",
        c: "Estimar el costo de los recursos humanos y materiales necesarios",
        d: "Documentar las competencias y habilidades requeridas para cada rol del proyecto"
      },
      correct: "b",
      explanation: "El calendario de recursos especifica cuándo y por cuánto tiempo están disponibles los recursos (personas, equipos) necesarios para el proyecto. Considera vacaciones, días festivos, compromisos en otros proyectos y jornadas laborales, siendo esencial para el desarrollo del cronograma."
    },
    {
      id: 47,
      question: "El Presupuesto hasta la Conclusión (BAC, Budget at Completion) en EVM representa:",
      options: {
        a: "El costo real total incurrido al momento de la revisión del proyecto",
        b: "La estimación del costo total del proyecto al finalizar basada en el desempeño actual",
        c: "El valor total del presupuesto aprobado para el proyecto completo",
        d: "La diferencia entre el costo planificado y el costo real del proyecto"
      },
      correct: "c",
      explanation: "El BAC (Budget at Completion) es el presupuesto total aprobado del proyecto, es decir, cuánto se planificó gastar para completar todo el trabajo. Es fijo (a menos que haya un cambio de alcance aprobado). La Estimación a la Conclusión (EAC) es la proyección del costo final basada en el desempeño."
    },
    {
      id: 48,
      question: "En ITIL, el Centro de Servicio al Usuario (Service Desk) funciona como:",
      options: {
        a: "El equipo responsable de diseñar la arquitectura de nuevos servicios de TI",
        b: "El único punto de contacto (SPOC) entre los usuarios y la organización de TI",
        c: "El equipo de gestión de proyectos para las iniciativas de mejora continua",
        d: "El grupo encargado de autorizar y aprobar los cambios en la infraestructura"
      },
      correct: "b",
      explanation: "El Service Desk es el único punto de contacto (Single Point of Contact - SPOC) entre los usuarios del negocio y la organización de TI. Registra y gestiona incidentes y solicitudes de servicio, y actúa como primer nivel de soporte para restaurar la operación normal."
    },
    {
      id: 49,
      question: "La técnica de juicio de expertos (Expert Judgment) en el PMBOK se aplica principalmente para:",
      options: {
        a: "Documentar formalmente las decisiones del proyecto en el registro de supuestos",
        b: "Proporcionar conocimiento especializado en áreas técnicas, de negocio o de dirección de proyectos para apoyar la toma de decisiones",
        c: "Realizar inspecciones formales de los entregables del proyecto",
        d: "Calcular las métricas de desempeño del valor ganado del proyecto"
      },
      correct: "b",
      explanation: "El juicio de expertos es una técnica transversal presente en casi todos los procesos del PMBOK. Aprovecha el conocimiento especializado de personas (internas o externas) con formación, habilidades o experiencia relevantes para proporcionar criterios que apoyen la toma de decisiones en el proyecto."
    },
    {
      id: 50,
      question: "Un proyecto de desarrollo de software tiene un BAC de $200,000, se ha completado un 60% del trabajo, el costo real acumulado es $130,000 y el PV a la fecha es $140,000. ¿Cuáles son el CPI y el SPI respectivamente?",
      options: {
        a: "CPI = 0.92, SPI = 0.86",
        b: "CPI = 0.86, SPI = 0.92",
        c: "CPI = 1.08, SPI = 0.86",
        d: "CPI = 0.86, SPI = 1.08"
      },
      correct: "a",
      explanation: "EV = 60% × $200,000 = $120,000. CPI = EV/AC = $120,000/$130,000 ≈ 0.923 (≈0.92), indica sobrecosto. SPI = EV/PV = $120,000/$140,000 ≈ 0.857 (≈0.86), indica retraso en cronograma. El proyecto está a la vez sobre presupuesto y retrasado respecto al plan."
    }
  ]
};

module.exports = modulo;
