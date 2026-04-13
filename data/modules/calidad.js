const modulo = {
  name: "Normas ISO, Calidad y Auditoría Informática",
  questions: [
    {
      id: 1,
      question: "¿Cuál es el propósito principal de la norma ISO 9001?",
      options: {
        a: "Establecer requisitos para la seguridad de la información en organizaciones",
        b: "Especificar los requisitos para un sistema de gestión de calidad orientado a la satisfacción del cliente",
        c: "Definir métricas de calidad del software para productos digitales",
        d: "Regular los procesos de auditoría interna de tecnologías de la información"
      },
      correct: "b",
      explanation: "ISO 9001 establece los requisitos que debe cumplir un sistema de gestión de calidad (SGC). Su enfoque central es demostrar la capacidad de la organización para proporcionar productos y servicios que satisfagan los requisitos del cliente y los legales aplicables, con el objetivo de aumentar la satisfacción del cliente."
    },
    {
      id: 2,
      question: "Dentro de la familia ISO 9000, ¿qué norma proporciona los fundamentos y el vocabulario del sistema de gestión de calidad?",
      options: {
        a: "ISO 9001",
        b: "ISO 9004",
        c: "ISO 9000",
        d: "ISO 19011"
      },
      correct: "c",
      explanation: "ISO 9000 describe los conceptos fundamentales y los principios de la gestión de calidad, y proporciona el vocabulario utilizado en toda la familia de normas ISO 9000. ISO 9001 contiene los requisitos, ISO 9004 orienta hacia el desempeño sostenido e ISO 19011 guía las auditorías."
    },
    {
      id: 3,
      question: "¿Cuál de los siguientes NO es un principio de gestión de la calidad reconocido por la norma ISO 9000:2015?",
      options: {
        a: "Enfoque al cliente",
        b: "Liderazgo",
        c: "Maximización de beneficios financieros",
        d: "Mejora continua"
      },
      correct: "c",
      explanation: "Los siete principios de gestión de la calidad según ISO 9000:2015 son: enfoque al cliente, liderazgo, compromiso de las personas, enfoque a procesos, mejora, toma de decisiones basada en la evidencia y gestión de las relaciones. La maximización de beneficios financieros no es uno de ellos."
    },
    {
      id: 4,
      question: "En el contexto de ISO/IEC 27001, ¿qué representa el activo más importante que se busca proteger?",
      options: {
        a: "El hardware de los servidores de la organización",
        b: "La información y los activos relacionados con su procesamiento",
        c: "El capital humano del departamento de TI",
        d: "Las licencias de software adquiridas por la empresa"
      },
      correct: "b",
      explanation: "ISO/IEC 27001 es la norma internacional para los Sistemas de Gestión de Seguridad de la Información (SGSI). Su objetivo es proteger la información —en cualquier forma— y los activos relacionados con su procesamiento, garantizando su confidencialidad, integridad y disponibilidad (tríada CIA)."
    },
    {
      id: 5,
      question: "La tríada CIA en seguridad de la información, contemplada en ISO/IEC 27001, corresponde a:",
      options: {
        a: "Control, Integridad y Autenticación",
        b: "Confidencialidad, Integridad y Disponibilidad",
        c: "Cifrado, Identificación y Autorización",
        d: "Continuidad, Inspección y Auditoría"
      },
      correct: "b",
      explanation: "La tríada CIA es el pilar conceptual de la seguridad de la información: Confidencialidad (la información solo es accesible a quienes están autorizados), Integridad (la información es exacta y completa) y Disponibilidad (la información y sus sistemas son accesibles cuando se necesitan). ISO/IEC 27001 estructura sus controles en torno a estos tres atributos."
    },
    {
      id: 6,
      question: "¿Cuántos dominios de control contiene el Anexo A de la norma ISO/IEC 27001:2013?",
      options: {
        a: "10 dominios",
        b: "14 dominios",
        c: "18 dominios",
        d: "22 dominios"
      },
      correct: "b",
      explanation: "El Anexo A de ISO/IEC 27001:2013 contiene 14 dominios de control (cláusulas A.5 a A.18) con un total de 114 controles agrupados en 35 objetivos de control. Estos dominios abarcan desde políticas de seguridad hasta gestión de incidentes y cumplimiento."
    },
    {
      id: 7,
      question: "Según el modelo de calidad ISO/IEC 9126, ¿cuáles son las seis características principales de la calidad del software?",
      options: {
        a: "Funcionalidad, Fiabilidad, Usabilidad, Eficiencia, Mantenibilidad y Portabilidad",
        b: "Funcionalidad, Seguridad, Usabilidad, Rendimiento, Escalabilidad y Portabilidad",
        c: "Correctitud, Robustez, Extensibilidad, Reusabilidad, Compatibilidad y Portabilidad",
        d: "Funcionalidad, Fiabilidad, Seguridad, Eficiencia, Testeabilidad y Portabilidad"
      },
      correct: "a",
      explanation: "ISO/IEC 9126 define seis características de calidad del producto software: Funcionalidad (capacidad de satisfacer necesidades), Fiabilidad (capacidad de mantener el nivel de desempeño), Usabilidad (facilidad de uso), Eficiencia (relación entre desempeño y recursos), Mantenibilidad (facilidad de modificación) y Portabilidad (capacidad de ser transferido a otro entorno)."
    },
    {
      id: 8,
      question: "ISO/IEC 25010 reemplazó a ISO/IEC 9126 y extendió el modelo de calidad. ¿Cuál de las siguientes es una característica añadida en ISO/IEC 25010 que no existía explícitamente en ISO/IEC 9126?",
      options: {
        a: "Usabilidad",
        b: "Portabilidad",
        c: "Seguridad",
        d: "Fiabilidad"
      },
      correct: "c",
      explanation: "ISO/IEC 25010 (parte de la familia SQuaRE) amplió el modelo a ocho características: las seis de ISO/IEC 9126 más Compatibilidad y Seguridad, esta última elevada a característica de primer nivel. En ISO/IEC 9126, la seguridad era una subcaracterística de la funcionalidad."
    },
    {
      id: 9,
      question: "En el modelo de calidad ISO/IEC 25010, la característica «Adecuación funcional» incluye la subcaracterística «Completitud funcional», que se define como:",
      options: {
        a: "El grado en que el software ejecuta sus funciones sin errores bajo condiciones normales",
        b: "El grado en que el conjunto de funciones cubre todas las tareas y objetivos especificados por el usuario",
        c: "La capacidad del software para interactuar con otros sistemas definidos",
        d: "El grado en que el software produce resultados con el nivel de precisión requerido"
      },
      correct: "b",
      explanation: "La subcaracterística «Completitud funcional» de ISO/IEC 25010 se refiere al grado en que el conjunto de funciones cubre todas las tareas y objetivos especificados por el usuario. Las otras opciones corresponden a «Corrección funcional» (a), «Interoperabilidad» (c) y «Exactitud» (d, también parte de corrección funcional)."
    },
    {
      id: 10,
      question: "¿Cuál es el nivel más alto de madurez en el modelo CMMI (Capability Maturity Model Integration)?",
      options: {
        a: "Nivel 3 - Definido",
        b: "Nivel 4 - Gestionado cuantitativamente",
        c: "Nivel 5 - En optimización",
        d: "Nivel 6 - Innovación continua"
      },
      correct: "c",
      explanation: "CMMI define cinco niveles de madurez: Nivel 1 (Inicial), Nivel 2 (Gestionado), Nivel 3 (Definido), Nivel 4 (Gestionado cuantitativamente) y Nivel 5 (En optimización). En el nivel 5, la organización se enfoca en la mejora continua de procesos mediante innovación y optimización cuantitativa."
    },
    {
      id: 11,
      question: "En CMMI, ¿qué caracteriza al Nivel 2 de madurez (Gestionado)?",
      options: {
        a: "Los procesos están documentados, estandarizados y son consistentes en toda la organización",
        b: "Los proyectos tienen procesos planificados, ejecutados, medidos y controlados",
        c: "Se utilizan medidas cuantitativas para gestionar la calidad y el desempeño del proceso",
        d: "Los procesos son ad hoc, caóticos y el éxito depende de esfuerzos individuales"
      },
      correct: "b",
      explanation: "En el Nivel 2 (Gestionado) de CMMI, los proyectos cuentan con procesos planificados y ejecutados de acuerdo con políticas. El trabajo es monitoreado, controlado y revisado. La clave es que la gestión ocurre a nivel de proyecto, pero no necesariamente de forma estandarizada en toda la organización (eso ocurre en el nivel 3)."
    },
    {
      id: 12,
      question: "¿Cuál de las siguientes áreas de proceso pertenece al Nivel 3 (Definido) de CMMI-DEV?",
      options: {
        a: "Gestión de Requisitos (REQM)",
        b: "Planificación del Proyecto (PP)",
        c: "Definición de Procesos Organizacionales (OPD)",
        d: "Gestión del Rendimiento Organizacional (OPM)"
      },
      correct: "c",
      explanation: "La Definición de Procesos Organizacionales (OPD) pertenece al Nivel 3 de CMMI. En este nivel se estandarizan y se definen los procesos a nivel organizacional. REQM y PP pertenecen al Nivel 2, mientras que OPM corresponde al Nivel 5."
    },
    {
      id: 13,
      question: "COBIT (Control Objectives for Information and Related Technologies) es un marco de referencia desarrollado por:",
      options: {
        a: "ISO (International Organization for Standardization)",
        b: "ISACA (Information Systems Audit and Control Association)",
        c: "IEEE (Institute of Electrical and Electronics Engineers)",
        d: "SEI (Software Engineering Institute)"
      },
      correct: "b",
      explanation: "COBIT fue desarrollado y es mantenido por ISACA (Information Systems Audit and Control Association). Es un marco de gobierno y gestión de TI empresarial que ayuda a las organizaciones a alcanzar sus objetivos de gobernanza de TI. La versión más reciente es COBIT 2019."
    },
    {
      id: 14,
      question: "En COBIT 5, ¿cuántos principios fundamentales rigen el marco de trabajo?",
      options: {
        a: "3 principios",
        b: "5 principios",
        c: "7 principios",
        d: "10 principios"
      },
      correct: "b",
      explanation: "COBIT 5 se basa en cinco principios fundamentales: (1) Satisfacer las necesidades de las partes interesadas, (2) Cubrir la empresa de extremo a extremo, (3) Aplicar un marco de referencia único e integrado, (4) Hacer posible un enfoque holístico, y (5) Separar el gobierno de la gestión."
    },
    {
      id: 15,
      question: "En el marco COBIT, ¿cuál es la diferencia fundamental entre «gobierno» y «gestión» de TI?",
      options: {
        a: "El gobierno se ocupa de la operación diaria de TI; la gestión se ocupa de la estrategia a largo plazo",
        b: "El gobierno evalúa, dirige y monitorea; la gestión planifica, construye, ejecuta y monitorea en alineación con la dirección establecida",
        c: "El gobierno es responsabilidad del departamento de TI; la gestión es responsabilidad de la alta dirección",
        d: "No existe diferencia práctica; ambos términos son sinónimos en el contexto de COBIT"
      },
      correct: "b",
      explanation: "COBIT establece una distinción clave: el Gobierno evalúa las necesidades, condiciones y opciones de las partes interesadas; dirige mediante la priorización y toma de decisiones; y monitorea el desempeño. La Gestión, en cambio, planifica, construye, ejecuta y monitorea las actividades en alineación con la dirección del gobierno para lograr los objetivos empresariales."
    },
    {
      id: 16,
      question: "¿Cuál de los siguientes dominios pertenece a la dimensión de «Gobierno» en COBIT 5?",
      options: {
        a: "Construir, Adquirir e Implementar (BAI)",
        b: "Entregar, Dar Servicio y Soporte (DSS)",
        c: "Evaluar, Dirigir y Monitorear (EDM)",
        d: "Alinear, Planificar y Organizar (APO)"
      },
      correct: "c",
      explanation: "En COBIT 5, el dominio Evaluar, Dirigir y Monitorear (EDM) es el único que pertenece al área de Gobierno. Los demás dominios —APO, BAI, DSS y MEA (Monitorear, Evaluar y Valorar)— pertenecen al área de Gestión."
    },
    {
      id: 17,
      question: "ITIL (Information Technology Infrastructure Library) define un «servicio» de TI como:",
      options: {
        a: "Un conjunto de actividades técnicas realizadas por el departamento de sistemas",
        b: "Un medio para entregar valor a los clientes facilitando los resultados que desean lograr sin que asuman costos o riesgos específicos",
        c: "Un contrato formal entre el proveedor de TI y el cliente que define niveles de desempeño",
        d: "Una colección de hardware, software y procesos organizados para cumplir un objetivo empresarial"
      },
      correct: "b",
      explanation: "Según ITIL, un servicio es un medio de entregar valor a los clientes facilitando los resultados que desean lograr sin que los clientes tengan que ser propietarios de los costos y riesgos específicos. Esta definición enfatiza el valor percibido por el cliente, no los componentes técnicos internos."
    },
    {
      id: 18,
      question: "En ITIL v3/2011, ¿cuál es la diferencia entre un «Incidente» y un «Problema»?",
      options: {
        a: "Un incidente es un fallo planificado; un problema es un fallo no planificado del servicio",
        b: "Un incidente es cualquier interrupción o reducción de calidad de un servicio; un problema es la causa raíz de uno o más incidentes",
        c: "Un incidente es reportado por los usuarios; un problema es detectado solo por el equipo técnico",
        d: "No existe diferencia; ambos términos describen interrupciones del servicio de TI"
      },
      correct: "b",
      explanation: "En ITIL, un Incidente es cualquier interrupción no planificada o reducción en la calidad de un servicio de TI. Un Problema es la causa raíz desconocida de uno o más incidentes. La Gestión de Problemas busca identificar y eliminar esa causa raíz para prevenir futuros incidentes recurrentes."
    },
    {
      id: 19,
      question: "En ITIL, el proceso de «Gestión de Cambios» tiene como objetivo principal:",
      options: {
        a: "Restaurar la operación normal del servicio tan pronto como sea posible",
        b: "Asegurar que los cambios se realicen de manera controlada, evaluando su riesgo e impacto para minimizar interrupciones",
        c: "Gestionar el ciclo de vida de todos los activos de TI registrados en la CMDB",
        d: "Garantizar que los niveles de servicio acordados sean cumplidos y revisados periódicamente"
      },
      correct: "b",
      explanation: "La Gestión de Cambios en ITIL tiene como objetivo asegurar que todos los cambios en el entorno de TI se registren, evalúen, autoricen, prioricen, planifiquen, prueben, implementen, documenten y revisen de manera controlada, minimizando el riesgo de interrupciones no planificadas al servicio."
    },
    {
      id: 20,
      question: "¿Qué es un Acuerdo de Nivel de Servicio (SLA) en el contexto de ITIL?",
      options: {
        a: "Un documento técnico que describe la arquitectura interna de los sistemas de TI",
        b: "Un acuerdo escrito entre el proveedor de servicios de TI y el cliente que define los niveles de servicio esperados",
        c: "Un contrato laboral entre el personal de TI y la organización",
        d: "Un registro de todos los incidentes ocurridos durante un período de tiempo determinado"
      },
      correct: "b",
      explanation: "Un SLA (Service Level Agreement o Acuerdo de Nivel de Servicio) es un acuerdo formal entre el proveedor de servicios de TI y el cliente que define el nivel de servicio esperado, incluyendo métricas como disponibilidad, tiempos de respuesta, tiempos de resolución y otros indicadores de desempeño."
    },
    {
      id: 21,
      question: "¿Cuál es la diferencia fundamental entre el Aseguramiento de la Calidad del Software (SQA) y el Control de Calidad del Software (SQC)?",
      options: {
        a: "SQA detecta defectos en el producto; SQC previene defectos en el proceso",
        b: "SQA es un conjunto de actividades de proceso que garantizan la calidad; SQC son las actividades de inspección y prueba del producto final",
        c: "SQA se aplica solo en la fase de diseño; SQC se aplica solo en la fase de pruebas",
        d: "No existe diferencia práctica; ambos términos son intercambiables en la industria del software"
      },
      correct: "b",
      explanation: "El Aseguramiento de la Calidad del Software (SQA) es un enfoque proactivo orientado al proceso: establece y audita los procesos de desarrollo para prevenir defectos. El Control de Calidad del Software (SQC) es un enfoque reactivo orientado al producto: evalúa e inspecciona el producto para encontrar y corregir defectos. SQA es preventivo; SQC es detectivo."
    },
    {
      id: 22,
      question: "Las pruebas de «caja negra» (black-box testing) se caracterizan porque:",
      options: {
        a: "El tester tiene pleno acceso y conocimiento del código fuente interno del sistema",
        b: "Se prueban las funcionalidades del sistema sin conocer su estructura interna, solo con base en los requisitos",
        c: "Se prueban únicamente los caminos lógicos internos del código fuente del programa",
        d: "Se prueban las interfaces entre módulos del sistema para verificar su integración"
      },
      correct: "b",
      explanation: "Las pruebas de caja negra (o caja cerrada) evalúan la funcionalidad del software sin examinar su estructura interna. El tester solo conoce las entradas y las salidas esperadas según las especificaciones y requisitos. En contraste, las pruebas de caja blanca (white-box) sí requieren conocimiento del código interno."
    },
    {
      id: 23,
      question: "En la estrategia de pruebas de software, las pruebas unitarias se realizan:",
      options: {
        a: "Sobre el sistema completo integrado para validar los requisitos del cliente",
        b: "Sobre los módulos o componentes individuales del software de forma aislada",
        c: "Para verificar la comunicación entre dos o más módulos ya probados individualmente",
        d: "Por el cliente final para aceptar o rechazar el sistema entregado"
      },
      correct: "b",
      explanation: "Las pruebas unitarias (unit tests) verifican el funcionamiento de componentes individuales del software (funciones, métodos, clases) de forma aislada, generalmente con el uso de objetos simulados (mocks/stubs). Son la base de la pirámide de pruebas y las que más rápido se ejecutan."
    },
    {
      id: 24,
      question: "Las pruebas de aceptación del usuario (UAT - User Acceptance Testing) tienen como propósito principal:",
      options: {
        a: "Verificar que los módulos individuales del software funcionan correctamente por separado",
        b: "Detectar errores de integración entre los distintos componentes del sistema",
        c: "Confirmar que el sistema satisface los requisitos del negocio y está listo para ser puesto en producción",
        d: "Medir el desempeño y la carga máxima que puede soportar el sistema bajo condiciones extremas"
      },
      correct: "c",
      explanation: "Las pruebas de aceptación del usuario (UAT) son realizadas por los usuarios finales o el cliente para verificar que el sistema cumple con los requisitos del negocio y está listo para su uso en producción. Representan la última fase de pruebas antes de la entrega final y son la base para la aceptación formal del sistema."
    },
    {
      id: 25,
      question: "¿Qué mide la complejidad ciclomática de McCabe en el software?",
      options: {
        a: "El número total de líneas de código fuente de un programa",
        b: "El número de caminos linealmente independientes a través del código fuente de un módulo",
        c: "El volumen total de operandos y operadores en un programa",
        d: "El número de funciones de entrada y salida de un sistema de software"
      },
      correct: "b",
      explanation: "La complejidad ciclomática (V(G)) de McCabe mide el número de caminos linealmente independientes a través del grafo de flujo de control de un programa. Se calcula como V(G) = E - N + 2P, donde E es el número de aristas, N el número de nodos y P el número de componentes conectados. Valores altos indican mayor complejidad y mayor esfuerzo de prueba necesario."
    },
    {
      id: 26,
      question: "Las métricas de Halstead para software se basan en el conteo de:",
      options: {
        a: "El número de clases y métodos en un sistema orientado a objetos",
        b: "Los operadores y operandos únicos y totales presentes en el código fuente",
        c: "Los caminos de ejecución posibles a través del grafo de control de flujo",
        d: "El número de requisitos funcionales implementados por unidad de esfuerzo"
      },
      correct: "b",
      explanation: "Las métricas de Halstead se derivan de cuatro conteos básicos: η1 (número de operadores únicos), η2 (número de operandos únicos), N1 (total de operadores) y N2 (total de operandos). A partir de estos se calculan métricas como el volumen del programa, la dificultad, el esfuerzo estimado y el tiempo de implementación."
    },
    {
      id: 27,
      question: "Los «puntos de función» (Function Points) son una métrica de tamaño de software que:",
      options: {
        a: "Miden el tamaño del software en términos de líneas de código ejecutable",
        b: "Cuantifican la funcionalidad entregada al usuario desde una perspectiva funcional, independiente de la tecnología",
        c: "Calculan la complejidad estructural del código basándose en su grafo de control de flujo",
        d: "Estiman el tiempo de ejecución de un algoritmo en función del tamaño de sus datos de entrada"
      },
      correct: "b",
      explanation: "Los puntos de función (Function Points), propuestos por Allan Albrecht en IBM, miden el tamaño funcional del software cuantificando la funcionalidad entregada al usuario desde su perspectiva externa. Son independientes del lenguaje de programación o la tecnología utilizada y consideran entradas, salidas, consultas, archivos lógicos internos y archivos de interfaz externos."
    },
    {
      id: 28,
      question: "En el contexto de la auditoría informática, ¿cuál es la diferencia entre una auditoría interna y una auditoría externa?",
      options: {
        a: "La auditoría interna evalúa solo el hardware; la auditoría externa evalúa solo el software",
        b: "La auditoría interna es realizada por personal de la propia organización; la auditoría externa es realizada por auditores independientes ajenos a la organización",
        c: "La auditoría interna se realiza antes de implantar un sistema; la auditoría externa se realiza después",
        d: "La auditoría interna verifica el cumplimiento legal; la auditoría externa verifica el cumplimiento técnico"
      },
      correct: "b",
      explanation: "La auditoría interna es conducida por auditores que forman parte de la misma organización; ofrece monitoreo continuo y conocimiento profundo del negocio, pero puede tener conflictos de interés. La auditoría externa es realizada por auditores independientes ajenos a la organización, lo que garantiza mayor objetividad e imparcialidad en los hallazgos."
    },
    {
      id: 29,
      question: "¿Cuáles son las fases típicas de una auditoría informática?",
      options: {
        a: "Análisis, Diseño, Implementación y Mantenimiento",
        b: "Planificación, Ejecución, Informe y Seguimiento",
        c: "Identificación, Clasificación, Evaluación y Mitigación",
        d: "Inicio, Elaboración, Construcción y Transición"
      },
      correct: "b",
      explanation: "Las fases de una auditoría informática son: (1) Planificación (definición del alcance, objetivos y recursos), (2) Ejecución (recopilación y análisis de evidencias mediante pruebas de cumplimiento y sustantivas), (3) Informe (comunicación de hallazgos, conclusiones y recomendaciones) y (4) Seguimiento (verificación de la implementación de las recomendaciones)."
    },
    {
      id: 30,
      question: "En auditoría informática, un «control preventivo» se distingue de un «control detectivo» en que:",
      options: {
        a: "El control preventivo actúa después de que ocurre un evento no deseado para minimizar su impacto",
        b: "El control preventivo está diseñado para evitar que ocurran errores o irregularidades antes de que sucedan",
        c: "El control preventivo identifica y reporta errores o irregularidades que ya han ocurrido",
        d: "El control preventivo se aplica exclusivamente a los sistemas de bases de datos"
      },
      correct: "b",
      explanation: "Los controles preventivos están diseñados para evitar que ocurran errores, irregularidades o eventos no deseados (p. ej., validaciones de entrada, controles de acceso, segregación de funciones). Los controles detectivos identifican eventos indeseables que ya ocurrieron (p. ej., logs de auditoría, conciliaciones). Los correctivos restauran el sistema tras detectar un evento."
    },
    {
      id: 31,
      question: "En la gestión de riesgos de TI, la «evaluación del riesgo» implica calcular el riesgo en función de:",
      options: {
        a: "El costo de implementación de los controles de seguridad dividido entre el presupuesto de TI",
        b: "La probabilidad de ocurrencia de una amenaza multiplicada por el impacto potencial sobre el activo",
        c: "El número de vulnerabilidades identificadas en el sistema durante la auditoría técnica",
        d: "El tiempo medio de recuperación del sistema ante una interrupción del servicio"
      },
      correct: "b",
      explanation: "En la gestión de riesgos de TI, el riesgo se evalúa mediante la fórmula conceptual: Riesgo = Probabilidad × Impacto. La probabilidad mide qué tan likely es que una amenaza explote una vulnerabilidad, y el impacto mide las consecuencias sobre la confidencialidad, integridad o disponibilidad del activo afectado."
    },
    {
      id: 32,
      question: "¿Cuáles son las cuatro estrategias principales para el tratamiento de riesgos en TI?",
      options: {
        a: "Identificar, Analizar, Evaluar y Controlar",
        b: "Evitar, Transferir, Mitigar y Aceptar",
        c: "Prevenir, Detectar, Corregir y Recuperar",
        d: "Planificar, Ejecutar, Verificar y Actuar"
      },
      correct: "b",
      explanation: "Las cuatro estrategias de tratamiento de riesgos son: Evitar (eliminar la actividad que genera el riesgo), Transferir (compartir el riesgo con terceros, p. ej., mediante seguros o subcontratación), Mitigar (implementar controles para reducir probabilidad o impacto) y Aceptar (reconocer el riesgo residual cuando su costo de mitigación supera el beneficio)."
    },
    {
      id: 33,
      question: "Six Sigma es una metodología de mejora de calidad. ¿Qué significa estadísticamente el nivel «Seis Sigma»?",
      options: {
        a: "Que el proceso tiene como máximo 6 defectos por cada 100 unidades producidas",
        b: "Que el proceso tiene como máximo 3.4 defectos por millón de oportunidades (DPMO)",
        c: "Que el proceso se revisa seis veces antes de ser aprobado para producción",
        d: "Que el proceso utiliza seis herramientas estadísticas de control de calidad"
      },
      correct: "b",
      explanation: "Estadísticamente, un proceso a nivel Seis Sigma opera con no más de 3.4 defectos por millón de oportunidades (DPMO), lo que equivale a una tasa de calidad del 99.99966%. Esto significa que el proceso está centrado y las variaciones son tan pequeñas que prácticamente no producen defectos detectables."
    },
    {
      id: 34,
      question: "El ciclo de mejora de Six Sigma para procesos existentes se conoce como DMAIC, que corresponde a:",
      options: {
        a: "Definir, Medir, Analizar, Innovar y Controlar",
        b: "Diseñar, Modelar, Ajustar, Implementar y Certificar",
        c: "Definir, Medir, Analizar, Mejorar y Controlar",
        d: "Detectar, Mitigar, Auditar, Integrar y Cerrar"
      },
      correct: "c",
      explanation: "DMAIC es el ciclo de mejora de Six Sigma para procesos existentes: Definir (el problema y los objetivos), Medir (la capacidad actual del proceso), Analizar (las causas raíz de los defectos), Mejorar (implementar soluciones) y Controlar (sostener las mejoras mediante mecanismos de monitoreo). Para procesos nuevos se usa DMADV o DFSS."
    },
    {
      id: 35,
      question: "En Six Sigma aplicado a TI, ¿qué rol desempeña un «Black Belt»?",
      options: {
        a: "Es el patrocinador ejecutivo que aprueba y financia los proyectos Six Sigma",
        b: "Es el experto técnico en TI que gestiona la infraestructura de servidores del proyecto",
        c: "Es un profesional experto en Six Sigma que lidera proyectos de mejora a tiempo completo y entrena a otros",
        d: "Es el auditor externo que certifica que los procesos cumplen con los estándares Six Sigma"
      },
      correct: "c",
      explanation: "En Six Sigma, el Black Belt es un profesional con dominio profundo de las herramientas estadísticas y metodológicas de Six Sigma. Lidera proyectos de mejora a tiempo completo, actúa como agente de cambio y entrena a Green Belts. Por encima están los Master Black Belts (mentores y expertos), y por debajo los Green Belts (mejora a tiempo parcial)."
    },
    {
      id: 36,
      question: "La norma ISO/IEC 27001 exige que las organizaciones implementen un SGSI siguiendo el ciclo de Deming. ¿Qué fases componen este ciclo?",
      options: {
        a: "Planificar, Hacer, Verificar y Actuar (PHVA)",
        b: "Definir, Medir, Analizar, Mejorar y Controlar (DMAIC)",
        c: "Identificar, Proteger, Detectar, Responder y Recuperar",
        d: "Inicio, Planificación, Ejecución, Monitoreo y Cierre"
      },
      correct: "a",
      explanation: "ISO/IEC 27001 adopta el ciclo de Deming PHVA (Planificar-Hacer-Verificar-Actuar), también conocido como ciclo PDCA (Plan-Do-Check-Act). En el contexto del SGSI: Planificar (establecer el SGSI), Hacer (implementar y operar), Verificar (monitorear y revisar) y Actuar (mantener y mejorar)."
    },
    {
      id: 37,
      question: "¿Qué es la «gestión de la configuración» en el contexto de ITIL y la auditoría de TI?",
      options: {
        a: "El proceso de instalar y actualizar el software del sistema operativo en los servidores",
        b: "El proceso de identificar, registrar y mantener actualizada la información sobre los elementos de configuración (CI) y sus relaciones en la CMDB",
        c: "El proceso de gestionar los cambios en el código fuente mediante sistemas de control de versiones",
        d: "El proceso de configurar los parámetros de seguridad en los dispositivos de red de la organización"
      },
      correct: "b",
      explanation: "La Gestión de la Configuración en ITIL (SACM: Service Asset and Configuration Management) se encarga de identificar, registrar, controlar y verificar los elementos de configuración (CI - Configuration Items) y sus atributos y relaciones en la Base de Datos de Gestión de la Configuración (CMDB), proporcionando información precisa para otros procesos de gestión de servicios."
    },
    {
      id: 38,
      question: "En el modelo de pruebas V (V-Model), ¿con qué fase del ciclo de desarrollo se corresponden las pruebas de sistema?",
      options: {
        a: "Con la fase de codificación de módulos individuales",
        b: "Con la fase de diseño de la arquitectura del sistema",
        c: "Con la fase de especificación de requisitos del usuario",
        d: "Con la fase de diseño detallado de componentes"
      },
      correct: "b",
      explanation: "En el modelo en V, cada fase de desarrollo tiene una fase de prueba correspondiente en el lado opuesto: las pruebas unitarias corresponden al diseño detallado; las pruebas de integración corresponden al diseño de arquitectura; las pruebas de sistema corresponden al diseño del sistema (arquitectura); y las pruebas de aceptación corresponden a los requisitos del usuario."
    },
    {
      id: 39,
      question: "¿Cuál de las siguientes herramientas es característica del análisis de causa raíz en Six Sigma y gestión de calidad?",
      options: {
        a: "Diagrama de Gantt",
        b: "Diagrama de Ishikawa (espina de pescado)",
        c: "Diagrama de flujo de datos (DFD)",
        d: "Matriz de trazabilidad de requisitos"
      },
      correct: "b",
      explanation: "El diagrama de Ishikawa, también llamado diagrama de causa y efecto o «espina de pescado», es una herramienta clásica de análisis de causa raíz ampliamente utilizada en Six Sigma y control de calidad. Organiza visualmente las posibles causas de un problema en categorías (como las 6M: Mano de obra, Máquinas, Métodos, Materiales, Medición y Medio ambiente)."
    },
    {
      id: 40,
      question: "En la gestión de calidad del software, ¿qué es una «revisión técnica formal» (FTR)?",
      options: {
        a: "Una reunión de seguimiento del proyecto donde se revisan los avances del cronograma",
        b: "Una actividad de SQA en la que un equipo de ingenieros examina el producto de trabajo para encontrar defectos y verificar su conformidad con los estándares",
        c: "Un proceso automatizado que analiza el código fuente en busca de vulnerabilidades de seguridad",
        d: "Una auditoría externa realizada por consultores para evaluar el proceso de desarrollo de software"
      },
      correct: "b",
      explanation: "La Revisión Técnica Formal (FTR) es una actividad de aseguramiento de la calidad del software en la que un equipo de ingenieros de software revisa un producto de trabajo (diseño, código, documentación) para encontrar defectos, verificar conformidad con estándares y garantizar que el producto ha sido desarrollado según las especificaciones. Incluye inspecciones, walkthroughs y revisiones por pares."
    },
    {
      id: 41,
      question: "Según ISO/IEC 25010, la característica «Fiabilidad» del software incluye la subcaracterística «Tolerancia a fallos», que se define como:",
      options: {
        a: "La capacidad del software de ser instalado en diferentes entornos de hardware y software",
        b: "La capacidad del software para operar según lo previsto a pesar de la presencia de fallos de hardware o software",
        c: "La capacidad del software de recuperar datos y restablecer el estado del sistema tras una interrupción",
        d: "El grado en que el software puede detectar y diagnosticar sus propios fallos internos"
      },
      correct: "b",
      explanation: "La subcaracterística «Tolerancia a fallos» dentro de la característica «Fiabilidad» de ISO/IEC 25010 se define como el grado en que el sistema o componente opera con la intención establecida a pesar de la presencia de fallos de hardware o software. La recuperabilidad (opción c) y la madurez (la capacidad de evitar fallos) son otras subcaracterísticas de la fiabilidad."
    },
    {
      id: 42,
      question: "En CMMI, el concepto de «institucionalización» de un proceso significa que:",
      options: {
        a: "El proceso ha sido documentado en un manual de procedimientos de la organización",
        b: "El proceso está integrado en la cultura y forma de trabajar de la organización de manera sostenible, más allá de proyectos individuales",
        c: "El proceso ha superado una auditoría formal de certificación por un organismo externo",
        d: "El proceso utiliza herramientas de software especializadas para su ejecución y seguimiento"
      },
      correct: "b",
      explanation: "En CMMI, la institucionalización implica que un proceso no solo existe en papel, sino que está profundamente integrado en la cultura organizacional: hay compromisos de la dirección, recursos asignados, entrenamiento del personal, métricas de seguimiento y mecanismos de revisión que aseguran su aplicación consistente más allá de proyectos individuales."
    },
    {
      id: 43,
      question: "¿Cuál es el propósito de las pruebas de regresión en el desarrollo de software?",
      options: {
        a: "Verificar que el sistema funciona correctamente bajo condiciones extremas de carga y estrés",
        b: "Confirmar que los cambios o correcciones realizados no han introducido nuevos defectos en las funcionalidades existentes",
        c: "Evaluar el sistema desde la perspectiva del usuario final para verificar la usabilidad de la interfaz",
        d: "Comprobar que los módulos individuales del sistema funcionan correctamente de forma aislada"
      },
      correct: "b",
      explanation: "Las pruebas de regresión se ejecutan después de realizar modificaciones (corrección de errores, nuevas funcionalidades, refactorización) para asegurar que los cambios no han introducido nuevos defectos («regresiones») en partes del sistema que funcionaban correctamente antes del cambio. Son fundamentales en la integración continua y entrega continua (CI/CD)."
    },
    {
      id: 44,
      question: "En el marco COBIT 2019, el concepto de «cascada de metas» (Goals Cascade) sirve para:",
      options: {
        a: "Definir el orden de prioridad de los procesos de TI según su criticidad operativa",
        b: "Traducir las necesidades de las partes interesadas en metas empresariales, luego en metas de alineación y finalmente en metas de gobierno y gestión de TI",
        c: "Establecer la jerarquía de responsabilidades entre los diferentes niveles de la organización de TI",
        d: "Documentar los flujos de información entre los procesos del dominio de gobierno y gestión"
      },
      correct: "b",
      explanation: "La cascada de metas en COBIT es un mecanismo que traduce las necesidades de las partes interesadas en metas empresariales (enterprise goals), luego en metas de alineación (alignment goals) y finalmente en metas de gobierno y gestión de TI. Esto permite identificar qué objetivos y procesos de TI son prioritarios para una organización específica."
    },
    {
      id: 45,
      question: "La «gestión de la continuidad del negocio» (BCM) en el contexto de TI tiene como objetivo principal:",
      options: {
        a: "Maximizar el rendimiento de los sistemas de TI durante los períodos de mayor demanda",
        b: "Garantizar que los procesos críticos del negocio puedan continuar o recuperarse rápidamente ante interrupciones significativas",
        c: "Establecer procedimientos para la actualización planificada de la infraestructura tecnológica",
        d: "Auditar periódicamente los controles de acceso lógico a los sistemas de información"
      },
      correct: "b",
      explanation: "La Gestión de la Continuidad del Negocio (BCM) tiene como objetivo asegurar que los procesos críticos del negocio puedan continuar durante o recuperarse rápidamente de una interrupción significativa (desastres naturales, ciberataques, fallos de infraestructura). Incluye el Plan de Continuidad del Negocio (BCP) y el Plan de Recuperación ante Desastres (DRP)."
    },
    {
      id: 46,
      question: "En la norma ISO 9001:2015, el enfoque basado en riesgos (risk-based thinking) implica que la organización debe:",
      options: {
        a: "Implementar un sistema formal de gestión de riesgos conforme a ISO 31000 como requisito obligatorio",
        b: "Identificar los riesgos y oportunidades que pueden afectar los resultados del SGC y planificar acciones para abordarlos",
        c: "Contratar un equipo de auditores externos para evaluar los riesgos de los procesos productivos",
        d: "Documentar todos los riesgos identificados en un registro de riesgos con al menos cinco categorías"
      },
      correct: "b",
      explanation: "ISO 9001:2015 introdujo el enfoque basado en riesgos como sustituto de las acciones preventivas. No exige un sistema formal de gestión de riesgos (como ISO 31000), sino que la organización identifique los riesgos y oportunidades relevantes para el SGC (cláusula 6.1) y planifique acciones proporcionales para abordarlos, integrándolos en los procesos del sistema."
    },
    {
      id: 47,
      question: "¿Qué es un «walkthrough» en el contexto del aseguramiento de calidad del software?",
      options: {
        a: "Una técnica de prueba automatizada que simula el comportamiento del usuario final en la interfaz gráfica",
        b: "Una revisión informal en la que el autor guía a los participantes a través del producto de trabajo para obtener retroalimentación y detectar defectos",
        c: "Un proceso formal de auditoría en el que se verifica la trazabilidad de los requisitos al código",
        d: "Una técnica de análisis estático del código fuente mediante herramientas CASE automatizadas"
      },
      correct: "b",
      explanation: "Un walkthrough es una técnica de revisión por pares en la que el autor de un producto de trabajo (código, diseño, documento) guía a un grupo de participantes a través del mismo, explicando su contenido y razonamiento. Es menos formal que una inspección, su objetivo principal es detectar defectos y obtener retroalimentación, no evaluar al autor."
    },
    {
      id: 48,
      question: "En gestión de riesgos de TI, la diferencia entre «amenaza», «vulnerabilidad» y «riesgo» es:",
      options: {
        a: "Son sinónimos que describen diferentes aspectos del mismo evento negativo en los sistemas de TI",
        b: "La amenaza es un agente potencial de daño; la vulnerabilidad es una debilidad explotable; el riesgo es la probabilidad e impacto de que la amenaza explote la vulnerabilidad",
        c: "La amenaza es interna; la vulnerabilidad es externa; el riesgo es la combinación de ambas en el entorno de TI",
        d: "La amenaza es técnica; la vulnerabilidad es organizacional; el riesgo es el resultado económico del incidente"
      },
      correct: "b",
      explanation: "Son conceptos distintos e interdependientes: la Amenaza es cualquier evento o agente con potencial de causar daño (p. ej., un hacker, un desastre natural); la Vulnerabilidad es una debilidad en el sistema que puede ser explotada por una amenaza (p. ej., software sin parchar); el Riesgo es la probabilidad de que una amenaza explote una vulnerabilidad y el impacto resultante sobre los activos."
    },
    {
      id: 49,
      question: "Las pruebas de rendimiento (performance testing) incluyen varios subtipos. ¿Cuál es la diferencia entre las pruebas de carga (load testing) y las pruebas de estrés (stress testing)?",
      options: {
        a: "Las pruebas de carga verifican la seguridad del sistema; las de estrés verifican la funcionalidad",
        b: "Las pruebas de carga evalúan el comportamiento bajo condiciones de uso normales y esperadas; las de estrés evalúan el comportamiento más allá de los límites operacionales para encontrar el punto de ruptura",
        c: "Las pruebas de carga son manuales; las de estrés son siempre automatizadas con herramientas especializadas",
        d: "Las pruebas de carga se realizan en producción; las de estrés se realizan exclusivamente en ambientes de prueba"
      },
      correct: "b",
      explanation: "Las pruebas de carga (load testing) evalúan el comportamiento del sistema bajo la carga de trabajo esperada o máxima para verificar que cumple los requisitos de rendimiento. Las pruebas de estrés (stress testing) llevan el sistema más allá de sus límites operacionales normales para determinar su punto de quiebre, cómo falla y si se recupera adecuadamente."
    },
    {
      id: 50,
      question: "En el contexto de la auditoría informática, la «trazabilidad» de los requisitos es importante porque:",
      options: {
        a: "Permite calcular el número exacto de líneas de código necesarias para implementar cada requisito",
        b: "Garantiza que cada requisito puede ser rastreado desde su origen hasta su implementación en el código y las pruebas correspondientes, facilitando el control de cambios y la verificación",
        c: "Establece el orden cronológico en que los requisitos deben ser desarrollados durante el proyecto",
        d: "Determina automáticamente la prioridad de cada requisito según su impacto en el negocio"
      },
      correct: "b",
      explanation: "La trazabilidad de requisitos es la capacidad de describir y seguir la vida de un requisito en ambas direcciones (hacia sus orígenes y hacia su implementación). Es fundamental en auditoría porque permite verificar que todos los requisitos han sido implementados y probados, identificar el impacto de los cambios, detectar requisitos huérfanos o no cubiertos, y demostrar conformidad ante revisiones formales."
    }
  ]
};

module.exports = modulo;
