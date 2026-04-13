// Banco de preguntas REALES del EGEL PLUS - Informática
// Extraídas de capturas de exámenes reales
// Estas preguntas cubren temas de Ingeniería de Software, Calidad, Confiabilidad y Reutilización

const questionsReales = {
  ingenieria_software: {
    name: "Ingeniería de Software y Calidad",
    questions: [
      {
        id: 1,
        question: "¿Cuál de los siguientes términos es una medida de la probabilidad de que el sistema cause un accidente?",
        options: {
          a: "Riesgo",
          b: "Probabilidad de peligro",
          c: "Accidente",
          d: "Daño"
        },
        correct: "a",
        explanation: "Riesgo es una medida de la probabilidad de que ocurra un evento no deseado (como un accidente), junto con la severidad de sus consecuencias. Es el término adecuado cuando hablamos de la posibilidad de que un sistema cause un accidente."
      },
      {
        id: 2,
        question: "Una debilidad en un sistema informático que puede ser explotada para causar pérdidas o daños se conoce como:",
        options: {
          a: "Vulnerabilidad",
          b: "Ataque",
          c: "Amenaza",
          d: "Exposición"
        },
        correct: "a",
        explanation: "Una vulnerabilidad es una debilidad o fallo en un sistema informático, ya sea en su diseño, implementación o configuración, que puede ser aprovechado por una amenaza para realizar un ataque."
      },
      {
        id: 3,
        question: "Un sistema de verificación de contraseñas que no permite contraseñas de usuarios que sean nombres propios o palabras que normalmente se incluyen en un diccionario es un ejemplo de _____ con respecto a los sistemas de seguridad.",
        options: {
          a: "Riesgo",
          b: "Controlar",
          c: "Ataque",
          d: "Activo"
        },
        correct: "b",
        explanation: "El sistema de verificación de contraseñas que restringe el uso de palabras comunes o nombres propios está implementando una medida de control de seguridad. Su propósito es reducir el riesgo de que las contraseñas sean fácilmente adivinadas mediante ataques de diccionario."
      },
      {
        id: 4,
        question: "¿Cuántas etapas hay en la especificación de requisitos impulsada por el riesgo?",
        options: {
          a: "Tres",
          b: "Cuatro",
          c: "Cinco",
          d: "Seis"
        },
        correct: "b",
        explanation: "La especificación de requisitos impulsada por el riesgo (Risk-Driven Requirements Specification) se divide en cuatro etapas clave: Identificación de riesgos, Análisis de riesgos, Especificación de requisitos basada en riesgos, y Validación y seguimiento de riesgos."
      },
      {
        id: 5,
        question: "¿Qué tipo de falla permanece en el sistema por algún tiempo y luego desaparece?",
        options: {
          a: "Permanente",
          b: "Transitorio",
          c: "Intermitente",
          d: "Todos los mencionados"
        },
        correct: "b",
        explanation: "Una falla transitoria es aquella que aparece temporalmente en el sistema, permanece por un corto período y luego desaparece sin intervención externa."
      },
      {
        id: 6,
        question: "El modelo CMM es una técnica para:",
        options: {
          a: "Mantener automáticamente la fiabilidad del software",
          b: "Mejorar el proceso del software",
          c: "Prueba el software",
          d: "Todos los mencionados"
        },
        correct: "b",
        explanation: "El modelo CMM (Capability Maturity Model) es un modelo de referencia desarrollado por el SEI (Software Engineering Institute) para evaluar la madurez de los procesos de desarrollo de software y proporcionar una ruta de mejora continua."
      },
      {
        id: 7,
        question: "¿Cuál de los siguientes enfoques se utilizan para lograr sistemas confiables?",
        options: {
          a: "Prevención de fallos",
          b: "Eliminación de fallos",
          c: "Tolerancia a fallos",
          d: "Todos los mencionados"
        },
        correct: "d",
        explanation: "Para lograr sistemas confiables se utilizan múltiples enfoques complementarios: Prevención de fallos (evitar que ocurran), Eliminación de fallos (detectar y corregir errores) y Tolerancia a fallos (que el sistema siga funcionando incluso cuando ocurren fallos)."
      },
      {
        id: 8,
        question: "¿Cuál de las siguientes comprobaciones de detección de errores no forma parte de la detección de aplicaciones?",
        options: {
          a: "Cheques de hardware",
          b: "Controles de tiempo",
          c: "Verificaciones de reversión",
          d: "Controles de codificación"
        },
        correct: "a",
        explanation: "Los cheques de hardware (Hardware checks) son controles realizados a nivel físico, por ejemplo, en la memoria, CPU o sensores. No pertenecen a la capa de aplicación, sino al nivel de sistema o hardware."
      },
      {
        id: 9,
        question: "El manejo de excepciones es un tipo de:",
        options: {
          a: "Mecanismo de recuperación de errores hacia adelante",
          b: "Mecanismo de recuperación de errores hacia atrás",
          c: "Todos los mencionados",
          d: "Ninguno de los mencionados"
        },
        correct: "a",
        explanation: "El manejo de excepciones consiste en detectar errores durante la ejecución de un programa y manejar esos errores para evitar fallos catastróficos. Este proceso no intenta revertir el estado anterior, sino continuar la ejecución desde un punto alternativo, lo que lo convierte en un mecanismo de recuperación hacia adelante."
      },
      {
        id: 10,
        question: "La no ocurrencia de alteración impropia de la información se conoce como:",
        options: {
          a: "Confiabilidad disponible",
          b: "Confiabilidad Confidencial",
          c: "Confiabilidad mantenible",
          d: "Confiabilidad Integral"
        },
        correct: "d",
        explanation: "La no ocurrencia de alteración impropia de la información se refiere a que los datos no son modificados de forma no autorizada. Este concepto está directamente relacionado con la integridad de la información, es decir, la garantía de que los datos no han sido alterados, manipulados o corrompidos."
      },
      {
        id: 11,
        question: "En la tolerancia a fallos basada en registros, los registros de eventos no determinados se guardan y se reproducen en caso de error.",
        options: {
          a: "Cierto",
          b: "Falso"
        },
        correct: "a",
        explanation: "La tolerancia a fallos basada en registros (logging-based fault tolerance) es una técnica que consiste en registrar (loggear) todos los eventos que afectan el estado del sistema, especialmente aquellos que son no deterministas. Cuando ocurre un error, el sistema puede reiniciar desde un punto anterior (checkpoint) y luego reproducir los eventos registrados."
      },
      {
        id: 12,
        question: "Todas las técnicas tolerantes a fallas se basan en:",
        options: {
          a: "Integridad",
          b: "Confianza",
          c: "Redundancia",
          d: "Ninguno de los mencionados"
        },
        correct: "c",
        explanation: "Las técnicas tolerantes a fallas se diseñan para que un sistema siga funcionando correctamente incluso si ocurre una falla parcial o total en alguno de sus componentes. Para lograrlo, estas técnicas se basan en la redundancia, que significa disponer de elementos duplicados o adicionales para tomar el relevo si uno falla."
      },
      {
        id: 13,
        question: "Es imperativo que los procesos de comunicación alcancen puntos de recuperación consistentes para evitar el efecto _____ con un mecanismo de recuperación de errores hacia atrás.",
        options: {
          a: "Estático",
          b: "Dinámica",
          c: "Dominó",
          d: "Torbellino"
        },
        correct: "c",
        explanation: "El efecto dominó ocurre cuando un proceso que falla y se recupera a un punto anterior (con recuperación hacia atrás) hace que otros procesos también tengan que retroceder, generando una cadena de recuperaciones que puede afectar a todo el sistema."
      },
      {
        id: 14,
        question: "¿Cuál no es un modelo de calidad de software?",
        options: {
          a: "ISO 9000",
          b: "Modelo de McCall",
          c: "Modelo Boehm",
          d: "ISO 9126"
        },
        correct: "a",
        explanation: "ISO 9000 es una norma internacional de gestión de la calidad, pero no es un modelo específico de calidad de software. Se enfoca en asegurar la calidad de procesos organizacionales en general, incluyendo pero no limitándose al desarrollo de software."
      },
      {
        id: 15,
        question: "NHPP significa:",
        options: {
          a: "Producto de Poisson no homogéneo",
          b: "Producto de Poisson no heterogéneo",
          c: "Proceso de Poisson no heterogéneo",
          d: "Proceso de Poisson no homogéneo"
        },
        correct: "d",
        explanation: "NHPP es la sigla en inglés de Non-Homogeneous Poisson Process, que en español se traduce como Proceso de Poisson no homogéneo. Es un modelo matemático utilizado para describir la ocurrencia de eventos en el tiempo, donde la tasa de ocurrencia (λ) no es constante, sino que varía con el tiempo."
      },
      {
        id: 16,
        question: "¿Cuántos niveles están presentes en CMM?",
        options: {
          a: "Tres",
          b: "Cuatro",
          c: "Cinco",
          d: "Seis"
        },
        correct: "c",
        explanation: "El CMM (Capability Maturity Model) tiene cinco niveles: Inicial (Initial), Repetible (Repeatable), Definido (Defined), Gestionado (Managed) y Optimizado (Optimizing). Cada nivel describe un mayor grado de madurez del proceso de desarrollo."
      },
      {
        id: 17,
        question: "En ISO 9126, el comportamiento del tiempo y la utilización de recursos son parte de:",
        options: {
          a: "Mantenibilidad",
          b: "Portabilidad",
          c: "Eficiencia",
          d: "Usabilidad"
        },
        correct: "c",
        explanation: "En la norma ISO/IEC 9126, el atributo Eficiencia evalúa cómo el software utiliza los recursos del sistema bajo ciertas condiciones. Incluye dos subcaracterísticas clave: Comportamiento del tiempo (Time Behavior) y Utilización de recursos (Resource Utilization)."
      },
      {
        id: 18,
        question: "¿Cuál de los siguientes no es un modelo probabilístico?",
        options: {
          a: "Error de siembra",
          b: "NHPP",
          c: "Dominio de entrada",
          d: "Métrica del software de Halstead"
        },
        correct: "d",
        explanation: "La métrica del software de Halstead no es un modelo probabilístico. Es un modelo determinista basado en fórmulas matemáticas que analizan el código fuente (número de operadores y operandos) para estimar cosas como longitud del programa, volumen, esfuerzo y tiempo de desarrollo."
      },
      {
        id: 19,
        question: "MTTR (Mean Time To Repair) es el tiempo promedio que se tarda en reparar un módulo de hardware defectuoso.",
        options: {
          a: "Cierto",
          b: "Falso",
          c: "No puedo decir",
          d: "Ninguna de las anteriores"
        },
        correct: "a",
        explanation: "MTTR (Mean Time To Repair) es una métrica que representa el tiempo promedio que se tarda en reparar un sistema o componente tras una falla. Se aplica tanto a hardware como a software, pero el enunciado especifica hardware, lo cual es completamente válido."
      },
      {
        id: 20,
        question: "IMC Networks es un fabricante líder y certificado de soluciones de conectividad LAN / WAN para redes ópticas y para empresas, telecomunicaciones y proveedores de servicios.",
        options: {
          a: "Sistemas de Telco",
          b: "D-Link",
          c: "Arista Networks",
          d: "ISO 9001"
        },
        correct: "a",
        explanation: "IMC Networks es una empresa especializada en soluciones de conectividad LAN/WAN, enfocada en redes ópticas, telecomunicaciones y proveedores de servicios. Este enfoque se alinea directamente con los sistemas de telecomunicaciones (Telco)."
      },
      {
        id: 21,
        question: "¿Cuáles son las cualidades de un buen software?",
        options: {
          a: "Portabilidad",
          b: "Reusabilidad",
          c: "Interoperabilidad",
          d: "Todas las anteriores"
        },
        correct: "d",
        explanation: "Un buen software se caracteriza por múltiples cualidades que garantizan su eficiencia, adaptabilidad y calidad a largo plazo: Portabilidad (ejecutarse en diferentes plataformas), Reusabilidad (utilizar componentes en otros proyectos) e Interoperabilidad (intercambiar datos con otros sistemas)."
      },
      {
        id: 22,
        question: "La ingeniería de software basada en la reutilización es una estrategia de desarrollo de software que se centra en el uso de componentes ya existentes para crear nuevos sistemas.",
        options: {
          a: "Cierto",
          b: "Falso"
        },
        correct: "a",
        explanation: "La ingeniería de software basada en la reutilización (también llamada ingeniería de software reutilizable) es una estrategia de desarrollo de software que se centra en el uso de componentes ya existentes (como bibliotecas, módulos, servicios, frameworks, etc.) para crear nuevos sistemas. El objetivo es reducir el tiempo de desarrollo, mejorar la calidad del software y disminuir los costos."
      },
      {
        id: 23,
        question: "Considere el ejemplo y categorícelo en consecuencia: «Un sistema de coincidencia de patrones desarrollado como parte de un sistema de procesamiento de texto puede reutilizarse en un sistema de gestión de bases de datos».",
        options: {
          a: "Reutilización del sistema de aplicación",
          b: "Reutilización de componentes",
          c: "Reutilización de objetos y funciones",
          d: "Ninguno de los mencionados"
        },
        correct: "b",
        explanation: "Se está hablando de extraer una funcionalidad específica (el sistema de coincidencia de patrones) y reutilizarla en otro contexto (sistema de gestión de bases de datos). Esto es un caso típico de reutilización de componentes: donde una parte funcional (componente, biblioteca o subsistema) se integra en diferentes aplicaciones."
      },
      {
        id: 24,
        question: "COTS significa:",
        options: {
          a: "Sistemas comerciales listos para usar",
          b: "Estados comerciales fuera de la plataforma",
          c: "Estado fuera de sistema comercial",
          d: "Ninguno de los mencionados"
        },
        correct: "a",
        explanation: "COTS es un acrónimo de «Commercial Off-The-Shelf», que en español se traduce como «Sistemas comerciales listos para usar». Estos son productos de software o hardware que han sido desarrollados comercialmente, están disponibles para el público en general y pueden usarse sin modificaciones extensivas."
      },
      {
        id: 25,
        question: ".NET son específicos para cada plataforma",
        options: {
          a: "Java",
          b: "Mac OS",
          c: "Microsoft",
          d: "LINUX"
        },
        correct: "c",
        explanation: ".NET es un framework desarrollado por Microsoft. Originalmente, estuvo pensado para ejecutarse de manera nativa en la plataforma Windows, integrándose con otros productos y herramientas de la compañía. Aunque hoy en día existe .NET Core (y .NET 5 en adelante), que es multiplataforma, la versión original de .NET Framework sigue estando enfocada y diseñada para el ecosistema de Microsoft."
      },
      {
        id: 26,
        question: "¿Cuál de las siguientes es una estructura genérica que se extiende para crear un subsistema o aplicación más específica?",
        options: {
          a: "Reutilización de software",
          b: "Lenguaje de programación orientado a objetos",
          c: "Marco de referencia",
          d: "Ninguno de los mencionados"
        },
        correct: "c",
        explanation: "Un marco de referencia (o framework) es una estructura genérica de software que proporciona una base estándar y que puede ampliarse para crear subsistemas o aplicaciones específicas. Es utilizado para reutilizar principios y componentes, adaptándolos para diferentes contextos."
      },
      {
        id: 27,
        question: "¿Cuál de las siguientes no es una ventaja de la reutilización del software?",
        options: {
          a: "Costos más bajos",
          b: "Desarrollo de software más rápido",
          c: "Alta efectividad",
          d: "Menos riesgos"
        },
        correct: "c",
        explanation: "La reutilización de software ofrece ventajas claras, pero «Alta efectividad» no es en sí una ventaja directa ni garantizada. La efectividad depende de otros factores (diseño, pruebas, adaptación al contexto), no solo de reutilizar componentes."
      },
      {
        id: 28,
        question: "¿Cuál de los siguientes proporciona un método conciso, no ambiguo y consistente para documentar los requisitos del sistema?",
        options: {
          a: "CMM",
          b: "ISO 9001",
          c: "Herramientas de caja",
          d: "Métodos formales"
        },
        correct: "d",
        explanation: "Los métodos formales utilizan lenguajes matemáticos para especificar y verificar requerimientos. Ofrecen una manera concisa, no ambigua y consistente para representar los requerimientos, ayudando a garantizar que todas las partes interesadas entiendan exactamente lo que el sistema debe hacer."
      },
      {
        id: 29,
        question: "El dominio _____ de un lenguaje de especificación formal define el significado de las construcciones del lenguaje, es decir, cómo representa los requisitos del sistema en términos de conceptos matemáticos o lógicos.",
        options: {
          a: "Dominio semántico",
          b: "Dominio sintáctico",
          c: "Secuencia",
          d: "Conjunto"
        },
        correct: "a",
        explanation: "El dominio semántico de un lenguaje de especificación formal define el significado de las construcciones del lenguaje, es decir, cómo representa los requisitos del sistema en términos de conceptos matemáticos o lógicos. Es lo que garantiza que una especificación diga claramente qué hace el sistema."
      },
      {
        id: 30,
        question: "Un componente de software es una unidad de software que sigue un modelo estándar de componentes, se desarrolla para ser utilizado de manera independiente y se puede componer junto a otros componentes sin necesidad de realizar cambios en su implementación interna.",
        options: {
          a: "Cierto",
          b: "Falso"
        },
        correct: "a",
        explanation: "Esta es, en esencia, la definición de un componente de software: una unidad de software que sigue un modelo estándar de componentes (como COM, CORBA, JavaBeans, etc.), se desarrolla para ser utilizado de manera independiente y se puede componer junto a otros componentes sin necesidad de realizar cambios en su implementación interna."
      },
      {
        id: 31,
        question: "CBSE (Component-Based Software Engineering) tiene como principales ventajas:",
        options: {
          a: "Aumenta la calidad",
          b: "Acorta el tiempo de entrega",
          c: "Aumenta la productividad",
          d: "Todos los mencionados"
        },
        correct: "d",
        explanation: "CBSE (Ingeniería de Software Basada en Componentes) es un enfoque de desarrollo que tiene como principales ventajas: Aumentar la calidad (al reutilizar componentes previamente probados), Acortar el tiempo de entrega (al integrar componentes existentes) y Aumentar la productividad (al enfocarse en integrar y adaptar en lugar de construir todas las piezas)."
      },
      {
        id: 32,
        question: "¿Cuál de los siguientes términos se define mejor por la declaración: «Los nombres de las operaciones en las interfaces 'provee' y 'requiere' son diferentes»?",
        options: {
          a: "Parámetro incompatibilidad",
          b: "Operación incompleta",
          c: "Incompatibilidad de operación",
          d: "Ninguno de los mencionados"
        },
        correct: "c",
        explanation: "Esta situación describe que el nombre de la operación no coincide entre la interfaz que «provee» (la que ofrece la operación) y la que «requiere» (la que la espera). Por tanto, aunque ambas interfaces hagan una operación similar, al llamarse de manera diferente, no son compatibles para integrarse. Esto es lo que se denomina incompatibilidad de operación."
      },
      {
        id: 33,
        question: "¿Cuál de las siguientes es una manera de hacer una declaración sobre los elementos de un conjunto que es verdadero para cada miembro del conjunto?",
        options: {
          a: "Conjunto",
          b: "Secuencia",
          c: "Cuantificación universal",
          d: "Ambos Set y secuencia"
        },
        correct: "c",
        explanation: "La Cuantificación universal es el concepto utilizado para hacer una declaración que aplica a todos los elementos de un conjunto. Se representa formalmente como: ∀ x ∈ A, P(x), que significa «Todos los elementos x de un conjunto A cumplen la propiedad P(x)»."
      },
      {
        id: 34,
        question: "El comportamiento del tiempo y el comportamiento de los recursos ¿se encuentran bajo el atributo de calidad de ISO 9126?",
        options: {
          a: "Confiabilidad",
          b: "Eficiencia",
          c: "Funcionalidad",
          d: "Usabilidad"
        },
        correct: "b",
        explanation: "Según la norma ISO/IEC 9126, el atributo de calidad Eficiencia está compuesto por dos subcaracterísticas principales: Comportamiento del tiempo (Time Behavior), que mide el rendimiento temporal del software, y Comportamiento de los recursos (Resource Utilization), que evalúa la cantidad de recursos utilizados."
      },
      {
        id: 35,
        question: "Idoneidad, precisión, interoperabilidad y seguridad: ¿Qué tipo de atributo de calidad es ISO 9126?",
        options: {
          a: "Confiabilidad",
          b: "Eficiencia",
          c: "Funcionalidad",
          d: "Usabilidad"
        },
        correct: "c",
        explanation: "Según la norma ISO/IEC 9126, el atributo de Funcionalidad está compuesto por subcaracterísticas como: Idoneidad (Suitability), Precisión (Accuracy), Interoperabilidad (Interoperability) y Seguridad (Security). Todas estas subcaracterísticas pertenecen a la categoría de calidad «Funcionalidad»."
      },
      {
        id: 36,
        question: "Los productos COTS (Commercial Off-The-Shelf) se reutilizan mediante su configuración e integración en sistemas ya existentes, sin necesidad de desarrollar desde cero. ¿Cuál de las siguientes describe mejor este enfoque?",
        options: {
          a: "Las bibliotecas de clases y funciones",
          b: "Los componentes compartidos se entrelazan",
          c: "Los sistemas a gran escala que encapsulan la funcionalidad y las reglas de negocios genéricos",
          d: "Los sistemas a gran escala que encapsulan la funcionalidad"
        },
        correct: "c",
        explanation: "Los productos COTS se reutilizan mediante su configuración e integración en sistemas ya existentes, sin necesidad de desarrollar desde cero. Esto se hace comúnmente en entornos corporativos donde se seleccionan soluciones comerciales ya desarrolladas, se configuran para que se ajusten a las necesidades de la organización y se integran con otros sistemas de la empresa (ERP, CRM, etc.)."
      },
      {
        id: 37,
        question: "Definición de procesos organizacionales",
        options: {
          a: "Conjunto de pasos del proceso parcialmente ordenados, con un conjunto de artefactos relacionados, recursos humanos y tecnológicos, estructuras organizacionales y limitaciones, intentando producir y mantener los requerimientos de la organización",
          b: "Serie de actividades secuenciales que transforman insumos en productos terminados siguiendo una línea de producción",
          c: "Modelo jerárquico que define las relaciones de autoridad y comunicación entre los departamentos de una empresa",
          d: "Documento formal que establece los objetivos estratégicos de la organización a largo plazo"
        },
        correct: "a",
        explanation: "Un proceso organizacional es un conjunto de pasos parcialmente ordenados que involucra artefactos, recursos humanos y tecnológicos, estructuras y limitaciones, con el fin de producir y mantener los requerimientos de la organización. Es una visión integral que abarca personas, tecnología y estructura."
      },
      {
        id: 38,
        question: "Es una característica de los sistemas estratégicos",
        options: {
          a: "Automatizan las tareas operativas repetitivas del día a día en la organización",
          b: "Su función es lograr ventajas que los competidores no posean, tales como ventajas en costos y servicios diferenciados con clientes y proveedores. En este contexto, son creadores de barreras de entrada al negocio",
          c: "Se encargan exclusivamente de generar reportes financieros mensuales para la gerencia",
          d: "Procesan grandes volúmenes de transacciones comerciales de forma rutinaria"
        },
        correct: "b",
        explanation: "Los sistemas estratégicos buscan generar ventajas competitivas sostenibles. Su función es lograr ventajas que los competidores no posean, como diferenciación en costos y servicios, creando barreras de entrada al negocio. No se limitan a automatizar tareas operativas, sino que transforman la forma en que la organización compite."
      },
      {
        id: 39,
        question: "¿Qué significa TIC y qué son las TIC?",
        options: {
          a: "Técnicas de Integración Computacional. Son métodos para conectar bases de datos entre distintas sucursales",
          b: "Tecnologías de Información y Comunicación. Agregan valor a las actividades operacionales y de gestión empresarial en general, son una parte de las tecnologías emergentes",
          c: "Transferencia de Información Codificada. Son protocolos de seguridad para el envío de datos cifrados",
          d: "Tecnologías de Infraestructura y Conectividad. Se refieren exclusivamente al hardware de redes"
        },
        correct: "b",
        explanation: "TIC significa Tecnologías de Información y Comunicación. Son el conjunto de tecnologías que permiten el acceso, producción, tratamiento y comunicación de información. Agregan valor a las actividades operacionales y de gestión empresarial, y forman parte de las tecnologías emergentes que transforman las organizaciones."
      },
      {
        id: 40,
        question: "Es una característica de los sistemas transaccionales",
        options: {
          a: "Se implementan únicamente en la etapa final de madurez tecnológica de la organización",
          b: "Con frecuencia son el primer tipo de Sistemas de Información que se implanta en las organizaciones. Se empieza apoyando las tareas a nivel operativo de la organización para continuar con los mandos intermedios y posteriormente con la alta administración conforme evolucionan",
          c: "Su principal función es proporcionar información estratégica para la toma de decisiones de alta gerencia",
          d: "Están diseñados exclusivamente para el análisis de datos históricos y generación de tendencias"
        },
        correct: "b",
        explanation: "Los sistemas transaccionales (TPS) son generalmente el primer tipo de sistema de información que se implanta en una organización. Comienzan apoyando las tareas a nivel operativo y, conforme evolucionan, se extienden a mandos intermedios y alta administración. Procesan las transacciones rutinarias del negocio."
      },
      {
        id: 41,
        question: "En el modelo OSI, una de las funciones de la capa de enlace es:",
        options: {
          a: "Controlar el flujo de datos en la red, tratando de evitar el estado de congestión",
          b: "Crear y manejar las tramas para la transmisión de la información",
          c: "Traducir las direcciones lógicas en direcciones físicas para el enrutamiento",
          d: "Establecer, mantener y terminar las sesiones entre aplicaciones"
        },
        correct: "b",
        explanation: "La capa de enlace de datos (capa 2) del modelo OSI se encarga de crear y manejar las tramas (frames) para la transmisión de información. Organiza los bits en tramas, detecta errores a nivel de enlace y controla el acceso al medio. El control de congestión corresponde más a la capa de transporte o red."
      },
      {
        id: 42,
        question: "¿Cuál estándar se emplea en la capa física del modelo OSI para comunicaciones en serie?",
        options: {
          a: "RS-422",
          b: "RS-232",
          c: "IEEE 802.3",
          d: "RS-485"
        },
        correct: "b",
        explanation: "RS-232 es el estándar más conocido para comunicaciones en serie en la capa física del modelo OSI. Define las señales eléctricas, conectores y protocolo de comunicación serial punto a punto. RS-422 y RS-485 son estándares para comunicaciones diferenciales y multipunto respectivamente."
      },
      {
        id: 43,
        question: "Es la metodología más utilizada para el análisis, implementación y documentación de sistemas.",
        options: {
          a: "Modelo en Cascada",
          b: "El Método RUP",
          c: "Metodología Scrum",
          d: "Programación Extrema (XP)"
        },
        correct: "b",
        explanation: "El Método RUP (Rational Unified Process) es la metodología más utilizada para el análisis, implementación y documentación de sistemas. Es un proceso iterativo e incremental, dirigido por casos de uso y centrado en la arquitectura. Utiliza UML como lenguaje de modelado y cubre todo el ciclo de vida del desarrollo."
      },
      {
        id: 44,
        question: "¿Qué significa mantenimiento adaptativo?",
        options: {
          a: "Actividad que corrige defectos descubiertos después de la entrega del software",
          b: "Actividad que modifica el software para que interaccione adecuadamente con su entorno cambiante",
          c: "Actividad que mejora el rendimiento o la mantenibilidad del software sin cambiar su funcionalidad",
          d: "Actividad que añade nuevas funcionalidades solicitadas por los usuarios"
        },
        correct: "b",
        explanation: "El mantenimiento adaptativo es la actividad que modifica el software para que interaccione adecuadamente con su entorno cambiante. Esto incluye cambios en el sistema operativo, hardware, reglas de negocio o regulaciones externas. Se diferencia del correctivo (arreglar errores), perfectivo (mejorar rendimiento) y evolutivo (agregar funciones)."
      },
      {
        id: 45,
        question: "Entre los métodos para realizar el desarrollo de un proyecto hay uno que, por su complejidad, no es recomendable usar en sistemas pequeños. ¿Cuál es este método?",
        options: {
          a: "Scrum",
          b: "Cascada",
          c: "XP",
          d: "Kanban"
        },
        correct: "c",
        explanation: "XP (Extreme Programming) es un método que, por su complejidad en la implementación de todas sus prácticas (pair programming, TDD, integración continua, refactoring constante, etc.), no es recomendable para sistemas pequeños donde el overhead de estas prácticas supera los beneficios. Es más adecuado para proyectos medianos a grandes con requisitos cambiantes."
      },
      {
        id: 46,
        question: "Capa del modelo OSI responsable de la traducción de las direcciones lógicas en direcciones físicas.",
        options: {
          a: "Transporte",
          b: "Enlace de datos",
          c: "Red",
          d: "Sesión"
        },
        correct: "c",
        explanation: "La capa de Red (capa 3) del modelo OSI es responsable de la traducción de direcciones lógicas (como direcciones IP) en direcciones físicas (como direcciones MAC), utilizando protocolos como ARP. También se encarga del enrutamiento de paquetes entre redes diferentes."
      },
      {
        id: 47,
        question: "Es el tipo de Mantenimiento Correctivo",
        options: {
          a: "Tiene como finalidad corregir fallos o problemas. Dentro del mismo se suele diferenciar entre 'de emergencia' o 'de agenda'; en función de la urgencia con la que deba aplicarse la solución",
          b: "Modifica el software para mejorar sus propiedades internas sin alterar su comportamiento externo",
          c: "Adapta el software a nuevos entornos tecnológicos o cambios en regulaciones externas",
          d: "Añade nuevas funcionalidades que no estaban contempladas en los requisitos originales"
        },
        correct: "a",
        explanation: "El mantenimiento correctivo tiene como finalidad corregir fallos o problemas detectados en el software. Se diferencia entre correctivo 'de emergencia' (cuando el fallo es crítico y requiere solución inmediata) y 'de agenda' (cuando puede programarse la corrección). Es el tipo más reactivo de mantenimiento."
      },
      {
        id: 48,
        question: "Son actividades que se llevan a cabo durante la liberación de un sistema, con excepción de:",
        options: {
          a: "Capacitación a usuarios finales",
          b: "Operación en paralelo con el administrador de la base de datos",
          c: "Conversión de datos del sistema anterior",
          d: "Pruebas de aceptación del usuario"
        },
        correct: "b",
        explanation: "Durante la liberación (implantación) de un sistema se realizan actividades como capacitación, conversión de datos y pruebas de aceptación. La 'Operación en paralelo con el administrador de la base de datos' no es una actividad estándar de liberación. La operación en paralelo se refiere a ejecutar el sistema nuevo junto al antiguo, no específicamente con el DBA."
      },
      {
        id: 49,
        question: "Constituye la base para la elaboración de los planes de prueba que han de aplicarse a un sistema.",
        options: {
          a: "Especificaciones de proceso",
          b: "Requerimientos del Usuario",
          c: "Diagramas de flujo de datos",
          d: "Modelo entidad-relación"
        },
        correct: "b",
        explanation: "Los Requerimientos del Usuario constituyen la base para la elaboración de los planes de prueba. Las pruebas deben verificar que el sistema cumple con lo que el usuario necesita y espera. Los planes de prueba se derivan directamente de estos requerimientos para validar que cada funcionalidad solicitada opera correctamente."
      },
      {
        id: 50,
        question: "Son actividades que se deben efectuar durante la planeación de la auditoría:\n\nI. Determinar si las actividades se realizan en forma adecuada de acuerdo con las disposiciones establecidas.\nII. Determinar los aspectos por revisar.\nIII. Revisar los documentos donde se evidencie el trabajo realizado.\nIV. Conocer con detalle los sistemas, procedimientos y actividades.\nV. Definir el objetivo de la auditoría.",
        options: {
          a: "I y III",
          b: "II y V",
          c: "III y IV",
          d: "I y IV"
        },
        correct: "b",
        explanation: "Durante la planeación de una auditoría, las actividades fundamentales son: Determinar los aspectos por revisar (II) y Definir el objetivo de la auditoría (V). Estas son actividades de planificación. Las demás opciones corresponden a fases de ejecución (I, III) o preparación detallada (IV) que ocurren después de la planeación inicial."
      },
      {
        id: 51,
        question: "Al atacar el desarrollo de un sistema, en el cual los requerimientos son muy volátiles, existen riesgos en el manejo de la tecnología y existe la necesidad de contar con una versión operable del sistema en el menor tiempo posible. ¿Cuál de los siguientes ciclos de desarrollo resultará más efectivo?",
        options: {
          a: "Modelo en Cascada",
          b: "De prototipo rápido",
          c: "Modelo en V",
          d: "Modelo Espiral"
        },
        correct: "b",
        explanation: "El ciclo de prototipo rápido es el más efectivo cuando: los requerimientos son volátiles (el prototipo permite validarlos rápidamente), hay riesgos tecnológicos (se pueden probar antes de comprometerse) y se necesita una versión operable pronto (el prototipo funcional se entrega tempranamente). Permite retroalimentación inmediata del usuario."
      },
      {
        id: 52,
        question: "Este es un modelo básico en la etapa de desarrollo de software",
        options: {
          a: "Cascada",
          b: "Scrum",
          c: "Kanban",
          d: "DevOps"
        },
        correct: "a",
        explanation: "El modelo en Cascada (Waterfall) es considerado el modelo básico y fundamental en el desarrollo de software. Fue el primer modelo propuesto formalmente y sigue una secuencia lineal: Requisitos → Diseño → Implementación → Verificación → Mantenimiento. Es la base sobre la cual se desarrollaron metodologías más complejas."
      },
      {
        id: 53,
        question: "Son modelos del ciclo de vida del sistema:\n\n1. Evolutivo\n2. Secuencial\n3. Cascada\n4. Incremental\n5. Espiral",
        options: {
          a: "2, 3",
          b: "1, 4",
          c: "3, 5",
          d: "1, 2, 3"
        },
        correct: "b",
        explanation: "Los modelos del ciclo de vida del sistema incluyen el Evolutivo (1) y el Incremental (4). El modelo evolutivo desarrolla versiones sucesivas cada vez más completas, mientras que el incremental entrega el sistema en partes funcionales. Secuencial y Cascada son esencialmente lo mismo, y Espiral es un modelo de proceso, no estrictamente de ciclo de vida del sistema."
      },
      {
        id: 54,
        question: "Son aspectos básicos de requisitos de software:\n\n1. Atributos\n2. Casos de Uso\n3. Diagramas de Flujo\n4. Rendimiento\n5. Escenarios\n6. Funcionalidad\n7. Interfaces externos\n8. Restricciones de diseño en la implementación",
        options: {
          a: "1, 4, 6, 7, 8",
          b: "2, 3, 5, 6, 7",
          c: "1, 2, 4, 5, 8",
          d: "3, 4, 6, 7, 8"
        },
        correct: "a",
        explanation: "Los aspectos básicos de requisitos de software según el estándar IEEE 830 incluyen: Atributos (1), Rendimiento (4), Funcionalidad (6), Interfaces externos (7) y Restricciones de diseño en la implementación (8). Casos de uso, diagramas de flujo y escenarios son técnicas de modelado, no aspectos básicos de requisitos."
      },
      {
        id: 55,
        question: "¿Cuál es el orden de las etapas del proceso de la Ingeniería de Software?\n\n1. Pruebas unitarias\n2. Integración del subsistema de software\n3. Codificación\n4. Diseño del software",
        options: {
          a: "4, 3, 1, 2",
          b: "3, 4, 1, 2",
          c: "4, 3, 2, 1",
          d: "3, 1, 4, 2"
        },
        correct: "a",
        explanation: "El orden correcto de las etapas es: primero el Diseño del software (4), luego la Codificación (3), después las Pruebas unitarias (1) para verificar cada componente, y finalmente la Integración del subsistema de software (2) para unir los componentes probados. Sigue la lógica: diseñar → codificar → probar → integrar."
      },
      {
        id: 56,
        question: "Dentro de la Ingeniería de sistemas, ¿qué es el Análisis de la solución?",
        options: {
          a: "Es la fase donde se codifica el sistema completo siguiendo las especificaciones técnicas",
          b: "Determinar las opciones posibles para satisfacer los requisitos y las restricciones. Estudiar y analizar las posibles soluciones. Seleccionar la mejor, sopesando las necesidades inmediatas, opciones de implementación, utilidad, evolución del sistema",
          c: "Es el proceso de verificar que el software cumple con los estándares de calidad definidos",
          d: "Consiste en documentar los requisitos funcionales y no funcionales del sistema"
        },
        correct: "b",
        explanation: "El Análisis de la solución consiste en determinar las opciones posibles para satisfacer los requisitos y restricciones, estudiar y analizar las posibles soluciones, y seleccionar la mejor opción sopesando necesidades inmediatas, opciones de implementación, utilidad y evolución del sistema. Es un proceso de evaluación y selección, no de construcción."
      },
      {
        id: 57,
        question: "Son tipos de requisitos:\n\n1. No funcionales\n2. De usuario\n3. Funcionales\n4. De Interfaz\n5. De aplicación",
        options: {
          a: "4, 3, 1",
          b: "1, 2, 3",
          c: "2, 4, 5",
          d: "1, 3, 5"
        },
        correct: "a",
        explanation: "Los tipos de requisitos de software son: De Interfaz (4), que definen cómo interactúa el sistema con otros sistemas o usuarios; Funcionales (3), que describen qué debe hacer el sistema; y No funcionales (1), que especifican cómo debe comportarse (rendimiento, seguridad, usabilidad). 'De usuario' y 'De aplicación' no son categorías estándar de clasificación de requisitos."
      },
      {
        id: 58,
        question: "Son diagramas UML con estructura estática:\n\n1. Diagrama de secuencia\n2. Diagrama de objetos\n3. Diagrama de actividad\n4. Diagrama de clases",
        options: {
          a: "1, 3",
          b: "2, 4",
          c: "1, 4",
          d: "2, 3"
        },
        correct: "b",
        explanation: "Los diagramas UML de estructura estática son: Diagrama de objetos (2) y Diagrama de clases (4). Ambos muestran la estructura del sistema en un momento dado. El diagrama de secuencia (1) y el diagrama de actividad (3) son diagramas de comportamiento/dinámicos que muestran interacciones y flujos en el tiempo."
      },
      {
        id: 59,
        question: "Es la etapa del DRP donde se define y prepara el esfuerzo de planificación de contingencia/continuidad.",
        options: {
          a: "Ejecución",
          b: "Planificación",
          c: "Pruebas",
          d: "Recuperación"
        },
        correct: "b",
        explanation: "La etapa de Planificación del DRP (Plan de Recuperación ante Desastres) es donde se define y prepara el esfuerzo de contingencia y continuidad. En esta fase se identifican los activos críticos, se evalúan riesgos, se definen estrategias de recuperación y se documenta el plan completo antes de su ejecución o prueba."
      },
      {
        id: 60,
        question: "Determinar la VPN con los siguientes datos: Inversión inicial 65,000, Año 1: 20,000, Año 2: 30,000, Año 3: 50,000 y una Tasa del 10%",
        options: {
          a: "12,350.50",
          b: "15,540.95",
          c: "18,200.30",
          d: "10,750.80"
        },
        correct: "b",
        explanation: "VPN = -Inversión + Flujo1/(1+r)^1 + Flujo2/(1+r)^2 + Flujo3/(1+r)^3. VPN = -65,000 + 20,000/(1.10)^1 + 30,000/(1.10)^2 + 50,000/(1.10)^3 = -65,000 + 18,181.82 + 24,793.39 + 37,565.74 = 15,540.95. Un VPN positivo indica que el proyecto es financieramente viable."
      },
      {
        id: 61,
        question: "¿Cuál es el objetivo de un catálogo de Servicios?",
        options: {
          a: "Documentar exclusivamente los incidentes ocurridos en el último trimestre",
          b: "Sirve de guía a los clientes a la hora de seleccionar un servicio que se adapte a sus necesidades",
          c: "Registrar los acuerdos de nivel de servicio firmados con los proveedores",
          d: "Controlar el presupuesto asignado a cada servicio de TI"
        },
        correct: "b",
        explanation: "El catálogo de servicios tiene como objetivo principal servir de guía a los clientes a la hora de seleccionar un servicio que se adapte a sus necesidades. Es un documento que lista todos los servicios disponibles, sus características, niveles de servicio y condiciones, facilitando la toma de decisiones del cliente."
      },
      {
        id: 62,
        question: "¿Cuál es la principal diferencia entre CPM y PERT?",
        options: {
          a: "CPM se usa solo en proyectos de software y PERT solo en construcción",
          b: "PERT es de redes deterministas y el CPM de redes probabilísticas",
          c: "CPM no utiliza diagramas de red mientras que PERT sí",
          d: "No existe diferencia, son exactamente el mismo método"
        },
        correct: "b",
        explanation: "La principal diferencia radica en el tratamiento de los tiempos: PERT utiliza estimaciones deterministas basadas en tres valores (optimista, más probable, pesimista) para calcular tiempos esperados, mientras que CPM trabaja con redes probabilísticas considerando la variabilidad en las duraciones de las actividades."
      },
      {
        id: 63,
        question: "Esta matriz es una técnica de análisis de las circunstancias positivas y negativas desde las perspectivas interna y externa de la empresa",
        options: {
          a: "Matriz BCG",
          b: "Matriz DAFO",
          c: "Matriz RACI",
          d: "Matriz de riesgos"
        },
        correct: "b",
        explanation: "La Matriz DAFO (también conocida como FODA o SWOT) analiza las circunstancias positivas y negativas desde perspectivas interna y externa: Debilidades (interna, negativa), Amenazas (externa, negativa), Fortalezas (interna, positiva) y Oportunidades (externa, positiva). Es una herramienta estratégica fundamental."
      },
      {
        id: 64,
        question: "¿Cuál es el significado de las siglas PSI y cuál es su función?",
        options: {
          a: "Protocolo de Seguridad Integrada. Define los estándares técnicos para la protección de redes",
          b: "Política de Seguridad Informática. Es una forma de comunicarse con los usuarios y los gerentes, establece el canal formal de actuación del personal, en relación con los recursos y servicios informáticos, importantes de la organización",
          c: "Plan de Sistemas de Información. Establece la arquitectura tecnológica de la empresa",
          d: "Programa de Soporte Informático. Gestiona el mantenimiento de los equipos de cómputo"
        },
        correct: "b",
        explanation: "PSI significa Política de Seguridad Informática. Su función es establecer el canal formal de comunicación y actuación del personal en relación con los recursos y servicios informáticos de la organización. Define las normas, responsabilidades y procedimientos que deben seguir usuarios y gerentes para proteger los activos de información."
      },
      {
        id: 65,
        question: "¿Cuál es el significado de las siglas PNT y cuál es su función?",
        options: {
          a: "Plan Tecnológico. Es el documento que incorpora los resultados del diagnóstico y pronóstico tecnológicos, objetivos tecnológicos de la organización, estrategia tecnológica, cartera de proyectos tecnológicos, recursos a utilizar y plan de acción y seguimiento",
          b: "Programa Nacional de Telecomunicaciones. Regula las frecuencias de transmisión a nivel federal",
          c: "Protocolo de Normalización Técnica. Define los estándares de codificación para el desarrollo de software",
          d: "Plan de Negocios Tecnológico. Documento financiero para presentar ante inversionistas"
        },
        correct: "a",
        explanation: "PNT significa Plan Tecnológico. Es el documento que incorpora los resultados del diagnóstico y pronóstico tecnológicos, los objetivos tecnológicos de la organización, la estrategia tecnológica, la cartera de proyectos tecnológicos, los recursos a utilizar y el plan de acción y seguimiento. Es una herramienta integral de planificación tecnológica."
      },
      {
        id: 66,
        question: "¿Qué es la infraestructura tecnológica?",
        options: {
          a: "Es exclusivamente el cableado de red y los servidores físicos de una empresa",
          b: "Es el conjunto de hardware y software sobre el que se asientan los diferentes servicios que la empresa necesita tener en funcionamiento para poder llevar a cabo toda su actividad administrativa de investigación o de gestión interna",
          c: "Son únicamente las licencias de software que la empresa tiene contratadas",
          d: "Es el departamento encargado de dar soporte técnico a los empleados"
        },
        correct: "b",
        explanation: "La infraestructura tecnológica es el conjunto de hardware y software sobre el que se asientan los diferentes servicios que la empresa necesita para funcionar. Abarca servidores, redes, sistemas operativos, aplicaciones, bases de datos y todos los componentes necesarios para las actividades administrativas, de investigación y gestión interna."
      },
      {
        id: 67,
        question: "Es el proceso de adopción y ejecución de decisiones sobre las políticas, estrategias, planes y acciones relacionadas con la creación, difusión y uso de la tecnología.",
        options: {
          a: "Gestión de Proyectos",
          b: "Estrategia Tecnológica",
          c: "Gobierno de TI",
          d: "Administración del Conocimiento"
        },
        correct: "b",
        explanation: "La Estrategia Tecnológica es el proceso de adopción y ejecución de decisiones sobre políticas, estrategias, planes y acciones relacionadas con la creación, difusión y uso de la tecnología. Define cómo la organización adquiere, desarrolla y aplica la tecnología para alcanzar sus objetivos de negocio."
      },
      {
        id: 68,
        question: "A la hora de realizar un estudio para establecer una Estrategia Tecnológica, ¿cuáles son los elementos que se deben valorar?",
        options: {
          a: "Solo el presupuesto disponible para inversiones en tecnología",
          b: "Análisis Interno y análisis externo",
          c: "Únicamente las tendencias tecnológicas del mercado global",
          d: "El número de empleados del departamento de TI"
        },
        correct: "b",
        explanation: "Para establecer una Estrategia Tecnológica se deben valorar dos elementos fundamentales: el Análisis Interno (capacidades tecnológicas actuales, recursos, fortalezas y debilidades) y el Análisis Externo (tendencias del mercado, competencia, oportunidades y amenazas tecnológicas). Similar al enfoque FODA aplicado al ámbito tecnológico."
      },
      {
        id: 69,
        question: "¿Cuál es la clasificación de los riesgos de un proyecto?",
        options: {
          a: "Riesgos técnicos y riesgos administrativos exclusivamente",
          b: "Riesgos reales o puros (implican solo riesgos negativos, como la pérdida de una vida, un incendio u otra catástrofe) y Riesgos del negocio (son realmente los que se refieren a los riesgos de la dirección de proyectos)",
          c: "Solo se clasifican por su probabilidad de ocurrencia: alta, media y baja",
          d: "Riesgos financieros y riesgos legales únicamente"
        },
        correct: "b",
        explanation: "Los riesgos de un proyecto se clasifican en: Riesgos reales o puros, que implican solo consecuencias negativas como pérdidas de vidas, incendios o catástrofes; y Riesgos del negocio, que son los relacionados directamente con la dirección de proyectos e incluyen tanto posibilidades de pérdida como de ganancia."
      },
      {
        id: 70,
        question: "Es la serie de fases por las que atraviesa un proyecto desde su inicio hasta su cierre. Las fases son generalmente secuenciales y sus nombres y números se determinan en función de las necesidades de gestión y control de la organización.",
        options: {
          a: "Metodología de desarrollo",
          b: "Ciclo de Vida",
          c: "Plan de proyecto",
          d: "Estructura de desglose del trabajo"
        },
        correct: "b",
        explanation: "El Ciclo de Vida de un proyecto es la serie de fases por las que atraviesa desde su inicio hasta su cierre. Las fases son generalmente secuenciales y sus nombres y cantidad se determinan según las necesidades de gestión y control de la organización, la naturaleza del proyecto y su área de aplicación."
      },
      {
        id: 71,
        question: "Es sin duda el tipo de gráfico más utilizado en la gestión y planificación de los proyectos. Es conocido también por el nombre de cronograma.",
        options: {
          a: "Diagrama de red",
          b: "GANTT",
          c: "Diagrama PERT",
          d: "Diagrama de flujo"
        },
        correct: "b",
        explanation: "El diagrama de GANTT es el tipo de gráfico más utilizado en la gestión y planificación de proyectos, también conocido como cronograma. Muestra las actividades del proyecto en barras horizontales sobre una línea de tiempo, permitiendo visualizar la duración, secuencia y progreso de cada tarea."
      },
      {
        id: 72,
        question: "Es la disciplina del planteamiento de la organización, la motivación y el control de los recursos con el propósito de alcanzar uno o varios objetivos.",
        options: {
          a: "Administración estratégica",
          b: "Gestión de Proyectos",
          c: "Ingeniería de software",
          d: "Gestión del conocimiento"
        },
        correct: "b",
        explanation: "La Gestión de Proyectos es la disciplina que involucra el planteamiento de la organización, la motivación y el control de los recursos con el propósito de alcanzar uno o varios objetivos. Aplica conocimientos, habilidades, herramientas y técnicas para cumplir con los requisitos del proyecto."
      },
      {
        id: 73,
        question: "Estudio que intenta predecir el eventual éxito o fracaso del proyecto",
        options: {
          a: "Análisis de riesgos",
          b: "Viabilidad",
          c: "Análisis costo-beneficio",
          d: "Auditoría de proyecto"
        },
        correct: "b",
        explanation: "El estudio de Viabilidad (o factibilidad) intenta predecir el eventual éxito o fracaso del proyecto. Evalúa si el proyecto es técnicamente posible, económicamente rentable, operativamente factible y legalmente viable antes de comprometer recursos significativos en su desarrollo."
      },
      {
        id: 74,
        question: "¿Quién se encarga de seleccionar la metodología de planeación que mejor se adapte a las características propias de la propuesta, para administrar de la mejor manera el proyecto de TI?",
        options: {
          a: "Director General",
          b: "Líder Proyecto",
          c: "Product Owner",
          d: "Analista de sistemas"
        },
        correct: "b",
        explanation: "El Líder de Proyecto es quien se encarga de seleccionar la metodología de planeación que mejor se adapte a las características del proyecto de TI. Tiene la responsabilidad de evaluar la naturaleza del proyecto, el equipo disponible y los requisitos para elegir el enfoque metodológico más adecuado."
      },
      {
        id: 75,
        question: "Son innovaciones científicas que pueden crear una nueva industria o transformar una existente",
        options: {
          a: "Tecnología Emergente",
          b: "Tecnología obsoleta",
          c: "Tecnología de punta",
          d: "Innovación disruptiva"
        },
        correct: "a",
        explanation: "Las Tecnologías Emergentes son innovaciones científicas con el potencial de crear una nueva industria o transformar una existente. Se encuentran en etapas tempranas de desarrollo o adopción y tienen un alto potencial de impacto. Ejemplos actuales incluyen IA, blockchain, computación cuántica e IoT."
      },
      {
        id: 76,
        question: "Es usada para proporcionar el contexto del proyecto, necesario para planificar los procesos de gestión del alcance.",
        options: {
          a: "Estructura de Desglose del Trabajo (EDT)",
          b: "Acta de constitución del Proyecto",
          c: "Matriz de trazabilidad de requisitos",
          d: "Diccionario de la EDT"
        },
        correct: "b",
        explanation: "El Acta de Constitución del Proyecto (Project Charter) proporciona el contexto del proyecto necesario para planificar los procesos de gestión del alcance. Contiene la justificación, objetivos, requisitos de alto nivel, supuestos y restricciones que sirven como punto de partida para definir y gestionar el alcance."
      },
      {
        id: 77,
        question: "Etapa con la que se finaliza el proyecto",
        options: {
          a: "Monitoreo y Control",
          b: "Cierre",
          c: "Ejecución",
          d: "Implementación"
        },
        correct: "b",
        explanation: "El Cierre es la etapa final del proyecto según los grupos de procesos del PMBOK. En esta fase se formalizan las entregas, se obtiene la aceptación del cliente, se documentan las lecciones aprendidas, se liberan los recursos y se archiva la documentación del proyecto."
      },
      {
        id: 78,
        question: "¿Qué es un proyecto?",
        options: {
          a: "Es una operación continua y repetitiva que mantiene el funcionamiento de la organización",
          b: "Es un conjunto de actividades coordinadas y controladas, con fechas de inicio y fin definidas, encaminado a la creación de un producto o servicio único y conforme a unos requisitos específicos, incluyendo limitaciones de tiempo, costo y recursos",
          c: "Es un documento que describe los objetivos estratégicos de la organización a cinco años",
          d: "Es exclusivamente un plan financiero para la asignación de presupuesto anual"
        },
        correct: "b",
        explanation: "Un proyecto es un conjunto de actividades coordinadas y controladas, con fechas de inicio y fin definidas, encaminado a la creación de un producto o servicio único, conforme a requisitos específicos e incluyendo limitaciones de tiempo, costo y recursos. Se distingue de las operaciones por su temporalidad y unicidad."
      },
      {
        id: 79,
        question: "En una empresa outsourcing que se dedica a la administración de proyectos, ¿cuáles son los procesos que la organización necesita para realizar un proyecto?",
        options: {
          a: "Análisis, Diseño, Desarrollo, Pruebas, Implementación",
          b: "Inicio, Planificación, Ejecución, Monitoreo y control, Cierre",
          c: "Requerimientos, Arquitectura, Codificación, Validación",
          d: "Estudio, Propuesta, Contratación, Entrega"
        },
        correct: "b",
        explanation: "Según el PMBOK, los cinco grupos de procesos necesarios para realizar un proyecto son: Inicio (autorizar el proyecto), Planificación (definir alcance, cronograma y costos), Ejecución (realizar el trabajo), Monitoreo y Control (supervisar avance y gestionar cambios), y Cierre (formalizar la terminación)."
      },
      {
        id: 80,
        question: "Es una característica de los sistemas de apoyo a la toma de decisiones",
        options: {
          a: "Procesan exclusivamente transacciones rutinarias de alto volumen",
          b: "Suelen introducirse después de haber implantado los Sistemas Transaccionales más relevantes de la empresa, ya que estos últimos constituyen su plataforma de información",
          c: "Son los primeros sistemas que se implementan en cualquier organización",
          d: "Se limitan a generar reportes financieros mensuales sin capacidad de análisis"
        },
        correct: "b",
        explanation: "Los sistemas de apoyo a la toma de decisiones (DSS) suelen introducirse después de haber implantado los Sistemas Transaccionales más relevantes, ya que estos últimos constituyen su plataforma de información. Los DSS necesitan los datos generados por los sistemas transaccionales para realizar análisis y apoyar decisiones gerenciales."
      },
      {
        id: 81,
        question: "Al conjunto de hardware y software sobre el que se asientan los diferentes servicios que la empresa necesita tener en funcionamiento para poder llevar a cabo toda su actividad de investigación o de gestión interna se le llama:",
        options: {
          a: "Arquitectura empresarial",
          b: "Levantamiento de la infraestructura tecnológica",
          c: "Inventario de activos de TI",
          d: "Gobierno de tecnología"
        },
        correct: "b",
        explanation: "El Levantamiento de la infraestructura tecnológica se refiere al proceso de identificar y documentar el conjunto de hardware y software sobre el que se asientan los servicios que la empresa necesita para sus actividades de investigación y gestión interna. Es fundamental para entender el estado actual de la tecnología en la organización."
      },
      {
        id: 82,
        question: "¿Cuál es la importancia del diagnóstico de las necesidades organizacionales?",
        options: {
          a: "Permite reducir el personal de la organización de manera eficiente",
          b: "Identifica las fortalezas y áreas de oportunidad de la Organización",
          c: "Sirve únicamente para cumplir con requisitos regulatorios externos",
          d: "Se utiliza exclusivamente para definir el presupuesto de TI"
        },
        correct: "b",
        explanation: "La importancia del diagnóstico de las necesidades organizacionales radica en que permite identificar las fortalezas y áreas de oportunidad de la organización. Este análisis es fundamental para entender la situación actual, detectar brechas entre el estado actual y el deseado, y definir las acciones necesarias para mejorar."
      },
      {
        id: 83,
        question: "¿Cuál es la importancia del diagnóstico de las necesidades de información?",
        options: {
          a: "Sirve para seleccionar el proveedor de software más económico del mercado",
          b: "El propósito principal de todo diagnóstico de necesidades de información se centra en conocer claramente los problemas de información para aportar las soluciones pertinentes",
          c: "Su único objetivo es generar reportes estadísticos para la alta dirección",
          d: "Permite automatizar todos los procesos manuales de la organización"
        },
        correct: "b",
        explanation: "El propósito principal del diagnóstico de necesidades de información es conocer claramente los problemas de información que enfrenta la organización para poder aportar las soluciones pertinentes. Permite identificar qué información se necesita, cómo fluye actualmente y qué mejoras son necesarias."
      },
      {
        id: 84,
        question: "¿Qué es el mapeo funcional de los sistemas de información?",
        options: {
          a: "Es un diagrama de red que muestra la conectividad entre servidores",
          b: "Es la división de un sistema de software (de un sistema de información) en módulos, que implementan las actividades de los workflows que soportan las aplicaciones",
          c: "Es el proceso de migración de datos entre sistemas diferentes",
          d: "Es una técnica de pruebas para verificar el funcionamiento de cada módulo"
        },
        correct: "b",
        explanation: "El mapeo funcional de los sistemas de información es la división de un sistema de software en módulos que implementan las actividades de los workflows (flujos de trabajo) que soportan las aplicaciones. Permite visualizar cómo las funciones del negocio se traducen en componentes de software."
      }
    ]
  }
};

module.exports = questionsReales;
