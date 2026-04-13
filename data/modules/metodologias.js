const modulo = {
  name: "Metodologías de Desarrollo de Software",
  questions: [
    {
      id: 1,
      question: "¿Cuál es el rol responsable de maximizar el valor del producto en Scrum?",
      options: {
        a: "Scrum Master",
        b: "Product Owner",
        c: "Development Team",
        d: "Stakeholder"
      },
      correct: "b",
      explanation: "El Product Owner es el responsable de maximizar el valor del producto gestionando y priorizando el Product Backlog, representando los intereses del negocio y de los clientes ante el equipo de desarrollo."
    },
    {
      id: 2,
      question: "¿Cuál de las siguientes NO es una ceremonia oficial de Scrum?",
      options: {
        a: "Sprint Planning",
        b: "Daily Scrum",
        c: "Sprint Retrospective",
        d: "Release Planning"
      },
      correct: "d",
      explanation: "Las cuatro ceremonias oficiales de Scrum son: Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective. El Release Planning no forma parte del marco de trabajo oficial de Scrum, aunque puede realizarse como práctica complementaria."
    },
    {
      id: 3,
      question: "¿Qué artefacto de Scrum representa el conjunto ordenado de todo el trabajo identificado para el producto?",
      options: {
        a: "Sprint Backlog",
        b: "Incremento",
        c: "Product Backlog",
        d: "Definition of Done"
      },
      correct: "c",
      explanation: "El Product Backlog es el artefacto que contiene una lista ordenada y emergente de todo lo necesario para mejorar el producto. Es la única fuente de trabajo para el Equipo Scrum y el Product Owner es su responsable."
    },
    {
      id: 4,
      question: "En Scrum, ¿cuál es la duración máxima recomendada de un Sprint?",
      options: {
        a: "Dos semanas",
        b: "Un mes",
        c: "Tres semanas",
        d: "Seis semanas"
      },
      correct: "b",
      explanation: "Según la Guía de Scrum, un Sprint tiene una duración fija de un mes como máximo. Sprints más cortos pueden usarse para generar más ciclos de aprendizaje. La duración se mantiene constante durante el desarrollo del producto."
    },
    {
      id: 5,
      question: "¿Cuál es el propósito principal de la Sprint Retrospective en Scrum?",
      options: {
        a: "Revisar el incremento del producto con los stakeholders",
        b: "Planificar el trabajo del siguiente Sprint",
        c: "Inspeccionar cómo fue el último Sprint y planificar mejoras",
        d: "Sincronizar el trabajo diario del equipo"
      },
      correct: "c",
      explanation: "La Sprint Retrospective permite al equipo Scrum inspeccionar su propio proceso de trabajo, identificar qué salió bien y qué puede mejorar, y crear un plan de mejoras concreto para implementar en el siguiente Sprint."
    },
    {
      id: 6,
      question: "En Extreme Programming (XP), ¿en qué consiste la práctica de «pair programming»?",
      options: {
        a: "Dos programadores trabajan en paralelo en tareas independientes",
        b: "Dos programadores trabajan juntos en la misma estación, uno escribe y otro revisa",
        c: "Un programador escribe el código y otro lo prueba en entorno separado",
        d: "Dos equipos de programadores compiten para resolver el mismo problema"
      },
      correct: "b",
      explanation: "El pair programming en XP implica que dos programadores comparten una misma estación de trabajo: el «driver» escribe el código mientras el «navigator» revisa continuamente, detecta errores y piensa en el diseño. Los roles se alternan frecuentemente."
    },
    {
      id: 7,
      question: "¿Qué práctica de XP establece que las pruebas deben escribirse antes que el código de producción?",
      options: {
        a: "Continuous Integration",
        b: "Refactoring",
        c: "Test-Driven Development (TDD)",
        d: "Collective Code Ownership"
      },
      correct: "c",
      explanation: "Test-Driven Development (TDD) es la práctica de XP en la que el ciclo de desarrollo es: primero escribir una prueba que falle (red), luego escribir el código mínimo para que pase (green) y finalmente refactorizar sin romper la prueba (refactor)."
    },
    {
      id: 8,
      question: "¿Cuál de las siguientes es una práctica central de Extreme Programming (XP)?",
      options: {
        a: "Sprint Backlog",
        b: "Integración continua",
        c: "Kanban board",
        d: "Work In Progress limits"
      },
      correct: "b",
      explanation: "La integración continua es una práctica fundamental de XP que exige que los desarrolladores integren su trabajo al repositorio principal varias veces al día, ejecutando todas las pruebas automáticas para detectar conflictos lo antes posible."
    },
    {
      id: 9,
      question: "En XP, ¿qué principio establece que cualquier miembro del equipo puede modificar cualquier parte del código?",
      options: {
        a: "Simple Design",
        b: "Collective Code Ownership",
        c: "Coding Standards",
        d: "Sustainable Pace"
      },
      correct: "b",
      explanation: "Collective Code Ownership (propiedad colectiva del código) en XP indica que todo el equipo es dueño del código completo. Cualquier programador puede mejorar cualquier parte del sistema en cualquier momento, lo que fomenta la responsabilidad compartida."
    },
    {
      id: 10,
      question: "En el método Kanban, ¿qué significa WIP?",
      options: {
        a: "Work In Progress",
        b: "Work Integration Process",
        c: "Workflow In Pipeline",
        d: "Work Iteration Plan"
      },
      correct: "a",
      explanation: "WIP significa Work In Progress (Trabajo en Progreso). Los límites de WIP son una práctica central de Kanban que restringen la cantidad de tareas que pueden estar en una columna del tablero al mismo tiempo, evitando la sobrecarga y mejorando el flujo."
    },
    {
      id: 11,
      question: "¿Cuál es el principal objetivo de establecer límites de WIP en un tablero Kanban?",
      options: {
        a: "Aumentar el número de tareas completadas por día",
        b: "Reducir el tiempo de ciclo y evitar cuellos de botella",
        c: "Asignar tareas específicas a cada miembro del equipo",
        d: "Registrar el historial de trabajo completado"
      },
      correct: "b",
      explanation: "Los límites de WIP en Kanban buscan reducir el tiempo de ciclo (cycle time) y detectar cuellos de botella. Al limitar el trabajo simultáneo, el equipo se enfoca en terminar tareas antes de comenzar nuevas, mejorando el flujo continuo."
    },
    {
      id: 12,
      question: "¿Cuál de los siguientes elementos NO es típico de un tablero Kanban básico?",
      options: {
        a: "Columna «Por hacer» (To Do)",
        b: "Columna «En progreso» (In Progress)",
        c: "Columna «Hecho» (Done)",
        d: "Columna «Sprint Backlog»"
      },
      correct: "d",
      explanation: "Un tablero Kanban básico contiene columnas que representan estados del flujo de trabajo, típicamente: Por hacer, En progreso y Hecho. La columna «Sprint Backlog» es un artefacto propio de Scrum, no de Kanban."
    },
    {
      id: 13,
      question: "¿Qué métrica de Kanban mide el tiempo que tarda un ítem desde que entra al sistema hasta que se completa?",
      options: {
        a: "Lead Time",
        b: "Throughput",
        c: "Velocity",
        d: "Burn-down rate"
      },
      correct: "a",
      explanation: "El Lead Time en Kanban mide el tiempo total desde que un ítem entra al sistema (es solicitado) hasta que se entrega. A diferencia del Cycle Time, que mide solo el tiempo activo de trabajo, el Lead Time incluye el tiempo de espera."
    },
    {
      id: 14,
      question: "¿Cuál es la primera fase del modelo en cascada (Waterfall)?",
      options: {
        a: "Diseño del sistema",
        b: "Análisis de requerimientos",
        c: "Implementación",
        d: "Pruebas"
      },
      correct: "b",
      explanation: "En el modelo en cascada, la primera fase es el análisis de requerimientos, donde se levanta y documenta completamente lo que el sistema debe hacer. Solo al finalizar esta fase se puede avanzar a la siguiente etapa de diseño."
    },
    {
      id: 15,
      question: "¿Cuál es la principal desventaja del modelo en cascada frente a los métodos ágiles?",
      options: {
        a: "No genera documentación del sistema",
        b: "No permite definir requerimientos iniciales",
        c: "Es difícil acomodar cambios una vez que el proyecto está en marcha",
        d: "No incluye una fase de pruebas"
      },
      correct: "c",
      explanation: "La principal desventaja del modelo en cascada es su rigidez ante los cambios. Al ser secuencial y requerir que cada fase esté completamente terminada antes de iniciar la siguiente, incorporar cambios en requerimientos a mitad del proyecto es muy costoso."
    },
    {
      id: 16,
      question: "¿En qué orden correcto se ejecutan las fases del modelo en cascada?",
      options: {
        a: "Diseño → Requerimientos → Implementación → Pruebas → Mantenimiento",
        b: "Requerimientos → Diseño → Implementación → Pruebas → Mantenimiento",
        c: "Requerimientos → Implementación → Diseño → Pruebas → Mantenimiento",
        d: "Diseño → Requerimientos → Pruebas → Implementación → Mantenimiento"
      },
      correct: "b",
      explanation: "El modelo en cascada sigue el orden secuencial: Requerimientos → Diseño → Implementación → Pruebas → Mantenimiento. Cada fase debe completarse antes de iniciar la siguiente y, en el modelo original, no hay retroceso a fases anteriores."
    },
    {
      id: 17,
      question: "¿Cuál es la característica central del modelo espiral de desarrollo de software?",
      options: {
        a: "Divide el proyecto en sprints de duración fija",
        b: "Combina el enfoque iterativo con el análisis sistemático de riesgos",
        c: "Elimina completamente la documentación formal",
        d: "Requiere que el cliente esté presente en el equipo de desarrollo"
      },
      correct: "b",
      explanation: "El modelo espiral, propuesto por Barry Boehm, combina el desarrollo iterativo con la gestión sistemática de riesgos. Cada iteración (vuelta de la espiral) incluye: planificación, análisis de riesgos, ingeniería y evaluación del cliente."
    },
    {
      id: 18,
      question: "¿Cuáles son los cuatro cuadrantes de cada iteración en el modelo espiral?",
      options: {
        a: "Análisis, Diseño, Codificación, Pruebas",
        b: "Planificación, Análisis de riesgos, Ingeniería, Evaluación del cliente",
        c: "Inicio, Elaboración, Construcción, Transición",
        d: "Concepción, Diseño, Desarrollo, Despliegue"
      },
      correct: "b",
      explanation: "Cada vuelta del modelo espiral tiene cuatro cuadrantes: (1) Planificación de objetivos y alternativas, (2) Análisis y resolución de riesgos, (3) Ingeniería y desarrollo del producto, (4) Evaluación del cliente y planificación de la siguiente iteración."
    },
    {
      id: 19,
      question: "¿En qué tipo de proyectos es más adecuado el modelo espiral?",
      options: {
        a: "Proyectos pequeños con requerimientos bien definidos",
        b: "Proyectos grandes, complejos y con alto nivel de incertidumbre y riesgo",
        c: "Proyectos con presupuesto reducido y plazos muy cortos",
        d: "Proyectos de mantenimiento de sistemas legacy"
      },
      correct: "b",
      explanation: "El modelo espiral es especialmente adecuado para proyectos grandes, costosos y complejos donde los riesgos técnicos son significativos. Su énfasis en el análisis de riesgos en cada iteración permite identificar y mitigar problemas antes de que escalen."
    },
    {
      id: 20,
      question: "En el modelo en V (V-Model), ¿qué relación existe entre las fases de desarrollo y las fases de pruebas?",
      options: {
        a: "Las pruebas se realizan únicamente al final del desarrollo",
        b: "Cada fase de desarrollo tiene una fase de prueba correspondiente al mismo nivel de abstracción",
        c: "Las pruebas reemplazan a las fases de diseño del sistema",
        d: "Las fases de pruebas se ejecutan en paralelo con todas las fases de desarrollo"
      },
      correct: "b",
      explanation: "En el modelo en V, cada fase de la rama izquierda (desarrollo) tiene una fase de prueba correspondiente en la rama derecha. Por ejemplo, al diseño de alto nivel le corresponden las pruebas de sistema, y al diseño detallado le corresponden las pruebas unitarias."
    },
    {
      id: 21,
      question: "¿Cuál es la diferencia fundamental entre verificación y validación en el modelo en V?",
      options: {
        a: "Verificación evalúa el producto final; validación evalúa el proceso",
        b: "Verificación comprueba que el software cumple las especificaciones; validación comprueba que satisface las necesidades del usuario",
        c: "Verificación la realiza el equipo de QA; validación la realiza el cliente",
        d: "No existe diferencia, son términos equivalentes en el modelo en V"
      },
      correct: "b",
      explanation: "La verificación responde a «¿Estamos construyendo el producto correctamente?» (conformidad con especificaciones), mientras que la validación responde a «¿Estamos construyendo el producto correcto?» (satisfacción de las necesidades reales del usuario)."
    },
    {
      id: 22,
      question: "¿Cuántos valores y cuántos principios contiene el Manifiesto Ágil?",
      options: {
        a: "4 valores y 12 principios",
        b: "5 valores y 10 principios",
        c: "4 valores y 10 principios",
        d: "3 valores y 12 principios"
      },
      correct: "a",
      explanation: "El Manifiesto Ágil, publicado en 2001 por 17 expertos en software, establece 4 valores fundamentales y 12 principios que los sustentan, formando la base filosófica de todas las metodologías ágiles de desarrollo de software."
    },
    {
      id: 23,
      question: "¿Cuál de los siguientes es uno de los cuatro valores del Manifiesto Ágil?",
      options: {
        a: "Documentación completa sobre individuos e interacciones",
        b: "Individuos e interacciones sobre procesos y herramientas",
        c: "Procesos y herramientas sobre individuos e interacciones",
        d: "Contratos negociados sobre colaboración con el cliente"
      },
      correct: "b",
      explanation: "Uno de los cuatro valores del Manifiesto Ágil es «Individuos e interacciones sobre procesos y herramientas». Los cuatro valores son: (1) Individuos e interacciones, (2) Software funcionando, (3) Colaboración con el cliente, (4) Respuesta ante el cambio."
    },
    {
      id: 24,
      question: "Según el Manifiesto Ágil, ¿cuál es la medida principal de progreso en un proyecto de software?",
      options: {
        a: "La cantidad de documentación generada",
        b: "El porcentaje del cronograma completado",
        c: "El software funcionando",
        d: "El número de reuniones realizadas con el cliente"
      },
      correct: "c",
      explanation: "El séptimo principio del Manifiesto Ágil establece que «el software funcionando es la medida principal de progreso». Esto representa un cambio de paradigma respecto a los métodos tradicionales que medían el avance por fases o documentos completados."
    },
    {
      id: 25,
      question: "¿Qué principio del Manifiesto Ágil hace referencia a la entrega frecuente de software?",
      options: {
        a: "Entregar software funcional en plazos de unas pocas semanas a pocos meses",
        b: "Entregar el software completo al final del proyecto",
        c: "Entregar documentación detallada antes de comenzar el desarrollo",
        d: "Entregar prototipos no funcionales para aprobación del cliente"
      },
      correct: "a",
      explanation: "El tercer principio del Manifiesto Ágil establece: «Entregamos software funcional frecuentemente, entre dos semanas y dos meses, con preferencia por los períodos de tiempo más cortos». Esto permite obtener retroalimentación temprana y continua."
    },
    {
      id: 26,
      question: "¿Qué significa DevOps como concepto en el desarrollo de software?",
      options: {
        a: "Un lenguaje de programación para automatizar despliegues",
        b: "Una cultura y conjunto de prácticas que integran desarrollo y operaciones para entregar software de forma continua",
        c: "Un framework ágil que reemplaza a Scrum",
        d: "Una herramienta específica para gestión de contenedores"
      },
      correct: "b",
      explanation: "DevOps es una cultura, movimiento y conjunto de prácticas que busca unificar el desarrollo de software (Dev) y las operaciones de TI (Ops), fomentando la colaboración, automatización y entrega continua de valor mediante ciclos de retroalimentación cortos."
    },
    {
      id: 27,
      question: "¿Qué significa CI/CD en el contexto de DevOps?",
      options: {
        a: "Continuous Improvement / Continuous Deployment",
        b: "Continuous Integration / Continuous Delivery (o Deployment)",
        c: "Code Inspection / Code Delivery",
        d: "Centralized Integration / Centralized Deployment"
      },
      correct: "b",
      explanation: "CI/CD significa Continuous Integration (Integración Continua) / Continuous Delivery o Deployment (Entrega o Despliegue Continuo). CI automatiza la integración y prueba del código; CD automatiza la entrega del software a entornos de staging o producción."
    },
    {
      id: 28,
      question: "En DevOps, ¿cuál es el objetivo principal de la Integración Continua (CI)?",
      options: {
        a: "Desplegar automáticamente el software a producción cada vez que se realiza un cambio",
        b: "Detectar errores de integración lo antes posible mediante compilaciones y pruebas automáticas frecuentes",
        c: "Gestionar la infraestructura como código mediante scripts automatizados",
        d: "Monitorear el rendimiento del software en producción en tiempo real"
      },
      correct: "b",
      explanation: "La Integración Continua tiene como objetivo principal detectar problemas de integración tan pronto como sea posible. Cada vez que un desarrollador sube código al repositorio, se ejecutan automáticamente compilaciones y suites de pruebas para validar la integridad del código."
    },
    {
      id: 29,
      question: "¿Cuáles son las cuatro fases del Proceso Unificado Racional (RUP)?",
      options: {
        a: "Análisis, Diseño, Codificación, Pruebas",
        b: "Inicio, Elaboración, Construcción, Transición",
        c: "Planificación, Ejecución, Monitoreo, Cierre",
        d: "Concepción, Arquitectura, Desarrollo, Despliegue"
      },
      correct: "b",
      explanation: "RUP se organiza en cuatro fases: (1) Inicio: definición del alcance y viabilidad; (2) Elaboración: arquitectura base y mitigación de riesgos; (3) Construcción: desarrollo iterativo del producto; (4) Transición: entrega al usuario final y correcciones."
    },
    {
      id: 30,
      question: "¿Cuál es el principal énfasis de la fase de Elaboración en RUP?",
      options: {
        a: "Desarrollar toda la funcionalidad del sistema",
        b: "Establecer la arquitectura base del sistema y mitigar los riesgos principales",
        c: "Capacitar a los usuarios finales en el uso del sistema",
        d: "Definir el presupuesto y el cronograma del proyecto"
      },
      correct: "b",
      explanation: "En la fase de Elaboración de RUP, el objetivo principal es establecer la arquitectura de referencia del sistema y mitigar los riesgos arquitectónicos más significativos. Al final de esta fase debe existir una arquitectura estable y un plan de proyecto confiable."
    },
    {
      id: 31,
      question: "¿Cómo se denomina el conjunto de disciplinas de trabajo en RUP que se ejecutan a lo largo de todas las fases?",
      options: {
        a: "Workflows o flujos de trabajo",
        b: "Sprints o iteraciones",
        c: "Épicas o historias de usuario",
        d: "Módulos o componentes"
      },
      correct: "a",
      explanation: "RUP organiza el trabajo en disciplinas o workflows (flujos de trabajo) que incluyen: Modelado del negocio, Requerimientos, Análisis y diseño, Implementación, Pruebas, Despliegue, Gestión de configuración, Gestión de proyectos y Entorno."
    },
    {
      id: 32,
      question: "¿Cuál es la fase inicial del Ciclo de Vida del Desarrollo de Software (SDLC) en su modelo genérico?",
      options: {
        a: "Diseño del sistema",
        b: "Planificación del proyecto",
        c: "Codificación",
        d: "Pruebas de aceptación"
      },
      correct: "b",
      explanation: "En el modelo genérico del SDLC, la primera fase es la Planificación del proyecto, donde se define el alcance, la viabilidad técnica y económica, los recursos necesarios y el cronograma estimado antes de iniciar cualquier actividad de análisis o diseño."
    },
    {
      id: 33,
      question: "En el SDLC, ¿qué actividad principal se realiza durante la fase de análisis de requerimientos?",
      options: {
        a: "Escribir el código fuente del sistema",
        b: "Levantar, documentar y validar las necesidades funcionales y no funcionales del sistema",
        c: "Diseñar la arquitectura de la base de datos",
        d: "Ejecutar pruebas de carga y rendimiento"
      },
      correct: "b",
      explanation: "Durante la fase de análisis de requerimientos del SDLC, se identifican, documentan y validan las necesidades del cliente, incluyendo requerimientos funcionales (qué debe hacer el sistema) y no funcionales (restricciones de rendimiento, seguridad, usabilidad, etc.)."
    },
    {
      id: 34,
      question: "¿Cuál es la diferencia principal entre los métodos tradicionales (como Waterfall) y los métodos ágiles?",
      options: {
        a: "Los métodos tradicionales usan programación orientada a objetos; los ágiles usan programación funcional",
        b: "Los métodos tradicionales son predictivos con fases secuenciales; los ágiles son adaptativos con ciclos iterativos e incrementales",
        c: "Los métodos tradicionales no generan documentación; los ágiles sí",
        d: "Los métodos tradicionales se usan en empresas pequeñas; los ágiles en grandes corporaciones"
      },
      correct: "b",
      explanation: "La diferencia fundamental es que los métodos tradicionales son predictivos: planifican todo al inicio y siguen fases secuenciales con poca tolerancia al cambio. Los ágiles son adaptativos: trabajan en ciclos cortos iterativos e incrementales, aceptando y respondiendo al cambio."
    },
    {
      id: 35,
      question: "¿En qué tipo de proyectos es más adecuado el uso del modelo en cascada?",
      options: {
        a: "Proyectos con requerimientos altamente cambiantes e inciertos",
        b: "Proyectos con requerimientos bien definidos, estables y equipo con experiencia documentando",
        c: "Proyectos de startups con entregas frecuentes al mercado",
        d: "Proyectos de investigación y desarrollo con alta incertidumbre tecnológica"
      },
      correct: "b",
      explanation: "El modelo en cascada es más adecuado cuando los requerimientos están claramente definidos y no se esperan cambios significativos, cuando el tipo de proyecto es bien conocido por el equipo, y cuando se requiere documentación exhaustiva, como en proyectos gubernamentales o de defensa."
    },
    {
      id: 36,
      question: "¿Qué caracteriza al desarrollo incremental como estrategia de desarrollo de software?",
      options: {
        a: "El sistema completo se entrega en una única versión al final del proyecto",
        b: "El sistema se desarrolla y entrega en versiones sucesivas, cada una añadiendo nueva funcionalidad",
        c: "El sistema se desarrolla completamente antes de ser probado",
        d: "El sistema se divide en módulos independientes desarrollados por equipos separados sin integración"
      },
      correct: "b",
      explanation: "El desarrollo incremental consiste en construir y entregar el sistema en incrementos sucesivos. Cada incremento agrega nueva funcionalidad sobre la base anterior, permitiendo al cliente usar versiones parciales del sistema y proporcionar retroalimentación temprana."
    },
    {
      id: 37,
      question: "¿Cuál es el propósito principal del desarrollo de prototipos en ingeniería de software?",
      options: {
        a: "Generar el código fuente definitivo del sistema de forma rápida",
        b: "Clarificar y validar los requerimientos del sistema mediante versiones preliminares exploratorias",
        c: "Reemplazar la fase de pruebas de calidad del software",
        d: "Documentar formalmente la arquitectura del sistema"
      },
      correct: "b",
      explanation: "El prototipado sirve para clarificar y validar requerimientos ambiguos o poco claros, permitiendo a los usuarios interactuar con una versión preliminar del sistema y proporcionar retroalimentación concreta antes de comprometer recursos significativos al desarrollo completo."
    },
    {
      id: 38,
      question: "¿Qué tipo de prototipo se construye solo para explorar requerimientos y luego se descarta?",
      options: {
        a: "Prototipo evolutivo",
        b: "Prototipo incremental",
        c: "Prototipo desechable (throwaway)",
        d: "Prototipo vertical"
      },
      correct: "c",
      explanation: "El prototipo desechable (throwaway o exploratorio) se construye rápidamente con el único propósito de explorar y clarificar requerimientos. Una vez que cumple su objetivo de aprendizaje, se descarta y el sistema real se construye desde cero con los requerimientos ya validados."
    },
    {
      id: 39,
      question: "¿Cuál es el rol del Scrum Master dentro del equipo Scrum?",
      options: {
        a: "Gestionar el presupuesto y los recursos del proyecto",
        b: "Definir y priorizar los elementos del Product Backlog",
        c: "Servir al equipo eliminando impedimentos y asegurando que se entienda y aplique Scrum correctamente",
        d: "Desarrollar las funcionalidades técnicas más complejas del sistema"
      },
      correct: "c",
      explanation: "El Scrum Master es un líder servicial cuya función principal es facilitar el proceso Scrum, eliminar impedimentos que bloquean al equipo, proteger al equipo de interferencias externas y ayudar a la organización a adoptar Scrum correctamente."
    },
    {
      id: 40,
      question: "¿Qué es el «Definition of Done» (DoD) en Scrum?",
      options: {
        a: "Una lista de requerimientos que deben cumplirse para comenzar un Sprint",
        b: "Un acuerdo formal que define cuándo un incremento se considera completo y de calidad suficiente para ser entregado",
        c: "El documento que describe los criterios de aceptación de cada historia de usuario",
        d: "El conjunto de métricas usadas para evaluar la productividad del equipo"
      },
      correct: "b",
      explanation: "El Definition of Done es un acuerdo compartido por el equipo Scrum que describe el conjunto de condiciones que debe cumplir un incremento para ser considerado completo (por ejemplo: código revisado, pruebas pasadas, documentación actualizada). Garantiza la calidad y transparencia."
    },
    {
      id: 41,
      question: "En Kanban, ¿qué representa el «tiempo de ciclo» (cycle time)?",
      options: {
        a: "El tiempo total desde que el cliente solicita el trabajo hasta que lo recibe",
        b: "El tiempo que tarda el equipo en completar una iteración",
        c: "El tiempo que transcurre desde que se comienza a trabajar activamente en una tarea hasta que se completa",
        d: "El tiempo disponible para el equipo en una semana de trabajo"
      },
      correct: "c",
      explanation: "El Cycle Time (tiempo de ciclo) en Kanban mide el tiempo activo de trabajo: desde que el equipo comienza a trabajar en una tarea hasta que la completa. A diferencia del Lead Time, no incluye el tiempo de espera antes de comenzar el trabajo."
    },
    {
      id: 42,
      question: "¿Cuál de las siguientes afirmaciones describe mejor la filosofía de Kanban respecto al cambio?",
      options: {
        a: "Kanban requiere una transformación radical e inmediata del proceso existente",
        b: "Kanban propone comenzar con el proceso actual y mejorar evolutiva y continuamente",
        c: "Kanban exige abandonar todos los procesos previos antes de implementarse",
        d: "Kanban prohíbe cualquier modificación al proceso una vez implementado"
      },
      correct: "b",
      explanation: "Una de las propiedades centrales de Kanban es «comenzar con lo que haces ahora». Kanban respeta los roles, responsabilidades y procesos actuales, y propone mejoras evolutivas e incrementales en lugar de exigir un cambio disruptivo e inmediato."
    },
    {
      id: 43,
      question: "¿Qué práctica de XP consiste en rediseñar el código existente para mejorar su estructura sin cambiar su comportamiento externo?",
      options: {
        a: "Test-Driven Development",
        b: "Continuous Integration",
        c: "Refactoring",
        d: "Spike Solution"
      },
      correct: "c",
      explanation: "El Refactoring (refactorización) en XP es el proceso disciplinado de reestructurar el código existente, mejorando su diseño interno (legibilidad, mantenibilidad, eliminación de duplicados) sin alterar su comportamiento observable desde el exterior."
    },
    {
      id: 44,
      question: "En el contexto de Scrum, ¿qué es una «historia de usuario»?",
      options: {
        a: "Un caso de uso formal con flujos alternos y precondiciones detalladas",
        b: "Una descripción breve de una funcionalidad desde la perspectiva del usuario, expresada en lenguaje natural",
        c: "Un documento técnico que especifica los requisitos de la base de datos",
        d: "Un diagrama UML que modela el comportamiento del sistema"
      },
      correct: "b",
      explanation: "Una historia de usuario es una descripción informal y concisa de una funcionalidad desde la perspectiva del usuario, generalmente con el formato: «Como [rol], quiero [funcionalidad] para [beneficio]». Son los elementos típicos del Product Backlog en Scrum."
    },
    {
      id: 45,
      question: "¿Cuál de los siguientes es un principio del Manifiesto Ágil relacionado con la motivación del equipo?",
      options: {
        a: "Los mejores proyectos emergen de equipos con mayor número de integrantes",
        b: "Construir proyectos en torno a individuos motivados, dándoles el entorno y el apoyo que necesitan",
        c: "La motivación se logra exclusivamente mediante incentivos económicos",
        d: "Los gerentes deben supervisar constantemente el trabajo del equipo para garantizar calidad"
      },
      correct: "b",
      explanation: "El quinto principio del Manifiesto Ágil establece: «Construir proyectos en torno a individuos motivados. Darles el entorno y el apoyo que necesitan y confiarles la ejecución del trabajo». Refleja la confianza en las personas como factor clave del éxito."
    },
    {
      id: 46,
      question: "¿Qué distingue al modelo de desarrollo iterativo del modelo incremental?",
      options: {
        a: "El iterativo entrega versiones parciales; el incremental refina el sistema completo en cada ciclo",
        b: "El iterativo refina el sistema completo en cada ciclo; el incremental entrega subconjuntos funcionales en cada ciclo",
        c: "El iterativo no incluye pruebas; el incremental sí",
        d: "No existe diferencia, ambos términos son sinónimos en la literatura"
      },
      correct: "b",
      explanation: "En el modelo iterativo se desarrolla el sistema completo en cada iteración, refinando y mejorando su calidad con cada ciclo. En el modelo incremental, cada ciclo entrega un subconjunto funcional nuevo del sistema, que se acumula hasta completar el producto total."
    },
    {
      id: 47,
      question: "¿Qué elemento de RUP representa la unidad básica de planificación y entrega de resultados dentro de cada fase?",
      options: {
        a: "Disciplina",
        b: "Iteración",
        c: "Workflow",
        d: "Artefacto"
      },
      correct: "b",
      explanation: "En RUP, cada fase se divide en iteraciones, que son la unidad básica de planificación. Cada iteración tiene objetivos específicos, produce artefactos concretos y resulta en una versión ejecutable del sistema, lo que hace de RUP un proceso iterativo e incremental."
    },
    {
      id: 48,
      question: "¿Cuál de las siguientes características corresponde a una ventaja de los métodos ágiles sobre los métodos tradicionales?",
      options: {
        a: "Mayor facilidad para cumplir contratos de precio fijo con alcance definido",
        b: "Mayor capacidad de adaptación ante cambios en los requerimientos durante el desarrollo",
        c: "Menor necesidad de comunicación entre el equipo y el cliente",
        d: "Mayor énfasis en la documentación formal y exhaustiva del sistema"
      },
      correct: "b",
      explanation: "La principal ventaja de los métodos ágiles es su capacidad de adaptación al cambio. Gracias a los ciclos cortos de entrega e inspección, los equipos pueden responder a cambios en requerimientos, prioridades o condiciones del mercado de forma rápida y sin grandes costos."
    },
    {
      id: 49,
      question: "En DevOps, ¿qué significa «Infrastructure as Code» (IaC)?",
      options: {
        a: "Gestionar y aprovisionar la infraestructura de TI mediante archivos de configuración y scripts versionados, en lugar de procesos manuales",
        b: "Escribir el código de la aplicación directamente en los servidores de producción",
        c: "Documentar la infraestructura de red usando diagramas de código UML",
        d: "Usar lenguajes de bajo nivel para optimizar el rendimiento de los servidores"
      },
      correct: "a",
      explanation: "Infrastructure as Code (IaC) es la práctica DevOps de gestionar y aprovisionar la infraestructura (servidores, redes, bases de datos) mediante archivos de configuración declarativos o scripts versionados en un repositorio, permitiendo reproducibilidad, automatización y control de cambios."
    },
    {
      id: 50,
      question: "¿Cuál de los siguientes escenarios describe mejor un contexto donde el modelo en cascada sería preferible al enfoque ágil?",
      options: {
        a: "Una startup de comercio electrónico lanzando un producto mínimo viable al mercado",
        b: "Un sistema de control de vuelo para aeronaves con requerimientos regulatorios estrictos y completamente definidos",
        c: "Un equipo de desarrollo de videojuegos con mecánicas de juego exploradas iterativamente",
        d: "Una aplicación móvil cuyas características se descubren a través del uso de los clientes"
      },
      correct: "b",
      explanation: "El modelo en cascada es preferible cuando los requerimientos son fijos, bien comprendidos y regulados externamente, como en sistemas de seguridad crítica (aviación, medicina, defensa). En estos contextos, la documentación exhaustiva y las fases formales de verificación son obligatorias y justifican el enfoque secuencial."
    }
  ]
};

module.exports = modulo;
