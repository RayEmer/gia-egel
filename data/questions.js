// Banco de preguntas EGEL PLUS - Informática
// 100 preguntas por cada área principal

const questions = {
  area1: {
    name: "Necesidades Informáticas de una Organización",
    questions: [
      {
        id: 1,
        question: "Una empresa manufacturera inicia el desarrollo de un nuevo sistema de información. El equipo de TI propone comenzar diseñando la arquitectura de base de datos para agilizar el proceso. ¿Cuál es el error de este enfoque y qué debería hacerse primero?",
        options: {
          a: "No hay error; diseñar la base de datos primero es la práctica estándar en sistemas transaccionales",
          b: "El error es omitir la identificación de necesidades del usuario y del negocio, que debe ser el primer paso del análisis de requerimientos",
          c: "El error es no haber seleccionado primero el lenguaje de programación, ya que esto determina la arquitectura",
          d: "No hay error si el equipo de TI ya conoce los procesos del negocio por experiencia previa"
        },
        correct: "b",
        explanation: "El análisis de requerimientos siempre comienza identificando las necesidades del usuario y del negocio. Diseñar la base de datos antes implica asumir la solución sin entender el problema, lo que genera retrabajo costoso. La opción A es incorrecta porque incluso en sistemas transaccionales el modelo de datos debe derivarse de los requerimientos. La opción C confunde una decisión técnica de implementación con análisis de requerimientos."
      },
      {
        id: 2,
        question: "Un analista necesita documentar cómo fluye la información entre el departamento de ventas, el almacén y el sistema de facturación. ¿Qué herramienta es la más adecuada para este propósito específico?",
        options: {
          a: "Diagrama de clases UML, porque modela las entidades y sus relaciones en el sistema",
          b: "Diagrama de Gantt, porque permite mostrar la secuencia temporal de los procesos de negocio",
          c: "Diagrama de flujo de datos (DFD), porque representa específicamente los procesos de negocio y los flujos de datos entre ellos",
          d: "Diagrama de secuencia UML, porque muestra la interacción entre objetos en orden cronológico"
        },
        correct: "c",
        explanation: "El DFD es la herramienta específica para representar cómo fluyen los datos entre procesos, entidades externas y almacenes de datos. El diagrama de clases UML modela la estructura estática orientada a objetos. El diagrama de secuencia UML es para interacciones entre objetos de software. El diagrama de Gantt es para gestión de tiempo de proyectos."
      },
      {
        id: 3,
        question: "Durante el levantamiento de requerimientos de un sistema de nómina se identifican: el director de RRHH (financiará el proyecto), los empleados (usarán el sistema), el sindicato (afectado por los cálculos) y el área de TI (lo desarrollará). ¿A cuáles se les aplica correctamente el término 'stakeholder'?",
        options: {
          a: "Solo al director de RRHH y al área de TI, ya que son quienes tienen autoridad formal sobre el proyecto",
          b: "Solo a los usuarios directos del sistema: los empleados y el equipo de RRHH",
          c: "A todos ellos, porque stakeholder incluye a cualquier persona o grupo interesado o afectado por el proyecto",
          d: "Solo al director de RRHH, porque es el patrocinador (sponsor) con poder de decisión"
        },
        correct: "c",
        explanation: "Stakeholder es cualquier persona, grupo u organización que tiene interés en o es afectado por el resultado del proyecto, independientemente de su nivel de autoridad. El director, los empleados, el sindicato y TI son todos stakeholders. Las opciones A y D confunden 'stakeholder' con 'sponsor'. La opción B confunde 'stakeholder' con 'usuario final'."
      },
      {
        id: 4,
        question: "Un equipo define el proceso para levantar requerimientos del nuevo ERP e incluye: entrevistas con usuarios clave, análisis de documentos existentes, revisión del código fuente del sistema actual y talleres de requerimientos. ¿Cuál de estas actividades NO es una técnica válida de recopilación de requerimientos?",
        options: {
          a: "Entrevistas con usuarios clave, porque introducen sesgo subjetivo en los requerimientos",
          b: "Análisis de documentos existentes, porque los documentos pueden estar desactualizados",
          c: "Revisión del código fuente del sistema actual, porque es una actividad técnica de ingeniería inversa, no de recopilación de requerimientos de negocio",
          d: "Talleres de requerimientos, porque requieren demasiado tiempo y son difíciles de coordinar"
        },
        correct: "c",
        explanation: "La revisión de código fuente es una actividad técnica, no una técnica de elicitación de requerimientos de negocio. Las entrevistas, análisis de documentos y talleres son técnicas legítimas. Las opciones A y B presentan críticas válidas pero no descalifican esas técnicas; toda técnica tiene limitaciones que se compensan usándolas en conjunto."
      },
      {
        id: 5,
        question: "El sistema hospitalario debe: (1) registrar citas, (2) calcular costos, (3) responder en menos de 2 segundos, (4) soportar 500 usuarios simultáneos, (5) generar reportes. ¿Cuáles son requerimientos FUNCIONALES?",
        options: {
          a: "Solo los puntos 3 y 4, porque definen el comportamiento medible bajo condiciones específicas",
          b: "Los puntos 1, 2 y 5, porque describen funciones y comportamientos que el sistema debe realizar",
          c: "Todos los puntos, porque todo lo que el sistema debe hacer es un requerimiento funcional",
          d: "Solo el punto 1, porque registrar es la única acción que el sistema ejecuta directamente"
        },
        correct: "b",
        explanation: "Los requerimientos funcionales describen QUÉ hace el sistema: registrar citas, calcular costos, generar reportes (puntos 1, 2, 5). Los puntos 3 y 4 son requerimientos NO funcionales de rendimiento: definen restricciones de calidad, no funciones. La opción C mezcla ambas categorías."
      },
      {
        id: 6,
        question: "Un cliente solicita que el nuevo sistema de e-commerce sea accesible el 99.9% del tiempo, procese transacciones en menos de 1 segundo, soporte 10,000 usuarios simultáneos y cumpla con PCI-DSS para pagos. ¿Cómo se clasifican estos requerimientos?",
        options: {
          a: "Son requerimientos funcionales porque el cliente los solicita y el sistema debe cumplirlos",
          b: "Son requerimientos de usuario porque provienen del cliente y no del equipo técnico",
          c: "Son requerimientos no funcionales porque definen restricciones de calidad (disponibilidad, rendimiento, seguridad), no funciones del sistema",
          d: "Son requerimientos de dominio porque provienen del contexto del comercio electrónico"
        },
        correct: "c",
        explanation: "Los requerimientos no funcionales definen cualidades y restricciones: disponibilidad (99.9%), rendimiento (<1 seg), escalabilidad (10,000 usuarios) y seguridad (PCI-DSS). No describen funciones sino cómo debe comportarse el sistema. La opción A es incorrecta: que el cliente los pida no los hace funcionales. La opción B confunde la fuente del requerimiento con su tipo."
      },
      {
        id: 7,
        question: "Al finalizar la fase de análisis, el equipo produjo: minutas de entrevistas, diagramas DFD, casos de uso y lista de requerimientos priorizados. ¿Qué documento debería integrar TODOS estos artefactos como contrato formal entre el cliente y el equipo de desarrollo?",
        options: {
          a: "El acta de constitución del proyecto (Project Charter), porque define formalmente el alcance y compromisos del proyecto",
          b: "El plan de pruebas, porque valida que todos los requerimientos fueron implementados correctamente",
          c: "La Especificación de Requerimientos de Software (SRS), porque es el documento estándar que formaliza y detalla todos los requerimientos acordados del sistema",
          d: "El manual de usuario, porque describe el comportamiento esperado desde la perspectiva del usuario final"
        },
        correct: "c",
        explanation: "El SRS (IEEE 830) integra, estructura y detalla todos los requerimientos funcionales y no funcionales acordados con los stakeholders. El Project Charter define el proyecto a alto nivel pero no detalla requerimientos técnicos. El plan de pruebas se deriva del SRS, no lo reemplaza. El manual describe cómo usar el sistema ya construido."
      },
      {
        id: 8,
        question: "Una empresa pública contrata un sistema de gestión documental con requerimientos bien definidos, poco propensos a cambios, regulados por normativa gubernamental, y el contrato exige entregables formales en cada etapa. ¿Qué modelo de desarrollo es más apropiado?",
        options: {
          a: "Scrum, porque las iteraciones cortas permiten incorporar cambios regulatorios cuando surjan",
          b: "Modelo espiral, porque su enfoque en gestión de riesgos es ideal para proyectos gubernamentales complejos",
          c: "Modelo en cascada, porque su naturaleza secuencial con entregables formales por fase es adecuada para requerimientos estables y contratos rígidos",
          d: "Extreme Programming (XP), porque sus prácticas de calidad son superiores para sistemas con normativa estricta"
        },
        correct: "c",
        explanation: "El modelo en cascada es apropiado cuando los requerimientos son estables, el contrato exige entregables formales y los cambios son costosos. En Scrum se asume que los requerimientos evolucionarán. El modelo espiral es para alta incertidumbre y riesgos tecnológicos. XP requiere alta participación del cliente y equipos pequeños, no típico de contratos gubernamentales formales."
      },
      {
        id: 9,
        question: "Una empresa de retail evalúa abrir una línea de e-commerce. Analiza internamente su infraestructura tecnológica obsoleta y su equipo capacitado, y externamente la creciente competencia digital y la nueva regulación de comercio electrónico. ¿Qué herramienta estratégica estructura mejor este análisis combinado?",
        options: {
          a: "Análisis PEST, porque evalúa los factores externos que afectan a la empresa como la regulación y la competencia",
          b: "Análisis FODA/SWOT, porque integra el análisis interno (infraestructura y equipo) con el externo (competencia y regulación) en una sola herramienta",
          c: "Cadena de valor de Porter, porque identifica las actividades que generan ventaja competitiva en el nuevo canal digital",
          d: "Balanced Scorecard, porque alinea la nueva iniciativa con los objetivos estratégicos desde cuatro perspectivas"
        },
        correct: "b",
        explanation: "El análisis FODA integra el análisis interno (Fortalezas: equipo; Debilidades: infraestructura obsoleta) con el externo (Oportunidades/Amenazas: competencia y regulación). El PEST solo analiza el entorno externo. La cadena de valor analiza actividades generadoras de valor. El BSC mide desempeño, no sirve para análisis situacional previo a una decisión."
      },
      {
        id: 10,
        question: "Una empresa evalúa implementar un sistema de BI con costo de $2 millones. El estudio confirma que la tecnología existe y es compatible, el personal puede operarlo y legalmente no hay restricciones. Sin embargo, la empresa tiene deudas significativas y no cuenta con capital disponible. ¿Qué tipo de factibilidad es el obstáculo principal?",
        options: {
          a: "Factibilidad técnica, porque aunque la tecnología existe, la empresa no puede implementarla por sus condiciones actuales",
          b: "Factibilidad operativa, porque el problema de fondo es la capacidad organizacional para sostener el proyecto",
          c: "Factibilidad económica, porque la empresa no tiene los recursos financieros para costear el proyecto, independientemente de su viabilidad técnica u operativa",
          d: "Factibilidad legal, porque las deudas pueden representar restricciones contractuales para adquirir nuevo software"
        },
        correct: "c",
        explanation: "La factibilidad económica evalúa si la organización puede costear el proyecto y si la inversión es rentable. Si la empresa tiene deudas y no tiene capital, la barrera es claramente económica. Las otras factibilidades (técnica, operativa, legal) se confirmaron como viables. La opción A confunde la imposibilidad financiera con un problema técnico. La opción B confunde la capacidad de pago con la capacidad operativa."
      },
      {
        id: 11,
        question: "Un analista modela el sistema de reservas de una aerolínea. Necesita mostrar que el Pasajero puede 'Buscar vuelos', 'Reservar asiento' y 'Realizar pago', y cómo estas funciones se relacionan con actores como el Agente de viajes y el Sistema de pagos externo. ¿Qué diagrama UML es más adecuado?",
        options: {
          a: "Diagrama de secuencia UML, porque muestra el orden temporal en que el pasajero interactúa con el sistema paso a paso",
          b: "Diagrama de actividades UML, porque modela los flujos de trabajo y decisiones dentro del proceso de reserva",
          c: "Diagrama de casos de uso UML, porque representa las interacciones entre actores y el sistema mostrando la funcionalidad desde la perspectiva del usuario",
          d: "Diagrama de componentes UML, porque describe la arquitectura modular del sistema de reservas"
        },
        correct: "c",
        explanation: "El diagrama de casos de uso muestra actores, casos de uso y sus relaciones, describiendo la funcionalidad desde la perspectiva del usuario. El diagrama de secuencia muestra el orden de mensajes entre objetos con más detalle técnico. El diagrama de actividades modela flujos de proceso interno. El diagrama de componentes modela la arquitectura técnica."
      },
      {
        id: 12,
        question: "Un equipo de TI argumenta que la 'ingeniería de requerimientos' es simplemente hacer entrevistas y escribir lo que piden los usuarios. Un consultor los corrige. ¿Cuál es la definición correcta y completa?",
        options: {
          a: "El proceso de programar los módulos del sistema basándose en lo que solicita el cliente",
          b: "El proceso sistemático de descubrir, analizar, documentar y validar los requerimientos, asegurando que sean completos, consistentes y viables",
          c: "El proceso de diseñar la interfaz de usuario validando que sea intuitiva para los stakeholders identificados",
          d: "El proceso de probar el sistema completo contra una lista de requerimientos definidos por el cliente"
        },
        correct: "b",
        explanation: "La ingeniería de requerimientos abarca cuatro actividades: elicitación (descubrir), análisis (refinar y resolver conflictos), especificación (documentar) y validación (verificar con stakeholders). Las entrevistas son solo una técnica de elicitación. Las opciones A y D describen fases posteriores del ciclo de vida (desarrollo y pruebas). La opción C describe solo una actividad de validación de usabilidad."
      },
      {
        id: 13,
        question: "Una empresa de logística quiere un sistema para optimizar rutas de entrega, pero los usuarios no pueden articular claramente sus necesidades porque el proceso actual es muy informal y nunca ha sido documentado. ¿Qué estrategia de levantamiento de requerimientos es más efectiva?",
        options: {
          a: "Desarrollo en cascada con especificación completa de requerimientos antes de iniciar, para asegurar claridad desde el inicio",
          b: "Prototipado rápido, para mostrar versiones preliminares del sistema que ayuden a los usuarios a visualizar y articular sus necesidades reales",
          c: "Encuestas estructuradas a todos los empleados, para obtener una visión estadísticamente representativa de las necesidades",
          d: "Análisis de documentos existentes, ya que los procedimientos informales siempre dejan rastros documentales que revelan los requerimientos"
        },
        correct: "b",
        explanation: "El prototipado es ideal cuando los usuarios tienen dificultad para articular sus necesidades abstractamente, pero pueden reaccionar ante algo concreto. El modelo en cascada requiere requerimientos completos desde el inicio, lo contrario al problema descrito. Las encuestas funcionan cuando ya hay claridad sobre qué preguntar. El análisis de documentos no aplica si los procesos son informales y no documentados."
      },
      {
        id: 14,
        question: "Una empresa de software acaba de obtener contratos del gobierno que exigen procesos documentados y reproducibles. Hasta ahora, el éxito de los proyectos dependía de los programadores estrella. ¿En qué nivel CMMI se encuentra actualmente y a qué nivel debe aspirar mínimamente para cumplir los contratos?",
        options: {
          a: "Nivel 3 (Definido) actualmente; debe alcanzar Nivel 5 (Optimizado) para contratos gubernamentales",
          b: "Nivel 1 (Inicial) actualmente, donde los procesos son impredecibles y dependen de individuos; debe alcanzar al menos Nivel 2 (Gestionado) con procesos documentados y repetibles",
          c: "Nivel 2 (Gestionado) actualmente; ya cumple los requisitos porque tiene proyectos exitosos documentados",
          d: "Nivel 4 (Cuantitativamente Gestionado) actualmente, porque usa métricas para medir el desempeño de sus programadores"
        },
        correct: "b",
        explanation: "Una empresa donde el éxito depende de personas específicas y no de procesos está en Nivel 1 (Inicial) de CMMI: procesos caóticos, impredecibles y reactivos. Para contratos que exigen procesos documentados y repetibles, necesita alcanzar al menos Nivel 2 (Gestionado). El Nivel 4 requiere gestión estadística avanzada, no descrita en el escenario."
      },
      {
        id: 15,
        question: "Una empresa mediana tiene sistemas separados para contabilidad, inventario, compras y RRHH, todos con bases de datos distintas. Esto genera inconsistencias de datos y reprocesos. ¿Qué tipo de sistema resolvería estructuralmente este problema?",
        options: {
          a: "Un sistema CRM (Customer Relationship Management), porque integra los procesos orientados al cliente en una plataforma unificada",
          b: "Un sistema ERP (Enterprise Resource Planning), porque integra en una sola plataforma los principales procesos de negocio compartiendo una base de datos centralizada",
          c: "Un sistema de Business Intelligence (BI), porque consolida datos de múltiples fuentes en un data warehouse para análisis unificado",
          d: "Un sistema de gestión documental (DMS), porque centraliza todos los documentos y elimina la redundancia de información entre departamentos"
        },
        correct: "b",
        explanation: "Un ERP integra los procesos principales del negocio en una única plataforma con base de datos centralizada, eliminando las inconsistencias por silos de información. Un CRM se enfoca en la relación con clientes, no en procesos internos operativos. El BI toma datos de sistemas existentes pero no elimina los silos; es analítico, no transaccional. Un DMS gestiona documentos, no procesos transaccionales como inventario o nómina."
      },
      {
        id: 16,
        question: "Un gerente recibe el reporte: '5,432 transacciones procesadas ayer con valor promedio de $3,200, representando un incremento del 12% respecto a la semana anterior, superando la meta trimestral'. ¿Cómo se clasifican correctamente los elementos de este reporte?",
        options: {
          a: "Todo el reporte son datos, porque provienen de registros del sistema transaccional de la empresa",
          b: "El número 5,432 es información; los porcentajes y comparaciones son datos porque requieren cálculo adicional",
          c: "Los números aislados (5,432; $3,200; 12%) son datos crudos; el reporte completo con contexto, comparaciones y significado es información procesada",
          d: "Todo el reporte es información estratégica, porque está dirigido a la gerencia para apoyar decisiones ejecutivas"
        },
        correct: "c",
        explanation: "Los datos son hechos crudos sin procesar (5,432 transacciones, $3,200, 12%). La información resulta de procesar y contextualizar esos datos: comparar con la semana anterior, evaluar contra la meta y establecer tendencia. La opción A ignora el procesamiento. La opción D confunde la clasificación de datos/información con la jerarquía de niveles organizacionales."
      },
      {
        id: 17,
        question: "El CEO de una empresa necesita monitorear en tiempo real la participación de mercado, rentabilidad por unidad de negocio, tendencias macroeconómicas relevantes y alertas cuando algún indicador cae bajo el umbral crítico. ¿Qué tipo de sistema satisface mejor estas necesidades?",
        options: {
          a: "Sistema de procesamiento de transacciones (TPS), porque procesa en tiempo real todas las operaciones del negocio incluyendo ventas y rentabilidad",
          b: "Sistema de información gerencial (MIS), porque genera reportes operativos y gerenciales consolidados para todos los niveles directivos",
          c: "Sistema de soporte a la decisión (DSS), porque permite al CEO realizar análisis de escenarios y simulaciones sobre los indicadores críticos",
          d: "Sistema de información ejecutiva (EIS), porque está diseñado específicamente para la alta dirección con información resumida, indicadores clave y capacidad de drill-down"
        },
        correct: "d",
        explanation: "El EIS está diseñado para la alta dirección, proporcionando información altamente resumida con KPIs, gráficas ejecutivas, alertas y drill-down. El TPS procesa transacciones operativas rutinarias. El MIS genera reportes para gerencia media con más detalle del requerido. El DSS apoya decisiones semiestructuradas con modelos analíticos, pero no es el sistema de monitoreo continuo que el CEO necesita."
      },
      {
        id: 18,
        question: "Un proyecto de TI requiere una inversión de $500,000. Se proyectan beneficios anuales de $150,000 durante 5 años. El valor presente de los beneficios descontados es $600,000. ¿Qué indicador compara DIRECTAMENTE el valor presente de beneficios contra el costo y cuál es su interpretación?",
        options: {
          a: "VPN (Valor Presente Neto) = $100,000; indica que el proyecto genera valor neto positivo sobre el costo de capital",
          b: "Relación Costo-Beneficio (B/C) = 600,000/500,000 = 1.2; indica que por cada peso invertido se obtienen $1.20 de beneficio, confirmando viabilidad",
          c: "TIR (Tasa Interna de Retorno) = 15%; indica el rendimiento real del proyecto comparado con la tasa de descuento",
          d: "Período de recuperación = 3.3 años; indica el tiempo necesario para recuperar la inversión inicial"
        },
        correct: "b",
        explanation: "La Relación Costo-Beneficio (B/C) compara directamente el valor presente de los beneficios contra el costo de la inversión. B/C = 1.2 > 1 confirma viabilidad: por cada peso invertido se reciben $1.20. El VPN mide la diferencia (beneficios - costos), no la razón. La TIR es la tasa que iguala el VPN a cero. El período de recuperación mide tiempo, no valor relativo."
      },
      {
        id: 19,
        question: "Una startup tecnológica trabaja en un producto innovador donde los requerimientos del cliente evolucionan continuamente. El mercado cambia rápidamente y necesitan lanzar versiones funcionales cada 2-3 semanas para obtener retroalimentación. ¿Qué metodología se alinea mejor con estas necesidades?",
        options: {
          a: "Modelo en cascada, porque la secuencia definida de fases garantiza que cada versión lanzada sea completa y de alta calidad",
          b: "Modelo en V, porque su enfoque paralelo de desarrollo y pruebas permite validar cada entrega antes de liberarla",
          c: "Metodologías ágiles (Scrum/Kanban), porque están diseñadas para entregas frecuentes de software funcional en iteraciones cortas adaptándose continuamente al cambio",
          d: "Modelo espiral, porque su gestión iterativa de riesgos es ideal cuando el mercado es incierto y los requerimientos cambian"
        },
        correct: "c",
        explanation: "Las metodologías ágiles son ideales para entornos dinámicos con requerimientos cambiantes, entregando software funcional frecuentemente para obtener retroalimentación. El modelo en cascada requiere requerimientos estables y no permite cambios entre fases. El modelo en V es una variante del cascada enfocada en pruebas. El modelo espiral gestiona riesgos en proyectos grandes y complejos, no está optimizado para velocidad de entrega."
      },
      {
        id: 20,
        question: "Una empresa de manufactura tiene procesos productivos manuales mientras sus competidores usan sistemas MES automatizados, IoT en planta y analítica predictiva de mantenimiento. La empresa quiere crecer pero sus limitaciones tecnológicas frenan su expansión. ¿Qué concepto describe mejor esta situación?",
        options: {
          a: "Obsolescencia tecnológica, porque los sistemas actuales de la empresa son tecnológicamente antiguos y deben reemplazarse",
          b: "Brecha digital organizacional, porque existe una diferencia significativa entre las capacidades tecnológicas actuales y las necesarias para cumplir los objetivos estratégicos de crecimiento",
          c: "Transformación digital fallida, porque la empresa ha intentado digitalizarse pero no ha logrado el nivel de sus competidores",
          d: "Déficit de competitividad, porque la empresa carece de los recursos financieros para invertir en las tecnologías que necesita"
        },
        correct: "b",
        explanation: "La brecha digital organizacional es la diferencia entre las capacidades tecnológicas actuales y las necesarias para alcanzar los objetivos estratégicos. La empresa tiene capacidades manuales pero necesita MES, IoT y analítica para crecer: esa diferencia ES la brecha digital. La obsolescencia describe sistemas antiguos pero no captura la dimensión estratégica. Las opciones C y D introducen elementos no mencionados en el escenario."
      },
      {
        id: 21,
        question: "Un equipo de análisis enfrenta el problema de modelar un sistema de gestión hospitalaria que incluye: gestión de pacientes, citas, expedientes, farmacia, laboratorio y facturación. El sistema es demasiado complejo para analizarlo como un todo. ¿Qué técnica aplican para hacer el análisis manejable?",
        options: {
          a: "Integración continua, para desarrollar e integrar cada módulo de forma incremental y automatizada desde el inicio",
          b: "Descomposición funcional, para dividir el sistema complejo en subsistemas más pequeños que pueden analizarse independientemente",
          c: "Refactorización, para reorganizar el código existente mejorando su estructura sin cambiar su comportamiento",
          d: "Normalización, para eliminar redundancias en los datos antes de diseñar la estructura del sistema"
        },
        correct: "b",
        explanation: "La descomposición funcional divide un sistema complejo en partes más pequeñas y manejables facilitando el análisis, diseño y desarrollo independiente. La integración continua es una práctica de DevOps para desarrollo, no para análisis. La normalización es para diseño de bases de datos. La refactorización se aplica a código existente, no a análisis de sistemas nuevos."
      },
      {
        id: 22,
        question: "Una empresa de servicios financieros quiere mejorar la retención de clientes, personalizar ofertas basadas en historial de interacciones, gestionar el pipeline de ventas y automatizar el seguimiento post-venta. ¿Qué sistema está diseñado específicamente para estas necesidades?",
        options: {
          a: "ERP (Enterprise Resource Planning), porque integra los procesos de negocio incluyendo ventas y servicio al cliente en una plataforma unificada",
          b: "CRM (Customer Relationship Management), porque está diseñado para gestionar las interacciones, relaciones y datos de los clientes para mejorar retención y ventas",
          c: "SCM (Supply Chain Management), porque gestiona el flujo de productos y servicios desde el proveedor hasta el cliente final",
          d: "BPM (Business Process Management), porque automatiza y optimiza los procesos de negocio incluyendo los de atención al cliente"
        },
        correct: "b",
        explanation: "El CRM está diseñado para gestionar relaciones con clientes: historial de interacciones, pipeline de ventas, seguimiento y personalización. Un ERP puede tener módulo de ventas pero no está optimizado para gestión de relaciones con clientes. Un SCM gestiona cadena de suministro de bienes. Un BPM puede automatizar procesos pero no tiene las capacidades específicas de gestión de clientes del CRM."
      },
      {
        id: 23,
        question: "Una firma consultora de TI tiene departamentos funcionales (desarrollo, QA, infraestructura) y simultáneamente ejecuta múltiples proyectos para clientes. Un consultor senior reporta tanto al Jefe de Desarrollo como al Gerente del Proyecto Alfa y al Gerente del Proyecto Beta al mismo tiempo. ¿Qué estructura organizacional describe este escenario?",
        options: {
          a: "Organización funcional, porque los empleados están agrupados por especialidad técnica y cada uno tiene un solo jefe funcional",
          b: "Organización matricial, porque los empleados tienen doble dependencia: un jefe funcional y uno o más jefes de proyecto de forma simultánea",
          c: "Organización divisional, porque la empresa tiene unidades de negocio autónomas separadas por tipo de cliente o proyecto",
          d: "Organización en red, porque la empresa coordina recursos externos de múltiples proveedores y consultores independientes"
        },
        correct: "b",
        explanation: "En una organización matricial, los empleados reportan a dos o más jefes (por ejemplo, un gerente funcional y un gerente de proyecto), combinando especializacion con flexibilidad."
      },
      {
        id: 24,
        question: "El director de TI de una empresa manufacturera desea saber si sus procesos de gestión de incidentes y tiempos de respuesta son competitivos frente a las empresas líderes del sector. ¿Qué práctica de análisis estratégico debe aplicar?",
        options: {
          a: "Análisis FODA, porque permite identificar fortalezas internas y debilidades en comparación con el mercado",
          b: "Benchmarking tecnológico, porque consiste en comparar sistemáticamente las prácticas y métricas propias con las de organizaciones líderes del sector",
          c: "Auditoría de TI, porque evalúa el cumplimiento de controles internos y la eficiencia de los procesos tecnológicos",
          d: "Análisis de brechas (gap analysis), porque identifica la diferencia entre el estado actual y el estado deseado de los procesos"
        },
        correct: "b",
        explanation: "El benchmarking tecnológico compara métricas y prácticas propias contra organizaciones de referencia del sector para identificar mejores prácticas. El FODA analiza factores internos y externos pero no compara directamente con competidores específicos. La auditoría evalúa cumplimiento interno. El gap analysis compara estado actual vs deseado pero sin referenciarse en líderes externos."
      },
      {
        id: 25,
        question: "En una empresa, el cajero registra transacciones de venta, el gerente de tienda analiza tendencias de inventario semanales y el director general evalúa la expansión a nuevos mercados. ¿Qué modelo conceptual describe mejor los distintos niveles de necesidades de información presentes en este escenario?",
        options: {
          a: "Modelo de Zachman, porque clasifica la arquitectura empresarial en perspectivas y columnas para distintos actores organizacionales",
          b: "Pirámide de Anthony, porque clasifica las decisiones y necesidades informativas en tres niveles: operativo, táctico y estratégico",
          c: "Modelo OSI, porque define capas de comunicación que van desde el hardware hasta las aplicaciones de usuario final",
          d: "Balanced Scorecard, porque organiza los objetivos organizacionales en cuatro perspectivas: financiera, clientes, procesos y aprendizaje"
        },
        correct: "b",
        explanation: "La Pirámide de Anthony (Robert Anthony, 1965) clasifica las necesidades de información según el nivel jerárquico: operativo (transacciones diarias como ventas), táctico (análisis e informes de gerencia media) y estratégico (decisiones de alto nivel con información resumida y prospectiva). Zachman clasifica arquitectura empresarial. El modelo OSI es de redes. El BSC organiza objetivos estratégicos pero no clasifica niveles de información."
      },
      {
        id: 26,
        question: "Un equipo ágil tiene 40 requerimientos para un sprint de 2 semanas. El cliente insiste en que todos son igualmente importantes. El equipo necesita decidir qué implementar primero y qué diferir. ¿Qué técnica de priorización es más apropiada para esta situación?",
        options: {
          a: "Análisis de Pareto, porque identifica el 20% de requerimientos que generan el 80% del valor de negocio",
          b: "Método MoSCoW, porque clasifica los requerimientos en Must have, Should have, Could have y Won't have para facilitar decisiones de priorización con el cliente",
          c: "Análisis de punto de función, porque cuantifica el tamaño funcional de cada requerimiento para estimar el esfuerzo de desarrollo",
          d: "Análisis de valor ganado, porque permite medir el progreso del proyecto comparando el trabajo planificado con el realizado"
        },
        correct: "b",
        explanation: "El método MoSCoW (Must have, Should have, Could have, Won't have) es una técnica de priorización de requerimientos especialmente útil en entornos ágiles para negociar el alcance con el cliente. El análisis de Pareto identifica concentración de valor pero no categoriza requerimientos. Los puntos de función miden tamaño funcional para estimación de esfuerzo. El valor ganado (EVM) mide desempeño del proyecto, no prioriza requerimientos."
      },
      {
        id: 27,
        question: "Un banco procesa préstamos en 21 días con 14 pasos manuales y múltiples traspasos entre departamentos. La competencia los procesa en 3 días. La dirección considera dos enfoques: A) automatizar y digitalizar los 14 pasos actuales, o B) cuestionar cada paso, eliminar los que no agregan valor y rediseñar el proceso de cero con tecnología. ¿Cuál de estos enfoques corresponde al BPR (Business Process Reengineering)?",
        options: {
          a: "El enfoque A, porque la automatización de procesos existentes es la esencia de la reingeniería de procesos",
          b: "El enfoque B, porque el BPR implica rediseño radical y fundamental de los procesos cuestionando su razón de ser, no solo automatizar lo existente",
          c: "Ambos enfoques son BPR, porque cualquier proyecto de mejora de procesos que utilice tecnología califica como reingeniería",
          d: "Ninguno de los enfoques es BPR, porque la reingeniería se aplica exclusivamente a procesos de manufactura, no a servicios financieros"
        },
        correct: "b",
        explanation: "El BPR (Hammer & Champy, 1993) exige un rediseño radical partiendo de cero: cuestionar la razón de ser de cada proceso, no simplemente mejorar o automatizar lo existente. El enfoque A (automatizar los 14 pasos) sería optimización o mejora continua, no BPR. El BPR acepta resultados dramáticos (de 21 a 3 días) porque elimina actividades que no agregan valor. Se aplica a cualquier sector, no solo manufactura."
      },
      {
        id: 28,
        question: "Una aseguradora quiere gestionar el ciclo completo de sus procesos: documentarlos visualmente, simular mejoras antes de implementarlas, automatizar pasos que no requieren decisión humana y monitorear su desempeño en tiempo real de forma continua. ¿Qué disciplina cubre integralmente este conjunto de necesidades?",
        options: {
          a: "BPR (Business Process Reengineering), porque rediseña radicalmente los procesos para obtener mejoras dramáticas en desempeño",
          b: "BPM (Business Process Management), porque es una disciplina que abarca el modelado, análisis, automatización y monitoreo continuo del ciclo de vida de los procesos",
          c: "BPMN (Business Process Model and Notation), porque es el estándar internacional para modelar y documentar procesos de negocio gráficamente",
          d: "ERP (Enterprise Resource Planning), porque integra todos los procesos de negocio de la organización en un sistema unificado"
        },
        correct: "b",
        explanation: "El BPM es una disciplina de gestión que cubre el ciclo completo: modelado, análisis, diseño, implementación, monitoreo y optimización continua de procesos. El BPR es un rediseño radical puntual, no gestión continua. El BPMN es solo la notación gráfica usada dentro del BPM para modelar, no la disciplina completa. El ERP integra sistemas pero no gestiona el ciclo de vida de los procesos como disciplina."
      },
      {
        id: 29,
        question: "Un gerente de logística necesita decidir la mejor ruta de distribución considerando variables dinámicas: costos de combustible, tiempos de entrega, capacidad de vehículos y restricciones de tráfico. El problema no tiene una solución única y el gerente necesita explorar escenarios 'qué pasaría si...'. ¿Qué tipo de sistema de información es más adecuado para apoyar esta decisión?",
        options: {
          a: "TPS (Transaction Processing System), porque registra y procesa eficientemente cada transacción logística en tiempo real",
          b: "MIS (Management Information System), porque genera reportes estandarizados de desempeño logístico para la gerencia",
          c: "DSS (Decision Support System), porque apoya decisiones semiestructuradas permitiendo explorar modelos y escenarios con datos variables",
          d: "EIS (Executive Information System), porque proporciona a la alta dirección información estratégica sobre el desempeño logístico global"
        },
        correct: "c",
        explanation: "Un DSS apoya decisiones semiestructuradas mediante modelos analíticos, simulaciones y análisis de escenarios 'what-if'. La decisión de rutas con múltiples variables dinámicas es exactamente el tipo de problema que un DSS maneja. El TPS solo procesa transacciones rutinarias. El MIS genera reportes predefinidos del pasado. El EIS está orientado a la alta dirección con información estratégica de alto nivel."
      },
      {
        id: 30,
        question: "Una empresa de salud desea implementar un sistema que recopile y procese datos médicos de pacientes, incluyendo diagnósticos, historial clínico y datos biométricos. El comité evaluador analiza si el sistema cumple con la LFPDPPP, el Reglamento de la Ley General de Salud en Materia de Registros y las normas de privacidad aplicables. ¿Qué tipo de factibilidad están evaluando?",
        options: {
          a: "Factibilidad técnica, porque se analiza si la tecnología disponible puede manejar el volumen y tipo de datos médicos requeridos",
          b: "Factibilidad operativa, porque se evalúa si el personal del área de salud puede operar el sistema con la normatividad interna vigente",
          c: "Factibilidad económica, porque las sanciones por incumplimiento regulatorio representan un costo que debe incluirse en el análisis financiero",
          d: "Factibilidad legal, porque se verifica que el sistema cumpla con las leyes y regulaciones vigentes en materia de protección de datos y salud"
        },
        correct: "d",
        explanation: "La factibilidad legal evalúa si el sistema propuesto cumple con el marco jurídico aplicable: leyes de protección de datos personales (LFPDPPP), normatividad sectorial y regulaciones de privacidad. La técnica evalúa capacidades tecnológicas. La operativa evalúa si los usuarios pueden operar el sistema. La económica analiza costos y beneficios financieros, aunque las multas sean un costo, el análisis de cumplimiento normativo es específicamente legal."
      },
      {
        id: 31,
        question: "Un equipo de analistas necesita identificar los requerimientos funcionales de un nuevo módulo de nómina. Los usuarios no saben bien qué necesitan y el dominio del problema es ambiguo. El líder de proyecto quiere maximizar la cantidad de requerimientos potenciales en la primera sesión, sin descartar ninguna idea prematuramente. ¿Qué técnica de levantamiento de requerimientos es la más apropiada para esta fase inicial?",
        options: {
          a: "Entrevista estructurada, porque permite obtener respuestas precisas mediante preguntas predefinidas y control riguroso de la conversación",
          b: "Brainstorming (lluvia de ideas), porque permite generar libremente un amplio conjunto de ideas sin críticas, maximizando la cantidad de requerimientos potenciales",
          c: "Encuesta cerrada, porque permite recopilar información de muchos usuarios simultáneamente con opciones predefinidas de respuesta",
          d: "Revisión de documentación, porque los documentos existentes de procesos de nómina definen con precisión los requerimientos del nuevo módulo"
        },
        correct: "b",
        explanation: "El brainstorming es ideal en etapas tempranas con dominio ambiguo: permite explorar ideas libremente sin restricciones ni críticas, maximizando la cantidad de requerimientos potenciales. La entrevista estructurada requiere preguntas predefinidas que presuponen conocimiento del dominio. La encuesta cerrada limita las respuestas a opciones preestablecidas. La revisión de documentación es útil pero no sustituye la generación creativa de ideas con usuarios que no saben articular sus necesidades."
      },
      {
        id: 32,
        question: "El sistema de correo corporativo de una empresa cae a las 9 AM. El equipo de TI investiga la causa raíz (un parche mal aplicado), pero el negocio necesita el servicio operativo de inmediato. Según ITIL, ¿qué proceso debe activarse PRIMERO para atender esta situación?",
        options: {
          a: "Gestión de problemas, porque identifica y elimina la causa raíz del fallo del parche para que no vuelva a ocurrir",
          b: "Gestión de incidentes, porque su objetivo es restaurar la operación normal del servicio lo más rápido posible, minimizando el impacto en el negocio",
          c: "Gestión de cambios, porque la aplicación incorrecta del parche representa un cambio no autorizado que debe ser revisado y revertido formalmente",
          d: "Gestión de la configuración, porque debe actualizarse el registro del CMDB para reflejar el estado actual del sistema afectado"
        },
        correct: "b",
        explanation: "Según ITIL, la Gestión de Incidentes tiene prioridad cuando el servicio está caído: su objetivo es restaurar la operación normal lo más rápido posible (aunque sea con una solución temporal) para minimizar el impacto en el negocio. La Gestión de Problemas investiga la causa raíz pero se activa después de restaurar el servicio. La Gestión de Cambios controla modificaciones futuras. El CMDB se actualiza como parte del proceso, pero no es el proceso principal."
      },
      {
        id: 33,
        question: "Una empresa contrata servicios de soporte técnico a un proveedor externo. El contrato especifica: disponibilidad del servicio de 99.5% mensual, tiempo máximo de respuesta de 4 horas para incidentes críticos, 8 horas para medios y 24 horas para bajos, con penalización del 10% de la mensualidad por cada punto porcentual de disponibilidad no alcanzado. ¿Cómo se denomina formalmente este tipo de documento?",
        options: {
          a: "Contrato de mantenimiento, porque define las obligaciones del proveedor para mantener operativos los sistemas de la empresa",
          b: "SLA (Service Level Agreement), porque es un acuerdo formal que establece métricas de nivel de servicio, responsabilidades y penalizaciones entre proveedor y cliente",
          c: "OLA (Operational Level Agreement), porque es un acuerdo interno entre equipos de la misma organización que define niveles de servicio operativos",
          d: "KPI de TI, porque define indicadores clave de desempeño que el equipo de soporte debe alcanzar mensualmente"
        },
        correct: "b",
        explanation: "Un SLA (Service Level Agreement) es un acuerdo formal entre proveedor y cliente que establece métricas de servicio (disponibilidad, tiempos de respuesta), responsabilidades de cada parte y consecuencias del incumplimiento (penalizaciones). Un OLA es un acuerdo similar pero entre equipos internos de la misma organización. Un contrato de mantenimiento es más general y no necesariamente incluye métricas cuantificables. Los KPIs son indicadores de medición, no el acuerdo en sí."
      },
      {
        id: 34,
        question: "Un analista de procesos necesita documentar el flujo del proceso de aprobación de créditos, mostrando los roles involucrados (ejecutivo, supervisor, gerente de riesgo), las decisiones condicionales (aprobado/rechazado/en revisión), los eventos de inicio y fin, y la secuencia de actividades. ¿Qué herramienta de modelado es la más apropiada para este propósito?",
        options: {
          a: "UML (Diagrama de Actividades), porque permite modelar flujos de trabajo con bifurcaciones y roles usando una notación orientada a objetos",
          b: "BPMN (Business Process Model and Notation), porque es el estándar específico para modelar procesos de negocio con eventos, actividades, compuertas y carriles por participante",
          c: "DFD (Diagrama de Flujo de Datos), porque muestra cómo fluyen los datos entre los participantes del proceso de aprobación de créditos",
          d: "IDEF0, porque es un estándar de modelado funcional que representa actividades, entradas, salidas y mecanismos de control de cada paso"
        },
        correct: "b",
        explanation: "BPMN es el estándar internacional (OMG) diseñado específicamente para modelar procesos de negocio: usa eventos (círculos), actividades (rectángulos), compuertas para decisiones (rombos) y carriles (swimlanes) para representar participantes. UML modela sistemas de software, no procesos de negocio. Los DFD muestran flujo de datos, no flujo de control de proceso. IDEF0 modela funciones sin orientación de flujo secuencial."
      },
      {
        id: 35,
        question: "Una empresa analiza los componentes de su sistema de información de inventario. Identifica: servidores y escáneres de código de barras, el sistema ERP con sus módulos instalados, los registros históricos de entradas y salidas, los almacenistas y supervisores que operan el sistema, y los manuales de procedimiento para captura y validación. ¿Cuál de las siguientes afirmaciones sobre los componentes de un SI es INCORRECTA?",
        options: {
          a: "Los servidores y escáneres corresponden al componente hardware del sistema de información",
          b: "Los registros históricos de inventario corresponden al componente datos, que es la materia prima que el sistema procesa",
          c: "Los manuales de procedimiento son parte del componente software, porque contienen las instrucciones para operar el sistema",
          d: "Los almacenistas y supervisores corresponden al componente personas, que son los usuarios y operadores del sistema"
        },
        correct: "c",
        explanation: "Esta afirmación es INCORRECTA: los manuales de procedimiento corresponden al componente 'procedimientos' (o procesos), no al software. El software son los programas y aplicaciones (el ERP y sus módulos). Los procedimientos son las instrucciones documentadas para que las personas operen el sistema. Los 5 componentes clásicos de un SI son: hardware, software, datos, personas y procedimientos."
      },
      {
        id: 36,
        question: "Una empresa invirtió $2,000,000 en implementar un sistema CRM. Al final del primer año, los beneficios netos atribuibles al sistema (mayor retención de clientes, reducción de costos de soporte) suman $2,500,000. El director financiero pide calcular la métrica que muestre qué tan rentable fue esta inversión en términos porcentuales. ¿Cuál es el valor correcto y qué métrica es?",
        options: {
          a: "ROI = 125%, calculado como (Beneficios / Inversión) × 100, lo que indica que los beneficios superan la inversión en 25%",
          b: "ROI = 25%, calculado como (Beneficios Netos − Inversión) / Inversión × 100, lo que indica que por cada peso invertido se obtuvieron 25 centavos de ganancia neta",
          c: "VPN = $500,000, calculado como Beneficios − Inversión, que representa el valor presente neto de la inversión al término del año",
          d: "Período de recuperación = 0.8 años, calculado como Inversión / Beneficios anuales, que indica el tiempo necesario para recuperar la inversión inicial"
        },
        correct: "b",
        explanation: "El ROI se calcula como (Beneficios Netos − Inversión) / Inversión × 100 = ($2,500,000 − $2,000,000) / $2,000,000 × 100 = 25%. Indica que por cada peso invertido se obtuvieron 25 centavos de ganancia. La opción A confunde ROI con razón beneficio-costo (B/C ratio). La opción C describe el VPN (diferencia absoluta, no porcentual). La opción D describe el período de recuperación (payback period), otra métrica financiera distinta."
      },
      {
        id: 37,
        question: "El área de soporte técnico de una empresa recibe 300 tickets mensuales. El 40% son por contraseñas olvidadas, el 25% por fallas de red, el 20% por impresoras, y el 15% restante por otros problemas variados. El director quiere identificar sistemáticamente por qué el 25% de fallas de red sigue ocurriendo a pesar de múltiples correcciones. ¿Qué herramienta de análisis de causa raíz debe utilizar?",
        options: {
          a: "Diagrama de Pareto, porque muestra visualmente que las fallas de red son el segundo problema más frecuente y justifica priorizar su solución",
          b: "Diagrama de Ishikawa (espina de pescado), porque organiza las posibles causas de las fallas de red en categorías (personas, procesos, tecnología, entorno) para identificar la causa raíz",
          c: "Diagrama de flujo de proceso, porque documenta paso a paso el proceso de atención de incidentes de red para identificar cuellos de botella",
          d: "Histograma de frecuencias, porque muestra la distribución estadística de las fallas de red por hora del día para detectar patrones temporales"
        },
        correct: "b",
        explanation: "El diagrama de Ishikawa (causa-efecto o espina de pescado) es la herramienta diseñada específicamente para análisis de causa raíz: organiza las causas potenciales de un problema en categorías (habitualmente: Mano de obra, Máquinas, Métodos, Materiales, Medición, Medio ambiente). El Pareto prioriza qué problemas atender primero pero no analiza causas. El diagrama de flujo muestra secuencia de pasos. El histograma muestra distribución de frecuencias."
      },
      {
        id: 38,
        question: "Una empresa de distribución quiere identificar en qué actividades específicas puede usar TI para obtener ventaja competitiva. El consultor propone mapear las actividades que directamente crean el producto/servicio (compras, almacén, ventas, distribución, servicio post-venta) y las actividades que dan soporte a estas (infraestructura TI, gestión de RRHH, compras corporativas). ¿Qué modelo estratégico está aplicando el consultor?",
        options: {
          a: "Análisis FODA, porque identifica las fortalezas internas (actividades eficientes) y debilidades (actividades costosas) de la empresa",
          b: "Cadena de valor de Porter, porque descompone las actividades de la empresa en primarias y de apoyo para identificar dónde TI puede generar ventaja competitiva",
          c: "Análisis PESTEL, porque evalúa el impacto de factores externos (tecnológicos) en las actividades operativas de la empresa",
          d: "Balanced Scorecard, porque alinea las actividades operativas con los objetivos estratégicos de la organización en cuatro perspectivas"
        },
        correct: "b",
        explanation: "La Cadena de Valor de Porter (1985) clasifica las actividades organizacionales en primarias (logística de entrada, operaciones, logística de salida, marketing y ventas, servicio) y de apoyo (infraestructura, RRHH, desarrollo tecnológico, adquisiciones). TI puede agregar valor en cada eslabón. El FODA analiza factores internos/externos pero no descompone actividades. El PESTEL analiza el macroentorno. El BSC alinea objetivos estratégicos con indicadores."
      },
      {
        id: 39,
        question: "Una cadena de supermercados opera tres tipos de sistemas: Uno registra cada venta en caja, actualiza inventario en tiempo real y genera facturas electrónicas automáticamente. Otro genera reportes semanales de ventas por tienda y categoría para los gerentes regionales. Un tercero permite al director comercial analizar tendencias de consumo y modelar escenarios de expansión. ¿Cómo se clasifican estos tres sistemas, respectivamente?",
        options: {
          a: "ERP, MIS, DSS — porque el ERP integra operaciones, el MIS genera reportes y el DSS soporta decisiones estratégicas",
          b: "TPS, MIS, DSS — porque el TPS procesa transacciones operativas, el MIS genera reportes para gerencia media y el DSS apoya decisiones semiestructuradas",
          c: "TPS, DSS, EIS — porque el TPS procesa transacciones, el DSS genera reportes periódicos y el EIS modela escenarios de expansión",
          d: "MIS, MIS, EIS — porque todos generan información para distintos niveles de la dirección de la cadena comercial"
        },
        correct: "b",
        explanation: "TPS (Transaction Processing System): procesa transacciones rutinarias en tiempo real (ventas, inventario, facturación). MIS (Management Information System): genera reportes estandarizados para gerencia media (ventas por tienda/semana). DSS (Decision Support System): apoya decisiones semiestructuradas con modelos y análisis de escenarios (tendencias y expansión). Un ERP puede contener módulos TPS, pero la clasificación correcta por tipo de sistema es TPS-MIS-DSS."
      },
      {
        id: 40,
        question: "Una empresa de consultoría detecta que cuando un experto senior se va, se lleva consigo años de experiencia y metodologías propias. Para evitar esto, implementa un sistema donde los expertos documentan sus mejores prácticas, los proyectos exitosos se archivan con lecciones aprendidas, y los nuevos consultores pueden buscar soluciones a problemas similares. ¿Qué disciplina está implementando esta empresa?",
        options: {
          a: "Gestión documental, porque el sistema almacena y organiza documentos y archivos de proyectos anteriores de la empresa",
          b: "Gestión del conocimiento, porque es el proceso sistemático de capturar, organizar, transferir y reutilizar el conocimiento organizacional para mejorar el desempeño",
          c: "Gestión de la configuración, porque registra y controla los activos de conocimiento como si fueran elementos de configuración del sistema",
          d: "Business Intelligence, porque analiza los datos históricos de proyectos para identificar patrones y generar conocimiento estratégico"
        },
        correct: "b",
        explanation: "La Gestión del Conocimiento (Knowledge Management) abarca los procesos para capturar el conocimiento tácito (en la mente de expertos) y explícito (documentado), organizarlo y hacerlo accesible para toda la organización. La gestión documental solo organiza documentos pero no convierte experiencia en conocimiento reutilizable. La gestión de configuración controla activos de TI. BI analiza datos para decisiones pero no gestiona el conocimiento organizacional."
      },
      {
        id: 41,
        question: "El sistema de pagos en línea de un banco sufre una falla a las 2 PM. El plan de continuidad establece dos objetivos: el sistema debe estar completamente restaurado antes de las 6 PM (4 horas después), y los datos recuperados deben corresponder al estado del sistema no más de 1 hora antes del fallo. ¿Cómo se denominan correctamente estos dos objetivos?",
        options: {
          a: "Ambos son RTO, porque los dos parámetros definen el tiempo de recuperación esperado para el sistema de pagos",
          b: "El primer objetivo es RTO (Recovery Time Objective) y el segundo es RPO (Recovery Point Objective), porque el RTO define el tiempo máximo de interrupción tolerable y el RPO define la antigüedad máxima de los datos recuperados",
          c: "El primer objetivo es RPO y el segundo es RTO, porque el RPO mide el tiempo de recuperación del sistema y el RTO mide la pérdida de datos tolerable",
          d: "El primer objetivo es un SLA y el segundo es un KPI, porque el SLA define compromisos de disponibilidad y el KPI mide el desempeño de recuperación"
        },
        correct: "b",
        explanation: "RTO (Recovery Time Objective): tiempo máximo tolerable que el sistema puede estar fuera de servicio (en este caso, 4 horas — debe estar operativo antes de las 6 PM). RPO (Recovery Point Objective): antigüedad máxima de los datos recuperados, es decir, cuánta información se puede perder (en este caso, máximo 1 hora de transacciones). La opción C invierte las definiciones. El SLA es el acuerdo de nivel de servicio, no el objetivo de recuperación específico."
      },
      {
        id: 42,
        question: "Una empresa tiene 20 servidores físicos operando al 15% de su capacidad promedio. El equipo de TI propone implementar una tecnología que permita ejecutar múltiples servidores lógicos independientes sobre un mismo servidor físico, consolidando la infraestructura y mejorando la utilización de recursos. ¿Qué tecnología están describiendo?",
        options: {
          a: "Cloud computing, porque permite acceder a recursos de cómputo bajo demanda a través de internet sin gestionar infraestructura física propia",
          b: "Virtualización, porque crea instancias lógicas de recursos físicos (servidores, almacenamiento, redes) permitiendo múltiples entornos sobre el mismo hardware",
          c: "Contenedización (containerization), porque empaqueta aplicaciones con sus dependencias para ejecutarlas de forma aislada y portátil en cualquier servidor",
          d: "Clustering, porque conecta múltiples servidores físicos para que trabajen como una sola unidad de cómputo de alta disponibilidad"
        },
        correct: "b",
        explanation: "La virtualización usa un hipervisor para crear máquinas virtuales (VMs) — instancias lógicas de servidores — sobre hardware físico compartido. Permite pasar de 20 servidores al 15% a, por ejemplo, 3 servidores físicos bien utilizados. El cloud computing es un modelo de entrega de servicios (puede usar virtualización internamente). La contenedización comparte el SO del host a nivel de proceso. El clustering agrupa servidores físicos para alta disponibilidad, no los consolida."
      },
      {
        id: 43,
        question: "El NIST define cloud computing por cinco características esenciales. Una empresa evalúa si su proveedor de TI cumple con este modelo. ¿Cuál de las siguientes combinaciones describe correctamente las características esenciales del cloud computing según el NIST?",
        options: {
          a: "Alta velocidad de red, redundancia geográfica, cifrado de datos, acceso 24/7 y soporte técnico dedicado",
          b: "Autoservicio bajo demanda, acceso amplio a la red, recursos agrupados, elasticidad rápida y servicio medido (pago por uso)",
          c: "Virtualización de servidores, balanceo de carga automático, respaldo continuo, monitoreo centralizado y actualizaciones automáticas",
          d: "Infraestructura compartida, contratos flexibles, interfaz web, migración de datos y recuperación ante desastres incluida"
        },
        correct: "b",
        explanation: "El NIST (SP 800-145) define 5 características esenciales del cloud computing: 1) On-demand self-service (autoservicio), 2) Broad network access (acceso amplio), 3) Resource pooling (recursos agrupados), 4) Rapid elasticity (elasticidad rápida para escalar), 5) Measured service (pago por uso medido). Las otras opciones describen características deseables o beneficios pero no las 5 características esenciales del modelo NIST."
      },
      {
        id: 44,
        question: "Una startup de desarrollo de aplicaciones necesita servidores, almacenamiento y redes configurables para instalar su propio sistema operativo, middleware y aplicaciones. No quieren gestionar hardware físico, pero sí necesitan control total sobre el software instalado. ¿Qué modelo de servicio en la nube satisface mejor estas necesidades?",
        options: {
          a: "SaaS (Software as a Service), porque la startup accedería a aplicaciones listas para usar sin instalar ni gestionar nada del stack tecnológico",
          b: "PaaS (Platform as a Service), porque proporciona un entorno de desarrollo y ejecución donde la startup puede desplegar sus aplicaciones sin gestionar la infraestructura subyacente",
          c: "IaaS (Infrastructure as a Service), porque proporciona infraestructura virtualizada (servidores, redes, almacenamiento) sobre la que la empresa instala y gestiona su propio SO y software",
          d: "FaaS (Function as a Service), porque permite ejecutar funciones de código individuales sin gestionar servidores ni infraestructura de ningún tipo"
        },
        correct: "c",
        explanation: "IaaS proporciona recursos de infraestructura virtualizados (VMs, almacenamiento, redes) con control total sobre el SO y el software instalado. Es el modelo adecuado cuando se necesita control del stack tecnológico completo sin administrar hardware físico. PaaS abstrae la infraestructura y el SO: el desarrollador solo gestiona la aplicación. SaaS elimina toda gestión técnica. FaaS es aún más abstracto, ejecutando funciones individuales sin gestionar servidores."
      },
      {
        id: 45,
        question: "El consejo directivo de una empresa financiera nota que el departamento de TI toma decisiones de inversión tecnológica de forma independiente, sin alineación con los objetivos de negocio. Algunos proyectos de TI no generan valor real y los riesgos tecnológicos no son visibles para la dirección. ¿Qué disciplina debe implementar la empresa para resolver esta situación?",
        options: {
          a: "Gestión de TI, porque se encarga de planificar, organizar y controlar los recursos tecnológicos del departamento de sistemas",
          b: "Gobierno de TI, porque es el marco de liderazgo, estructuras y procesos que asegura que TI soporte y extienda las estrategias y objetivos organizacionales con rendición de cuentas",
          c: "Auditoría de TI, porque evalúa periódicamente el cumplimiento de controles y la eficiencia de los procesos tecnológicos de la organización",
          d: "Arquitectura empresarial, porque alinea los sistemas de información con los procesos de negocio mediante modelos estructurados de referencia"
        },
        correct: "b",
        explanation: "El Gobierno de TI (IT Governance) es una disciplina de la alta dirección que asegura que las decisiones de TI estén alineadas con los objetivos estratégicos, que los riesgos sean gestionados y que las inversiones en TI generen valor. Involucra al consejo directivo, no solo al área de TI. La gestión de TI es operativa (día a día del departamento). La auditoría evalúa pero no gobierna. La arquitectura empresarial es una herramienta, no el marco de gobierno."
      },
      {
        id: 46,
        question: "Una empresa requiere un marco de referencia para gobierno de TI que les permita: demostrar a auditores externos que los controles de TI son adecuados, alinear las inversiones tecnológicas con los objetivos de negocio, gestionar riesgos de TI y cumplir con regulaciones como SOX. ¿Cuál de los siguientes frameworks es el más apropiado para estos objetivos?",
        options: {
          a: "ITIL, porque es el framework de referencia para la gestión de servicios de TI con mejores prácticas para soporte y entrega de servicios",
          b: "COBIT (Control Objectives for Information and Related Technologies), porque es el marco estándar para gobierno y gestión de TI que abarca control, alineación estratégica y cumplimiento",
          c: "TOGAF, porque es el framework de arquitectura empresarial que alinea la arquitectura de TI con los objetivos de negocio de la organización",
          d: "CMMI, porque es el modelo de madurez de capacidades que evalúa y mejora los procesos de desarrollo de software de la organización"
        },
        correct: "b",
        explanation: "COBIT (desarrollado por ISACA) es el framework de referencia para gobierno y gestión de TI empresarial. Proporciona objetivos de control, métricas y un modelo de madurez que satisface requisitos de auditores (SOX, reguladores), alineación estratégica y gestión de riesgos. ITIL se enfoca en gestión de servicios (operaciones), no en gobierno corporativo de TI. TOGAF es para arquitectura empresarial. CMMI evalúa madurez de procesos de desarrollo de software."
      },
      {
        id: 47,
        question: "El nuevo CIO de una empresa de logística elabora un documento que establece: la visión tecnológica a 3 años, las iniciativas de TI priorizadas según su contribución a los objetivos de negocio (reducir costos operativos 20%, expandirse a 3 países), los proyectos de transformación digital, el presupuesto requerido y los indicadores de éxito. ¿Cómo se denomina este documento?",
        options: {
          a: "Plan de continuidad de negocios (BCP), porque documenta las iniciativas críticas de TI que deben mantenerse operativas ante cualquier contingencia",
          b: "Plan estratégico de TI (PETI), porque alinea las iniciativas y recursos tecnológicos con los objetivos estratégicos del negocio a mediano y largo plazo",
          c: "Plan de gestión del proyecto, porque define el alcance, cronograma, presupuesto y entregables de los proyectos de TI planificados",
          d: "Arquitectura empresarial, porque describe la estructura tecnológica actual y futura alineada con los procesos y estrategia de la organización"
        },
        correct: "b",
        explanation: "El Plan Estratégico de TI (PETI) define cómo TI apoya la estrategia organizacional a mediano/largo plazo: visión tecnológica, iniciativas priorizadas por valor de negocio, inversiones requeridas e indicadores de éxito. El BCP documenta la respuesta ante contingencias, no la estrategia de negocio. El plan de gestión es por proyecto específico. La arquitectura empresarial describe modelos estructurales del estado actual y futuro, siendo un insumo del PETI pero no el plan en sí."
      },
      {
        id: 48,
        question: "Una empresa de telecomunicaciones planea expandirse a Brasil. Identifica: posibles cambios en regulaciones de telecomunicaciones en ese país, el crecimiento del PIB y poder adquisitivo del mercado objetivo, las tasas de adopción de smartphones y preferencias culturales de los usuarios, y el nivel de infraestructura de red 4G/5G disponible. ¿Qué herramienta de análisis estratégico están aplicando?",
        options: {
          a: "Análisis FODA, porque analiza las fortalezas y debilidades internas de la empresa junto con las oportunidades y amenazas del mercado brasileño",
          b: "Análisis PEST, porque evalúa sistemáticamente los factores del entorno externo: Políticos, Económicos, Sociales y Tecnológicos que afectarán la expansión",
          c: "Las 5 fuerzas de Porter, porque analiza la intensidad competitiva del mercado brasileño de telecomunicaciones y el poder de los proveedores y clientes",
          d: "Benchmarking competitivo, porque compara la posición de la empresa con los operadores de telecomunicaciones líderes en Brasil"
        },
        correct: "b",
        explanation: "El análisis PEST (también PESTEL si incluye Environmental y Legal) evalúa el macroentorno externo en cuatro dimensiones: Político (regulaciones), Económico (PIB, poder adquisitivo), Social (adopción tecnológica, cultura) y Tecnológico (infraestructura de red). El FODA también incorpora el entorno pero añade análisis interno. Las 5 fuerzas analizan el microentorno competitivo. El benchmarking compara con competidores específicos pero no analiza el macroentorno sistemáticamente."
      },
      {
        id: 49,
        question: "Una empresa evalúa adquirir servidores propios vs. migrar a la nube. Para los servidores propios calcula: hardware $500K, instalación $50K, licencias de SO $80K, mantenimiento anual $40K por 5 años, electricidad y enfriamiento $30K anual, y disposición final $20K. Para la nube solo considera la cuota mensual del proveedor. ¿Qué métrica financiera está utilizando para evaluar correctamente el costo de los servidores propios?",
        options: {
          a: "ROI (Return on Investment), porque compara el beneficio obtenido de los servidores propios contra la inversión inicial de $500K en hardware",
          b: "TCO (Total Cost of Ownership), porque suma todos los costos directos e indirectos del activo durante su vida útil: adquisición, operación, mantenimiento y disposición",
          c: "VPN (Valor Presente Neto), porque descuenta al presente todos los flujos de costos futuros para comparar las dos alternativas en términos equivalentes",
          d: "CAPEX vs OPEX, porque compara los gastos de capital de la adquisición con los gastos operativos del mantenimiento anual de los servidores"
        },
        correct: "b",
        explanation: "El TCO (Total Cost of Ownership) incluye TODOS los costos del ciclo de vida de un activo: precio de adquisición, implementación, licencias, mantenimiento, costos operativos (electricidad) y disposición final. Es la métrica correcta para comparar alternativas como servidores propios vs. nube. El ROI mide rentabilidad de inversiones. El VPN descuenta flujos pero es una técnica de evaluación, no la métrica de costo completo. CAPEX/OPEX es una clasificación contable, no una métrica de costo total."
      },
      {
        id: 50,
        question: "Un estudiante de informática elabora una lista de los principales tipos de sistemas de información. Incluye: TPS, MIS, DSS, EIS y GIS. Su profesor señala que uno de estos no corresponde a la clasificación estándar de sistemas de información organizacionales según la Pirámide de Anthony. ¿Cuál es el tipo que no pertenece a esa clasificación estándar?",
        options: {
          a: "TPS (Transaction Processing System), porque procesa transacciones operativas del nivel más bajo de la pirámide organizacional",
          b: "MIS (Management Information System), porque genera reportes estandarizados para la gerencia media de la organización",
          c: "GIS (Geographic Information System), porque aunque es un sistema de información, no se clasifica en la jerarquía organizacional TPS-MIS-DSS-EIS de Anthony",
          d: "EIS (Executive Information System), porque proporciona información resumida y estratégica al nivel más alto de la pirámide"
        },
        correct: "c",
        explanation: "Los tipos estándar de SI en la Pirámide de Anthony son: TPS (nivel operativo), MIS (nivel táctico/gerencial), DSS (decisiones semiestructuradas) y EIS (nivel estratégico/ejecutivo). El GIS (Sistema de Información Geográfica) es un tipo especializado de SI que maneja datos espaciales/geográficos pero no se clasifica en la jerarquía organizacional TPS-MIS-DSS-EIS. Puede usarse en cualquier nivel, pero no es un tipo organizacional estándar de esa clasificación."
      },
      {
        id: 51,
        question: "Un banco tradicional lanza una app móvil para que sus clientes realicen trámites sin ir a sucursal, pero los procesos internos siguen siendo los mismos (mismo papeleo, mismos tiempos de aprobación) solo que ahora se fotografían los documentos en vez de llevarlos físicamente. Un consultor señala que esto NO es transformación digital. ¿Por qué tiene razón el consultor?",
        options: {
          a: "Porque la transformación digital requiere obligatoriamente eliminar todas las sucursales físicas y operar exclusivamente en canales digitales",
          b: "Porque la transformación digital implica repensar fundamentalmente los modelos de negocio y procesos usando tecnología, no solo digitalizar los procesos existentes sin cambiar su lógica",
          c: "Porque la aplicación móvil es solo una digitalización de canales, pero la transformación digital requiere implementar inteligencia artificial y machine learning",
          d: "Porque la transformación digital es un proceso que toma décadas y no puede considerarse iniciado con la simple implementación de una aplicación móvil"
        },
        correct: "b",
        explanation: "La transformación digital va más allá de digitalizar procesos existentes: implica repensar fundamentalmente cómo opera el negocio y entrega valor usando tecnología digital. Fotografiar documentos en lugar de llevarlos físicamente es digitalización de un proceso, no transformación. La verdadera transformación cambiaría el proceso mismo: aprobación automatizada basada en datos, nuevos modelos de servicio, experiencia del cliente rediseñada. No requiere IA obligatoriamente ni eliminar sucursales."
      },
      {
        id: 52,
        question: "Una empresa de seguros tiene múltiples sistemas de información desconectados, procesos documentados en forma inconsistente y proyectos de TI que frecuentemente no apoyan la estrategia del negocio. El CIO propone crear un conjunto de modelos que describan el estado actual (as-is) y el estado futuro deseado (to-be) de los procesos, sistemas, datos y tecnología, para guiar las decisiones de inversión en TI. ¿Qué disciplina está aplicando?",
        options: {
          a: "Gobierno de TI, porque establece el marco de liderazgo y rendición de cuentas para que TI apoye los objetivos estratégicos",
          b: "Arquitectura empresarial, porque describe la estructura completa de la organización (negocio, datos, aplicaciones y tecnología) para alinear TI con el negocio",
          c: "Gestión del portafolio de TI, porque prioriza y gestiona el conjunto de proyectos e inversiones de TI según su valor estratégico",
          d: "BPM (Business Process Management), porque modela, analiza y optimiza los procesos de negocio de la aseguradora de forma continua"
        },
        correct: "b",
        explanation: "La arquitectura empresarial (EA) crea modelos estructurados del estado actual y futuro de la organización en cuatro dominios: negocio (procesos, organi-zación), datos (información), aplicaciones (sistemas) y tecnología (infraestructura). Frameworks como TOGAF o Zachman guían su desarrollo. El gobierno de TI establece estructuras de decisión pero no los modelos arquitectónicos. La gestión del portafolio prioriza proyectos. El BPM gestiona procesos específicos."
      },
      {
        id: 53,
        question: "Un arquitecto empresarial debe elegir un framework para documentar la arquitectura de una agencia gubernamental de seguridad nacional que requiere vistas específicas: vistas operacionales (OV), vistas de sistemas (SV) y vistas técnicas (TV), con capacidad de interoperabilidad entre sistemas militares y civiles. ¿Cuál es el framework más apropiado para este contexto?",
        options: {
          a: "TOGAF (The Open Group Architecture Framework), porque es el framework de arquitectura empresarial más utilizado en el mundo para organizaciones de cualquier sector",
          b: "Marco de Zachman, porque organiza la arquitectura empresarial en una matriz de perspectivas y aspectos aplicable a cualquier tipo de organización compleja",
          c: "DoDAF (Department of Defense Architecture Framework), porque fue desarrollado específicamente para sistemas del sector defensa con vistas operacionales, de sistemas y técnicas estandarizadas",
          d: "FEAF (Federal Enterprise Architecture Framework), porque es el framework diseñado para todas las agencias del gobierno federal de Estados Unidos"
        },
        correct: "c",
        explanation: "DoDAF fue desarrollado por el Departamento de Defensa de EE.UU. específicamente para sistemas del sector defensa y seguridad nacional. Define vistas estandarizadas: All Views (AV), Operational Views (OV), Systems Views (SV) y Technical Views (TV) para asegurar interoperabilidad entre sistemas militares. TOGAF es para sector privado/general. Zachman es una matriz conceptual universal. FEAF es para el gobierno civil federal, no defensa."
      },
      {
        id: 54,
        question: "Una cadena de tiendas quiere responder preguntas como: ¿Cuáles productos tienen mayor margen por región?, ¿Qué perfil de cliente compra más en promociones?, ¿Cómo evolucionaron las ventas en los últimos 3 años por categoría? Para ello implementa dashboards interactivos, reportes automáticos y análisis de tendencias con datos históricos integrados de todos sus sistemas. ¿Qué disciplina y conjunto de herramientas describe esta implementación?",
        options: {
          a: "Big Data Analytics, porque el volumen de datos de ventas de múltiples tiendas durante 3 años supera la capacidad de sistemas de bases de datos convencionales",
          b: "Business Intelligence (BI), porque integra estrategias, procesos y herramientas para analizar datos históricos del negocio y apoyar decisiones gerenciales y estratégicas",
          c: "CRM Analytics, porque el análisis de perfiles de clientes y comportamiento de compra es la función principal de los sistemas de gestión de relaciones con clientes",
          d: "Data Science, porque requiere modelos estadísticos y algoritmos de machine learning para identificar patrones en los datos de ventas históricas"
        },
        correct: "b",
        explanation: "BI abarca el conjunto de estrategias, procesos y herramientas (ETL, data warehouse, OLAP, dashboards, reportes) para transformar datos operativos en información útil para la toma de decisiones. Las preguntas planteadas son típicas de BI: análisis histórico, segmentación, tendencias. Big Data se aplica cuando el volumen/velocidad/variedad supera capacidades convencionales, lo cual no está indicado aquí. CRM Analytics es un subconjunto. Data Science va más allá del BI tradicional con modelos predictivos."
      },
      {
        id: 55,
        question: "El área de BI de una empresa necesita integrar datos de su ERP, CRM, sistema de e-commerce y sucursales para generar análisis históricos. Los datos tienen diferentes formatos, están en distintos sistemas y los analistas necesitan consultarlos con herramientas OLAP sin afectar el desempeño de los sistemas transaccionales. ¿Qué componente de infraestructura de datos debe implementar?",
        options: {
          a: "Base de datos relacional centralizada, porque permite integrar los datos de todos los sistemas en un modelo normalizado para consultas de negocio",
          b: "Data warehouse, porque es un repositorio centralizado que integra datos de múltiples fuentes operacionales, los transforma a un modelo analítico y los optimiza para consultas OLAP sin impactar los sistemas origen",
          c: "Data lake, porque permite almacenar datos crudos de todas las fuentes en su formato original para análisis flexible por parte de científicos de datos",
          d: "Base de datos NoSQL, porque maneja mejor la variedad de formatos de datos provenientes del ERP, CRM y sistemas de e-commerce"
        },
        correct: "b",
        explanation: "Un data warehouse integra datos de múltiples fuentes operacionales mediante procesos ETL (Extract, Transform, Load), los almacena en un modelo dimensional (estrellas/copos de nieve) optimizado para consultas analíticas OLAP, sin impactar el desempeño de los sistemas transaccionales origen. Una BD relacional normalizada no está optimizada para análisis. Un data lake almacena datos crudos sin estructurar para data science. Una BD NoSQL resuelve escalabilidad, no integración analítica estructurada."
      },
      {
        id: 56,
        question: "Una empresa farmacéutica con operaciones en 8 países decide que su área de TI interna se enfocará en sistemas estratégicos (ERP, gestión de I+D) y transferirá la operación de su mesa de ayuda, mantenimiento de infraestructura y desarrollo de aplicaciones no críticas a proveedores especializados. ¿Cuál es la principal ventaja estratégica de esta decisión y cómo se denomina este modelo?",
        options: {
          a: "Insourcing, porque al transferir funciones a proveedores especializados la empresa refuerza sus capacidades internas de TI en las áreas clave del negocio",
          b: "Outsourcing de TI, porque permite a la empresa enfocarse en competencias centrales mientras proveedores especializados gestionan funciones de TI no estratégicas con mayor eficiencia",
          c: "Offshoring, porque la empresa transfiere sus operaciones de TI a proveedores ubicados en otros países donde los costos de mano de obra son menores",
          d: "Co-sourcing, porque la empresa mantiene el control estratégico de TI mientras comparte la responsabilidad operativa con proveedores externos seleccionados"
        },
        correct: "b",
        explanation: "El outsourcing de TI consiste en contratar proveedores externos para gestionar funciones o servicios de TI, permitiendo que la organización se enfoque en sus competencias clave. El insourcing es lo contrario: traer funciones de vuelta al interior. El offshoring implica transferir funciones a otro país específicamente por costos, que puede ser una modalidad de outsourcing pero no es la definición general. El co-sourcing es un modelo híbrido de responsabilidad compartida."
      },
      {
        id: 57,
        question: "El director de TI de una empresa de logística establece las siguientes métricas para el área: disponibilidad del sistema ERP ≥99.5%, tiempo promedio de resolución de incidentes críticos ≤4 horas, satisfacción de usuarios internos ≥85%, y porcentaje de proyectos entregados a tiempo ≥80%. ¿Cómo se denominan estas métricas y cuál es su propósito principal?",
        options: {
          a: "SLA (Service Level Agreements), porque formalizan los compromisos de nivel de servicio entre el área de TI y los usuarios internos de la organización",
          b: "KPI (Key Performance Indicators), porque son métricas cuantificables que miden el rendimiento de los procesos clave de TI en relación con los objetivos estratégicos",
          c: "OKR (Objectives and Key Results), porque definen los objetivos cualitativos del área de TI junto con los resultados clave medibles para alcanzarlos",
          d: "Métricas de capacidad, porque monitorean la utilización de recursos de infraestructura (servidores, red, almacenamiento) del área de TI"
        },
        correct: "b",
        explanation: "Los KPI (Key Performance Indicators) son métricas cuantificables que miden el progreso hacia objetivos estratégicos. Las métricas descritas (disponibilidad, tiempo de resolución, satisfacción, puntualidad) son KPIs del área de TI. Un SLA es el acuerdo formal con el cliente/usuario que puede incluir KPIs como indicadores pero es el documento contractual. Los OKR son un marco de gestión con objetivos cualitativos + resultados medibles. Las métricas de capacidad son un subconjunto técnico."
      },
      {
        id: 58,
        question: "Una empresa de manufactura quiere certificarse en ISO 27001 (seguridad de información). El consultor primero documenta los controles de seguridad que actualmente tiene la empresa y los compara contra los 93 controles requeridos por la norma. Identifica que 34 controles no existen, 28 existen parcialmente y 31 están completamente implementados. Con esta información elabora el plan de trabajo para la certificación. ¿Qué técnica aplicó el consultor en esta primera fase?",
        options: {
          a: "Benchmarking, porque compara los controles de seguridad de la empresa contra el estándar de mejores prácticas de la industria (ISO 27001)",
          b: "Análisis de brechas (gap analysis), porque identifica la diferencia entre el estado actual de controles de seguridad y el estado deseado (cumplimiento ISO 27001) para planificar las acciones correctivas",
          c: "Auditoría de seguridad, porque evalúa el cumplimiento formal de los controles de seguridad implementados en la organización",
          d: "Análisis de riesgos, porque la falta de controles de seguridad representa un riesgo que debe ser identificado y valorado antes de la certificación"
        },
        correct: "b",
        explanation: "El gap analysis (análisis de brechas) compara el estado actual con el estado deseado para identificar las diferencias y las acciones para cerrarlas. En este caso: estado actual (controles existentes) vs estado deseado (cumplimiento ISO 27001) = brechas identificadas (34 controles faltantes, 28 parciales). El benchmarking compara con estándares externos pero no necesariamente para planificar acciones correctivas. La auditoría evalúa cumplimiento formal. El análisis de riesgos evalúa probabilidad e impacto de amenazas."
      },
      {
        id: 59,
        question: "Una organización decide adoptar un framework estándar de arquitectura empresarial que incluya: una metodología de desarrollo iterativa (ADM - Architecture Development Method) con fases bien definidas, un repositorio de contenidos arquitectónicos, y un modelo de madurez de capacidades arquitectónicas. ¿Cuál de los siguientes frameworks satisface estas características?",
        options: {
          a: "Marco de Zachman, porque proporciona una matriz de clasificación de artefactos arquitectónicos por perspectivas y aspectos para cualquier tipo de organización",
          b: "TOGAF (The Open Group Architecture Framework), porque incluye el ADM como metodología iterativa de desarrollo, el Architecture Content Framework como repositorio y el Architecture Capability Framework",
          c: "DoDAF, porque define vistas arquitectónicas estandarizadas para sistemas de información complejos con interoperabilidad entre múltiples dominios",
          d: "FEAF (Federal Enterprise Architecture Framework), porque proporciona un enfoque estandarizado para que las agencias gubernamentales desarrollen su arquitectura empresarial"
        },
        correct: "b",
        explanation: "TOGAF de The Open Group incluye: ADM (Architecture Development Method), que es su metodología iterativa con fases (Preliminar, A-H); el Architecture Content Framework (metamodelo y repositorio); y el Architecture Capability Framework (madurez, gobernanza). Zachman es una matriz conceptual de clasificación pero sin metodología de desarrollo. DoDAF es para defensa. FEAF es para el gobierno federal de EE.UU. Ambos TOGAF y FEAF son influencias mutuas pero TOGAF es el framework privado más adoptado."
      },
      {
        id: 60,
        question: "Una empresa evalúa tres soluciones de nube: A) Les proporcionan servidores virtuales, almacenamiento y redes, ellos instalan y gestionan todo el software. B) Les ofrecen un entorno de ejecución donde solo despliegan su código y la plataforma gestiona el runtime, middleware y SO. C) Acceden directamente a un sistema de gestión de proyectos a través del navegador sin instalar nada. ¿Cuál es la clasificación correcta de las tres soluciones?",
        options: {
          a: "A=PaaS, B=IaaS, C=SaaS — porque A proporciona plataforma gestionada, B ofrece infraestructura básica y C es software listo para usar",
          b: "A=IaaS, B=PaaS, C=SaaS — porque A ofrece infraestructura virtualizada con control total del software, B proporciona plataforma de ejecución gestionada y C es software listo para usar",
          c: "A=IaaS, B=SaaS, C=PaaS — porque A tiene infraestructura, B ofrece el entorno de desarrollo y C es la aplicación final para usuarios",
          d: "A=SaaS, B=PaaS, C=IaaS — porque A requiere más gestión por parte del cliente, B es el nivel intermedio y C es la solución más simple de usar"
        },
        correct: "b",
        explanation: "IaaS (A): solo infraestructura virtualizada, el cliente gestiona SO, middleware y aplicaciones. PaaS (B): plataforma gestionada donde el cliente solo despliega su código. SaaS (C): aplicación completa lista para usar sin gestión técnica. La responsabilidad del cliente aumenta de SaaS (mínima) a IaaS (máxima). La opción A invierte IaaS y PaaS incorrectamente."
      },
      {
        id: 61,
        question: "Una plataforma de streaming tiene 500,000 usuarios concurrentes los domingos por la noche y solo 50,000 a las 3 AM entre semana. El arquitecto de sistemas debe elegir entre: A) aprovisionar servidores permanentes para el pico máximo, o B) implementar una arquitectura que ajuste automáticamente los recursos según la demanda real. La solución B aprovecha una propiedad fundamental de los sistemas de nube. ¿Cuál es esta propiedad?",
        options: {
          a: "Alta disponibilidad, porque garantiza que el sistema funcione sin interrupciones durante los periodos de alta demanda los domingos por la noche",
          b: "Escalabilidad, porque es la capacidad del sistema para aumentar o disminuir sus recursos y capacidad de cómputo en respuesta a la variación en la carga de trabajo",
          c: "Elasticidad, porque es la capacidad del sistema para escalar automáticamente hacia arriba y hacia abajo en respuesta a la demanda dinámica de forma automatizada",
          d: "Tolerancia a fallos, porque el sistema puede continuar operando correctamente aunque algunos nodos de servidores fallen durante los picos de demanda"
        },
        correct: "c",
        explanation: "Aunque escalabilidad y elasticidad están relacionadas, la elasticidad es la propiedad específica que describe la capacidad de escalar AUTOMÁTICAMENTE en ambas direcciones (aumentar Y disminuir) en respuesta a la demanda dinámica — que es exactamente lo que describe la solución B. La escalabilidad es la capacidad general de crecer en capacidad. La alta disponibilidad garantiza continuidad del servicio. La tolerancia a fallos maneja errores de componentes. La elasticidad es una característica esencial del cloud computing (NIST)."
      },
      {
        id: 62,
        question: "El departamento de nómina de una empresa gubernamental opera sobre un sistema COBOL desarrollado en los años 80 que procesa correctamente la nómina de 15,000 empleados mensualmente. El personal que lo conoce se está jubilando, no puede integrarse con sistemas modernos sin middleware costoso, y el proveedor original ya no existe. Sin embargo, reemplazarlo implicaría un riesgo operativo enorme. ¿Cómo se denomina este tipo de sistema?",
        options: {
          a: "Sistema obsoleto, porque utiliza tecnología COBOL que fue declarada técnicamente obsoleta hace décadas por la industria de software",
          b: "Sistema heredado (legacy), porque es un sistema antiguo que sigue en uso por cumplir funciones críticas, pero es costoso de mantener, difícil de integrar y presenta riesgos por dependencia tecnológica",
          c: "Sistema crítico de misión, porque la nómina de 15,000 empleados es una función esencial que no puede interrumpirse bajo ninguna circunstancia",
          d: "Sistema monolítico, porque su arquitectura integra todas las funcionalidades de nómina en una única aplicación sin separación de componentes"
        },
        correct: "b",
        explanation: "Un sistema legacy (heredado) es aquel que, aunque tecnológicamente antiguo, sigue en uso por su valor funcional crítico. Sus características típicas: tecnología obsoleta, difícil mantenimiento (expertos escasos), difícil integración, sin soporte del proveedor, y riesgo de reemplazo. No todos los sistemas legacy son 'obsoletos' en sentido funcional — pueden ser técnicamente obsoletos pero funcionalmente indispensables. 'Sistema crítico' y 'monolítico' describen características que puede tener, pero no es la denominación correcta de este concepto."
      },
      {
        id: 63,
        question: "Un banco mantiene su core bancario y datos de clientes en servidores propios por requisitos regulatorios y de seguridad, pero utiliza servicios de un proveedor externo para análisis de datos masivos, desarrollo de nuevas aplicaciones y capacidad adicional durante cierres de mes. Ambos entornos están conectados y los datos pueden moverse entre ellos según las necesidades. ¿Qué modelo de despliegue en la nube describe esta arquitectura?",
        options: {
          a: "Nube privada, porque el banco mantiene control sobre su infraestructura crítica y los datos sensibles de clientes en sus propios servidores",
          b: "Nube comunitaria, porque múltiples instituciones financieras comparten la infraestructura de nube para cumplir requisitos regulatorios comunes del sector",
          c: "Nube híbrida, porque combina una nube privada (core bancario propio) con servicios de nube pública (análisis y desarrollo), con orquestación entre ambos entornos",
          d: "Multicloud, porque el banco utiliza servicios de diferentes proveedores de nube pública para distintas funciones de negocio y tecnología"
        },
        correct: "c",
        explanation: "La nube híbrida combina infraestructura de nube privada (datos sensibles y core bancario en servidores propios) con recursos de nube pública (cargas variables, análisis, desarrollo), con integración y orquestación entre ambos. La nube privada usa solo recursos propios. La comunitaria es compartida por organizaciones del mismo sector. Multicloud usa múltiples nubes públicas sin necesariamente tener nube privada propia — aunque la distinción puede superponerse, la descripción del escenario corresponde más precisamente a nube híbrida."
      },
      {
        id: 64,
        question: "Una empresa agroindustrial instala sensores de temperatura, humedad y pH en sus campos de cultivo. Los datos se transmiten automáticamente cada 15 minutos a un sistema central que activa el riego cuando la humedad baja del umbral óptimo y alerta al agrónomo si el pH se desvía. Adicionalmente, los tractores reportan su ubicación y consumo de combustible en tiempo real. ¿Qué tecnología está implementando esta empresa?",
        options: {
          a: "Big Data, porque los sensores generan grandes volúmenes de datos de temperatura, humedad y GPS que requieren procesamiento masivo",
          b: "IoT (Internet of Things), porque conecta dispositivos físicos (sensores, tractores) a internet para recopilar datos en tiempo real y automatizar acciones basadas en ellos",
          c: "Automatización robótica de procesos (RPA), porque los procesos de activación de riego y alertas se ejecutan automáticamente sin intervención humana",
          d: "Edge computing, porque el procesamiento de datos de los sensores ocurre localmente en el campo antes de enviarse al sistema central"
        },
        correct: "b",
        explanation: "IoT (Internet of Things) es la interconexión de dispositivos físicos (sensores, maquinaria, vehículos) a internet para recopilar y transmitir datos en tiempo real. La activación automática del riego y el monitoreo de tractores son aplicaciones típicas de IoT en agricultura de precisión. Big Data describe el volumen/velocidad de datos, no la tecnología de conexión. RPA automatiza procesos de software, no dispositivos físicos. Edge computing puede coexistir con IoT pero no es lo que describe principalmente el escenario."
      },
      {
        id: 65,
        question: "El director general de una empresa de retail define los objetivos estratégicos: aumentar rentabilidad 15%, mejorar satisfacción de clientes a 4.5/5, reducir tiempo de procesamiento de pedidos 30%, y capacitar al 90% del personal en herramientas digitales. Necesita un sistema de medición que conecte estos objetivos con indicadores específicos en cuatro dimensiones organizacionales. ¿Qué herramienta de gestión estratégica debe implementar?",
        options: {
          a: "KPIs estratégicos, porque son indicadores clave que miden el progreso de la empresa hacia cada uno de los cuatro objetivos definidos por el director",
          b: "Balanced Scorecard (BSC), porque organiza los objetivos e indicadores estratégicos en cuatro perspectivas (financiera, clientes, procesos internos, aprendizaje y crecimiento) creando un mapa estratégico integrado",
          c: "OKR (Objectives and Key Results), porque define objetivos aspiracionales con resultados clave medibles para cada área de la empresa de forma trimestral",
          d: "Dashboard ejecutivo, porque presenta visualmente todos los indicadores de desempeño en tiempo real para el seguimiento del director general"
        },
        correct: "b",
        explanation: "El Balanced Scorecard (Kaplan & Norton) organiza la estrategia en cuatro perspectivas: Financiera (rentabilidad 15%), Clientes (satisfacción 4.5/5), Procesos Internos (tiempo de pedidos), Aprendizaje y Crecimiento (capacitación 90%). Crea un mapa causal entre las perspectivas. Los KPIs son indicadores individuales pero no el sistema de gestión estructurado en perspectivas. Los OKR son un marco de gestión por objetivos diferente. El dashboard es la herramienta de visualización, no el marco estratégico."
      },
      {
        id: 66,
        question: "Dos empresas de desarrollo de software tienen características diferentes: La empresa A tiene estimaciones de proyectos consistentes, procesos de gestión de requerimientos y configuración documentados y seguidos por todos los equipos. La empresa B tiene procesos definidos y estandarizados a nivel organizacional, con métricas de calidad recopiladas sistemáticamente. Según el CMMI, ¿en qué niveles de madurez se encuentran las empresas A y B respectivamente?",
        options: {
          a: "A=Nivel 1 (Inicial) y B=Nivel 2 (Gestionado), porque A tiene procesos básicos y B empieza a gestionar proyectos de forma repetible",
          b: "A=Nivel 2 (Gestionado) y B=Nivel 3 (Definido), porque A tiene procesos gestionados a nivel de proyecto y B tiene procesos estandarizados a nivel organizacional con métricas",
          c: "A=Nivel 3 (Definido) y B=Nivel 4 (Cuantitativamente Gestionado), porque A tiene procesos documentados y B usa métricas cuantitativas para gestionar los procesos",
          d: "A=Nivel 2 (Gestionado) y B=Nivel 4 (Cuantitativamente Gestionado), porque A gestiona proyectos individualmente y B usa datos estadísticos para controlar procesos"
        },
        correct: "c",
        explanation: "CMMI Nivel 3 (Definido): procesos estandarizados y documentados a nivel organizacional, aplicados consistentemente en todos los proyectos. CMMI Nivel 4 (Cuantitativamente Gestionado): uso de métricas cuantitativas y estadísticas para gestionar y controlar los procesos. La empresa A (procesos documentados y seguidos) = Nivel 3. La empresa B (estandarización organizacional + métricas sistemáticas) = Nivel 4. Nivel 2 gestiona proyectos individualmente sin estandarización organizacional."
      },
      {
        id: 67,
        question: "Un gerente de proyectos necesita estimar el costo de un sistema de información antes de iniciar el desarrollo. Los requerimientos están definidos pero el equipo aún no ha comenzado a programar, por lo que no puede contar líneas de código. El sistema tendrá: 8 tipos de entradas de datos, 12 tipos de reportes de salida, 5 tipos de consultas interactivas, 6 archivos lógicos internos y 3 interfaces con sistemas externos. ¿Qué técnica de estimación debe utilizar?",
        options: {
          a: "Estimación por analogía, porque compara el proyecto actual con proyectos similares desarrollados anteriormente para estimar esfuerzo y costo",
          b: "Puntos de función, porque mide el tamaño funcional del software basándose en las funciones entregadas al usuario (entradas, salidas, consultas, archivos) sin necesidad de código escrito",
          c: "Puntos de historia (story points), porque es la técnica estándar de estimación en metodologías ágiles para cuantificar el esfuerzo relativo de cada función",
          d: "Líneas de código (LOC), porque aunque el código no está escrito, puede estimarse basándose en la complejidad de cada función definida en los requerimientos"
        },
        correct: "b",
        explanation: "Los puntos de función (Function Point Analysis, Albrecht 1979) miden el tamaño funcional del software desde la perspectiva del usuario, contando: entradas externas, salidas externas, consultas externas, archivos lógicos internos y archivos de interfaz externos — exactamente los componentes descritos. Es independiente del lenguaje de programación y puede usarse antes de codificar. La estimación por analogía requiere proyectos previos similares. Los story points son relativos y para equipos ágiles. LOC requiere conocer el código."
      },
      {
        id: 68,
        question: "Un hospital implementa un nuevo sistema de historia clínica electrónica (HCE). Para que sea útil, debe poder compartir automáticamente datos de pacientes con el laboratorio (sistema LIS), el sistema de imagenología (PACS), la farmacia (sistema de dispensación) y el sistema de facturación, aunque todos estos sistemas son de diferentes proveedores y usan formatos distintos. ¿Qué propiedad de sistemas es fundamental garantizar en este escenario?",
        options: {
          a: "Escalabilidad, porque el sistema HCE debe poder crecer para atender a un mayor número de pacientes conforme el hospital se expanda",
          b: "Interoperabilidad, porque es la capacidad de los diferentes sistemas (HCE, LIS, PACS, farmacia, facturación) de distintos proveedores para intercambiar y utilizar datos entre sí de forma efectiva",
          c: "Integración de sistemas, porque requiere consolidar todos los sistemas del hospital en una única plataforma unificada bajo un solo proveedor",
          d: "Portabilidad, porque los datos de los pacientes deben poder transferirse fácilmente entre diferentes sistemas cuando el paciente cambia de hospital"
        },
        correct: "b",
        explanation: "La interoperabilidad es la capacidad de sistemas diferentes (de distintos proveedores, con distintos formatos) para intercambiar información y utilizarla efectivamente. En salud, estándares como HL7, FHIR y DICOM facilitan la interoperabilidad entre HCE, LIS, PACS, etc. La escalabilidad se refiere a manejar mayor carga. La integración puede lograrse con middleware sin ser interoperabilidad nativa. La portabilidad se refiere a mover el sistema, no a la comunicación entre sistemas distintos."
      },
      {
        id: 69,
        question: "Una red social genera 500 millones de publicaciones diarias (imágenes, videos, texto, ubicaciones), los datos llegan en tiempo real, provienen de apps, APIs y dispositivos IoT, y antes de usarlos para publicidad hay que verificar que no sean bots o datos falsos. Un analista afirma que esto califica como Big Data. ¿Cuáles de las '5 V's' de Big Data están presentes en este escenario?",
        options: {
          a: "Solo Volumen y Velocidad, porque la cantidad de datos (500M/día) y la velocidad de generación en tiempo real son los únicos criterios que distinguen Big Data de datos convencionales",
          b: "Volumen, Velocidad, Variedad y Veracidad, pero no Valor — porque el Valor solo se genera cuando los datos se utilizan para tomar decisiones de negocio rentables",
          c: "Las 5 V's: Volumen (500M publicaciones), Velocidad (tiempo real), Variedad (imágenes, video, texto, GPS), Veracidad (verificación de bots/datos falsos) y Valor (monetización mediante publicidad)",
          d: "Solo Volumen, Variedad y Veracidad, porque la Velocidad y el Valor no son características inherentes de los datos sino del procesamiento y uso que se hace de ellos"
        },
        correct: "c",
        explanation: "El escenario ilustra las 5 V's del Big Data: Volumen (500M publicaciones/día), Velocidad (generación y procesamiento en tiempo real), Variedad (formatos múltiples: texto, imagen, video, GPS), Veracidad (necesidad de filtrar bots y datos falsos para garantizar calidad), y Valor (monetización mediante publicidad dirigida). Las 5 V's deben estar presentes para calificar como Big Data. Las opciones parciales son incorrectas porque todas las V's están evidentemente presentes en el escenario."
      },
      {
        id: 70,
        question: "Una aseguradora implementa tres soluciones tecnológicas: A) Un sistema que analiza automáticamente miles de pólizas y detecta patrones de fraude con 94% de precisión. B) Un asistente que responde preguntas frecuentes de clientes y escala casos complejos a agentes humanos. C) Un modelo que predice qué clientes tienen mayor probabilidad de cancelar su póliza en los próximos 90 días. ¿Cuál de estas afirmaciones sobre las tres soluciones es correcta?",
        options: {
          a: "Solo B es inteligencia artificial, porque los chatbots son la única aplicación de IA que las empresas usan actualmente en servicio al cliente",
          b: "Solo A y C son inteligencia artificial, porque el machine learning para detección de fraude y predicción son IA, pero un chatbot básico basado en reglas no necesariamente lo es",
          c: "Las tres soluciones son aplicaciones de inteligencia artificial, porque los tres sistemas simulan capacidades cognitivas (reconocimiento de patrones, lenguaje natural, predicción) para automatizar procesos y apoyar decisiones",
          d: "Ninguna es inteligencia artificial real, porque la IA verdadera requiere conciencia y comprensión semántica que los sistemas de software actuales no poseen"
        },
        correct: "c",
        explanation: "En el contexto empresarial, la IA engloba sistemas que simulan capacidades cognitivas: A) reconocimiento de patrones en fraudes (machine learning), B) procesamiento de lenguaje natural en chatbots y C) predicción de comportamiento (modelos predictivos). Las tres son aplicaciones de IA. La opción B tiene mérito técnico (un chatbot basado en reglas simple no es IA), pero el escenario describe un asistente con capacidad de escalar casos, sugiriendo ML. La IA empresarial no requiere conciencia."
      },
      {
        id: 71,
        question: "Un supermercado tiene 5 años de historial de transacciones con 2 millones de clientes. El equipo analítico aplica técnicas para: descubrir que el 78% de los clientes que compran pañales los viernes también compran cerveza, identificar segmentos de clientes con comportamiento similar de compra, y detectar clientes con patrones de gasto anómalos que podrían indicar fraude con tarjeta. ¿Qué proceso están aplicando?",
        options: {
          a: "Business Intelligence (BI), porque analiza datos históricos de ventas para generar reportes de comportamiento de compra y detectar tendencias",
          b: "Minería de datos (data mining), porque descubre patrones, asociaciones y anomalías ocultas en grandes conjuntos de datos históricos usando algoritmos estadísticos y de machine learning",
          c: "Análisis OLAP, porque permite explorar los datos de ventas desde múltiples dimensiones (producto, tiempo, cliente, región) para identificar tendencias",
          d: "Estadística descriptiva, porque calcula las métricas de frecuencia y co-ocurrencia de productos en las transacciones del supermercado"
        },
        correct: "b",
        explanation: "La minería de datos aplica algoritmos (asociación: pañales-cerveza; clustering: segmentación; detección de anomalías: fraude) para descubrir patrones no obvios en grandes conjuntos de datos. Es diferente al BI (que analiza datos conocidos para reportes) y al OLAP (exploración dimensional interactiva). La estadística descriptiva calcula métricas conocidas pero no 'descubre' patrones ocultos. Data mining va más allá de lo que la estadística descriptiva puede hacer."
      },
      {
        id: 72,
        question: "Una empresa farmacéutica detecta que su proceso de dispensación de medicamentos tiene una tasa de errores del 2% (dosis incorrecta, medicamento equivocado). Dado que los errores pueden poner en riesgo vidas, la dirección exige reducir la variabilidad del proceso hasta alcanzar no más de 3.4 errores por millón de dispensaciones. ¿Qué metodología de mejora de procesos está orientada específicamente a este objetivo?",
        options: {
          a: "Lean, porque elimina los desperdicios y pasos sin valor agregado del proceso de dispensación para reducir errores por simplificación",
          b: "Six Sigma, porque es una metodología basada en datos estadísticos que busca reducir la variabilidad y eliminar defectos hasta alcanzar 3.4 defectos por millón de oportunidades",
          c: "BPR (Business Process Reengineering), porque rediseña radicalmente el proceso de dispensación desde cero para eliminar las causas de error estructuralmente",
          d: "Kaizen, porque promueve la mejora continua incremental del proceso de dispensación mediante pequeñas mejoras diarias por parte del personal"
        },
        correct: "b",
        explanation: "Six Sigma es la metodología diseñada específicamente para reducir la variabilidad de procesos hasta 3.4 defectos por millón de oportunidades (nivel de calidad 6σ). Usa la metodología DMAIC (Define, Measure, Analyze, Improve, Control) y herramientas estadísticas. Lean elimina desperdicio pero no tiene el mismo objetivo estadístico de reducción de variabilidad. BPR es un rediseño radical puntual. Kaizen es mejora continua incremental pero sin el rigor estadístico de Six Sigma para reducción de defectos a niveles tan bajos."
      },
      {
        id: 73,
        question: "Una empresa mediana con 200 empleados evalúa migrar de su ERP instalado localmente a una solución ERP en la nube. El director financiero destaca: actualmente gastan $300K anuales en servidores, mantenimiento y actualizaciones. Con la nueva solución pagarían $8K mensuales y las actualizaciones serían automáticas. ¿Cuál es la diferencia fundamental entre un ERP local y un ERP en la nube?",
        options: {
          a: "El ERP en la nube tiene menos funcionalidades que un ERP local porque debe funcionar a través de un navegador web con limitaciones de interfaz",
          b: "El ERP en la nube está alojado en servidores del proveedor y se accede vía internet, eliminando la necesidad de infraestructura local y convirtiendo el gasto de capital (CAPEX) en gasto operativo (OPEX)",
          c: "La diferencia principal es que el ERP en la nube opera en tiempo real mientras que el ERP local procesa los datos en lotes durante la noche",
          d: "El ERP en la nube solo puede ser usado como SaaS, mientras que el ERP local permite mayor personalización mediante acceso directo al código fuente"
        },
        correct: "b",
        explanation: "La diferencia fundamental es el modelo de alojamiento y pago: el ERP en la nube está en servidores del proveedor (acceso por internet), incluye actualizaciones automáticas y convierte la inversión de capital (CAPEX: servidores propios) en gasto operativo (OPEX: suscripción mensual). Los ERP en la nube modernos (SAP S/4HANA Cloud, Oracle Cloud ERP) tienen funcionalidades completas. Ambos tipos pueden procesar en tiempo real. Un ERP en la nube puede ofrecerse como SaaS, PaaS o ser privado."
      },
      {
        id: 74,
        question: "Antes de elaborar el Plan de Continuidad de Negocios (BCP), una empresa de comercio electrónico necesita determinar: qué sistemas y procesos son críticos para operar, cuánto dinero pierde por cada hora que el sistema de pagos está caído, cuánto tiempo puede tolerar sin procesar pedidos, y qué dependencias existen entre sus sistemas. ¿Qué análisis debe realizar como primer paso?",
        options: {
          a: "Análisis de riesgos de TI, porque identifica las amenazas y vulnerabilidades que podrían causar la interrupción de los sistemas críticos",
          b: "BIA (Business Impact Analysis), porque es el proceso que identifica las funciones y procesos críticos del negocio y cuantifica el impacto financiero y operacional de su interrupción",
          c: "Auditoría de sistemas, porque evalúa el estado actual de los controles y la resiliencia de los sistemas de información de la empresa",
          d: "Análisis de brecha, porque compara las capacidades actuales de recuperación con los estándares de continuidad de negocio del sector"
        },
        correct: "b",
        explanation: "El BIA (Business Impact Analysis) es el primer paso del proceso de continuidad de negocio: identifica los procesos y sistemas críticos, cuantifica el impacto de su interrupción (pérdida económica/hora, impacto reputacional, consecuencias legales), y establece los parámetros RTO y RPO para cada proceso. Sin el BIA, el BCP no puede priorizar correctamente los recursos de recuperación. El análisis de riesgos identifica amenazas pero no cuantifica el impacto de negocio. La auditoría evalúa controles existentes."
      },
      {
        id: 75,
        question: "El equipo de soporte de TI aplica un parche en el servidor de base de datos y el sistema de nómina deja de funcionar. Nadie tenía documentada la dependencia entre el servidor DB y la aplicación de nómina. El director de TI ordena implementar un proceso que registre todos los componentes de infraestructura (servidores, software, redes), sus versiones, configuraciones actuales y las relaciones de dependencia entre ellos en un repositorio central (CMDB). ¿Qué proceso de ITIL está implementando?",
        options: {
          a: "Gestión de cambios, porque el parche fue un cambio no controlado que causó el fallo y debe evitarse en el futuro mediante un proceso formal de aprobación",
          b: "Gestión de la configuración, porque es el proceso que identifica, registra, controla y audita los elementos de configuración (CI's) y sus relaciones en la infraestructura de TI",
          c: "Gestión de incidentes, porque el fallo del sistema de nómina tras el parche es un incidente que debe documentarse y resolverse siguiendo el proceso establecido",
          d: "Gestión de problemas, porque la falta de documentación de dependencias es la causa raíz de los incidentes recurrentes que ocurren al aplicar cambios en la infraestructura"
        },
        correct: "b",
        explanation: "La Gestión de la Configuración (ITIL) mantiene el CMDB (Configuration Management Database) con todos los elementos de configuración (CI's): servidores, software, redes, sus atributos, versiones y relaciones de dependencia. Esto previene exactamente el tipo de fallo descrito — cambios sin conocer las dependencias. La gestión de cambios controla la aprobación de cambios (usa el CMDB como insumo). La gestión de incidentes restaura el servicio. La gestión de problemas investiga causas raíz."
      },
      {
        id: 76,
        question: "Un hospital analiza sus procesos para decidir cuáles puede externalizar y cuáles debe mantener bajo su gestión directa. Los procesos identificados son: atención médica de urgencias, diagnóstico clínico, cirugías electivas, gestión de nómina del personal, limpieza y mantenimiento de instalaciones, y atención a clientes en ventanilla. ¿Cuáles son los procesos CORE del hospital?",
        options: {
          a: "Todos los procesos son core porque todos son necesarios para que el hospital funcione correctamente y brinde servicio a los pacientes",
          b: "Atención de urgencias, diagnóstico clínico y cirugías electivas, porque son los procesos que generan valor directo al paciente y constituyen la razón de ser del hospital",
          c: "Gestión de nómina y limpieza son los procesos core, porque sin personal pagado y sin instalaciones limpias el hospital no puede operar ningún servicio médico",
          d: "Atención en ventanilla y gestión de nómina son core, porque son los procesos que tienen mayor contacto con los usuarios finales del servicio hospitalario"
        },
        correct: "b",
        explanation: "Los procesos core son aquellos que generan valor directo al cliente (paciente) y constituyen la razón de ser de la organización. Para un hospital: urgencias, diagnóstico y cirugías son procesos core. La nómina, limpieza y atención en ventanilla son procesos de soporte — necesarios para operar pero no generan el valor médico directamente. Los procesos de soporte son candidatos naturales para outsourcing; los core generalmente no se externalizan porque son la competencia esencial de la organización."
      },
      {
        id: 77,
        question: "Un equipo de desarrollo de una empresa de seguros quiere crear una aplicación web sin gestionar servidores, sistemas operativos ni actualizaciones de middleware. El proveedor les ofrece: un entorno de ejecución preconfigurado (Java/Node.js), base de datos gestionada, herramientas de despliegue automático y escalado automático. Los desarrolladores solo suben su código. ¿Qué modelo de servicio en la nube describe esta oferta?",
        options: {
          a: "IaaS (Infrastructure as a Service), porque el proveedor proporciona la infraestructura de servidores y almacenamiento sobre la que el equipo construye su entorno",
          b: "SaaS (Software as a Service), porque el equipo usa directamente la plataforma del proveedor para desplegar su aplicación sin escribir código propio",
          c: "PaaS (Platform as a Service), porque proporciona un entorno gestionado de desarrollo y ejecución donde los desarrolladores solo gestionan el código de la aplicación",
          d: "FaaS (Function as a Service), porque la aplicación se ejecuta como funciones individuales sin gestionar el servidor de aplicaciones ni el runtime"
        },
        correct: "c",
        explanation: "PaaS ofrece una plataforma gestionada: el proveedor gestiona infraestructura, SO, runtime y middleware; el cliente solo gestiona la aplicación y los datos. Ejemplos: Google App Engine, Azure App Service, Heroku. IaaS daría VMs que el equipo configuraría completamente. SaaS son aplicaciones completas listas para usar (como Gmail), no plataformas de desarrollo. FaaS ejecuta funciones sin servidor pero es un subconjunto específico distinto de PaaS completo."
      },
      {
        id: 78,
        question: "El área de TI de una empresa tiene 25 proyectos activos simultáneamente: 8 de desarrollo de nuevos sistemas, 6 de mejora de infraestructura, 5 de ciberseguridad, 4 de migración a la nube y 2 de transformación digital. El CIO debe decidir cuáles financiar con el presupuesto disponible, cuáles pausar y cuáles cancelar, maximizando el valor estratégico para la organización. ¿Qué disciplina aplica el CIO?",
        options: {
          a: "Gestión de proyectos de TI, porque el CIO debe aplicar metodologías de PM para planificar, ejecutar y controlar cada uno de los 25 proyectos activos",
          b: "Gestión del portafolio de TI, porque es el proceso de seleccionar, priorizar y gestionar la colección total de proyectos e inversiones de TI para maximizar el valor estratégico con los recursos disponibles",
          c: "Gestión de programas, porque los 25 proyectos están relacionados entre sí y deben coordinarse como un programa integral de transformación tecnológica",
          d: "Gobierno de TI, porque el CIO debe asegurar que todas las inversiones de TI estén alineadas con la estrategia y generen valor para la organización"
        },
        correct: "b",
        explanation: "La gestión del portafolio de TI administra la colección completa de inversiones, proyectos y servicios de TI: evalúa cada uno por su valor estratégico, riesgo y costo; prioriza la asignación de recursos limitados; decide qué iniciar, continuar, pausar o cancelar. Es diferente a la gestión de proyectos (administra un proyecto individual) y gestión de programas (coordina proyectos relacionados por beneficio común). El gobierno de TI establece el marco de decisión pero la disciplina específica de gestionar el conjunto de inversiones es la gestión del portafolio."
      },
      {
        id: 79,
        question: "Un auditor evalúa la implementación de COBIT 2019 en una empresa. Verifica que la empresa cumple con el principio que establece: el gobierno de TI debe considerar todos los componentes habilitadores del sistema de gobierno (procesos, estructuras organizacionales, cultura, información, servicios, personas y políticas) como un sistema integrado, no como elementos aislados. ¿Cuál de los principios de COBIT 2019 describe el auditor?",
        options: {
          a: "Principio 1: Satisfacer las necesidades de los interesados, porque el sistema de gobierno debe balancear los intereses de todas las partes involucradas en la organización",
          b: "Principio 2: Cubrir la empresa de extremo a extremo, porque el gobierno debe incluir todos los procesos de negocio y tecnológicos, no solo el departamento de TI",
          c: "Principio 3: Aplicar un marco de referencia único e integrado, porque COBIT integra múltiples estándares (ITIL, ISO, COSO) en un marco coherente",
          d: "Principio 4: Adoptar un enfoque holístico, porque el gobierno de TI debe gestionar todos los componentes habilitadores del sistema como un conjunto integrado e interrelacionado"
        },
        correct: "d",
        explanation: "El enfoque holístico (Principio 4 de COBIT 2019) establece que el gobierno efectivo de TI requiere considerar e integrar todos los habilitadores del sistema: procesos, estructuras organizacionales, cultura y comportamiento, información, servicios/infraestructura, personas/habilidades y políticas. No basta con gestionar procesos aisladamente. Los otros principios de COBIT 2019 son válidos pero describen aspectos diferentes: Principio 1 (stakeholders), Principio 2 (cobertura end-to-end) y Principio 3 (marco único)."
      },
      {
        id: 80,
        question: "Un analista de sistemas inicia el modelado de un nuevo sistema de reservaciones de hotel. Antes de detallar los procesos internos, crea un diagrama que muestra todo el sistema como una sola 'caja negra' con el nombre del sistema, y representa quién le envía información y quién recibe información de él (huésped, agencia de viajes, sistema de pagos, administración). ¿Qué tipo de diagrama está elaborando?",
        options: {
          a: "DFD Nivel 1, porque descompone el proceso principal del sistema de reservaciones en subprocesos con sus flujos de datos correspondientes",
          b: "Diagrama de casos de uso UML, porque muestra los actores externos (huésped, agencia, pagos) y sus interacciones con el sistema de reservaciones",
          c: "Diagrama de contexto (DFD Nivel 0), porque representa el sistema completo como un único proceso, sus entidades externas y los flujos de datos que lo conectan, definiendo el alcance del sistema",
          d: "Diagrama entidad-relación, porque muestra las relaciones entre los actores que interactúan con el sistema de reservaciones del hotel"
        },
        correct: "c",
        explanation: "El diagrama de contexto (DFD Nivel 0) es la vista más abstracta del DFD: muestra el sistema completo como un único proceso central (caja negra), las entidades externas que interactúan con él y los flujos de datos entre ellas. Define el límite y alcance del sistema. El DFD Nivel 1 descompone ese proceso único en subprocesos. El diagrama de casos de uso UML también muestra actores y relaciones pero con diferente notación y propósito. El ER modela datos, no flujos."
      },
      {
        id: 81,
        question: "Una empresa importadora necesita rastrear el origen y la cadena de custodia de sus productos desde el proveedor en Asia hasta el consumidor final en México, garantizando que cada transferencia de propiedad quede registrada de forma que ninguna parte pueda modificar el historial sin que todos los participantes lo detecten. ¿Qué tecnología es la más adecuada para este requerimiento?",
        options: {
          a: "Base de datos centralizada con control de versiones, porque permite registrar el historial completo de cambios con trazabilidad y auditoría de cada transacción",
          b: "Blockchain, porque es un registro distribuido e inmutable donde cada transacción se almacena en bloques encadenados criptográficamente, visibles para todos los participantes y no alterables unilateralmente",
          c: "ERP con módulo de gestión de cadena de suministro (SCM), porque integra la información de proveedores, logística y distribución en una plataforma centralizada con trazabilidad",
          d: "IoT con sensores de seguimiento, porque permite rastrear la ubicación y condiciones (temperatura, humedad) de los productos en tiempo real durante todo el trayecto"
        },
        correct: "b",
        explanation: "Blockchain es ideal para este escenario: registro distribuido entre todos los participantes de la cadena (proveedor, transportista, aduana, importador, distribuidor, tienda), inmutable (nadie puede alterar una entrada ya registrada sin consenso de la red), transparente y con trazabilidad completa. Una BD centralizada puede ser alterada por el administrador. ERP centraliza la información pero bajo el control de una sola empresa. IoT rastrea ubicación física pero no garantiza inmutabilidad del registro de custodia."
      },
      {
        id: 82,
        question: "El departamento de contabilidad de una empresa procesa manualmente 500 facturas diarias: un empleado abre cada factura en PDF, extrae datos (proveedor, monto, fecha, concepto), los ingresa al ERP, valida que coincida con la orden de compra y aprueba o rechaza el pago. El proceso toma 4 minutos por factura y tiene 3% de errores de captura. ¿Qué tecnología puede automatizar este proceso sin reemplazar el ERP existente?",
        options: {
          a: "Inteligencia artificial con NLP, porque puede leer, interpretar y extraer información semántica de documentos no estructurados como facturas en PDF",
          b: "RPA (Robotic Process Automation), porque automatiza tareas repetitivas y basadas en reglas imitando las acciones del empleado en los sistemas digitales existentes sin modificar el ERP",
          c: "BPM (Business Process Management), porque modela, automatiza y optimiza el flujo completo del proceso de cuentas por pagar desde la recepción hasta el pago",
          d: "ERP con módulo de cuentas por pagar, porque integra nativamente el procesamiento de facturas con la validación contra órdenes de compra y la aprobación de pagos"
        },
        correct: "b",
        explanation: "RPA usa bots de software que imitan las acciones del empleado (abrir PDF, extraer datos, ingresar al ERP, validar, aprobar) en los sistemas existentes sin modificarlos. Es ideal para procesos repetitivos, basados en reglas y de alto volumen. IA/NLP podría complementar el RPA para interpretar facturas no estructuradas, pero el proceso descrito sigue reglas fijas. BPM modela y gestiona el proceso pero no lo automatiza directamente. El ERP ya existe pero no automatiza la captura de facturas externas."
      },
      {
        id: 83,
        question: "Una startup fintech quiere presentar su modelo de negocio a inversionistas de forma clara y concisa, mostrando: a quién va dirigido su servicio (millennials no bancarizados), qué problema resuelve (acceso a crédito sin historial), cómo llega a sus clientes (app móvil), qué relación establece con ellos, cómo genera ingresos, qué recursos y actividades clave necesita, quiénes son sus socios estratégicos y cuál es su estructura de costos. ¿Qué herramienta se usa para estructurar esta información?",
        options: {
          a: "Plan de negocios, porque documenta detalladamente la estrategia, proyecciones financieras y plan operativo para presentar a inversionistas",
          b: "Business Model Canvas, porque es una herramienta visual de 9 bloques que describe de forma concisa cómo una organización crea, entrega y captura valor",
          c: "Análisis FODA, porque identifica las fortalezas y oportunidades del modelo de negocio de la fintech frente a los bancos tradicionales",
          d: "Mapa de propuesta de valor (Value Proposition Canvas), porque describe específicamente cómo el servicio resuelve el problema del cliente (millennials no bancarizados)"
        },
        correct: "b",
        explanation: "El Business Model Canvas (Osterwalder & Pigneur) es una herramienta de una sola página con 9 bloques: Segmentos de clientes, Propuesta de valor, Canales, Relaciones con clientes, Fuentes de ingresos, Recursos clave, Actividades clave, Socios clave y Estructura de costos. Describe completamente el modelo de negocio de forma visual. El plan de negocios es más detallado y extenso. El FODA es análisis estratégico, no descripción del modelo. El Value Proposition Canvas es un subconjunto que profundiza solo en propuesta de valor y segmentos."
      },
      {
        id: 84,
        question: "Durante la pandemia de COVID-19, una empresa de retail que dependía 100% de tiendas físicas logró lanzar su plataforma de e-commerce en 3 semanas, integrar pagos digitales en 5 días y reconfigurar su logística hacia entregas a domicilio en 10 días. Un competidor con el mismo tamaño tardó 8 meses en hacer los mismos cambios. ¿Qué capacidad organizacional diferencia fundamentalmente a la primera empresa?",
        options: {
          a: "Transformación digital, porque la empresa que actuó rápido ya tenía una estrategia de digitalización en marcha antes de la pandemia",
          b: "Agilidad empresarial, porque es la capacidad de detectar cambios en el entorno y responder rápida y efectivamente, reconfigurando procesos, tecnología y personas según se requiera",
          c: "Madurez tecnológica, porque la empresa que respondió rápido tenía mayor capacidad tecnológica instalada que le permitió implementar cambios en menor tiempo",
          d: "Resiliencia organizacional, porque la empresa que actuó rápido tenía planes de continuidad de negocio que contemplaban escenarios de disrupción como una pandemia"
        },
        correct: "b",
        explanation: "La agilidad empresarial es la capacidad organizacional de detectar cambios y oportunidades en el entorno y responder rápida y efectivamente reconfigurando estrategia, procesos, tecnología y personas. La diferencia de semanas vs meses refleja agilidad, no solo capacidad tecnológica. La transformación digital es un proceso, no una capacidad de respuesta. La madurez tecnológica facilita la agilidad pero no la garantiza. La resiliencia es recuperarse de disrupciones; la agilidad es adaptarse proactivamente a cambios."
      },
      {
        id: 85,
        question: "El CISO de una institución bancaria implementa un proceso estructurado para: listar todos los activos críticos de TI (servidores, bases de datos, aplicaciones), identificar qué amenazas podrían afectarlos (ransomware, acceso no autorizado, fallas de hardware), determinar las vulnerabilidades existentes (sistemas sin parches, contraseñas débiles), calcular la probabilidad de ocurrencia y el impacto financiero/reputacional de cada riesgo, y clasificarlos para priorizar controles. ¿Qué proceso está realizando el CISO?",
        options: {
          a: "Auditoría de seguridad de TI, porque evalúa el cumplimiento formal de los controles de seguridad implementados en la infraestructura del banco",
          b: "Evaluación de riesgos de TI, porque es el proceso sistemático de identificar, analizar y valorar las amenazas y vulnerabilidades sobre los activos de TI para priorizar controles",
          c: "Plan de respuesta a incidentes, porque documenta los procedimientos a seguir cuando se materialice cada uno de los riesgos identificados",
          d: "Análisis de impacto en el negocio (BIA), porque cuantifica el impacto financiero y operacional de la interrupción de cada sistema crítico del banco"
        },
        correct: "b",
        explanation: "La evaluación de riesgos de TI (Risk Assessment) sigue el proceso: identificación de activos → identificación de amenazas → identificación de vulnerabilidades → análisis de probabilidad e impacto → clasificación y priorización de riesgos. Es el insumo para diseñar controles. La auditoría evalúa controles ya implementados. El plan de respuesta a incidentes define qué hacer cuando el riesgo se materializa. El BIA cuantifica el impacto de interrupciones pero no analiza amenazas/vulnerabilidades."
      },
      {
        id: 86,
        question: "Una empresa usa tres herramientas tecnológicas: A) Microsoft 365 (Word, Excel, Teams) que los empleados usan a través del navegador pagando una suscripción mensual sin instalar nada. B) Amazon EC2 donde el área de TI configura sus propios servidores virtuales con Linux. C) Google App Engine donde los desarrolladores despliegan su código Python sin configurar servidores. ¿Cuál es la clasificación correcta de cada herramienta según los modelos de servicio en la nube?",
        options: {
          a: "A=PaaS, B=SaaS, C=IaaS — porque Microsoft provee una plataforma, Amazon provee software listo y Google provee infraestructura para el código",
          b: "A=SaaS, B=IaaS, C=PaaS — porque Microsoft entrega software listo para usar, Amazon entrega infraestructura configurable y Google entrega plataforma de ejecución para aplicaciones",
          c: "A=SaaS, B=PaaS, C=IaaS — porque Microsoft entrega software, Amazon entrega una plataforma de gestión de servidores y Google entrega infraestructura para código Python",
          d: "Las tres son SaaS porque las tres se acceden por internet y el usuario no gestiona hardware físico en ninguno de los tres casos"
        },
        correct: "b",
        explanation: "A) Microsoft 365 = SaaS: aplicaciones completas listas para usar (Word, Excel, Teams) sin gestionar nada técnico. B) Amazon EC2 = IaaS: el área de TI configura VMs con su propio SO y software. C) Google App Engine = PaaS: los desarrolladores solo suben código, la plataforma gestiona el runtime, el escalado y la infraestructura. La opción D es incorrecta porque el nivel de responsabilidad del cliente varía significativamente entre los tres modelos."
      },
      {
        id: 87,
        question: "El director de TI de una empresa de retail quiere implementar un sistema de análisis de comportamiento de clientes en tiendas. Antes de que el comité de inversiones apruebe el presupuesto de $3.5M, solicita un documento que justifique la inversión describiendo: el problema que resuelve, las alternativas consideradas, los beneficios esperados (aumento de ventas 12%), los costos totales, los riesgos del proyecto y la recomendación. ¿Qué documento debe elaborar el director de TI?",
        options: {
          a: "Plan de gestión del proyecto, porque define el alcance, cronograma, presupuesto y responsabilidades del proyecto de análisis de comportamiento",
          b: "Business Case (caso de negocio), porque justifica la inversión ante el comité describiendo el problema, alternativas, beneficios esperados, costos, riesgos y recomendación",
          c: "Especificación de requerimientos de software (SRS), porque documenta las funcionalidades y restricciones técnicas del sistema que se desea implementar",
          d: "Plan estratégico de TI, porque el proyecto de análisis de clientes debe estar alineado con la estrategia tecnológica de mediano y largo plazo de la empresa"
        },
        correct: "b",
        explanation: "El Business Case (caso de negocio) es el documento que justifica una inversión ante los tomadores de decisiones: presenta el problema/oportunidad, las alternativas evaluadas, los beneficios cuantificables esperados, los costos estimados, los riesgos y la recomendación. Es el paso previo a la aprobación del proyecto. El plan de gestión se elabora después de aprobado. El SRS define requerimientos técnicos. El PETI define la estrategia tecnológica a largo plazo."
      },
      {
        id: 88,
        question: "Una empresa de manufactura inteligente tiene 500 robots con sensores que generan datos cada milisegundo. Para detectar fallas en tiempo real y detener el robot antes de que dañe la pieza, necesitan procesar esos datos en menos de 10 milisegundos. Enviar los datos al centro de datos corporativo introduce una latencia de 50-200 ms por la distancia de red. ¿Qué arquitectura de cómputo resuelve este problema?",
        options: {
          a: "Cloud computing con alta velocidad de red, porque los proveedores de nube ofrecen conexiones de baja latencia mediante infraestructura dedicada y fibra óptica",
          b: "Edge computing, porque procesa los datos directamente en los dispositivos o servidores locales cercanos a los robots, eliminando la latencia de red al centro de datos",
          c: "Fog computing, porque distribuye el procesamiento entre los dispositivos IoT y el centro de datos creando una capa intermedia que reduce la latencia general",
          d: "Computación en tiempo real (RTC), porque es el paradigma de procesamiento diseñado para garantizar tiempos de respuesta determinísticos en entornos industriales"
        },
        correct: "b",
        explanation: "Edge computing procesa los datos cerca de donde se generan (en los propios dispositivos o en servidores locales en la fábrica) eliminando la latencia de red al centro de datos. Para detectar fallas en <10ms con robots industriales, el procesamiento debe ser local. Cloud computing, incluso con fibra rápida, introduce latencias de decenas a cientos de ms. Fog computing es un concepto intermedio entre edge y cloud. La 'computación en tiempo real' describe una propiedad del sistema, no una arquitectura de procesamiento distribuido."
      },
      {
        id: 89,
        question: "Una empresa de manufactura opera con un sistema de control de producción desarrollado en 1998. El fabricante original dejó de dar soporte en 2015, no existen actualizaciones de seguridad, no se integra con nuevas herramientas analíticas y los técnicos que lo conocen se están jubilando. El sistema aún funciona pero la empresa teme reemplazarlo. ¿Cuál es el principal riesgo que enfrenta si mantiene este sistema indefinidamente?",
        options: {
          a: "Riesgo operativo por dependencia de conocimiento tácito, porque el conocimiento está concentrado en personas próximas a jubilarse",
          b: "Obsolescencia tecnológica progresiva, porque el sistema acumula vulnerabilidades sin parches, pierde compatibilidad con tecnologías actuales y su mantenimiento se encarece hasta el fallo catastrófico sin soporte",
          c: "Incumplimiento regulatorio, porque los sistemas de producción deben actualizarse periódicamente según las normas de seguridad industrial",
          d: "Pérdida de ventaja competitiva, porque los competidores que usan sistemas modernos producen con mayor eficiencia y menor costo"
        },
        correct: "b",
        explanation: "La obsolescencia tecnológica es el riesgo principal que engloba a los demás: el sistema acumula vulnerabilidades de seguridad, pierde compatibilidad, su mantenimiento se encarece y eventualmente falla sin posibilidad de soporte. La dependencia de conocimiento tácito, el incumplimiento regulatorio y la pérdida de competitividad son consecuencias o riesgos secundarios derivados de la obsolescencia tecnológica, que es el riesgo raíz."
      },
      {
        id: 90,
        question: "Amazon conecta a millones de vendedores independientes, compradores, proveedores de logística (UPS, FedEx), desarrolladores de aplicaciones (que usan AWS y la API de Amazon), fabricantes que usan sus datos de demanda, y servicios financieros (Amazon Pay). Cada participante crea valor para los demás y se beneficia de la plataforma. ¿Qué concepto describe mejor esta estructura interconectada?",
        options: {
          a: "Cadena de valor digital, porque Amazon conecta secuencialmente las actividades de proveedores, logística y ventas en un flujo de valor de extremo a extremo",
          b: "Ecosistema digital, porque es una red interconectada de organizaciones, personas y tecnologías que interactúan para crear, compartir y capturar valor digital mutuamente",
          c: "Plataforma de e-commerce multilateral, porque Amazon es una plataforma tecnológica que conecta a vendedores con compradores facilitando las transacciones comerciales",
          d: "Red de valor, porque múltiples actores (vendedores, compradores, logística) se conectan para intercambiar bienes, servicios e información de forma bidireccional"
        },
        correct: "b",
        explanation: "Un ecosistema digital es una red dinámica de organizaciones, individuos, plataformas y tecnologías interconectadas que co-crean valor. Amazon ejemplifica esto: vendedores, compradores, desarrolladores, logística y servicios financieros forman un ecosistema donde cada participante contribuye y se beneficia. La cadena de valor es lineal/secuencial. Una 'plataforma multilateral' es un aspecto del ecosistema pero no el concepto completo. Una 'red de valor' es similar pero menos específico al contexto digital y la co-creación de valor."
      },
      {
        id: 91,
        question: "Un fondo de capital privado está considerando adquirir una empresa de software de gestión hospitalaria valorada en $50 millones. Antes de finalizar la transacción, contrata a un equipo de consultores de TI para evaluar: la calidad y deuda técnica del código fuente, la seguridad de la infraestructura, las licencias de software (propias vs. de terceros), las vulnerabilidades de ciberseguridad existentes y los riesgos de sistemas legacy. ¿Qué proceso está realizando el fondo?",
        options: {
          a: "Auditoría de TI, porque el equipo de consultores está evaluando el cumplimiento de controles y buenas prácticas en los sistemas de la empresa objetivo",
          b: "Due diligence tecnológica, porque es la evaluación exhaustiva de activos, capacidades, riesgos e infraestructura tecnológica realizada antes de una decisión de inversión o adquisición",
          c: "Evaluación de riesgos de TI, porque el proceso identifica y valoriza las vulnerabilidades y amenazas presentes en los sistemas de la empresa hospitalaria",
          d: "Revisión de arquitectura tecnológica, porque el equipo analiza el diseño estructural de los sistemas para determinar su idoneidad para el negocio hospitalario"
        },
        correct: "b",
        explanation: "La due diligence tecnológica es una evaluación integral realizada ANTES de una decisión de inversión/adquisición: examina deuda técnica, calidad del código, infraestructura, licencias, ciberseguridad y sistemas legacy para identificar riesgos que afecten la valoración o viabilidad de la transacción. La auditoría evalúa cumplimiento de controles internos en operación. La evaluación de riesgos identifica amenazas pero no en el contexto de una transacción M&A. La revisión arquitectónica es un componente específico de la due diligence, no el proceso completo."
      },
      {
        id: 92,
        question: "Una empresa mexicana de e-commerce recopila datos personales de clientes: nombre, dirección, teléfono, historial de compras y datos de tarjeta de crédito. Un cliente solicita que le muestren qué datos tienen de él, que corrijan su dirección, que eliminen su historial de compras y que dejen de enviarle publicidad. ¿Bajo qué ley mexicana tiene el cliente estos derechos y a qué se denominan?",
        options: {
          a: "Ley Federal del Consumidor, porque regula las relaciones entre empresas y consumidores en México, incluyendo el derecho a la privacidad de sus datos personales",
          b: "LFPDPPP — derechos ARCO (Acceso, Rectificación, Cancelación, Oposición), porque esta ley mexicana garantiza a los titulares de datos el control sobre el tratamiento de su información personal por entidades privadas",
          c: "Código de Comercio, porque las transacciones de e-commerce y los datos asociados a contratos comerciales están regulados por la legislación mercantil mexicana",
          d: "Ley de Protección al Consumidor, que en su versión digital (LPCDD) establece los derechos digitales de los consumidores en plataformas de comercio electrónico"
        },
        correct: "b",
        explanation: "La LFPDPPP (Ley Federal de Protección de Datos Personales en Posesión de Particulares, 2010) regula el tratamiento de datos personales por entidades privadas en México. Garantiza los derechos ARCO: Acceso (conocer qué datos tienen), Rectificación (corregirlos), Cancelación (eliminarlos) y Oposición (evitar su uso para ciertos fines). La Ley Federal del Consumidor protege relaciones comerciales pero no los datos personales específicamente. El Código de Comercio regula contratos mercantiles, no privacidad de datos."
      },
      {
        id: 93,
        question: "Un equipo de desarrollo de software analiza su proceso y detecta: reuniones de estatus que duran 2 horas diarias sin decisiones, código desarrollado que espera semanas en revisión antes de integrarse, funcionalidades completas que esperan aprobación sin razón técnica, y tareas parcialmente completadas que bloquean el avance. La dirección quiere eliminar estas ineficiencias para entregar más valor al cliente. ¿Qué metodología se enfoca específicamente en identificar y eliminar este tipo de desperdicios?",
        options: {
          a: "Six Sigma, porque identifica y elimina la variabilidad y los defectos en los procesos usando herramientas estadísticas como DMAIC",
          b: "Lean, porque es una filosofía que maximiza el valor entregado al cliente identificando y eliminando sistemáticamente los desperdicios (mudas) en los procesos",
          c: "Scrum, porque organiza el trabajo en sprints cortos que eliminan los tiempos de espera mediante ciclos de entrega continuos e iterativos",
          d: "Kanban, porque visualiza el flujo de trabajo limitando el trabajo en progreso para reducir los tiempos de espera y los cuellos de botella"
        },
        correct: "b",
        explanation: "Lean (originado en Toyota Production System) identifica 7 tipos de desperdicio (muda): sobreproducción, tiempos de espera, transporte innecesario, sobreprocesamiento, inventario excesivo, movimiento innecesario y defectos. Los problemas descritos (reuniones inútiles, código esperando revisión, funcionalidades bloqueadas) son desperdicios Lean. Six Sigma se enfoca en reducir defectos y variabilidad estadística. Scrum y Kanban son metodologías ágiles que pueden incorporar principios Lean pero no son Lean en sí mismos."
      },
      {
        id: 94,
        question: "El nuevo director de operaciones de una aseguradora recibe su cargo sin documentación de cómo funciona la empresa. Necesita entender rápidamente: qué procesos estratégicos guían la organización, cuáles procesos operativos generan el servicio principal (emisión de pólizas, atención de siniestros), qué procesos de soporte los habilitan (RRHH, TI, finanzas), y cómo se relacionan entre sí. ¿Qué herramienta de gestión le proporciona esta vista general?",
        options: {
          a: "Organigrama, porque muestra la estructura jerárquica de los departamentos y la cadena de mando de la aseguradora",
          b: "Mapa de procesos, porque es una representación visual que muestra todos los procesos de la organización (estratégicos, operativos y de soporte) y sus interrelaciones",
          c: "BPMN del proceso de siniestros, porque modela detalladamente el flujo de actividades del proceso más crítico de la aseguradora",
          d: "Cadena de valor de Porter, porque identifica las actividades primarias y de apoyo que generan valor en la aseguradora"
        },
        correct: "b",
        explanation: "El mapa de procesos (también llamado arquitectura de procesos) proporciona la vista panorámica de todos los procesos organizacionales clasificados por tipo: estratégicos (dirección y planificación), operativos o de negocio (generan valor al cliente: pólizas, siniestros) y de soporte (habilitan los operativos: RRHH, TI, finanzas). El organigrama muestra estructura humana, no procesos. El BPMN detalla un proceso individual, no todos. La cadena de valor analiza actividades para ventaja competitiva, no mapea todos los procesos."
      },
      {
        id: 95,
        question: "Un terremoto daña el centro de datos principal de una empresa de seguros. Los empleados necesitan continuar atendiendo siniestros desde sus hogares, los sistemas de pólizas deben estar disponibles en 4 horas y los pagos de siniestros no pueden interrumpirse más de 24 horas. La empresa tiene documentado previamente un conjunto de estrategias y procedimientos para exactamente este tipo de escenario. ¿Cómo se denomina este plan?",
        options: {
          a: "DRP (Disaster Recovery Plan), porque define los procedimientos técnicos para recuperar los sistemas de TI después del desastre en el menor tiempo posible",
          b: "BCP (Business Continuity Plan), porque es el plan que asegura que las funciones críticas del negocio (atención de siniestros, pagos) continúen operando durante y después de la interrupción",
          c: "Plan de respuesta a incidentes, porque el terremoto es un incidente mayor que requiere una respuesta coordinada de múltiples equipos de la aseguradora",
          d: "Plan de gestión de crisis, porque la empresa necesita gestionar la comunicación, las decisiones estratégicas y la reputación durante el período de emergencia"
        },
        correct: "b",
        explanation: "El BCP (Business Continuity Plan) garantiza que las funciones críticas del negocio continúen durante y después de cualquier disrupción. Va más allá de la recuperación de TI: incluye procedimientos para que las personas puedan trabajar desde casa, procedimientos alternativos de operación y cumplimiento de los RTO/RPO definidos en el BIA. El DRP es un componente del BCP enfocado específicamente en la recuperación de sistemas de TI. El plan de respuesta a incidentes es para incidentes de seguridad. El plan de crisis es para gestión de comunicación."
      },
      {
        id: 96,
        question: "Un analista de seguridad evalúa tres incidentes en una empresa: Incidente A: Un empleado malicioso accedió y copió la base de datos de clientes para venderla a un competidor. Incidente B: Un atacante modificó los montos en la base de datos de nómina, cambiando salarios sin autorización. Incidente C: Un ataque DDoS saturó los servidores web dejando el portal de clientes inaccesible por 6 horas. ¿Cuál es la clasificación correcta según la triada CIA?",
        options: {
          a: "A=Disponibilidad, B=Integridad, C=Confidencialidad — porque A afecta el acceso a datos, B altera los datos y C revela información privada",
          b: "A=Confidencialidad, B=Integridad, C=Disponibilidad — porque A compromete la privacidad de datos sensibles, B altera la exactitud de los datos y C impide el acceso a los usuarios autorizados",
          c: "Los tres incidentes afectan la Confidencialidad, porque en todos los casos el atacante accedió a sistemas de la empresa sin autorización",
          d: "A=Integridad, B=Confidencialidad, C=Disponibilidad — porque A altera la estructura de la base de datos, B revela datos de nómina y C impide el acceso al portal"
        },
        correct: "b",
        explanation: "La triada CIA: Confidencialidad (proteger información de accesos no autorizados), Integridad (garantizar exactitud y completitud de los datos) y Disponibilidad (asegurar acceso oportuno a sistemas). A = violación de Confidencialidad (datos copiados/robados). B = violación de Integridad (datos modificados sin autorización). C = violación de Disponibilidad (sistema inaccesible). La opción A invierte incorrectamente A y C. La D confunde A e Integridad."
      },
      {
        id: 97,
        question: "El gerente de ventas de una cadena de tiendas pide a TI una herramienta que le muestre en una sola pantalla: ventas del día actual vs. meta, ventas por región en un mapa de calor, top 10 productos más vendidos en la semana, y una alerta visual cuando alguna región esté por debajo del 80% de su meta. Necesita verlo actualizado cada 15 minutos sin generar reportes manualmente. ¿Qué tipo de herramienta describe el gerente?",
        options: {
          a: "Reporte gerencial, porque consolida la información de ventas de múltiples fuentes en un documento estructurado para la toma de decisiones del gerente",
          b: "Dashboard (tablero de control), porque es una interfaz visual que presenta KPIs y métricas clave de forma consolidada y actualizada, con alertas visuales para facilitar el monitoreo en tiempo real",
          c: "Sistema OLAP, porque permite al gerente explorar los datos de ventas desde múltiples dimensiones (región, producto, tiempo) con capacidad de drill-down",
          d: "EIS (Executive Information System), porque proporciona información estratégica consolidada con indicadores clave al nivel gerencial de la cadena de tiendas"
        },
        correct: "b",
        explanation: "Un dashboard (tablero de control) es una interfaz visual que presenta múltiples KPIs y métricas en una sola pantalla, con actualización automática, gráficos interactivos y alertas visuales. Es la herramienta descrita exactamente. Un reporte gerencial es estático y se genera bajo demanda. OLAP permite análisis multidimensional interactivo pero no es la visualización consolidada que describe el gerente. Un EIS puede contener dashboards pero es el concepto más amplio del sistema de información ejecutivo."
      },
      {
        id: 98,
        question: "El sistema de nómina de una empresa pasó por las siguientes etapas: se identificó la necesidad de reemplazar el proceso manual, se levantaron los requerimientos funcionales y no funcionales, se diseñó la arquitectura de datos y la interfaz, se desarrolló e implementó en producción, durante 8 años se corrigieron errores y se agregaron módulos, y finalmente se retiró para migrar a un ERP en la nube. ¿Qué concepto describe la secuencia completa de estas etapas?",
        options: {
          a: "Metodología de desarrollo de software, porque describe el enfoque sistemático utilizado para planificar y ejecutar el desarrollo del sistema de nómina",
          b: "Ciclo de vida del sistema de información, porque son las etapas por las que pasa un SI desde su concepción hasta su retiro: planificación, análisis, diseño, desarrollo, implementación, mantenimiento y retiro",
          c: "Gestión del ciclo de vida de la aplicación (ALM), porque incluye el desarrollo, las pruebas, el despliegue y el mantenimiento continuo de la aplicación de nómina",
          d: "Proceso de modernización tecnológica, porque la secuencia describe cómo la empresa evolucionó de un proceso manual a un sistema personalizado y finalmente a una solución ERP en la nube"
        },
        correct: "b",
        explanation: "El Ciclo de Vida del Sistema de Información (SDLC o Systems Development Life Cycle) describe las etapas por las que pasa cualquier SI: planificación (identificar necesidad), análisis (requerimientos), diseño (arquitectura, interfaz), desarrollo/implementación, operación y mantenimiento (8 años de correcciones y mejoras), y retiro (migración al ERP). La metodología de desarrollo es el enfoque usado en la fase de desarrollo. ALM es un concepto similar pero enfocado en software moderno. La modernización describe el resultado, no la secuencia conceptual."
      },
      {
        id: 99,
        question: "El área de TI de una empresa propone tres proyectos para el próximo año: A) Migración a servidores más potentes para mejorar el desempeño técnico. B) Implementación de un sistema de análisis de datos de clientes para aumentar la retención un 15% (objetivo estratégico del negocio). C) Actualización del sistema operativo de todos los equipos por fin de soporte del fabricante. El director general pregunta cuál de estos proyectos demuestra mejor la alineación TI-negocio. ¿Cuál es la respuesta correcta?",
        options: {
          a: "El proyecto A, porque mejorar el desempeño técnico de los servidores beneficia a todos los usuarios de la empresa y soporta todas las operaciones de negocio",
          b: "El proyecto B, porque es el único que conecta directamente la inversión en TI con un objetivo estratégico medible del negocio (retención de clientes +15%)",
          c: "El proyecto C, porque mantener la seguridad y soporte del software es una responsabilidad fundamental del área de TI para proteger los activos digitales de la empresa",
          d: "Los tres proyectos demuestran alineación TI-negocio porque todos son necesarios para que la empresa opere correctamente con tecnología actualizada y eficiente"
        },
        correct: "b",
        explanation: "La alineación TI-negocio significa que las inversiones de TI soportan directamente los objetivos estratégicos organizacionales. El proyecto B vincula explícitamente TI (sistema de análisis de datos) con un objetivo estratégico medible (retención de clientes +15%). El proyecto A mejora capacidad técnica pero no está vinculado a un objetivo estratégico. El proyecto C es operativamente necesario (seguridad) pero tampoco está vinculado a un objetivo estratégico. Todos son necesarios, pero solo B demuestra alineación estratégica explícita."
      },
      {
        id: 100,
        question: "Una empresa implementa un nuevo ERP que cambia radicalmente cómo trabajan los 800 empleados. El sistema está técnicamente listo y funciona perfectamente, pero 6 meses después del lanzamiento, el 60% del personal sigue usando hojas de Excel en paralelo y evitando el nuevo sistema. El gerente de TI argumenta que el proyecto fue un éxito porque se entregó a tiempo y dentro del presupuesto. ¿Cuál es la falla real del proyecto?",
        options: {
          a: "Falla en la capacitación técnica, porque el personal no recibió suficiente entrenamiento en el uso de las funcionalidades del nuevo sistema ERP",
          b: "Falla en la gestión del cambio organizacional, porque no se gestionó adecuadamente la transición de las personas hacia el nuevo estado: preparación, comunicación, resistencia al cambio y adopción",
          c: "Falla en la gestión del proyecto, porque un proyecto que no logra que los usuarios adopten el sistema no puede considerarse exitoso aunque se haya entregado a tiempo",
          d: "Falla en el diseño del sistema, porque si el 60% del personal prefiere Excel significa que el ERP no cubre adecuadamente las necesidades funcionales de los usuarios"
        },
        correct: "b",
        explanation: "La gestión del cambio organizacional es el enfoque estructurado para preparar, apoyar y guiar a las personas durante transiciones hacia nuevos procesos, sistemas o formas de trabajar. Incluye: comunicación del 'por qué del cambio', gestión de la resistencia, formación y capacitación, apoyo de líderes y métricas de adopción. El sistema técnicamente exitoso pero no adoptado evidencia una falla de gestión del cambio. La capacitación es un componente de la gestión del cambio pero no lo engloba todo. La gestión del proyecto mide tiempo/costo/alcance, no adopción."
      }
    ]
  },
  area2: {
    name: "Gestión de Proyectos Informáticos",
    questions: [
      {
        id: 1,
        question: "Un patrocinador ejecutivo necesita autorizar formalmente un nuevo proyecto de software y asignar a su director. ¿Qué documento debe emitir según el PMBOK?",
        options: {
          a: "Plan para la Dirección del Proyecto, porque integra todos los planes subsidiarios y establece las líneas base aprobadas",
          b: "Acta de Constitución del Proyecto (Project Charter), porque autoriza formalmente la existencia del proyecto y asigna al director con autoridad sobre los recursos",
          c: "Enunciado del Alcance del Proyecto, porque define los entregables y criterios de aceptación aprobados por el sponsor",
          d: "Registro de Supuestos, porque documenta los supuestos de alto nivel que sustentan la viabilidad del proyecto"
        },
        correct: "b",
        explanation: "El Project Charter es el único documento que autoriza formalmente la existencia del proyecto y otorga autoridad al director para usar recursos. El Plan para la Dirección del Proyecto se desarrolla después, durante la planificación. El Enunciado del Alcance es un componente de la planificación del alcance, no del inicio. El Registro de Supuestos es un documento de soporte, no de autorización."
      },
      {
        id: 2,
        question: "Un colega afirma que el PMBOK 6ª edición gestiona 12 áreas de conocimiento porque incluye 'Gestión de Beneficios' y 'Gestión de Valor'. ¿Cuántas áreas de conocimiento define realmente?",
        options: {
          a: "9, correspondientes a las áreas originales de la versión PMBOK 4ª edición antes de separar Tiempo y Cronograma",
          b: "12, porque la 7ª edición añadió dominios adicionales de desempeño que amplían las áreas de conocimiento",
          c: "10, agrupadas en: integración, alcance, cronograma, costos, calidad, recursos, comunicaciones, riesgos, adquisiciones e interesados",
          d: "7, correspondientes a los grupos de procesos principales de gestión del ciclo de vida del proyecto"
        },
        correct: "c",
        explanation: "El PMBOK 6ª edición define exactamente 10 áreas de conocimiento. La opción A (9) corresponde al PMBOK 4ª edición. La opción B confunde el PMBOK 7ª edición (que usa dominios de desempeño, no áreas de conocimiento) con el 6ª. La opción D confunde grupos de procesos (5) con áreas de conocimiento."
      },
      {
        id: 3,
        question: "Un director de proyecto crea una lista exhaustiva de todas las actividades del proyecto con duraciones y recursos asignados, y la llama 'EDT del proyecto'. ¿Es correcta esta afirmación?",
        options: {
          a: "Sí, porque la EDT es la lista de todas las actividades con sus recursos y duraciones asignadas al equipo de proyecto",
          b: "No, porque la EDT descompone entregables jerárquicamente en paquetes de trabajo; las actividades y recursos se derivan de ella en procesos posteriores de planificación",
          c: "Sí, porque la EDT debe incluir estimaciones de duración para poder calcular la ruta crítica del proyecto correctamente",
          d: "No, porque la EDT solo incluye los entregables del cliente final, excluyendo el trabajo interno de gestión del equipo"
        },
        correct: "b",
        explanation: "La EDT/WBS descompone jerárquicamente el ALCANCE en entregables y paquetes de trabajo, NO en actividades ni asignaciones de recursos. Las actividades se definen en el proceso 'Definir las Actividades' a partir de los paquetes de trabajo. La opción D es incorrecta porque la EDT incluye todo el trabajo del proyecto, incluyendo gestión."
      },
      {
        id: 4,
        question: "En la red de actividades de un proyecto, el camino A dura 45 días y el camino B dura 38 días. ¿Cuál es la ruta crítica y qué implica?",
        options: {
          a: "El camino B es la ruta crítica porque al ser más corto, cualquier retraso en él impide que el proyecto finalice anticipadamente",
          b: "El camino A es la ruta crítica porque es la secuencia más larga; determina la duración mínima del proyecto y sus actividades tienen holgura cero",
          c: "Ambos caminos son críticos porque toda actividad en un proyecto sin holgura suficiente define la duración mínima",
          d: "El camino A es la ruta crítica, pero comprimirlo mediante fast tracking no cambia la duración total del proyecto"
        },
        correct: "b",
        explanation: "La ruta crítica es SIEMPRE la secuencia más LARGA de actividades dependientes, que determina la duración mínima del proyecto. El camino A (45 días) es la ruta crítica; el camino B tiene 7 días de holgura. La opción A invierte el concepto. La opción C es falsa: solo los caminos sin holgura son críticos. La opción D es incorrecta porque comprimir la ruta crítica sí puede reducir la duración total."
      },
      {
        id: 5,
        question: "Un equipo usa iteraciones de 3 semanas, tiene Product Owner y Scrum Master, hace Sprint Reviews al final de cada iteración, y además practica programación en parejas y TDD. ¿Qué metodología(s) describe esto?",
        options: {
          a: "Kanban puro, porque las iteraciones de longitud fija son una característica exclusiva de Kanban avanzado con cadencias regulares",
          b: "SAFe, porque la combinación de roles formales y prácticas técnicas específicas solo es posible en frameworks de escalado empresarial",
          c: "Scrum con prácticas de XP incorporadas, porque Scrum provee el marco de gestión y XP aporta las prácticas técnicas de desarrollo",
          d: "Scrum puro, porque el Sprint Review y los roles mencionados absorben cualquier práctica técnica adicional del equipo"
        },
        correct: "c",
        explanation: "El equipo usa Scrum (sprints fijos, Product Owner, Scrum Master, Sprint Review) combinado con prácticas técnicas de XP (programación en parejas, TDD). Esta combinación es muy común. Kanban NO usa iteraciones fijas ni esos roles. SAFe es un framework de escalado que no define estas prácticas como propias. Scrum puro no prescribe prácticas técnicas como TDD o pair programming."
      },
      {
        id: 6,
        question: "Un gerente de proyecto necesita presentar el cronograma a stakeholders mostrando dependencias, fechas de inicio/fin y porcentaje de avance. ¿Qué herramienta es la MÁS adecuada?",
        options: {
          a: "Diagrama PERT, porque muestra dependencias y permite calcular duraciones esperadas con tres estimaciones de incertidumbre",
          b: "Diagrama de Gantt, porque representa actividades como barras horizontales en una línea de tiempo mostrando duración, dependencias y progreso de forma visualmente intuitiva",
          c: "Diagrama de red PDM, porque es la representación estándar del PMBOK para comunicar cronogramas a todo tipo de stakeholders",
          d: "Histograma de recursos, porque permite a los stakeholders ver la asignación de personal por período de tiempo"
        },
        correct: "b",
        explanation: "El diagrama de Gantt es la herramienta más adecuada para comunicar el cronograma porque es visualmente intuitivo para stakeholders no técnicos, mostrando fechas, duraciones, dependencias y progreso. El PERT/PDM (A y C) es poderoso técnicamente pero complejo para stakeholders no técnicos. El histograma de recursos (D) muestra asignación de personal, no el cronograma general."
      },
      {
        id: 7,
        question: "El equipo identifica que un proveedor clave podría retrasarse. Deciden no tomar acción preventiva pero asignan $15,000 en reserva de contingencia para responder si ocurre. ¿Qué estrategia de riesgo aplican?",
        options: {
          a: "Mitigar, porque asignar fondos reduce la probabilidad de impacto financiero negativo del riesgo sobre el proyecto",
          b: "Transferir, porque los fondos de contingencia funcionan como un mecanismo de transferencia financiera del riesgo",
          c: "Aceptar activamente, porque reconocen el riesgo y preparan una reserva de contingencia sin eliminar ni reducir la amenaza",
          d: "Evitar, porque al tener fondos reservados están protegiendo los objetivos del proyecto del impacto potencial"
        },
        correct: "c",
        explanation: "Esto es aceptación ACTIVA: reconocen el riesgo y preparan una reserva sin cambiar el plan para evitar o reducir el riesgo. La aceptación PASIVA sería no hacer nada en absoluto. Mitigar (A) implica reducir probabilidad o impacto con acciones preventivas. Transferir (B) implica pasar el riesgo a un tercero mediante seguro o contrato. Evitar (D) implica eliminar la amenaza cambiando el plan del proyecto."
      },
      {
        id: 8,
        question: "El cliente solicita agregar un módulo de reportes avanzados no incluido en el contrato. El director responde: 'Eso está fuera del alcance'. ¿Qué proceso del PMBOK está aplicando?",
        options: {
          a: "Descomposición del alcance, para identificar si el módulo puede incluirse en un paquete de trabajo existente de la EDT",
          b: "Control del alcance, para asegurar que el proyecto incluya todo y SOLO el trabajo aprobado, procesando cualquier adición como cambio formal",
          c: "Validación del alcance, que requiere la aceptación formal de entregables existentes antes de agregar nuevos al proyecto",
          d: "Planificación del alcance, reafirmando los límites definidos en el plan de gestión del alcance original"
        },
        correct: "b",
        explanation: "El director aplica el CONTROL del alcance: monitorear el estado y gestionar cambios a la línea base. Cualquier adición debe procesarse mediante solicitud de cambio formal. La descomposición (A) es una técnica de la EDT, no un proceso de control. La validación del alcance (C) es para aceptar entregables completados, no rechazar nuevas solicitudes. La planificación del alcance (D) ocurre al inicio, no durante la ejecución."
      },
      {
        id: 9,
        question: "Qué es el 'scope creep' (corrupcion del alcance)?",
        options: {
          a: "Reducir el alcance del proyecto",
          b: "El crecimiento descontrolado del alcance sin ajustes en tiempo, costo o recursos",
          c: "Definir el alcance inicial",
          d: "Completar el proyecto antes de tiempo"
        },
        correct: "b",
        explanation: "El scope creep es la expansion descontrolada e incremental del alcance del proyecto sin los correspondientes ajustes en tiempo, costo y recursos aprobados."
      },
      {
        id: 10,
        question: "Qué es un hito (milestone) en un proyecto?",
        options: {
          a: "Una actividad de larga duración",
          b: "Un evento significativo con duración cero qué marca un punto clave en el proyecto",
          c: "Un recurso del proyecto",
          d: "Un riesgo identificado"
        },
        correct: "b",
        explanation: "Un hito es un punto de referencia significativo con duración cero qué marca un logro importante, como la finalización de una fase o la entrega de un producto clave."
      },
      {
        id: 11,
        question: "Qué grupo de procesos del PMBOK se ejecuta para completar el trabajo definido en el plan?",
        options: {
          a: "Inicio",
          b: "Planificación",
          c: "Ejecución",
          d: "Cierre"
        },
        correct: "c",
        explanation: "El grupo de procesos de Ejecución se encarga de coordinar personas y recursos, integrar y realizar las actividades del proyecto conforme al plan."
      },
      {
        id: 12,
        question: "Qué técnica de estimación utiliza la opinión de expertos y datos historicos de proyectos similares?",
        options: {
          a: "Estimación paramétrica",
          b: "Estimación analoga",
          c: "Estimación ascendente (bottom-up)",
          d: "Estimación de tres puntos"
        },
        correct: "b",
        explanation: "La estimación analoga utiliza datos reales de proyectos anteriores similares y juicio de expertos para estimar la duración o costo del proyecto actual."
      },
      {
        id: 13,
        question: "Qué fórmula se usa en la estimación PERT para calcular la duración esperada?",
        options: {
          a: "(O + P) / 2",
          b: "(O + 4M + P) / 6",
          c: "(O + M + P) / 3",
          d: "O x M x P"
        },
        correct: "b",
        explanation: "PERT usa la fórmula (Optimista + 4*Más probable + Pesimista) / 6 para calcular la duración esperada, dando mayor peso al escenario más probable."
      },
      {
        id: 14,
        question: "Qué es el Valor Ganado (EVM - Earned Value Management)?",
        options: {
          a: "Un analisis financiero que compara ingresos vs egresos del proyecto",
          b: "Una técnica qué integra alcance, cronograma y costos para medir el rendimiento del proyecto",
          c: "El presupuesto total del proyecto",
          d: "El analisis costo-beneficio acumulado del portafolio de proyectos"
        },
        correct: "b",
        explanation: "EVM integra las tres restricciones (alcance, tiempo, costo) midiendo el valor del trabajo realizado contra lo planificado y lo gastado, usando métricas cómo EV, PV y AC."
      },
      {
        id: 15,
        question: "Si el CPI (Cost Performance Index) es menor qué 1, qué indica?",
        options: {
          a: "El proyecto esta dentro del presupuesto",
          b: "El proyecto esta por encima del presupuesto",
          c: "El proyecto esta adelantado en tiempo",
          d: "El proyecto está en equilibrio perfecto"
        },
        correct: "b",
        explanation: "CPI < 1 indica que el proyecto esta gastando más de lo planificado (sobre-presupuesto). CPI = EV/AC; si es menor a 1, el costo real supera al valor ganado."
      },
      {
        id: 16,
        question: "Cuál de los siguientes NO es un rol en Scrum?",
        options: {
          a: "Product Owner",
          b: "Scrum Master",
          c: "Project Manager",
          d: "Development Team"
        },
        correct: "c",
        explanation: "Scrum define solo 3 roles: Product Owner, Scrum Master y Development Team. El Project Manager no es un rol formal en Scrum."
      },
      {
        id: 17,
        question: "Qué ceremonia de Scrum se realiza al final del sprint para demostrar el trabajo completado?",
        options: {
          a: "Sprint Planning",
          b: "Daily Scrum",
          c: "Sprint Review",
          d: "Sprint Retrospective"
        },
        correct: "c",
        explanation: "El Sprint Review se realiza al final de cada sprint para demostrar el incremento de producto completado a los stakeholders y obtener retroalimentación."
      },
      {
        id: 18,
        question: "Qué es el Product Backlog en Scrum?",
        options: {
          a: "Un reporte de errores",
          b: "La lista priorizada de todo lo que se necesita en el producto, gestionada por el Product Owner",
          c: "El plan de pruebas",
          d: "El cronograma del proyecto"
        },
        correct: "b",
        explanation: "El Product Backlog es la lista priorizada y dinámica de todos los requerimientos, funcionalidades, mejoras y correcciones del producto, gestionada por el Product Owner."
      },
      {
        id: 19,
        question: "Qué es la triple restricción del proyecto?",
        options: {
          a: "Calidad, riesgo y recursos",
          b: "Alcance, tiempo y costo",
          c: "Personal, presupuesto y tecnología",
          d: "Inicio, ejecución y cierre"
        },
        correct: "b",
        explanation: "La triple restricción (triangulo de hierro) son las tres variables interdependientes: alcance, tiempo (cronograma) y costo. Cambiar una afecta a las demás."
      },
      {
        id: 20,
        question: "Qué herramienta ayuda a identificar y clasificar a los interesados según su poder e interes?",
        options: {
          a: "Diagrama de Gantt",
          b: "Matriz poder-interes",
          c: "Diagrama de red",
          d: "EDT/WBS"
        },
        correct: "b",
        explanation: "La matriz poder-interes clasifica a los stakeholders en 4 cuadrantes según su nivel de poder e interes, definiendo la estrategia de gestión para cada grupo."
      },
      {
        id: 21,
        question: "Qué es una línea base del proyecto?",
        options: {
          a: "La primera estimacion de costos realizada en la fase de inicio",
          b: "La versión aprobada del plan contra la cuál se mide el progreso del proyecto",
          c: "El organigrama del equipo",
          d: "El informe de desviaciones del ultimo periodo de reporte"
        },
        correct: "b",
        explanation: "La línea base es la versión aprobada del plan del proyecto (alcance, cronograma, costo) qué sirve cómo referencia para medir y comparar el desempeño real."
      },
      {
        id: 22,
        question: "Qué técnica de compresión del cronograma agrega recursos para reducir la duración de actividades críticas?",
        options: {
          a: "Fast tracking",
          b: "Crashing",
          c: "Nivelacion de recursos",
          d: "Suavizacion de recursos"
        },
        correct: "b",
        explanation: "Crashing agrega recursos adicionales (más personal, horas extra, equipos) a las actividades de la ruta crítica para reducir su duración, generalmente aumentando el costo."
      },
      {
        id: 23,
        question: "Qué técnica de compresión ejecuta actividades en paralelo qué normalmente serian secuenciales?",
        options: {
          a: "Crashing",
          b: "Fast tracking",
          c: "Estimación paramétrica",
          d: "Método de la cadena crítica"
        },
        correct: "b",
        explanation: "Fast tracking ejecuta actividades en paralelo qué originalmente estaban planificadas en secuencia, reduciendo tiempo pero aumentando el riesgo de retrabajos."
      },
      {
        id: 24,
        question: "Qué metodología de desarrollo enfatiza la programación en parejas y la integración continua?",
        options: {
          a: "ITIL, enfocado en gestion de servicios de TI",
          b: "Kanban",
          c: "XP (Extreme Programming)",
          d: "Crystal"
        },
        correct: "c",
        explanation: "XP enfatiza prácticas técnicas cómo programación en parejas, integración continua, TDD (desarrollo guiado por pruebas) y entregas frecuentes."
      },
      {
        id: 25,
        question: "Qué es un registro de riesgos?",
        options: {
          a: "Un documento legal del proyecto",
          b: "Un documento qué lista todos los riesgos identificados con su análisis y planes de respuesta",
          c: "Un reporte financiero",
          d: "Una lista de asistencia del equipo"
        },
        correct: "b",
        explanation: "El registro de riesgos es el documento que contiene todos los riesgos identificados, su análisis cualitativo/cuantitativo, responsables y planes de respuesta."
      },
      {
        id: 26,
        question: "Qué es la gestión de comunicaciones del proyecto?",
        options: {
          a: "Instalar telefonos en la oficina",
          b: "Planificar, gestionar y controlar la recopilación y distribución de información del proyecto",
          c: "Enviar correos electrónicos masivos",
          d: "Configurar la red Wi-Fi"
        },
        correct: "b",
        explanation: "La gestión de comunicaciones asegura que la información del proyecto sea planificada, recopilada, distribuida, almacenada y controlada de manera oportuna y adecuada."
      },
      {
        id: 27,
        question: "Qué método agil usa un tablero visual con columnas cómo 'Por hacer', 'En proceso' y 'Hecho'?",
        options: {
          a: "Scrum",
          b: "Kanban",
          c: "XP",
          d: "SAFe"
        },
        correct: "b",
        explanation: "Kanban usa un tablero visual con columnas qué representan estados del flujo de trabajo, limitando el trabajo en progreso (WIP) para optimizar el flujo continuo."
      },
      {
        id: 28,
        question: "Qué tipo de dependencia es impuesta por el equipo del proyecto por buenas prácticas?",
        options: {
          a: "Obligatoria (hard logic)",
          b: "Discrecional (soft logic)",
          c: "Externa",
          d: "Interna"
        },
        correct: "b",
        explanation: "Las dependencias discrecionales (soft logic) son establecidas por el equipo basandose en buenas prácticas y preferencias, no por restricciones inherentes al trabajo."
      },
      {
        id: 29,
        question: "Qué es la matriz RACI?",
        options: {
          a: "Un tipo de diagrama UML",
          b: "Una herramienta que define roles y responsabilidades: Responsable, Aprobador, Consultado, Informado",
          c: "Un modelo de base de datos",
          d: "Un tipo de prueba de software"
        },
        correct: "b",
        explanation: "La matriz RACI asigna claramente quien es Responsible (ejecuta), Accountable (aprueba), Consulted (da opinión) e Informed (se le notifica) para cada tarea."
      },
      {
        id: 30,
        question: "Qué mide el SPI (Schedule Performance Index)?",
        options: {
          a: "La eficiencia en costos",
          b: "La eficiencia en el cronograma del proyecto",
          c: "La calidad del producto",
          d: "La satisfaccion del cliente"
        },
        correct: "b",
        explanation: "El SPI mide la eficiencia del cronograma: SPI = EV/PV. SPI > 1 indica adelanto, SPI < 1 indica retraso, SPI = 1 indica que va según lo planificado."
      },
      {
        id: 31,
        question: "Qué proceso del PMBOK se encarga de formalizar la aceptacion de los entregables completados?",
        options: {
          a: "Control de calidad",
          b: "Validar el alcance",
          c: "Verificar el alcance",
          d: "Cerrar el proyecto"
        },
        correct: "b",
        explanation: "Validar el alcance es el proceso de formalizar la aceptacion de los entregables completados del proyecto, obteniendo la aprobacion formal del cliente/sponsor."
      },
      {
        id: 32,
        question: "Qué tipo de contrato tiene el mayor riesgo para el comprador?",
        options: {
          a: "Precio fijo (FFP)",
          b: "Tiempo y materiales (T&M)",
          c: "Costo reembolsable (CPFF)",
          d: "Precio fijo con incentivos (FPIF)"
        },
        correct: "c",
        explanation: "En contratos de costo reembolsable, el comprador asume el mayor riesgo porque paga todos los costos del vendedor más una tarifa, sin límite fijo de gasto."
      },
      {
        id: 33,
        question: "Qué es la reserva de contingencia en un proyecto?",
        options: {
          a: "El presupuesto para fiestas del equipo",
          b: "Fondos reservados para riesgos conocidos identificados en el registro de riesgos",
          c: "El salario del director del proyecto",
          d: "El costo de licencias de software"
        },
        correct: "b",
        explanation: "La reserva de contingencia son fondos incluidos en la línea base de costos para responder a riesgos conocidos (known unknowns) identificados en el registro de riesgos."
      },
      {
        id: 34,
        question: "Qué es la reserva de gestión?",
        options: {
          a: "El presupuesto del PMO",
          b: "Fondos reservados para riesgos desconocidos (unknown unknowns) fuera de la línea base",
          c: "El costo de capacitación del equipo",
          d: "El presupuesto de marketing"
        },
        correct: "b",
        explanation: "La reserva de gestión son fondos para riesgos desconocidos (unknown unknowns). No forma parte de la línea base de costos y requiere aprobacion del sponsor para usarse."
      },
      {
        id: 35,
        question: "Qué ciclo de vida del proyecto entrega el producto final al terminar todas las fases secuenciales?",
        options: {
          a: "Iterativo",
          b: "Incremental",
          c: "Predictivo (cascada)",
          d: "Adaptativo (agil)"
        },
        correct: "c",
        explanation: "El ciclo de vida predictivo (cascada) completa todas las fases secuencialmente y entrega el producto final al terminar la última fase."
      },
      {
        id: 36,
        question: "Qué artefacto de Scrum contiene los elementos seleccionados para trabajar en el sprint actual?",
        options: {
          a: "Product Backlog",
          b: "Sprint Backlog",
          c: "Incremento",
          d: "Burndown Chart"
        },
        correct: "b",
        explanation: "El Sprint Backlog contiene los elementos del Product Backlog seleccionados para el sprint actual, más el plan para entregar el incremento del producto."
      },
      {
        id: 37,
        question: "Qué gráfico muestra el trabajo restante a lo largo del tiempo en un sprint?",
        options: {
          a: "Diagrama de Gantt",
          b: "Burndown Chart",
          c: "Diagrama de Pareto",
          d: "Histograma de recursos"
        },
        correct: "b",
        explanation: "El Burndown Chart muestra gráficamente el trabajo restante (eje Y) versus el tiempo (eje X), permitiendo visualizar si el equipo completara el trabajo del sprint."
      },
      {
        id: 38,
        question: "Qué reunión de Scrum se realiza diariamente con duración máxima de 15 minutos?",
        options: {
          a: "Sprint Planning",
          b: "Sprint Review",
          c: "Daily Scrum (Stand-up)",
          d: "Sprint Retrospective"
        },
        correct: "c",
        explanation: "El Daily Scrum es una reunión diaria de máximo 15 minutos donde el equipo sincroniza actividades, identifica impedimentos y planifica las proximas 24 horas."
      },
      {
        id: 39,
        question: "Qué es un diagrama de red del proyecto?",
        options: {
          a: "Un diagrama de la infraestructura de red de TI",
          b: "Una representacion gráfica de las actividades del proyecto y sus dependencias lógicas",
          c: "Un organigrama del equipo",
          d: "Un diagrama de flujo de datos"
        },
        correct: "b",
        explanation: "El diagrama de red del proyecto muestra gráficamente las actividades y sus relaciones de dependencia lógica, usado para calcular la ruta crítica y las holguras."
      },
      {
        id: 40,
        question: "Qué tipo de organización le da más autoridad al director del proyecto?",
        options: {
          a: "Funcional",
          b: "Matricial debil",
          c: "Matricial fuerte",
          d: "Proyectizada"
        },
        correct: "d",
        explanation: "En una organización proyectizada, el director del proyecto tiene la máxima autoridad sobre los recursos y decisiones del proyecto."
      },
      {
        id: 41,
        question: "Qué es una leccion aprendida?",
        options: {
          a: "Un curso de capacitación",
          b: "El conocimiento adquirido durante el proyecto sobre lo qué funciono bien y lo que se puede mejorar",
          c: "Un examen para el equipo",
          d: "Un documento legal"
        },
        correct: "b",
        explanation: "Las lecciones aprendidas documentan el conocimiento adquirido durante el proyecto: qué funciono bien, qué no, y que se puede mejorar para futuros proyectos."
      },
      {
        id: 42,
        question: "Qué proceso del PMBOK cierra formalmente el proyecto o una fase?",
        options: {
          a: "Validar el alcance",
          b: "Cerrar el proyecto o fase",
          c: "Monitorear y controlar el trabajo",
          d: "Gestionar el conocimiento"
        },
        correct: "b",
        explanation: "Cerrar el proyecto o fase finaliza formalmente todas las actividades, transfiere entregables, libera recursos y documenta lecciones aprendidas."
      },
      {
        id: 43,
        question: "Qué técnica de respuesta a riesgos negativos busca eliminar la amenaza por completo?",
        options: {
          a: "Mitigar",
          b: "Transferir",
          c: "Evitar",
          d: "Aceptar"
        },
        correct: "c",
        explanation: "Evitar elimina la amenaza por completo cambiando el plan del proyecto para eliminar el riesgo o proteger los objetivos del impacto potencial."
      },
      {
        id: 44,
        question: "Qué es el PMO (Project Management Office)?",
        options: {
          a: "Un software de gestión de proyectos",
          b: "Una estructura organizacional qué estandariza los procesos de gestión de proyectos",
          c: "El cargo de director de proyectos",
          d: "Una certificación profesional"
        },
        correct: "b",
        explanation: "El PMO es una estructura organizacional qué estandariza procesos de gobernanza, facilita el intercambio de recursos y metodologías entre proyectos."
      },
      {
        id: 45,
        question: "Qué es la holgura (float/slack) de una actividad?",
        options: {
          a: "El costo adicional de la actividad",
          b: "El tiempo que una actividad puede retrasarse sin afectar la fecha de fin del proyecto",
          c: "La cantidad de recursos asignados",
          d: "El porcentaje de avance"
        },
        correct: "b",
        explanation: "La holgura total es el tiempo que una actividad puede retrasarse desde su inicio temprano sin afectar la fecha de finalización del proyecto. En la ruta crítica, la holgura es cero."
      },
      {
        id: 46,
        question: "Qué es la velocidad (velocity) en Scrum?",
        options: {
          a: "La rapidez con la qué codifica el equipo",
          b: "La cantidad de trabajo (puntos de historia) que el equipo completa por sprint en promedio",
          c: "La velocidad de internet del equipo",
          d: "El número de bugs resueltos por día"
        },
        correct: "b",
        explanation: "La velocity es la cantidad promedio de puntos de historia que el equipo completa por sprint, usada para planificar la capacidad de futuros sprints."
      },
      {
        id: 47,
        question: "Qué es un sprint en Scrum?",
        options: {
          a: "Una reunión de emergencia",
          b: "Un período fijo de tiempo (1-4 semanas) donde se crea un incremento de producto utilizable",
          c: "Un tipo de error crítico",
          d: "Una fase de pruebas"
        },
        correct: "b",
        explanation: "Un sprint es un período de tiempo fijo (generalmente 1-4 semanas) durante el cuál el equipo trabaja para crear un incremento de producto potencialmente entregable."
      },
      {
        id: 48,
        question: "Qué es la retrospectiva del sprint?",
        options: {
          a: "Una revision del presupuesto",
          b: "Una reunión donde el equipo reflexiona sobre el sprint para identificar mejoras en el proceso",
          c: "La cancelacion de un sprint",
          d: "La planificación del siguiente sprint"
        },
        correct: "b",
        explanation: "La Sprint Retrospective es una reunión al final del sprint donde el equipo reflexiona sobre qué funciono bien, qué no, y qué acciones de mejora implementar."
      },
      {
        id: 49,
        question: "Qué tipo de estimación suma las estimaciones de los componentes individuales del trabajo?",
        options: {
          a: "Estimación analoga",
          b: "Estimación paramétrica",
          c: "Estimación ascendente (bottom-up)",
          d: "Estimación por juicio de expertos"
        },
        correct: "c",
        explanation: "La estimación bottom-up estima cada paquete de trabajo o actividad individual y luego suma todas para obtener la estimación total del proyecto."
      },
      {
        id: 50,
        question: "Qué describe una historia de usuario en metodologías agiles?",
        options: {
          a: "La biografia del programador",
          b: "Una funcionalidad desde la perspectiva del usuario: Cómo [rol], quiero [función] para [beneficio]",
          c: "Un error reportado por el usuario",
          d: "La documentación técnica del sistema"
        },
        correct: "b",
        explanation: "Una historia de usuario describe una funcionalidad en formato: 'Cómo [tipo de usuario], quiero [alguna accion] para [algun beneficio]', centrandose en el valor para el usuario."
      },
      {
        id: 51,
        question: "Qué proceso se encarga de identificar personas o grupos afectados por el proyecto?",
        options: {
          a: "Planificar la gestión de recursos",
          b: "Identificar a los interesados",
          c: "Desarrollar el equipo del proyecto",
          d: "Gestionar las comunicaciones"
        },
        correct: "b",
        explanation: "Identificar a los interesados es el proceso de reconocer a todas las personas, grupos u organizaciones qué podrian afectar o ser afectados por el proyecto."
      },
      {
        id: 52,
        question: "Qué es un entregable en gestión de proyectos?",
        options: {
          a: "Un riesgo del proyecto",
          b: "Cualquier producto, resultado o capacidad única y verificable que se produce para completar un proceso o proyecto",
          c: "Un recurso humano",
          d: "Un hito del proyecto"
        },
        correct: "b",
        explanation: "Un entregable es cualquier producto, resultado o capacidad única y verificable que se produce cómo resultado de un proceso, fase o proyecto."
      },
      {
        id: 53,
        question: "En análisis cualitativo de riesgos, que se evalúa para cada riesgo?",
        options: {
          a: "El costo exacto del riesgo",
          b: "La probabilidad de ocurrencia y el impacto en los objetivos del proyecto",
          c: "El número de personas afectadas",
          d: "La duración exacta del impacto"
        },
        correct: "b",
        explanation: "El análisis cualitativo evalúa cada riesgo por su probabilidad de ocurrencia e impacto en los objetivos del proyecto, generalmente usando escalas alto/medio/bajo."
      },
      {
        id: 54,
        question: "Qué es DevOps?",
        options: {
          a: "Un framework de gestion de servicios de TI como ITIL",
          b: "Una cultura y conjunto de prácticas qué integra desarrollo y operaciones para entregar software más rápido",
          c: "Un sistema operativo",
          d: "Un tipo de servidor"
        },
        correct: "b",
        explanation: "DevOps es una cultura y conjunto de prácticas qué une desarrollo (Dev) y operaciones (Ops) para acortar el ciclo de desarrollo y entregar software de calidad continuamente."
      },
      {
        id: 55,
        question: "Qué es CI/CD en el contexto de DevOps?",
        options: {
          a: "Un tipo de certificación",
          b: "Integración continua y entrega/despliegue continuo",
          c: "Un tipo de base de datos",
          d: "Un framework de seguridad"
        },
        correct: "b",
        explanation: "CI (Continuous Integration) automatiza la integración de código; CD (Continuous Delivery/Deployment) automatiza la entrega y despliegue del software a producción."
      },
      {
        id: 56,
        question: "Qué método de estimación agil usa cartas con valores de la secuencia de Fibonacci?",
        options: {
          a: "Delphi",
          b: "Planning Poker",
          c: "Estimación por analogia",
          d: "Parametrica"
        },
        correct: "b",
        explanation: "Planning Poker es una técnica agil donde los miembros del equipo estiman usando cartas con valores de Fibonacci (1,2,3,5,8,13,21...), generando consenso."
      },
      {
        id: 57,
        question: "Qué es SAFe (Scaled Agile Framework)?",
        options: {
          a: "Un conjunto de practicas de Scrum adaptadas exclusivamente para equipos distribuidos remotamente",
          b: "Un framework para implementar practicas agiles a escala empresarial coordinando multiples equipos",
          c: "Una extension de PMBOK que integra principios agiles en la gestion de proyectos predictiva",
          d: "Un modelo de madurez que evalua el nivel de adopcion agil en la organizacion"
        },
        correct: "b",
        explanation: "SAFe proporciona patrones para implementar practicas agiles a nivel de equipos, programas y portafolio en grandes organizaciones. No es exclusivo para equipos remotos, no es extension de PMBOK, ni es un modelo de madurez."
      },
      {
        id: 58,
        question: "Qué es la Definition of Done (DoD) en Scrum?",
        options: {
          a: "La fecha de fin del proyecto",
          b: "Los criterios acordados que un incremento debe cumplir para considerarse terminado",
          c: "La firma del contrato",
          d: "La entrega del manual de usuario"
        },
        correct: "b",
        explanation: "La Definition of Done es la lista de criterios acordados por el equipo que un incremento de producto debe satisfacer para considerarse terminado y potencialmente liberable."
      },
      {
        id: 59,
        question: "Qué es la gestión del valor ganado (EVM)?",
        options: {
          a: "Calcular las ganancias del proyecto",
          b: "Una metodología que mide objetivamente el desempeño del proyecto comparando trabajo planificado, realizado y costado",
          c: "Administrar los bonos del equipo",
          d: "Calcular el salario del PM"
        },
        correct: "b",
        explanation: "EVM mide objetivamente el desempeño del proyecto integrando alcance, cronograma y costo. Compara el valor planificado (PV), valor ganado (EV) y costo real (AC)."
      },
      {
        id: 60,
        question: "Si SPI = 1.2 y CPI = 0.8, qué situacion tiene el proyecto?",
        options: {
          a: "Adelantado y dentro del presupuesto",
          b: "Adelantado pero por encima del presupuesto",
          c: "Atrasado y dentro del presupuesto",
          d: "Atrasado y por encima del presupuesto"
        },
        correct: "b",
        explanation: "SPI=1.2 (>1) indica adelanto en cronograma. CPI=0.8 (<1) indica sobrecosto. El proyecto va bien en tiempo pero esta gastando más de lo planificado."
      },
      {
        id: 61,
        question: "Qué es la nivelacion de recursos?",
        options: {
          a: "Contratar más personal",
          b: "Ajustar el cronograma para resolver sobreasignaciones de recursos",
          c: "Reducir el alcance del proyecto",
          d: "Incrementar el presupuesto"
        },
        correct: "b",
        explanation: "La nivelacion de recursos ajusta las fechas de inicio y fin de actividades para resolver conflictos de sobreasignación, lo qué puede extender el cronograma."
      },
      {
        id: 62,
        question: "Qué es un WIP limit en Kanban?",
        options: {
          a: "El límite de tiempo del proyecto",
          b: "El número máximo de elementos en progreso permitidos en cada columna del tablero",
          c: "El presupuesto máximo",
          d: "El número máximo de miembros del equipo"
        },
        correct: "b",
        explanation: "WIP (Work In Progress) limit es la restricción del número máximo de items qué pueden estar en progreso simultaneamente en cada columna, evitando sobrecarga."
      },
      {
        id: 63,
        question: "Qué modelo agil escala Scrum para proyectos grandes con múltiples equipos?",
        options: {
          a: "Kanban",
          b: "LeSS (Large-Scale Scrum)",
          c: "Crystal",
          d: "DSDM"
        },
        correct: "b",
        explanation: "LeSS (Large-Scale Scrum) es un framework qué escala Scrum para coordinar múltiples equipos trabajando en un mismo producto manteniendo la simplicidad de Scrum."
      },
      {
        id: 64,
        question: "Qué proceso del PMBOK define como se estimara, presupuestara y controlara el costo del proyecto?",
        options: {
          a: "Estimar los costos",
          b: "Planificar la gestión de costos",
          c: "Determinar el presupuesto",
          d: "Controlar los costos"
        },
        correct: "b",
        explanation: "Planificar la Gestión de Costos establece las politicas, procedimientos y documentación para planificar, gestionar, gastar y controlar los costos del proyecto."
      },
      {
        id: 65,
        question: "Qué técnica de resolución de conflictos busca una solución qué satisfaga a ambas partes?",
        options: {
          a: "Forzar/Dirigir",
          b: "Colaborar/Resolver el problema",
          c: "Evitar/Eludir",
          d: "Suavizar/Acomodar"
        },
        correct: "b",
        explanation: "Colaborar/Resolver busca una solución win-win incorporando múltiples perspectivas para llegar a un consenso qué satisfaga a ambas partes."
      },
      {
        id: 66,
        question: "Qué documento describe los criterios de aceptacion de un proyecto o entregable?",
        options: {
          a: "Acta de constitución",
          b: "Enunciado del alcance del proyecto",
          c: "Cronograma",
          d: "Registro de riesgos"
        },
        correct: "b",
        explanation: "El enunciado del alcance del proyecto incluye la descripción del alcance, entregables principales, criterios de aceptacion, exclusiones y restricciones."
      },
      {
        id: 67,
        question: "En Scrum, quien es responsable de maximizar el valor del producto?",
        options: {
          a: "Scrum Master",
          b: "Product Owner",
          c: "Development Team",
          d: "Stakeholders"
        },
        correct: "b",
        explanation: "El Product Owner es responsable de maximizar el valor del producto y del trabajo del equipo de desarrollo, gestionando y priorizando el Product Backlog."
      },
      {
        id: 68,
        question: "Qué tipo de dependencia entre actividades permite que una actividad inicie cuándo otra inicia?",
        options: {
          a: "Fin a Inicio (FS)",
          b: "Inicio a Inicio (SS)",
          c: "Fin a Fin (FF)",
          d: "Inicio a Fin (SF)"
        },
        correct: "b",
        explanation: "Start-to-Start (SS) significa que la actividad sucesora puede iniciar cuando la actividad predecesora inicia. Ambas pueden ejecutarse en paralelo."
      },
      {
        id: 69,
        question: "Qué es un MVP (Minimum Viable Product)?",
        options: {
          a: "El producto final completo",
          b: "La versión más simple del producto con las funcionalidades minimas para obtener retroalimentación de usuarios",
          c: "Un prototipo visual sin funcionalidad",
          d: "El plan del proyecto"
        },
        correct: "b",
        explanation: "El MVP es la versión del producto con las funcionalidades minimas necesarias para lanzarse al mercado y obtener retroalimentación real de los usuarios tempranamente."
      },
      {
        id: 70,
        question: "Qué mide el EAC (Estimate at Completion)?",
        options: {
          a: "El costo real hasta la fecha",
          b: "El costo total esperado del proyecto basado en el desempeño actual",
          c: "El valor planificado del proyecto",
          d: "El presupuesto original"
        },
        correct: "b",
        explanation: "El EAC es la estimación del costo total del proyecto al finalizarlo, calculada basandose en el desempeño real hasta la fecha. EAC = BAC / CPI es una fórmula comun."
      },
      {
        id: 71,
        question: "Qué es el BAC (Budget at Completion)?",
        options: {
          a: "El costo real del proyecto",
          b: "El presupuesto total autorizado para el proyecto",
          c: "El costo estimado a la finalización",
          d: "La variación del costo"
        },
        correct: "b",
        explanation: "El BAC es el presupuesto total autorizado y planificado para completar todo el trabajo del proyecto. Es la suma de todos los valores planificados (PV)."
      },
      {
        id: 72,
        question: "Qué es el Manifiesto Agil?",
        options: {
          a: "Un contrato legal para proyectos agiles",
          b: "Un documento que establece 4 valores y 12 principios fundamentales del desarrollo agil",
          c: "Un framework específico de gestión de proyectos",
          d: "Un estándar ISO"
        },
        correct: "b",
        explanation: "El Manifiesto Agil (2001) establece 4 valores (individuos, software funcionando, colaboración, respuesta al cambio) y 12 principios qué fundamentan las metodologías agiles."
      },
      {
        id: 73,
        question: "Qué valor del Manifiesto Agil prioriza 'individuos e interacciones' sobre qué?",
        options: {
          a: "Documentación extensiva",
          b: "Procesos y herramientas",
          c: "Contratos",
          d: "Planes"
        },
        correct: "b",
        explanation: "El primer valor del Manifiesto Agil dice: 'Individuos e interacciones sobre procesos y herramientas', priorizando a las personas sobre la burocracia."
      },
      {
        id: 74,
        question: "Qué herramienta se usa para evaluar la probabilidad e impacto de riesgos visualmente?",
        options: {
          a: "Diagrama de Gantt",
          b: "Matriz de probabilidad e impacto",
          c: "EDT/WBS",
          d: "Diagrama de red"
        },
        correct: "b",
        explanation: "La matriz de probabilidad e impacto es una cuadricula qué combina las escalas de probabilidad e impacto para clasificar y priorizar los riesgos del proyecto."
      },
      {
        id: 75,
        question: "Qué es la gestión de la configuración del proyecto?",
        options: {
          a: "Configurar los equipos de computo",
          b: "Registrar y controlar los cambios a los productos, entregables y lineas base del proyecto",
          c: "Disenar la red del proyecto",
          d: "Configurar el software del equipo"
        },
        correct: "b",
        explanation: "La gestión de la configuración registra y controla sistematicamente los cambios a los entregables y documentos del proyecto, manteniendo la integridad de las lineas base."
      },
      {
        id: 76,
        question: "Qué es un burnup chart?",
        options: {
          a: "Un gráfico de temperatura del servidor",
          b: "Un gráfico qué muestra el trabajo completado acumulado versus el tiempo",
          c: "Un diagrama de red",
          d: "Un gráfico de costos"
        },
        correct: "b",
        explanation: "El burnup chart muestra el trabajo completado acumulado (eje Y) a lo largo del tiempo (eje X), permitiendo ver el progreso hacia el objetivo total del alcance."
      },
      {
        id: 77,
        question: "Qué es el Critical Chain Project Management (CCPM)?",
        options: {
          a: "Un método qué solo considera actividades críticas",
          b: "Un método qué protege la ruta crítica usando buffers y considerando las limitaciones de recursos",
          c: "Un tipo de cadena de suministro",
          d: "Un algoritmo de encriptación"
        },
        correct: "b",
        explanation: "CCPM protege la duración del proyecto agregando buffers (proyecto, alimentacion, recursos) y considerando las restricciones de recursos además de las dependencias."
      },
      {
        id: 78,
        question: "Qué proceso crea el plan de gestión del proyecto?",
        options: {
          a: "Desarrollar el Acta de Constitución",
          b: "Desarrollar el Plan para la Dirección del Proyecto",
          c: "Dirigir y gestionar el trabajo",
          d: "Monitorear y controlar el trabajo"
        },
        correct: "b",
        explanation: "Desarrollar el Plan para la Dirección del Proyecto integra y consolida todos los planes subsidiarios y lineas base en un plan integral de gestión del proyecto."
      },
      {
        id: 79,
        question: "Qué es el método de la cadena crítica?",
        options: {
          a: "Una técnica de criptografía",
          b: "Un método de planificación qué agrega buffers al proyecto considerando limitaciones de recursos",
          c: "Una cadena de correos electrónicos",
          d: "Un método de respaldo de datos"
        },
        correct: "b",
        explanation: "La cadena crítica es un método de planificación qué ajusta el cronograma considerando la disponibilidad limitada de recursos y agrega buffers para proteger la fecha de entrega."
      },
      {
        id: 80,
        question: "Qué es un Sprint Goal en Scrum?",
        options: {
          a: "El número de puntos de historia a completar",
          b: "El objetivo de negocio que el sprint pretende lograr",
          c: "La fecha de fin del sprint",
          d: "El presupuesto del sprint"
        },
        correct: "b",
        explanation: "El Sprint Goal es un objetivo de negocio conciso qué da al equipo dirección y flexibilidad sobre cómo implementar las funcionalidades seleccionadas para el sprint."
      },
      {
        id: 81,
        question: "Qué tipo de estructura organizacional tiene departamentos funcionales con poca autoridad del PM?",
        options: {
          a: "Proyectizada",
          b: "Funcional",
          c: "Matricial equilibrada",
          d: "Matricial fuerte"
        },
        correct: "b",
        explanation: "En una organización funcional, los departamentos funcionan independientemente, el gerente funcional tiene la autoridad y el PM tiene muy poca o ninguna autoridad."
      },
      {
        id: 82,
        question: "Qué es la técnica Delphi en estimación?",
        options: {
          a: "Un lenguaje de programación",
          b: "Una técnica dónde expertos dan estimaciones anonimas en rondas hasta llegar a consenso",
          c: "Un tipo de base de datos",
          d: "Un framework de desarrollo"
        },
        correct: "b",
        explanation: "La técnica Delphi obtiene estimaciones anonimas de expertos en múltiples rondas, compartiendo estadisticas entre rondas hasta alcanzar consenso, eliminando sesgos."
      },
      {
        id: 83,
        question: "Qué es un risk trigger (disparador de riesgo)?",
        options: {
          a: "Un arma del proyecto",
          b: "Un evento o condicion qué indica que un riesgo esta a punto de ocurrir",
          c: "Un boton de emergencia",
          d: "Una alarma del servidor"
        },
        correct: "b",
        explanation: "Un risk trigger es un evento, senal o condicion qué indica que un riesgo identificado esta a punto de ocurrir, activando el plan de respuesta correspondiente."
      },
      {
        id: 84,
        question: "Qué técnica de respuesta transfiere el impacto negativo de un riesgo a un tercero?",
        options: {
          a: "Evitar",
          b: "Mitigar",
          c: "Transferir",
          d: "Escalar"
        },
        correct: "c",
        explanation: "Transferir pasa el impacto de un riesgo negativo a un tercero (aseguradoras, subcontratistas) mediante seguros, garantías, fianzas o contratos."
      },
      {
        id: 85,
        question: "Qué es la solicitud de cambio (Change Request)?",
        options: {
          a: "Un cambio de personal",
          b: "Una propuesta formal para modificar documentos, entregables o lineas base del proyecto",
          c: "Un cambio de oficina",
          d: "Un cambio de proveedor de internet"
        },
        correct: "b",
        explanation: "Una solicitud de cambio es una propuesta formal para modificar cualquier documento, entregable o línea base del proyecto, que debe pasar por el proceso de control de cambios."
      },
      {
        id: 86,
        question: "Qué es el comite de control de cambios (CCB)?",
        options: {
          a: "Un grupo qué controla el acceso al edificio",
          b: "Un grupo formalmente establecido qué revisa, evalúa, aprueba o rechaza cambios al proyecto",
          c: "El departamento de seguridad informática",
          d: "El equipo de desarrollo de software"
        },
        correct: "b",
        explanation: "El CCB es un grupo formal responsable de revisar, evaluar, aprobar, retrasar o rechazar las solicitudes de cambio al proyecto y registrar las decisiones."
      },
      {
        id: 87,
        question: "Qué es un riesgo positivo (oportunidad)?",
        options: {
          a: "Un riesgo que no tiene impacto",
          b: "Un evento incierto qué, si ocurre, tendria un efecto positivo en los objetivos del proyecto",
          c: "Un riesgo qué ya ocurrio",
          d: "Un riesgo qué fue eliminado"
        },
        correct: "b",
        explanation: "Un riesgo positivo u oportunidad es un evento incierto que si ocurre tendria un impacto positivo. Las respuestas son: explotar, mejorar, compartir o aceptar."
      },
      {
        id: 88,
        question: "Qué es la gestión del alcance del proyecto?",
        options: {
          a: "Aumentar continuamente las funcionalidades",
          b: "Los procesos para asegurar que el proyecto incluya todo y solo el trabajo requerido",
          c: "Definir el presupuesto",
          d: "Gestionar los recursos humanos"
        },
        correct: "b",
        explanation: "La gestión del alcance incluye los procesos necesarios para asegurar que el proyecto incluya todo el trabajo requerido, y únicamente ese trabajo, para completarlo exitosamente."
      },
      {
        id: 89,
        question: "Qué son los activos de los procesos de la organización (OPA)?",
        options: {
          a: "Los bienes materiales de la empresa",
          b: "Los planes, procesos, politicas, procedimientos y bases de conocimiento de la organización",
          c: "Las cuentas bancarias",
          d: "Los equipos de computo"
        },
        correct: "b",
        explanation: "Los OPA son los planes, procesos, politicas, procedimientos, bases de conocimiento, lecciones aprendidas y plantillas propias de la organización qué influyen en el proyecto."
      },
      {
        id: 90,
        question: "Qué son los factores ambientales de la empresa (EEF)?",
        options: {
          a: "La temperatura de la oficina",
          b: "Condiciones internas y externas qué influyen en el proyecto cómo cultura, regulaciones, mercado y sistemas de información",
          c: "La contaminacion ambiental",
          d: "El mobiliario de la oficina"
        },
        correct: "b",
        explanation: "Los EEF son condiciones que no estan bajo el control del equipo del proyecto: cultura organizacional, regulaciones, condiciones de mercado, infraestructura existente, etc."
      },
      {
        id: 91,
        question: "Qué es la estimación paramétrica?",
        options: {
          a: "Estimar usando sentimientos",
          b: "Usar una relación estadistica entre datos historicos y otras variables para calcular estimaciones",
          c: "Copiar estimaciones de otro proyecto",
          d: "Estimar sin datos"
        },
        correct: "b",
        explanation: "La estimación paramétrica usa relaciones estadisticas entre datos historicos y variables del proyecto (ej: costo por metro cuadrado, horas por módulo) para calcular estimaciones."
      },
      {
        id: 92,
        question: "Qué es el diagrama PERT?",
        options: {
          a: "Un tipo de organigrama",
          b: "Una red qué muestra las actividades del proyecto cómo nodos conectados por flechas de dependencia",
          c: "Un diagrama de flujo de datos",
          d: "Un gráfico de costos"
        },
        correct: "b",
        explanation: "PERT (Program Evaluation and Review Technique) es una red qué muestra actividades cómo nodos conectados por flechas de dependencia, usada para calcular tiempos esperados."
      },
      {
        id: 93,
        question: "Qué es la gestión de la integración del proyecto?",
        options: {
          a: "Integrar nuevos miembros al equipo",
          b: "Los procesos qué unifican, consolidan y coordinan los diversos procesos y actividades de gestión del proyecto",
          c: "Integrar sistemas de software",
          d: "Unificar bases de datos"
        },
        correct: "b",
        explanation: "La gestión de la integración incluye los procesos qué identifican, definen, combinan, unifican y coordinan los diversos procesos y actividades de gestión del proyecto."
      },
      {
        id: 94,
        question: "Qué es el lag (retraso) en una relación de dependencia?",
        options: {
          a: "Un adelanto en la actividad",
          b: "El tiempo de espera obligatorio entre una actividad predecesora y su sucesora",
          c: "La holgura de la actividad",
          d: "El tiempo de buffering"
        },
        correct: "b",
        explanation: "El lag es el tiempo de espera obligatorio despues de qué termina la predecesora antes de qué pueda iniciar la sucesora. Ejemplo: esperar 3 días para que se seque el concreto."
      },
      {
        id: 95,
        question: "Qué es el lead (adelanto) en una relación de dependencia?",
        options: {
          a: "El lider del proyecto",
          b: "El tiempo en que una actividad sucesora puede adelantarse respecto a su predecesora",
          c: "Un tipo de cable de red",
          d: "La primera actividad del proyecto"
        },
        correct: "b",
        explanation: "El lead permite que una actividad sucesora comience antes de qué termine su predecesora. Ejemplo: iniciar las pruebas 2 días antes de terminar el desarrollo."
      },
      {
        id: 96,
        question: "Cuál NO es un grupo de procesos del PMBOK?",
        options: {
          a: "Inicio",
          b: "Análisis",
          c: "Ejecución",
          d: "Cierre"
        },
        correct: "b",
        explanation: "Los 5 grupos de procesos del PMBOK son: Inicio, Planificación, Ejecución, Monitoreo y Control, y Cierre. 'Análisis' no es un grupo de procesos."
      },
      {
        id: 97,
        question: "Qué es un riesgo residual?",
        options: {
          a: "Un riesgo eliminado",
          b: "El riesgo qué permanece despues de implementar las respuestas planificadas",
          c: "Un riesgo nuevo",
          d: "Un riesgo sin impacto"
        },
        correct: "b",
        explanation: "Un riesgo residual es el qué permanece despues de haber implementado las respuestas a los riesgos. No todos los riesgos pueden eliminarse completamente."
      },
      {
        id: 98,
        question: "Qué es un riesgo secundario?",
        options: {
          a: "Un riesgo de baja prioridad",
          b: "Un riesgo nuevo qué surge cómo resultado de implementar una respuesta a otro riesgo",
          c: "El segundo riesgo identificado",
          d: "Un riesgo del cliente"
        },
        correct: "b",
        explanation: "Un riesgo secundario es un nuevo riesgo qué surge directamente cómo consecuencia de implementar una respuesta a un riesgo original identificado."
      },
      {
        id: 99,
        question: "Qué es la Definition of Ready en Scrum?",
        options: {
          a: "La fecha de inicio del sprint",
          b: "Los criterios que una historia de usuario debe cumplir antes de ser seleccionada para un sprint",
          c: "La aprobacion del Product Owner",
          d: "Tener el ambiente de desarrollo listo"
        },
        correct: "b",
        explanation: "La Definition of Ready establece los criterios que una historia de usuario debe cumplir para ser considerada suficientemente clara y preparada para incluirse en un sprint."
      },
      {
        id: 100,
        question: "Qué es el refinamiento del backlog (Backlog Refinement)?",
        options: {
          a: "Eliminar el backlog",
          b: "La actividad continua de agregar detalle, estimaciones y priorizar los elementos del Product Backlog",
          c: "Crear un nuevo backlog",
          d: "Copiar el backlog de otro proyecto"
        },
        correct: "b",
        explanation: "El refinamiento del backlog es la actividad continua donde el equipo agrega detalles, estimaciones y reordena prioridades del Product Backlog para preparar futuros sprints."
      }
    ]
  },
  area3: {
    name: "Implementación de Sistemas de Información",
    questions: [
      {
        id: 1,
        question: "Un desarrollador necesita que distintos tipos de notificaciones (Email, SMS, Push) se instancien según configuración en tiempo de ejecución, sin que el código cliente conozca las clases concretas. ¿Qué patrón de diseño resuelve esto de forma más directa?",
        options: {
          a: "Singleton, porque garantiza una única instancia del gestor de notificaciones compartida en toda la aplicación",
          b: "Factory Method, porque delega la creación del objeto concreto a subclases o métodos especializados sin que el cliente conozca la clase exacta",
          c: "Strategy, porque permite intercambiar el algoritmo de envío en tiempo de ejecución sin modificar el código cliente",
          d: "Facade, porque proporciona una interfaz simplificada que oculta la complejidad del subsistema de notificaciones"
        },
        correct: "b",
        explanation: "Factory Method crea objetos sin que el cliente conozca la clase concreta: el método de fábrica decide qué clase instanciar. Strategy intercambia comportamiento (algoritmos) pero no abstrae la creación de objetos. Singleton restringe instancias a una sola pero no polimorfiza la creación. Facade simplifica interfaces existentes pero no crea objetos de tipos variables."
      },
      {
        id: 2,
        question: "Un equipo detecta que al combinar el módulo de pagos con el módulo de inventario aparecen errores que no existían al probar cada módulo por separado con mocks. ¿Qué tipo de prueba debería haberse ejecutado para detectar esto antes?",
        options: {
          a: "Prueba unitaria con mayor cobertura de ramas, porque los mocks no reflejan el comportamiento real",
          b: "Prueba de integración, porque verifica el comportamiento correcto cuando los módulos reales interactúan entre sí",
          c: "Prueba de regresión, porque detecta si cambios recientes en un módulo rompieron la funcionalidad del otro",
          d: "Prueba de aceptación UAT, porque el usuario final valida que el flujo de compra completo funcione"
        },
        correct: "b",
        explanation: "Las pruebas de integración verifican que módulos funcionen correctamente al combinarse usando implementaciones reales, detectando errores de contrato y comunicación. Las pruebas unitarias usan mocks que simulan dependencias, por lo que no revelan problemas de interacción real. Las pruebas de regresión verifican que cambios no rompan lo existente pero no detectan problemas de interfaz entre módulos nuevos. UAT valida requisitos de negocio, no contratos técnicos entre módulos."
      },
      {
        id: 3,
        question: "Una tabla 'Pedidos' almacena en una sola columna 'productos' el valor 'Laptop, Mouse, Teclado'. Las consultas por producto individual son complejas y al actualizar el precio de un producto se deben modificar múltiples filas. ¿Qué proceso resolvería este problema estructuralmente?",
        options: {
          a: "Indexación, creando un índice de texto completo sobre la columna 'productos' para acelerar las búsquedas",
          b: "Normalización, separando los valores multivaluados en filas atómicas para eliminar redundancia y anomalías de actualización",
          c: "Particionamiento horizontal, dividiendo la tabla en fragmentos más pequeños por rango de fechas de pedido",
          d: "Desnormalización, combinando tablas relacionadas para reducir la cantidad de JOINs en las consultas"
        },
        correct: "b",
        explanation: "La normalización resuelve el problema de fondo: la columna multivaluada viola la 1FN. Al atomizar los datos se eliminan anomalías de inserción, actualización y eliminación. La indexación mejora el rendimiento pero no corrige el diseño defectuoso. El particionamiento distribuye datos por volumen, no corrige valores múltiples. La desnormalización va en sentido contrario, aumentando redundancia intencionalmente para mejorar rendimiento de lectura."
      },
      {
        id: 4,
        question: "Se tiene la tabla INSCRIPCION(estudiante_id, curso_id, nombre_estudiante, creditos_curso) con clave primaria compuesta (estudiante_id, curso_id). 'nombre_estudiante' depende solo de 'estudiante_id' y 'creditos_curso' depende solo de 'curso_id'. ¿Qué forma normal se viola y cuál la corrige?",
        options: {
          a: "Se viola la 1FN porque los atributos nombre_estudiante y creditos_curso son compuestos; atomizarlos la corrige",
          b: "Se viola la 2FN porque ambos atributos no clave dependen solo de parte de la clave primaria compuesta; la 2FN exige dependencia de TODA la clave",
          c: "Se viola la 3FN porque nombre_estudiante genera una dependencia transitiva a través de estudiante_id hacia creditos_curso",
          d: "Se viola la BCNF porque estudiante_id y curso_id individualmente no son superclaves de la relación completa"
        },
        correct: "b",
        explanation: "La 2FN exige que todo atributo no clave dependa de TODA la clave primaria compuesta. 'nombre_estudiante' depende solo de 'estudiante_id' y 'creditos_curso' solo de 'curso_id': ambas son dependencias parciales que violan 2FN. La solución es descomponer en tablas separadas. La 3FN elimina dependencias transitivas entre atributos no clave, que es un problema distinto. La 1FN trata de atomicidad de valores, no de dependencias."
      },
      {
        id: 5,
        question: "En un sistema escolar, un Profesor puede impartir varios Cursos y un Curso puede ser impartido por varios Profesores en distintos semestres. ¿Qué tipo de relación modela esto correctamente y cómo se implementa en el modelo relacional?",
        options: {
          a: "Relación 1:N desde Profesor hacia Curso, añadiendo profesor_id como clave foránea en la tabla Cursos",
          b: "Relación M:N, implementada mediante una tabla intermedia (ej. Asignacion) que contiene las claves foráneas de ambas entidades y puede incluir atributos propios como semestre",
          c: "Relación 1:1 por semestre, porque cada asignación semestral vincula exactamente un profesor con un curso",
          d: "Relación recursiva en la tabla Profesores, porque un profesor puede supervisar a otros profesores que imparten cursos"
        },
        correct: "b",
        explanation: "Una relación M:N no puede representarse directamente en el modelo relacional; requiere una tabla pivote (junction table) con las claves foráneas de ambas entidades. Esta tabla puede tener atributos propios de la relación como 'semestre'. Una relación 1:N solo permitiría que un curso tuviera un único profesor. La relación 1:1 no captura la multiplicidad real. La relación recursiva modela entidades relacionadas consigo mismas, no entre dos entidades distintas."
      },
      {
        id: 6,
        question: "Un DBA ejecuta CREATE TABLE, ALTER TABLE ADD COLUMN y DROP INDEX. Un desarrollador ejecuta INSERT, UPDATE y DELETE. ¿A qué sublenguajes SQL pertenecen respectivamente estas instrucciones?",
        options: {
          a: "Ambos usan DML, porque todas las operaciones modifican el estado de la base de datos",
          b: "El DBA usa DDL (Data Definition Language) que define estructura; el desarrollador usa DML (Data Manipulation Language) que opera sobre datos",
          c: "El DBA usa DCL (Data Control Language) porque controla qué objetos existen; el desarrollador usa TCL porque sus cambios forman transacciones",
          d: "El DBA usa TCL porque DROP hace COMMIT implícito; el desarrollador usa DDL porque INSERT define nuevos registros en la estructura"
        },
        correct: "b",
        explanation: "DDL (CREATE, ALTER, DROP, TRUNCATE) define y modifica la estructura de objetos de la base de datos. DML (SELECT, INSERT, UPDATE, DELETE) opera sobre los datos almacenados. DCL (GRANT, REVOKE) gestiona permisos de acceso. TCL (COMMIT, ROLLBACK, SAVEPOINT) gestiona transacciones. Importante: en la mayoría de SGBD las instrucciones DDL realizan un COMMIT implícito y no pueden revertirse con ROLLBACK."
      },
      {
        id: 7,
        question: "En una aplicación web, la lógica de negocio, la presentación HTML y el manejo de solicitudes HTTP están mezclados en los mismos archivos PHP. Un arquitecto propone refactorizar usando un patrón que separe estas tres responsabilidades dentro de la misma aplicación. ¿Qué patrón es el más adecuado?",
        options: {
          a: "Microservicios, dividiendo cada función de negocio en servicios independientes con su propia base de datos y API",
          b: "MVC (Model-View-Controller), separando datos y lógica de negocio (Modelo), presentación (Vista) e intermediación de solicitudes (Controlador)",
          c: "SOA, organizando la funcionalidad como servicios reutilizables que se comunican mediante SOAP o REST",
          d: "MVVM (Model-View-ViewModel), usando data binding bidireccional para sincronizar automáticamente la Vista con el Modelo"
        },
        correct: "b",
        explanation: "MVC es el patrón estándar para separar las tres responsabilidades dentro de una aplicación: Modelo (datos/lógica), Vista (presentación) y Controlador (manejo de solicitudes). Microservicios y SOA son estilos arquitectónicos de alto nivel para sistemas distribuidos, no para organización interna de código. MVVM es una variante orientada a data binding bidireccional, común en Angular o WPF, no el estándar para aplicaciones web backend tradicionales."
      },
      {
        id: 8,
        question: "Una clase 'GestorReportes' genera PDFs, envía notificaciones por email y registra auditoría en base de datos. Cada vez que cambia el formato PDF, el equipo también debe revisar la lógica de email por efectos secundarios. ¿Qué principio SOLID se viola principalmente?",
        options: {
          a: "Open/Closed Principle, porque la clase debe estar cerrada para modificación cuando cambia el formato PDF",
          b: "Single Responsibility Principle, porque la clase tiene múltiples razones para cambiar: formato, notificaciones y auditoría",
          c: "Liskov Substitution Principle, porque las subclases de GestorReportes no pueden sustituir a la clase base sin alterar el comportamiento",
          d: "Interface Segregation Principle, porque los clientes dependen de métodos de GestorReportes que no necesitan usar"
        },
        correct: "b",
        explanation: "SRP establece que una clase debe tener una única razón para cambiar. 'GestorReportes' tiene al menos tres responsabilidades independientes: generación de PDF, envío de email y auditoría. OCP también podría discutirse, pero la violación primaria es SRP: múltiples responsabilidades en la misma clase producen acoplamiento que hace que cambios en un área afecten otras. La solución es separar en clases GeneradorPDF, NotificadorEmail y RegistroAuditoria."
      },
      {
        id: 9,
        question: "El módulo de autenticación pasa todas sus pruebas unitarias con mocks, pero al desplegarlo junto al módulo de sesiones falla la propagación del token JWT. ¿Qué tipo de prueba habría detectado esto, y por qué las unitarias no lo detectaron?",
        options: {
          a: "Prueba de regresión, porque compara el comportamiento actual del módulo con una versión anterior estable",
          b: "Prueba de integración, porque las unitarias usan mocks que simulan dependencias y no detectan problemas en la interfaz real entre módulos",
          c: "Prueba de aceptación UAT, porque el usuario final es quien valida que el token funcione al iniciar sesión",
          d: "Prueba de sistema end-to-end, porque solo validando el flujo completo desde el navegador se detecta el fallo"
        },
        correct: "b",
        explanation: "Las pruebas de integración usan implementaciones reales y verifican las interacciones entre módulos, detectando errores de contrato, serialización y comunicación. Las pruebas unitarias reemplazan dependencias con mocks, por lo que no revelan fallos en la interfaz real entre módulos. Las pruebas de regresión verifican que cambios no rompan lo existente pero requieren que la integración ya funcione. Las pruebas end-to-end validan flujos completos pero son costosas para aislar este tipo de error puntual."
      },
      {
        id: 10,
        question: "Una API usa HTTP, URIs para identificar recursos y métodos estándar (GET, POST, PUT, DELETE), pero el servidor guarda el estado de sesión del cliente entre solicitudes. ¿Qué restricción fundamental de REST se viola?",
        options: {
          a: "Interfaz uniforme, porque los recursos no están correctamente identificados por URIs consistentes",
          b: "Sin estado (Stateless), porque cada solicitud debe ser autosuficiente y el servidor no debe conservar contexto de sesión del cliente entre llamadas",
          c: "Sistema en capas, porque el servidor de sesiones introduce una capa intermedia que el cliente no debería conocer",
          d: "Caché, porque las respuestas con estado de sesión no pueden etiquetarse correctamente como cacheables"
        },
        correct: "b",
        explanation: "REST exige Stateless: cada solicitud debe contener toda la información necesaria (tokens, credenciales) para ser procesada; el servidor no guarda estado de sesión del cliente entre llamadas. Esto mejora escalabilidad horizontal. La interfaz uniforme trata de URIs y métodos HTTP consistentes. El sistema en capas permite intermediarios transparentes. El caché define políticas de almacenamiento de respuestas, no el manejo de sesiones."
      },
      {
        id: 11,
        question: "Un formulario de login construye la consulta: SELECT * FROM usuarios WHERE user='\" + input + \"'. Un atacante ingresa: ' OR '1'='1. ¿Qué vulnerabilidad explota esto y cuál es la contramedida técnica más efectiva?",
        options: {
          a: "XSS (Cross-Site Scripting); la contramedida es escapar caracteres HTML en la salida del servidor",
          b: "Inyección SQL; la contramedida más efectiva es usar consultas parametrizadas (prepared statements) que separan datos de instrucciones SQL",
          c: "CSRF (Cross-Site Request Forgery); la contramedida es validar el origen de las solicitudes con tokens anti-CSRF",
          d: "Inyección SQL; la contramedida más efectiva es filtrar los caracteres especiales como comillas simples y guiones en la entrada del usuario"
        },
        correct: "b",
        explanation: "La inyección SQL permite manipular la consulta insertando SQL en campos de entrada. Las consultas parametrizadas (prepared statements) son la contramedida más efectiva porque el driver de base de datos trata los parámetros siempre como datos, nunca como código SQL ejecutable, independientemente de su contenido. Filtrar/escapar caracteres es una mitigación superficial que puede eludirse. XSS ataca el navegador del usuario, no la base de datos. CSRF forja solicitudes autenticadas."
      },
      {
        id: 12,
        question: "Dos desarrolladores editan el mismo archivo simultáneamente. Al subir, uno sobreescribe los cambios del otro. ¿Qué herramienta técnica resuelve estructuralmente este problema en equipos de desarrollo?",
        options: {
          a: "Un sistema de ticketing como Jira para asignar archivos únicos a cada desarrollador y evitar trabajo duplicado",
          b: "Un sistema de control de versiones distribuido como Git, que rastrea cambios, gestiona ramas paralelas y detecta conflictos antes de fusionar",
          c: "Un servidor FTP con carpetas separadas por desarrollador para aislar los cambios de cada uno hasta integración manual",
          d: "Una wiki de documentación que registre qué archivos modifica cada desarrollador para coordinar manualmente los cambios"
        },
        correct: "b",
        explanation: "Git y sistemas de control de versiones distribuidos rastrean el historial completo, permiten ramas de desarrollo paralelas y detectan conflictos al fusionar (merge), impidiendo que un desarrollador sobreescriba el trabajo de otro sin advertencia. Jira gestiona tareas de proyecto pero no el código fuente. FTP carece de mecanismos de fusión y detección de conflictos. Una wiki documenta pero no gestiona versiones de código."
      },
      {
        id: 13,
        question: "Un sistema de streaming de video en vivo usa UDP; un sistema bancario de transferencias usa TCP. ¿Cuál es la justificación técnica correcta para esta diferencia?",
        options: {
          a: "UDP tiene cifrado nativo que protege el video en tránsito; TCP requiere TLS adicional para asegurar transacciones bancarias",
          b: "UDP es más rápido porque no garantiza entrega ni orden, aceptable para video donde un frame perdido es preferible a pausar; TCP garantiza entrega ordenada y sin pérdidas, crítico para integridad financiera",
          c: "UDP opera en la capa de red (capa 3) del modelo OSI reduciendo latencia; TCP opera en capa de transporte (capa 4) añadiendo sobrecarga de reordenamiento",
          d: "UDP permite conexiones simultáneas ilimitadas para múltiples viewers; TCP limita las conexiones concurrentes debido al handshake de tres vías"
        },
        correct: "b",
        explanation: "UDP no establece conexión, no reordena paquetes ni retransmite pérdidas: mayor velocidad pero sin garantía de entrega. En streaming, un frame perdido es aceptable antes que detener el flujo. TCP realiza handshake de tres vías, numera y reordena paquetes, y retransmite pérdidas: garantía completa de integridad, esencial en transacciones financieras. Ambos protocolos operan en la capa 4 (Transporte) del modelo OSI. Ninguno tiene cifrado nativo; ambos pueden usar TLS por encima."
      },
      {
        id: 14,
        question: "Un router recibe un paquete con destino 10.0.0.5 desde la red 192.168.1.0/24 y consulta su tabla de rutas para reenviarlo. ¿En qué capa del modelo OSI ocurre esta decisión de enrutamiento?",
        options: {
          a: "Capa 2 (Enlace de datos), porque ARP resuelve la dirección MAC del siguiente salto para reenviar la trama en la red local",
          b: "Capa 3 (Red), porque IP y protocolos como OSPF determinan la ruta óptima entre redes usando tablas de enrutamiento con direcciones lógicas",
          c: "Capa 4 (Transporte), porque TCP establece la conexión extremo a extremo y controla el reenvío fiable de segmentos entre redes distintas",
          d: "Capa 5 (Sesión), porque el protocolo de sesión coordina el diálogo entre los nodos de origen y destino a través de redes"
        },
        correct: "b",
        explanation: "La Capa 3 (Red) toma las decisiones de enrutamiento usando direcciones IP lógicas; OSPF y BGP calculan rutas óptimas con tablas de enrutamiento. La Capa 2 usa ARP y MAC para entrega dentro de la misma red local, no entre redes distintas. TCP (Capa 4) gestiona fiabilidad y control de flujo extremo a extremo, no el enrutamiento entre redes. La Capa 5 gestiona establecimiento y terminación de sesiones de comunicación."
      },
      {
        id: 15,
        question: "Qué es un ORM (Object-Relational Mapping)?",
        options: {
          a: "Un tipo de base de datos",
          b: "Una técnica qué convierte datos entre sistemas de tipos incompatibles mediante objetos en lenguaje orientado a objetos",
          c: "Un tipo de servidor web",
          d: "Un protocolo de comunicación"
        },
        correct: "b",
        explanation: "Un ORM mapea tablas de base de datos relacional a clases/objetos en lenguaje de programación, permitiendo manipular datos usando objetos en lugar de SQL directo."
      },
      {
        id: 16,
        question: "Qué tipo de base de datos NoSQL almacena datos cómo documentos JSON/BSON?",
        options: {
          a: "Clave-valor (Redis)",
          b: "Documental (MongoDB)",
          c: "Columnar (Cassandra)",
          d: "Grafos (Neo4j)"
        },
        correct: "b",
        explanation: "Las bases de datos documentales como MongoDB almacenan datos cómo documentos JSON/BSON flexibles, permitiendo estructuras anidadas y esquemas dinámicos."
      },
      {
        id: 17,
        question: "Qué patrón de diseño garantiza que una clase tenga una única instancia global?",
        options: {
          a: "Factory",
          b: "Singleton",
          c: "Observer",
          d: "Decorator"
        },
        correct: "b",
        explanation: "Singleton restringe la instanciación de una clase a un solo objeto, proporcionando un punto de acceso global a esa instancia única."
      },
      {
        id: 18,
        question: "Qué principio de programación orientada a objetos permite que una clase herede atributos y métodos de otra?",
        options: {
          a: "Encapsulamiento",
          b: "Herencia",
          c: "Polimorfismo",
          d: "Abstracción"
        },
        correct: "b",
        explanation: "La herencia permite que una clase (hija/derivada) herede atributos y métodos de otra clase (padre/base), promoviendo la reutilizacion de código."
      },
      {
        id: 19,
        question: "Qué es el polimorfismo en programación orientada a objetos?",
        options: {
          a: "Ocultar datos internos",
          b: "La capacidad de objetos de diferentes clases de responder al mismo mensaje/método de diferentes formas",
          c: "Crear múltiples instancias",
          d: "Dividir una clase en dos"
        },
        correct: "b",
        explanation: "El polimorfismo permite qué objetos de diferentes clases respondan a la misma interfaz/método de maneras distintas, según su tipo específico."
      },
      {
        id: 20,
        question: "Qué tipo de testing realiza el usuario final para verificar que el sistema cumple con sus requisitos?",
        options: {
          a: "Prueba unitaria",
          b: "Prueba de aceptacion del usuario (UAT)",
          c: "Prueba de carga",
          d: "Prueba de regresion"
        },
        correct: "b",
        explanation: "Las pruebas UAT son realizadas por usuarios finales para verificar que el sistema cumple con los requisitos de negocio y es apto para su uso en producción."
      },
      {
        id: 21,
        question: "Qué es la metodología TDD (Test-Driven Development)?",
        options: {
          a: "Probar despues de programar",
          b: "Escribir las pruebas antes del código de producción y luego implementar el código para pasar las pruebas",
          c: "Probar solo en producción",
          d: "No hacer pruebas"
        },
        correct: "b",
        explanation: "TDD sigue el ciclo Red-Green-Refactor: escribir una prueba qué falle (Red), escribir el mínimo código para que pase (Green), y refactorizar manteniendo las pruebas."
      },
      {
        id: 22,
        question: "Qué protocolo seguro se usa para transferir páginas web cifradas?",
        options: {
          a: "HTTP",
          b: "HTTPS",
          c: "FTP",
          d: "SMTP"
        },
        correct: "b",
        explanation: "HTTPS (HTTP Secure) usa TLS/SSL para cifrar la comunicación entre el navegador y el servidor web, protegiendo la confidencialidad e integridad de los datos."
      },
      {
        id: 23,
        question: "Qué es un contenedor Docker?",
        options: {
          a: "Un servidor físico",
          b: "Una unidad ligera y portátil qué empaqueta una aplicación con todas sus dependencias",
          c: "Un tipo de maquina virtual",
          d: "Un dispositivo de almacenamiento"
        },
        correct: "b",
        explanation: "Un contenedor Docker empaqueta una aplicación con todas sus dependencias en una unidad estándar, ligera y portátil que se ejecuta de forma aislada y consistente."
      },
      {
        id: 24,
        question: "Qué es la arquitectura de microservicios?",
        options: {
          a: "Una aplicación muy pequeña",
          b: "Un estilo arquitectonico qué estructura una aplicación cómo colección de servicios pequeños, independientes y desplegables",
          c: "Usar servidores micro",
          d: "Programar en lenguaje micro"
        },
        correct: "b",
        explanation: "Los microservicios dividen una aplicación en servicios pequeños, independientes, con su propia base de datos, desplegables por separado y comunicados vía APIs."
      },
      {
        id: 25,
        question: "Qué es Git y para que se utiliza?",
        options: {
          a: "Un editor de código",
          b: "Un sistema de control de versiones distribuido para rastrear cambios en el código fuente",
          c: "Un compilador",
          d: "Un servidor web"
        },
        correct: "b",
        explanation: "Git es un sistema de control de versiones distribuido qué rastrea cambios en archivos, permite colaboración y mantiene un historial completo de modificaciones."
      },
      {
        id: 26,
        question: "Qué tipo de join en SQL devuelve solo los registros qué tienen coincidencia en ambas tablas?",
        options: {
          a: "LEFT JOIN",
          b: "INNER JOIN",
          c: "RIGHT JOIN",
          d: "FULL OUTER JOIN"
        },
        correct: "b",
        explanation: "INNER JOIN devuelve solo los registros qué tienen valores coincidentes en ambas tablas, excluyendo los registros sin correspondencia."
      },
      {
        id: 27,
        question: "Qué es un indice en una base de datos?",
        options: {
          a: "Una tabla de contenidos del manual",
          b: "Una estructura de datos qué mejora la velocidad de las consultas sobre una tabla",
          c: "Un número secuencial asignado a registros",
          d: "Un tipo de clave primaria"
        },
        correct: "b",
        explanation: "Un indice es una estructura de datos (generalmente B-tree) qué acelera la busqueda y recuperación de registros en una tabla, a costa de espacio y tiempo de escritura."
      },
      {
        id: 28,
        question: "Qué es ACID en el contexto de bases de datos?",
        options: {
          a: "Un tipo de ataque informatico",
          b: "Propiedades qué garantizan la fiabilidad de las transacciones: Atomicidad, Consistencia, Aislamiento, Durabilidad",
          c: "Un lenguaje de consultas",
          d: "Un tipo de base de datos"
        },
        correct: "b",
        explanation: "ACID son las propiedades qué garantizan que las transacciones sean fiables: Atomicidad (todo o nada), Consistencia, Aislamiento (concurrencia) y Durabilidad (persistencia)."
      },
      {
        id: 29,
        question: "Qué es el encapsulamiento en POO?",
        options: {
          a: "Comprimir el código fuente",
          b: "Ocultar los detalles internos de un objeto y exponer solo una interfaz pública",
          c: "Encriptar los datos",
          d: "Crear múltiples copias de un objeto"
        },
        correct: "b",
        explanation: "El encapsulamiento oculta el estado interno y los detalles de implementación de un objeto, exponiendo solo una interfaz pública controlada para interactuar con el."
      },
      {
        id: 30,
        question: "Qué es una transacción en base de datos?",
        options: {
          a: "Una compra en línea",
          b: "Una unidad lógica de trabajo que debe completarse en su totalidad o no ejecutarse en absoluto",
          c: "Una consulta SELECT",
          d: "Un respaldo de datos"
        },
        correct: "b",
        explanation: "Una transacción es una unidad lógica de trabajo qué agrupa operaciones que deben ejecutarse completamente (COMMIT) o no ejecutarse en absoluto (ROLLBACK)."
      },
      {
        id: 31,
        question: "Qué tipo de prueba verifica el rendimiento del sistema bajo carga pesada?",
        options: {
          a: "Prueba funcional",
          b: "Prueba de estres/carga",
          c: "Prueba unitaria",
          d: "Prueba de usabilidad"
        },
        correct: "b",
        explanation: "Las pruebas de estres/carga evaluan el comportamiento y rendimiento del sistema bajo condiciones de alta demanda, identificando cuellos de botella y limites."
      },
      {
        id: 32,
        question: "Qué es XSS (Cross-Site Scripting)?",
        options: {
          a: "Un framework de JavaScript",
          b: "Una vulnerabilidad que permite inyectar scripts maliciosos en páginas web vistas por otros usuarios",
          c: "Un protocolo de comunicación",
          d: "Un tipo de CSS avanzado"
        },
        correct: "b",
        explanation: "XSS permite a atacantes inyectar scripts maliciosos en páginas web qué son ejecutados en el navegador de otros usuarios, pudiendo robar sesiones o datos."
      },
      {
        id: 33,
        question: "Qué es la abstraccion en programación orientada a objetos?",
        options: {
          a: "Hacer el código invisible",
          b: "Representar las caracteristicas esenciales de un objeto ocultando los detalles de implementación",
          c: "Eliminar clases innecesarias",
          d: "Copiar objetos"
        },
        correct: "b",
        explanation: "La abstraccion modela las caracteristicas esenciales de un objeto relevantes para el contexto, ocultando los detalles complejos de implementación."
      },
      {
        id: 34,
        question: "Qué tipo de diagrama UML muestra la interacción entre objetos a lo largo del tiempo?",
        options: {
          a: "Diagrama de clases",
          b: "Diagrama de secuencia",
          c: "Diagrama de componentes",
          d: "Diagrama de despliegue"
        },
        correct: "b",
        explanation: "El diagrama de secuencia muestra como los objetos interactuan entre si a través de mensajes ordenados cronológicamente en una línea de tiempo vertical."
      },
      {
        id: 35,
        question: "Qué es la refactorización de código?",
        options: {
          a: "Reescribir todo el código desde cero",
          b: "Reestructurar el código existente sin cambiar su comportamiento externo para mejorar su calidad interna",
          c: "Agregar nuevas funcionalidades",
          d: "Compilar el código de nuevo"
        },
        correct: "b",
        explanation: "La refactorización mejora la estructura interna del código (legibilidad, mantenibilidad, diseño) sin alterar su comportamiento externo observable."
      },
      {
        id: 36,
        question: "Qué es un stored procedure (procedimiento almacenado)?",
        options: {
          a: "Un archivo guardado en el servidor",
          b: "Un conjunto de instrucciones SQL precompiladas almacenadas en la base de datos que se ejecutan como una unidad",
          c: "Un procedimiento de respaldo",
          d: "Un manual de operaciones"
        },
        correct: "b",
        explanation: "Un stored procedure es un conjunto de instrucciones SQL precompiladas y almacenadas en el servidor de base de datos, qué puede ejecutarse con una sola llamada."
      },
      {
        id: 37,
        question: "Qué es un trigger (disparador) en base de datos?",
        options: {
          a: "Un boton en la interfaz",
          b: "Un procedimiento que se ejecuta automáticamente en respuesta a eventos cómo INSERT, UPDATE o DELETE",
          c: "Un tipo de indice",
          d: "Una restricción de integridad"
        },
        correct: "b",
        explanation: "Un trigger es un procedimiento almacenado que se ejecuta automáticamente cuando ocurre un evento específico (INSERT, UPDATE, DELETE) en una tabla."
      },
      {
        id: 38,
        question: "Qué principio SOLID dice que las clases deben estar abiertas para extensión pero cerradas para modificación?",
        options: {
          a: "Single Responsibility",
          b: "Open/Closed",
          c: "Liskov Substitution",
          d: "Dependency Inversion"
        },
        correct: "b",
        explanation: "Open/Closed Principle establece que las entidades de software deben estar abiertas para extensión (agregar funcionalidad) pero cerradas para modificación (no cambiar código existente)."
      },
      {
        id: 39,
        question: "Qué es una vista (view) en base de datos?",
        options: {
          a: "La pantalla del monitor",
          b: "Una tabla virtual basada en el resultado de una consulta SQL almacenada",
          c: "Un tipo de indice",
          d: "Un respaldo de la tabla"
        },
        correct: "b",
        explanation: "Una vista es una tabla virtual definida por una consulta SQL almacenada. No almacena datos propios, sino que muestra datos derivados de otras tablas."
      },
      {
        id: 40,
        question: "Qué es la clave foranea (foreign key)?",
        options: {
          a: "Una clave de cifrado",
          b: "Un campo qué hace referencia a la clave primaria de otra tabla, estableciendo una relación",
          c: "Una clave de acceso al sistema",
          d: "La clave principal de la tabla"
        },
        correct: "b",
        explanation: "Una foreign key es un campo (o conjunto de campos) qué referencia la clave primaria de otra tabla, estableciendo y manteniendo la integridad referencial."
      },
      {
        id: 41,
        question: "Qué comando SQL se usa para eliminar registros de una tabla?",
        options: {
          a: "REMOVE",
          b: "DELETE",
          c: "DROP",
          d: "ERASE"
        },
        correct: "b",
        explanation: "DELETE FROM tabla WHERE condicion elimina registros específicos. DROP elimina la estructura completa de la tabla. DELETE es DML, DROP es DDL."
      },
      {
        id: 42,
        question: "Qué es una interfaz en programación orientada a objetos?",
        options: {
          a: "La pantalla del usuario",
          b: "Un contrato que define los métodos que una clase debe implementar sin proporcionar la implementación",
          c: "Un tipo de clase abstracta",
          d: "Un formulario web"
        },
        correct: "b",
        explanation: "Una interfaz define un contrato con métodos que las clases que la implementen deben proporcionar. Define el 'qué' pero no el 'cómo'."
      },
      {
        id: 43,
        question: "Qué es la arquitectura SOA (Service-Oriented Architecture)?",
        options: {
          a: "Un sistema operativo avanzado",
          b: "Un estilo arquitectonico donde los componentes de software proporcionan servicios a otros componentes vía red",
          c: "Un tipo de servidor",
          d: "Un lenguaje de programación"
        },
        correct: "b",
        explanation: "SOA es un estilo arquitectonico donde la funcionalidad se organiza cómo servicios independientes y reutilizables que se comunican a través de protocolos estándar."
      },
      {
        id: 44,
        question: "Qué es un webhook?",
        options: {
          a: "Un gancho de pesca digital",
          b: "Un mecanismo dónde un servidor envia datos automáticamente a otra aplicación cuando ocurre un evento",
          c: "Un tipo de virus",
          d: "Un enlace web roto"
        },
        correct: "b",
        explanation: "Un webhook es un callback HTTP qué envia datos automáticamente de un servidor a otro cuando ocurre un evento específico, permitiendo comunicación en tiempo real."
      },
      {
        id: 45,
        question: "Qué es GraphQL?",
        options: {
          a: "Un tipo de base de datos de grafos",
          b: "Un lenguaje de consulta para APIs que permite al cliente solicitar exactamente los datos qué necesita",
          c: "Un lenguaje de programación",
          d: "Un sistema de gráficos 3D"
        },
        correct: "b",
        explanation: "GraphQL es un lenguaje de consulta para APIs que permite al cliente especificar exactamente qué datos necesita, evitando over-fetching y under-fetching."
      },
      {
        id: 46,
        question: "Qué es un middleware en desarrollo web?",
        options: {
          a: "Hardware intermedio",
          b: "Software qué actúa como intermediario entre diferentes aplicaciones, servicios o entre el request y el response",
          c: "Un cable de red",
          d: "Un tipo de monitor"
        },
        correct: "b",
        explanation: "Un middleware es software qué actúa como intermediario procesando requests y responses entre el cliente y la aplicación, ejecutando lógica cómo autenticación o logging."
      },
      {
        id: 47,
        question: "Qué es CORS (Cross-Origin Resource Sharing)?",
        options: {
          a: "Un tipo de base de datos",
          b: "Un mecanismo de seguridad del navegador qué controla las solicitudes HTTP entre diferentes origenes",
          c: "Un framework de CSS",
          d: "Un lenguaje de programación"
        },
        correct: "b",
        explanation: "CORS es un mecanismo de seguridad qué usa headers HTTP para indicar si un navegador debe permitir solicitudes de recursos desde un origen diferente al del servidor."
      },
      {
        id: 48,
        question: "Qué es la inyección de dependencias (Dependency Injection)?",
        options: {
          a: "Instalar dependencias con npm",
          b: "Un patrón donde las dependencias de un objeto se proporcionan externamente en lugar de crearlas internamente",
          c: "Inyectar código malicioso",
          d: "Agregar librerias al proyecto"
        },
        correct: "b",
        explanation: "La inyección de dependencias proporciona las dependencias de un objeto desde afuera en lugar de que el objeto las cree, facilitando el testing y desacoplamiento."
      },
      {
        id: 49,
        question: "Qué es un deadlock (interbloqueo) en bases de datos?",
        options: {
          a: "Una contraseña bloqueada",
          b: "Una situacion dónde dos o más transacciones se bloquean mutuamente esperando recursos del otro",
          c: "Un error de conexión",
          d: "Una tabla corrupta"
        },
        correct: "b",
        explanation: "Un deadlock ocurre cuándo dos o más transacciones se bloquean mutuamente, cada una esperando que la otra libere un recurso qué necesita para continuar."
      },
      {
        id: 50,
        question: "Qué es un patrón de diseño Observer?",
        options: {
          a: "Un patrón de vigilancia de seguridad",
          b: "Un patrón dónde un objeto notifica automáticamente a sus dependientes cuándo cambia su estado",
          c: "Un patrón de observación de logs",
          d: "Un patrón de monitoreo de red"
        },
        correct: "b",
        explanation: "El patrón Observer define una dependencia uno-a-muchos dónde cuando un objeto (sujeto) cambia de estado, todos sus dependientes (observadores) son notificados automáticamente."
      },
      {
        id: 51,
        question: "Qué método HTTP se usa para actualizar parcialmente un recurso?",
        options: {
          a: "PUT",
          b: "PATCH",
          c: "POST",
          d: "UPDATE"
        },
        correct: "b",
        explanation: "PATCH se usa para actualizaciones parciales de un recurso. PUT reemplaza el recurso completo. POST crea un nuevo recurso. UPDATE no es un método HTTP estándar."
      },
      {
        id: 52,
        question: "Qué es un ORM cómo Hibernate o Entity Framework?",
        options: {
          a: "Un tipo de base de datos",
          b: "Frameworks qué mapean objetos de programación a tablas de bases de datos relacionales",
          c: "Servidores de aplicaciones",
          d: "Sistemas operativos"
        },
        correct: "b",
        explanation: "Hibernate (Java) y Entity Framework (.NET) son ORMs qué mapean automáticamente clases a tablas, permitiendo trabajar con objetos en lugar de SQL directo."
      },
      {
        id: 53,
        question: "Qué es la tercera forma normal (3FN)?",
        options: {
          a: "Qué todos los campos sean numéricos",
          b: "Qué no existan dependencias transitivas entre atributos no clave",
          c: "Qué la tabla tenga tres columnas",
          d: "Qué se creen tres indices"
        },
        correct: "b",
        explanation: "La 3FN elimina dependencias transitivas: ningun atributo no clave debe depender de otro atributo no clave. Debe cumplir 1FN y 2FN previamente."
      },
      {
        id: 54,
        question: "Qué es un diagrama de clases UML?",
        options: {
          a: "Un diagrama de la red de la empresa",
          b: "Un diagrama qué muestra las clases del sistema, sus atributos, métodos y relaciones entre ellas",
          c: "Un horario de clases",
          d: "Un diagrama de procesos"
        },
        correct: "b",
        explanation: "El diagrama de clases muestra la estructura estatica del sistema: las clases con sus atributos y métodos, y las relaciones (herencia, asociacion, composicion) entre ellas."
      },
      {
        id: 55,
        question: "Qué es el patrón de diseño Strategy?",
        options: {
          a: "Una estrategia de marketing",
          b: "Un patrón que define una familia de algoritmos intercambiables encapsulados en clases separadas",
          c: "Un plan de proyecto",
          d: "Una estrategia de base de datos"
        },
        correct: "b",
        explanation: "Strategy define una familia de algoritmos, los encapsula en clases separadas y los hace intercambiables. El algoritmo puede variar independientemente del cliente."
      },
      {
        id: 56,
        question: "Qué es la serialización de datos?",
        options: {
          a: "Numerar los datos secuencialmente",
          b: "Convertir un objeto en un formato qué pueda ser almacenado o transmitido y luego reconstruido",
          c: "Ordenar datos alfabeticamente",
          d: "Cifrar los datos"
        },
        correct: "b",
        explanation: "La serialización convierte un objeto en memoria a un formato (JSON, XML, binario) qué puede almacenarse o transmitirse, y luego deserializarse para reconstruir el objeto."
      },
      {
        id: 57,
        question: "Qué es una subred (subnet)?",
        options: {
          a: "Una red social",
          b: "Una division lógica de una red IP en segmentos más pequeños",
          c: "Una red de respaldo",
          d: "Una red submarina"
        },
        correct: "b",
        explanation: "Una subred es una division lógica de una red IP en segmentos más pequeños usando mascaras de subred, mejorando la seguridad, rendimiento y gestión de la red."
      },
      {
        id: 58,
        question: "Qué es JWT (JSON Web Token)?",
        options: {
          a: "Un tipo de base de datos JSON",
          b: "Un estándar para crear tokens de acceso que permiten autenticación y autorización entre partes",
          c: "Un framework de JavaScript",
          d: "Un protocolo de red"
        },
        correct: "b",
        explanation: "JWT es un estándar abierto que define un formato compacto y autocontenido para transmitir información de forma segura entre partes como un token firmado."
      },
      {
        id: 59,
        question: "Qué es una cola de mensajes (message queue)?",
        options: {
          a: "Una fila de personas esperando",
          b: "Un componente que permite comunicación asincrona entre servicios almacenando mensajes temporalmente",
          c: "Una carpeta de correo",
          d: "Un tipo de base de datos"
        },
        correct: "b",
        explanation: "Una cola de mensajes (RabbitMQ, Kafka) permite comunicación asincrona entre servicios, almacenando mensajes hasta que el consumidor los procese."
      },
      {
        id: 60,
        question: "Qué es la cobertura de código (code coverage)?",
        options: {
          a: "La cantidad de comentarios en el código",
          b: "La métrica qué indica el porcentaje de código ejecutado durante las pruebas",
          c: "El número de lineas de código",
          d: "La documentación del código"
        },
        correct: "b",
        explanation: "La cobertura de código mide qué porcentaje del código fuente es ejecutado por las pruebas automatizadas, indicando cuanto del código ha sido probado."
      },
      {
        id: 61,
        question: "Qué es un proxy inverso (reverse proxy)?",
        options: {
          a: "Un servidor qué navega por internet en nombre del usuario",
          b: "Un servidor qué recibe solicitudes de clientes y las reenvia a servidores backend internos",
          c: "Un tipo de VPN",
          d: "Un firewall"
        },
        correct: "b",
        explanation: "Un reverse proxy (Nginx, HAProxy) recibe solicitudes de clientes y las distribuye a servidores backend, proporcionando balanceo de carga, cache y seguridad."
      },
      {
        id: 62,
        question: "Qué es el patrón de diseño Decorator?",
        options: {
          a: "Un patrón para disenar interfaces bonitas",
          b: "Un patrón qué agrega responsabilidades adicionales a un objeto dinamicamente sin modificar su estructura",
          c: "Un patrón de diseño gráfico",
          d: "Un patrón para decorar páginas web"
        },
        correct: "b",
        explanation: "El patrón Decorator agrega responsabilidades a un objeto dinamicamente envolviendolo en un objeto decorador, sin modificar la clase original."
      },
      {
        id: 63,
        question: "Qué es la programación funcional?",
        options: {
          a: "Programar funciones matematicas",
          b: "Un paradigma qué trata la computación cómo evaluación de funciones puras evitando estado mutable y efectos secundarios",
          c: "Programar de forma funcional y práctica",
          d: "Usar solo funciones sin clases"
        },
        correct: "b",
        explanation: "La programación funcional es un paradigma basado en funciones puras (sin efectos secundarios), inmutabilidad y composicion de funciones, evitando el estado mutable."
      },
      {
        id: 64,
        question: "Qué es el protocolo DNS?",
        options: {
          a: "Un protocolo de seguridad",
          b: "Un sistema qué traduce nombres de dominio legibles por humanos a direcciones IP numericas",
          c: "Un tipo de base de datos",
          d: "Un protocolo de transferencia de archivos"
        },
        correct: "b",
        explanation: "DNS (Domain Name System) es el servicio qué traduce nombres de dominio (google.com) a direcciones IP (142.250.80.46) para que los dispositivos puedan comunicarse."
      },
      {
        id: 65,
        question: "Qué es un balanceador de carga (load balancer)?",
        options: {
          a: "Un dispositivo para medir peso",
          b: "Un componente qué distribuye el tráfico de red entre múltiples servidores para optimizar rendimiento",
          c: "Un tipo de UPS",
          d: "Un regulador de voltaje"
        },
        correct: "b",
        explanation: "Un load balancer distribuye el tráfico entrante entre múltiples servidores, mejorando la disponibilidad, rendimiento y tolerancia a fallos de las aplicaciones."
      },
      {
        id: 66,
        question: "Qué es Redis?",
        options: {
          a: "Un sistema operativo",
          b: "Una base de datos en memoria clave-valor usada como cache, broker de mensajes y almacen de datos",
          c: "Un lenguaje de programación",
          d: "Un framework web"
        },
        correct: "b",
        explanation: "Redis es un almacen de datos en memoria tipo clave-valor, extremadamente rápido, usado como cache, cola de mensajes, sesiones y base de datos temporal."
      },
      {
        id: 67,
        question: "Qué es el versionado semántico (SemVer)?",
        options: {
          a: "Poner fechas a las versiones",
          b: "Un sistema de versionado con formato MAJOR.MINOR.PATCH dónde cada número tiene un significado específico",
          c: "Nombrar versiones con letras",
          d: "Usar nombres de animales para versiones"
        },
        correct: "b",
        explanation: "SemVer usa MAJOR.MINOR.PATCH: MAJOR para cambios incompatibles, MINOR para funcionalidad nueva compatible, PATCH para correcciones compatibles."
      },
      {
        id: 68,
        question: "Qué es una clase abstracta?",
        options: {
          a: "Una clase sin atributos",
          b: "Una clase que no puede instanciarse directamente y puede contener métodos abstractos que deben ser implementados por subclases",
          c: "Una clase vacia",
          d: "Una clase obsoleta"
        },
        correct: "b",
        explanation: "Una clase abstracta no puede instanciarse directamente y sirve cómo plantilla para subclases. Puede tener métodos abstractos (sin implementación) y concretos."
      },
      {
        id: 69,
        question: "Qué tipo de prueba verifica qué cambios recientes no hayan roto funcionalidad existente?",
        options: {
          a: "Prueba unitaria",
          b: "Prueba de regresion",
          c: "Prueba de humo",
          d: "Prueba exploratoria"
        },
        correct: "b",
        explanation: "Las pruebas de regresion se ejecutan despues de cambios para verificar que la funcionalidad existente no se haya roto con las modificaciones recientes."
      },
      {
        id: 70,
        question: "Qué es el principio DRY (Don't Repeat Yourself)?",
        options: {
          a: "No usar agua en el centro de datos",
          b: "Cada pieza de conocimiento debe tener una única representacion en el sistema, evitando duplicacion",
          c: "No repetir pruebas",
          d: "No reusar código"
        },
        correct: "b",
        explanation: "DRY establece que cada pieza de conocimiento o lógica debe existir en un solo lugar del sistema, evitando la duplicacion qué dificulta el mantenimiento."
      },
      {
        id: 71,
        question: "Qué es la arquitectura monolitica?",
        options: {
          a: "Una arquitectura distribuida",
          b: "Una aplicación dónde todos los componentes estan acoplados en una sola unidad desplegable",
          c: "Una arquitectura de un solo servidor",
          d: "Un tipo de base de datos"
        },
        correct: "b",
        explanation: "La arquitectura monolitica contiene toda la funcionalidad en una única unidad desplegable. Es simple de desarrollar pero dificil de escalar y mantener conforme crece."
      },
      {
        id: 72,
        question: "Una empresa necesita controlar que trafico entra y sale de su red corporativa. Cual tecnologia actua como primera linea de defensa perimetral filtrando paquetes segun reglas predefinidas?",
        options: {
          a: "Un IDS (Sistema de Deteccion de Intrusos) que analiza patrones de trafico malicioso",
          b: "Un firewall que monitorea y controla el trafico de red basandose en reglas de seguridad",
          c: "Un proxy server que almacena en cache las solicitudes web de los usuarios",
          d: "Un sistema SIEM que correlaciona eventos de seguridad de multiples fuentes"
        },
        correct: "b",
        explanation: "Un firewall es un sistema de seguridad de red qué monitorea y filtra el tráfico entrante y saliente basandose en reglas de seguridad predefinidas."
      },
      {
        id: 73,
        question: "Qué es la virtualización de servidores?",
        options: {
          a: "Simular qué hay más servidores de los qué existen",
          b: "Ejecutar múltiples servidores virtuales en un solo servidor físico usando un hipervisor",
          c: "Servidores de realidad virtual",
          d: "Servidores en la nube"
        },
        correct: "b",
        explanation: "La virtualización usa un hipervisor para ejecutar múltiples maquinas virtuales independientes en un solo servidor físico, optimizando recursos y flexibilidad."
      },
      {
        id: 74,
        question: "Qué es DHCP?",
        options: {
          a: "Un tipo de disco duro",
          b: "Un protocolo qué asigna automáticamente direcciones IP y parametros de red a los dispositivos",
          c: "Un protocolo de seguridad",
          d: "Un tipo de cable de red"
        },
        correct: "b",
        explanation: "DHCP (Dynamic Host Configuration Protocol) asigna automáticamente direcciones IP, mascaras de subred, puertas de enlace y DNS a los dispositivos de la red."
      },
      {
        id: 75,
        question: "Qué es la autenticación multifactor (MFA)?",
        options: {
          a: "Tener múltiples contraseñas",
          b: "Un método qué requiere dos o más factores de verificación independientes para confirmar la identidad",
          c: "Iniciar sesión en múltiples dispositivos",
          d: "Usar múltiples cuentas de usuario"
        },
        correct: "b",
        explanation: "MFA requiere dos o más factores de autenticación independientes: algo qué sabes (contraseña), algo qué tienes (token), algo qué eres (biométrico)."
      },
      {
        id: 76,
        question: "Qué es una VPN (Virtual Private Network)?",
        options: {
          a: "Una red social privada",
          b: "Una tecnología qué crea una conexión segura y cifrada sobre una red menos segura cómo internet",
          c: "Una red de alta velocidad",
          d: "Un tipo de Wi-Fi"
        },
        correct: "b",
        explanation: "Una VPN crea un túnel cifrado sobre internet para permitir comunicación segura y privada entre redes o entre un usuario remoto y la red corporativa."
      },
      {
        id: 77,
        question: "Qué son las pruebas de humo (smoke testing)?",
        options: {
          a: "Probar hardware en condiciones extremas",
          b: "Pruebas rápidas y basicas para verificar que las funcionalidades principales del sistema funcionan",
          c: "Pruebas de incendio",
          d: "Pruebas de ventilacion del servidor"
        },
        correct: "b",
        explanation: "Las smoke tests son pruebas rápidas y superficiales qué verifican que las funcionalidades críticas y basicas del sistema funcionan antes de realizar pruebas más exhaustivas."
      },
      {
        id: 78,
        question: "Qué es Kubernetes?",
        options: {
          a: "Un lenguaje de programación",
          b: "Una plataforma de orquestación de contenedores qué automatiza el despliegue, escalado y gestión",
          c: "Un tipo de base de datos",
          d: "Una metodologia de desarrollo de software como RUP"
        },
        correct: "b",
        explanation: "Kubernetes (K8s) es una plataforma open source qué automatiza el despliegue, escalado y gestión de aplicaciones en contenedores a través de clusters."
      },
      {
        id: 79,
        question: "Qué es el patrón Adapter?",
        options: {
          a: "Un adaptador de corriente",
          b: "Un patrón que permite qué interfaces incompatibles trabajen juntas convirtiendo la interfaz de una clase",
          c: "Un adaptador de red",
          d: "Un cable adaptador"
        },
        correct: "b",
        explanation: "El patrón Adapter convierte la interfaz de una clase en otra interfaz que el cliente espera, permitiendo qué clases con interfaces incompatibles trabajen juntas."
      },
      {
        id: 80,
        question: "Qué es el hashing?",
        options: {
          a: "Cortar datos en pedazos",
          b: "Una función qué convierte datos de tamaño variable en un valor de tamaño fijo, útil para verificar integridad",
          c: "Un tipo de compresión",
          d: "Un método de ordenamiento"
        },
        correct: "b",
        explanation: "El hashing aplica una función qué transforma datos de cualquier tamaño en un valor de tamaño fijo (hash/digest), usado para verificar integridad y almacenar contraseñas."
      },
      {
        id: 81,
        question: "Qué es el cifrado asimetrico?",
        options: {
          a: "Cifrado con una sola clave",
          b: "Un sistema de cifrado qué usa un par de claves: una pública para cifrar y una privada para descifrar",
          c: "Un cifrado debil",
          d: "Un tipo de compresión"
        },
        correct: "b",
        explanation: "El cifrado asimetrico usa dos claves matematicamente relacionadas: la pública (compartida) para cifrar y la privada (secreta) para descifrar. Ejemplo: RSA."
      },
      {
        id: 82,
        question: "Qué es el protocolo SSH?",
        options: {
          a: "Un protocolo para enviar correos",
          b: "Un protocolo de red que permite acceso remoto seguro y cifrado a un servidor",
          c: "Un tipo de cable de red",
          d: "Un protocolo para páginas web"
        },
        correct: "b",
        explanation: "SSH (Secure Shell) permite acceso remoto seguro a servidores a través de una conexión cifrada, reemplazando protocolos inseguros cómo Telnet."
      },
      {
        id: 83,
        question: "Qué es RAID 1?",
        options: {
          a: "Repartir datos entre múltiples discos",
          b: "Duplicar datos en dos discos (espejo) para redundancia",
          c: "Usar un disco con paridad",
          d: "Combinar múltiples discos cómo uno solo"
        },
        correct: "b",
        explanation: "RAID 1 (mirroring) crea una copia exacta de los datos en dos o más discos, proporcionando redundancia. Si un disco falla, el otro tiene los datos intactos."
      },
      {
        id: 84,
        question: "Qué es el principio de menor privilegio?",
        options: {
          a: "Dar acceso total a los administradores",
          b: "Otorgar a los usuarios solo los permisos mínimos necesarios para realizar sus funciones",
          c: "Restringir el acceso a internet",
          d: "Eliminar cuentas de usuario"
        },
        correct: "b",
        explanation: "El principio de menor privilegio establece que cada usuario/proceso debe tener solo los permisos mínimos necesarios para realizar su función, reduciendo riesgos."
      },
      {
        id: 85,
        question: "Qué es la metodología BDD (Behavior-Driven Development)?",
        options: {
          a: "Desarrollo basado en bugs",
          b: "Un enfoque donde las pruebas se escriben en lenguaje natural describiendo el comportamiento esperado del sistema",
          c: "Desarrollo basado en bases de datos",
          d: "Desarrollo basado en documentación"
        },
        correct: "b",
        explanation: "BDD describe el comportamiento del sistema en lenguaje natural (Given-When-Then) comprensible por todos los stakeholders, uniendo desarrollo y negocio."
      },
      {
        id: 86,
        question: "Qué es WebSocket?",
        options: {
          a: "Un tipo de enchufe de red",
          b: "Un protocolo de comunicación que permite comunicación bidireccional en tiempo real entre cliente y servidor",
          c: "Un socket físico del servidor",
          d: "Un tipo de API REST"
        },
        correct: "b",
        explanation: "WebSocket es un protocolo que establece un canal de comunicación bidireccional y persistente entre cliente y servidor, ideal para aplicaciones en tiempo real."
      },
      {
        id: 87,
        question: "Qué es la escalabilidad horizontal?",
        options: {
          a: "Agregar más potencia a un servidor existente",
          b: "Agregar más servidores/nodos al sistema para distribuir la carga",
          c: "Aumentar el tamaño del disco duro",
          d: "Ampliar la pantalla del monitor"
        },
        correct: "b",
        explanation: "La escalabilidad horizontal (scale-out) agrega más maquinas/nodos al sistema para distribuir la carga, a diferencia de la vertical qué mejora un solo servidor."
      },
      {
        id: 88,
        question: "Qué es una tabla pivote en bases de datos relacionales?",
        options: {
          a: "La tabla principal del sistema",
          b: "Una tabla intermedia qué resuelve relaciones muchos a muchos entre dos tablas",
          c: "Una tabla temporal",
          d: "Una tabla de respaldo"
        },
        correct: "b",
        explanation: "Una tabla pivote (junction/bridge table) es una tabla intermedia que contiene las claves foraneas de ambas tablas para resolver relaciones muchos a muchos (M:N)."
      },
      {
        id: 89,
        question: "Qué es el patrón Repository?",
        options: {
          a: "Un patrón para organizar carpetas",
          b: "Un patrón qué media entre el dominio y las capas de datos, actuando cómo colección de objetos en memoria",
          c: "Un almacen de código fuente",
          d: "Un patrón de respaldo de datos"
        },
        correct: "b",
        explanation: "El patrón Repository abstrae la lógica de acceso a datos, proporcionando una interfaz tipo colección para acceder a objetos del dominio sin exponer detalles de persistencia."
      },
      {
        id: 90,
        question: "Qué es el principio KISS en desarrollo de software?",
        options: {
          a: "Keep It Super Secure",
          b: "Keep It Simple, Stupid - mantener las soluciones lo más simples posible",
          c: "Keep It Strictly Standard",
          d: "Key Integration System Standard"
        },
        correct: "b",
        explanation: "KISS (Keep It Simple, Stupid) promueve la simplicidad en el diseño y desarrollo de software, evitando complejidad innecesaria qué dificulta el mantenimiento."
      },
      {
        id: 91,
        question: "Qué es una migración de base de datos?",
        options: {
          a: "Mover la base de datos a otro pais",
          b: "Cambios controlados y versionados en la estructura de la base de datos",
          c: "Copiar datos entre tablas",
          d: "Exportar datos a CSV"
        },
        correct: "b",
        explanation: "Una migración es un cambio controlado y versionado en el esquema de la base de datos (crear/modificar tablas, columnas, indices) qué puede aplicarse y revertirse."
      },
      {
        id: 92,
        question: "Qué es la primera forma normal (1FN)?",
        options: {
          a: "Qué la tabla tenga clave primaria y todos los atributos sean atomicos (no multivaluados)",
          b: "Qué no haya dependencias parciales",
          c: "Qué no haya dependencias transitivas",
          d: "Qué la tabla tenga al menos un indice"
        },
        correct: "a",
        explanation: "La 1FN requiere qué: la tabla tenga una clave primaria, todos los atributos sean atomicos (un solo valor por celda) y no haya grupos repetitivos."
      },
      {
        id: 93,
        question: "Qué es un API Gateway?",
        options: {
          a: "Una puerta física del servidor",
          b: "Un punto de entrada único que gestiona, enruta y asegura las solicitudes a múltiples servicios backend",
          c: "Un tipo de firewall",
          d: "Un protocolo de red"
        },
        correct: "b",
        explanation: "Un API Gateway es un punto de entrada único qué recibe todas las solicitudes del cliente y las enruta a los microservicios apropiados, gestionando autenticación, rate limiting y más."
      },
      {
        id: 94,
        question: "Qué es el patrón de diseño MVC comparado con MVVM?",
        options: {
          a: "Son identicos",
          b: "En MVVM el ViewModel reemplaza al Controller y proporciona data binding bidireccional con la Vista",
          c: "MVVM no tiene Modelo",
          d: "MVC es más moderno qué MVVM"
        },
        correct: "b",
        explanation: "En MVVM (Model-View-ViewModel), el ViewModel reemplaza al Controller y proporciona data binding bidireccional con la Vista, comun en frameworks cómo Angular y WPF."
      },
      {
        id: 95,
        question: "Qué es el caching?",
        options: {
          a: "Ganar dinero con software",
          b: "Almacenar datos temporalmente en una ubicacion de acceso rápido para mejorar el rendimiento",
          c: "Borrar datos antiguos",
          d: "Comprimir archivos"
        },
        correct: "b",
        explanation: "El caching almacena copias de datos en una capa de acceso rápido (memoria RAM) para reducir la latencia y carga del origen de datos en solicitudes frecuentes."
      },
      {
        id: 96,
        question: "Qué es una expresión regular (regex)?",
        options: {
          a: "Una fórmula matematica",
          b: "Un patrón de caracteres que define un conjunto de cadenas de texto para busqueda y validación",
          c: "Una expresión de programación comun",
          d: "Un tipo de variable"
        },
        correct: "b",
        explanation: "Una expresión regular es un patrón de caracteres que describe un conjunto de cadenas, usado para buscar, validar y manipular texto en programación."
      },
      {
        id: 97,
        question: "Qué es el protocolo SMTP?",
        options: {
          a: "Un protocolo de transferencia de archivos",
          b: "Un protocolo para enviar correos electrónicos entre servidores",
          c: "Un protocolo de páginas web",
          d: "Un protocolo de acceso remoto"
        },
        correct: "b",
        explanation: "SMTP (Simple Mail Transfer Protocol) es el protocolo estándar para enviar correos electrónicos entre servidores de correo a través de internet."
      },
      {
        id: 98,
        question: "Qué es un CDN (Content Delivery Network)?",
        options: {
          a: "Una red de computadoras",
          b: "Una red de servidores distribuidos geograficamente qué entregan contenido web desde ubicaciones cercanas al usuario",
          c: "Un tipo de DNS",
          d: "Un protocolo de streaming"
        },
        correct: "b",
        explanation: "Un CDN es una red de servidores distribuidos globalmente qué almacenan copias del contenido y lo entregan desde el servidor más cercano al usuario, reduciendo latencia."
      },
      {
        id: 99,
        question: "Qué es el principio de Inversion de Dependencias (DIP)?",
        options: {
          a: "Invertir el orden de las dependencias npm",
          b: "Los módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones",
          c: "Usar las dependencias al reves",
          d: "Eliminar todas las dependencias"
        },
        correct: "b",
        explanation: "DIP establece que los módulos de alto nivel no deben depender de los de bajo nivel. Ambos deben depender de abstracciones (interfaces), no de implementaciones concretas."
      },
      {
        id: 100,
        question: "Qué es el deployment continuo (Continuous Deployment)?",
        options: {
          a: "Desplegar manualmente cada semana",
          b: "Cada cambio qué pasa las pruebas automatizadas se despliega automáticamente a producción",
          c: "Instalar el software una sola vez",
          d: "Hacer backup antes de cada despliegue"
        },
        correct: "b",
        explanation: "Continuous Deployment automatiza el despliegue a producción de cada cambio qué pasa exitosamente todas las pruebas automatizadas, sin intervención manual."
      }
    ]
  },
  area4: {
    name: "Función Informática",
    questions: [
      {
        id: 1,
        question: "El Consejo de Administración de una empresa solicita que TI rinda cuentas sobre cómo sus inversiones tecnológicas contribuyen a los objetivos del negocio. ¿Cuál concepto describe MEJOR el conjunto de mecanismos que asegura esta alineación y rendición de cuentas?",
        options: {
          a: "Gestión de TI (IT Management), porque se encarga de operar los servicios tecnológicos diariamente",
          b: "Gobernanza de TI, porque establece el marco de liderazgo, estructuras y procesos para que TI soporte los objetivos organizacionales y sea responsable ante el negocio",
          c: "Gestión de servicios (ITSM), porque ITIL define cómo entregar servicios de TI de calidad alineados al negocio",
          d: "Cumplimiento normativo (Compliance), porque asegura que TI cumpla con las regulaciones externas que el Consejo debe observar"
        },
        correct: "b",
        explanation: "La gobernanza de TI es el marco de liderazgo, estructuras organizacionales y procesos que asegura que TI soporte y habilite los objetivos de la organización, con rendición de cuentas al nivel ejecutivo. La gestión de TI (opción a) se ocupa de la operación diaria; ITSM/ITIL (opción c) es un subconjunto de la gestión de servicios, no de gobernanza; y el compliance (opción d) es sólo una dimensión de la gobernanza, no su totalidad."
      },
      {
        id: 2,
        question: "Una organización busca adoptar un marco de referencia para mejorar la entrega de sus servicios de TI y alinearlos con las necesidades del negocio, sin que sea un estándar certificable por sí mismo. ¿Cuál marco es el MÁS adecuado?",
        options: {
          a: "COBIT 2019, porque es el framework de gobierno y gestión de TI más completo para alinear TI con el negocio",
          b: "ITIL, porque es un conjunto de mejores prácticas para la gestión de servicios de TI (ITSM) orientado a alinear TI con las necesidades del negocio",
          c: "ISO 20000, porque es el estándar internacional certificable para la gestión de servicios de TI",
          d: "ISO 27001, porque establece los requisitos para gestionar la seguridad de los servicios de información"
        },
        correct: "b",
        explanation: "ITIL es un conjunto de mejores prácticas para ITSM que alinea TI con el negocio, pero no es certificable a nivel organizacional por sí mismo. ISO 20000 (opción c) sí es certificable y está basado en ITIL, pero la pregunta pide el marco de prácticas, no el estándar. COBIT (opción a) es un framework de gobernanza más amplio. ISO 27001 (opción d) es de seguridad de la información, no de gestión de servicios."
      },
      {
        id: 3,
        question: "Durante una auditoría, el auditor solicita evidencia de que la organización tiene definidas las directrices generales de alto nivel para proteger sus activos de información. ¿Qué documento debe presentar el CISO para satisfacer este requerimiento?",
        options: {
          a: "El plan de respuesta a incidentes, porque describe cómo reaccionar ante eventos de seguridad",
          b: "La política de seguridad de la información, porque es el documento de alto nivel que establece las directrices, reglas y responsabilidades para proteger los activos de información",
          c: "El análisis de riesgos, porque identifica las amenazas y vulnerabilidades que justifican los controles",
          d: "El procedimiento de gestión de accesos, porque define las reglas específicas para controlar quién accede a qué"
        },
        correct: "b",
        explanation: "La política de seguridad de la información es el documento de alto nivel que establece las directrices, reglas y responsabilidades para proteger los activos. El plan de respuesta a incidentes (opción a) y los procedimientos de acceso (opción d) son documentos operativos derivados de la política. El análisis de riesgos (opción c) es un insumo para definir la política, no la política en sí."
      },
      {
        id: 4,
        question: "Un atacante modifica registros en una base de datos financiera sin borrarlos ni hacerlos inaccesibles. La información sigue disponible y sólo el personal autorizado tiene acceso. ¿Cuál pilar de la triada CIA se ha vulnerado EXCLUSIVAMENTE?",
        options: {
          a: "Confidencialidad, porque el atacante tuvo acceso a datos que no le correspondían para poder modificarlos",
          b: "Integridad, porque los datos fueron alterados sin autorización, comprometiendo su exactitud y confiabilidad",
          c: "Disponibilidad, porque si los datos están modificados los sistemas que los consumen podrían fallar",
          d: "Autenticidad, porque no se puede verificar quién realizó los cambios en la base de datos"
        },
        correct: "b",
        explanation: "La integridad garantiza que los datos sean exactos, completos y no hayan sido modificados sin autorización. En el escenario, los datos siguen disponibles (disponibilidad intacta) y sólo personal autorizado accede (confidencialidad intacta), pero fueron alterados, lo que vulnera exclusivamente la integridad. La autenticidad (opción d) no es uno de los tres pilares de la triada CIA clásica."
      },
      {
        id: 5,
        question: "Un auditor externo revisa si los controles implementados en los sistemas de información de una empresa son efectivos, confiables y cumplen con las políticas y regulaciones aplicables. ¿Cuál término describe MEJOR esta actividad?",
        options: {
          a: "Evaluación de vulnerabilidades, porque identifica debilidades técnicas en los sistemas de información",
          b: "Auditoría de sistemas de información, porque es la evaluación sistemática e independiente de los controles, seguridad, eficacia y cumplimiento de los sistemas de información",
          c: "Prueba de penetración, porque simula ataques para verificar si los controles resisten amenazas reales",
          d: "Revisión de cumplimiento normativo, porque compara los sistemas contra regulaciones y estándares aplicables"
        },
        correct: "b",
        explanation: "La auditoría de sistemas de información es la evaluación sistemática e independiente de los controles internos, seguridad, eficiencia y cumplimiento de los SI con estándares y políticas. La evaluación de vulnerabilidades (opción a) y el pentest (opción c) son técnicas específicas que pueden formar parte de una auditoría, pero no la describen completa. La revisión de cumplimiento (opción d) es sólo una dimensión de la auditoría."
      },
      {
        id: 6,
        question: "Una organización desea obtener una certificación internacional que valide formalmente que su Sistema de Gestión de Seguridad de la Información (SGSI) cumple con requisitos reconocidos globalmente. ¿Cuál norma debe implementar y auditar?",
        options: {
          a: "ISO 27002, porque proporciona los controles de seguridad de la información más detallados para implementar",
          b: "ISO 27001, porque es la norma certificable que especifica los requisitos para establecer, implementar, mantener y mejorar continuamente un SGSI",
          c: "ISO 20000, porque es el estándar certificable de gestión de servicios de TI que incluye requisitos de seguridad",
          d: "ISO 31000, porque establece el marco de gestión de riesgos que es la base de cualquier SGSI efectivo"
        },
        correct: "b",
        explanation: "ISO 27001 es la única norma certificable de la familia ISO 27000 que especifica los requisitos para un SGSI. ISO 27002 (opción a) proporciona guías de controles pero no es certificable por sí sola. ISO 20000 (opción c) es de gestión de servicios de TI. ISO 31000 (opción d) es de gestión de riesgos en general, no específica de seguridad de la información."
      },
      {
        id: 7,
        question: "Tras un incendio en el centro de datos principal, el equipo de TI necesita seguir un plan que indique exactamente cómo y en qué orden restaurar los sistemas críticos. ¿Cuál documento deben consultar?",
        options: {
          a: "El Plan de Continuidad del Negocio (BCP), porque define cómo mantener las operaciones del negocio durante una interrupción",
          b: "El Plan de Recuperación ante Desastres (DRP), porque contiene los procedimientos específicos para restaurar los sistemas y datos de TI después de una interrupción grave",
          c: "El Plan de Respuesta a Incidentes (IRP), porque establece el proceso para contener y gestionar el impacto del incidente",
          d: "El Análisis de Impacto al Negocio (BIA), porque identifica los sistemas críticos y los tiempos máximos de recuperación aceptables"
        },
        correct: "b",
        explanation: "El DRP contiene los procedimientos específicos para restaurar sistemas y datos de TI después de un desastre. El BCP (opción a) es más amplio e incluye la continuidad de todo el negocio, no sólo TI. El IRP (opción c) se centra en la contención y gestión del incidente, no en la recuperación de sistemas. El BIA (opción d) es un análisis previo que informa el DRP, no el plan de recuperación en sí."
      },
      {
        id: 8,
        question: "El sistema ERP de una empresa falló a las 10:00 AM. El último respaldo exitoso fue a las 6:00 AM. La dirección indica que como máximo pueden tolerar perder 4 horas de transacciones. ¿Qué métrica de recuperación se cumplió en este escenario?",
        options: {
          a: "RTO (Recovery Time Objective), porque mide cuánto tiempo puede estar el sistema fuera de línea antes de restaurarse",
          b: "RPO (Recovery Point Objective), porque define la cantidad máxima de datos que se puede perder medida en tiempo; 4 horas de pérdida de datos está dentro del umbral tolerado",
          c: "MTTR (Mean Time To Repair), porque representa el tiempo promedio para restaurar el servicio tras la falla",
          d: "SLA de disponibilidad, porque el acuerdo de nivel de servicio establece los tiempos máximos de interrupción permitidos"
        },
        correct: "b",
        explanation: "El RPO define la cantidad máxima de datos que la organización puede permitirse perder, medida en tiempo. En el escenario, se perdieron 4 horas de datos (10:00 AM - 6:00 AM), que está dentro del umbral de 4 horas, cumpliendo el RPO. El RTO (opción a) mide el tiempo máximo para restaurar el servicio, no la pérdida de datos. MTTR (opción c) es el promedio histórico de tiempo de reparación."
      },
      {
        id: 9,
        question: "El servidor de correo corporativo dejó de funcionar a las 9:00 AM. El equipo de TI reinicia el servicio a las 9:20 AM sin identificar por qué falló, priorizando que los usuarios puedan trabajar. ¿Qué proceso de ITIL aplicó correctamente el equipo?",
        options: {
          a: "Gestión de problemas, porque el equipo actuó para evitar que el incidente se repita en el futuro",
          b: "Gestión de incidentes, porque el objetivo es restaurar la operación normal del servicio lo más rápido posible minimizando el impacto, aunque no se identifique la causa raíz",
          c: "Gestión de cambios, porque reiniciar el servidor implica una modificación a la infraestructura productiva",
          d: "Gestión de eventos, porque el sistema de monitoreo detectó la caída del servidor antes de que los usuarios reportaran"
        },
        correct: "b",
        explanation: "La gestión de incidentes tiene como objetivo restaurar la operación normal del servicio lo más rápido posible, minimizando el impacto, aunque no se identifique la causa raíz. Identificar y eliminar la causa raíz es responsabilidad de la gestión de problemas (opción a), que es un proceso separado que se inicia después. La gestión de cambios (opción c) requiere un proceso formal de aprobación previo."
      },
      {
        id: 10,
        question: "El servicio de impresión ha fallado tres veces en dos semanas. Cada vez el equipo reinicia el servidor de impresión y el servicio se restaura, pero el fallo vuelve a ocurrir. El equipo decide abrir un registro formal para investigar la causa subyacente. ¿Qué registro abrieron?",
        options: {
          a: "Un nuevo incidente de alta prioridad, porque la recurrencia indica un mayor impacto en el negocio",
          b: "Un problema, porque es el registro que representa la causa raíz desconocida de uno o más incidentes recurrentes y cuya investigación busca una solución permanente",
          c: "Una solicitud de cambio (RFC), porque para resolver el problema se requerirá un cambio en la infraestructura",
          d: "Un evento crítico en el SIEM, porque el patrón de fallos recurrentes debe correlacionarse con logs de seguridad"
        },
        correct: "b",
        explanation: "En ITIL, un problema es la causa raíz desconocida de uno o más incidentes. Los tres fallos recurrentes son incidentes, pero el registro que se abre para investigar la causa subyacente es un problema. Un RFC (opción c) puede resultar de la investigación del problema, pero no es lo que se abre para investigar. Un incidente de alta prioridad (opción a) sólo abordaría el síntoma, no la causa."
      },
      {
        id: 11,
        question: "Un administrador de sistemas instala un parche crítico de seguridad directamente en producción sin previo aviso, causando una interrupción de 2 horas. ¿Qué proceso de ITIL habría prevenido este incidente?",
        options: {
          a: "Gestión de incidentes, porque debió existir un plan de restauración antes de aplicar el parche",
          b: "Gestión de cambios, porque controla el ciclo de vida de todos los cambios para evaluar riesgos, obtener aprobación y minimizar interrupciones antes de implementar modificaciones en producción",
          c: "Gestión de la configuración, porque la CMDB debió reflejar el estado del sistema antes del parche",
          d: "Gestión de versiones (Release Management), porque la instalación de parches es un proceso de despliegue de software"
        },
        correct: "b",
        explanation: "La gestión de cambios controla el ciclo de vida de todos los cambios en infraestructura de TI, requiriendo evaluación de riesgos y aprobación antes de implementar. Habría evitado que el parche se instalara sin análisis de impacto. La gestión de la configuración (opción c) registra el estado, pero no controla la aprobación de cambios. Release Management (opción d) es un proceso relacionado pero subordinado a la gestión de cambios."
      },
      {
        id: 12,
        question: "Durante la gestión de un incidente crítico, el equipo necesita conocer qué otros servicios dependen del servidor afectado antes de reiniciarlo. ¿Qué repositorio de ITIL contiene esta información de dependencias?",
        options: {
          a: "El catálogo de servicios, porque lista todos los servicios de TI disponibles y sus características",
          b: "La CMDB (Configuration Management Database), porque almacena los elementos de configuración (CIs) de TI y las relaciones e interdependencias entre ellos",
          c: "El registro de incidentes, porque documenta los servicios que se han visto afectados históricamente por fallos en ese servidor",
          d: "El SLA del servicio, porque especifica los componentes de infraestructura que soportan el servicio y su impacto"
        },
        correct: "b",
        explanation: "La CMDB almacena los elementos de configuración (CIs) y sus relaciones, incluyendo dependencias entre servicios e infraestructura. Es precisamente esto lo que permite al equipo evaluar el impacto antes de actuar. El catálogo de servicios (opción a) describe qué servicios existen, pero no sus dependencias técnicas internas. El registro de incidentes (opción c) muestra historial, no el mapa de dependencias actual."
      },
      {
        id: 13,
        question: "Una empresa implementa políticas, procesos, controles técnicos y organizacionales bajo un enfoque de mejora continua (PDCA) para gestionar sistemáticamente los riesgos de seguridad de la información. ¿Cómo se denomina este enfoque integral?",
        options: {
          a: "Marco de ciberseguridad del NIST (NIST CSF), porque proporciona un enfoque basado en riesgos para gestionar la ciberseguridad",
          b: "SGSI (Sistema de Gestión de Seguridad de la Información), porque es el conjunto sistemático de políticas, procesos y controles para gestionar la seguridad de la información bajo mejora continua",
          c: "SOC (Security Operations Center), porque centraliza la operación y monitoreo continuo de todos los controles de seguridad",
          d: "Programa de cumplimiento de ISO 27002, porque implementar los controles del Anexo A garantiza la gestión sistemática de la seguridad"
        },
        correct: "b",
        explanation: "El SGSI es el enfoque sistemático que incluye políticas, procesos, controles y tecnologías para gestionar la seguridad de la información bajo el ciclo PDCA. El NIST CSF (opción a) es un marco de referencia, no un sistema de gestión integral. Un SOC (opción c) es un componente operativo dentro de un SGSI. Implementar sólo los controles de ISO 27002 (opción d) sin el sistema de gestión no constituye un SGSI."
      },
      {
        id: 14,
        question: "Una organización realiza un respaldo completo los domingos. De lunes a sábado realiza respaldos diarios que acumulan TODOS los cambios desde el último respaldo completo del domingo. El jueves el sistema falla y se necesitan restaurar los datos. ¿Qué estrategia de respaldo utiliza la organización y cuántas cintas/archivos se necesitan para la restauración del jueves?",
        options: {
          a: "Respaldo incremental; se necesitan 5 cintas: el completo del domingo más los incrementales de lunes a jueves",
          b: "Respaldo diferencial; se necesitan 2 cintas: el completo del domingo y el diferencial del miércoles (el más reciente antes de la falla)",
          c: "Respaldo incremental; se necesitan 2 cintas: el completo del domingo y el incremental del miércoles",
          d: "Respaldo diferencial; se necesitan 5 cintas: el completo del domingo más los diferenciales de lunes a jueves"
        },
        correct: "b",
        explanation: "Un respaldo diferencial copia TODOS los cambios acumulados desde el último completo. Para restaurar al jueves sólo se necesitan 2 cintas: el completo del domingo y el diferencial del miércoles (que ya incluye todos los cambios de lunes, martes y miércoles). El incremental (opciones a y c) sólo copia cambios desde el último respaldo de cualquier tipo, por lo que para restaurar se necesitan todas las cintas incrementales desde el completo."
      },
      {
        id: 15,
        question: "El equipo de seguridad determina que la probabilidad de que un servidor web sea comprometido es alta, y que si ocurre, el impacto económico sería de $500,000. Con esta información deciden implementar controles adicionales. ¿Qué proceso estaban ejecutando?",
        options: {
          a: "Evaluación de controles, porque analizaron si los controles existentes eran suficientes para proteger el servidor",
          b: "Análisis de riesgos, porque identificaron una amenaza, evaluaron su probabilidad e impacto en los activos de información para determinar controles apropiados",
          c: "Análisis de impacto al negocio (BIA), porque calcularon el impacto económico de una interrupción del servidor",
          d: "Gestión de vulnerabilidades, porque identificaron una debilidad técnica en el servidor web que debe ser remediada"
        },
        correct: "b",
        explanation: "El análisis de riesgos identifica amenazas, evalúa su probabilidad e impacto en los activos, y determina controles apropiados. El escenario describe exactamente este proceso. El BIA (opción c) evalúa el impacto de interrupciones en procesos de negocio, no la probabilidad de amenazas. La gestión de vulnerabilidades (opción d) identifica debilidades técnicas específicas, que es sólo una parte del análisis de riesgos."
      },
      {
        id: 16,
        question: "Una organización quiere establecer un punto centralizado donde los usuarios reporten fallas, soliciten servicios y reciban comunicación sobre el estado de sus requerimientos de TI. Según ITIL, ¿cuál función debe implementar?",
        options: {
          a: "Centro de operaciones de red (NOC), porque monitorea y gestiona la infraestructura de red de forma centralizada",
          b: "Mesa de servicio (Service Desk), porque es el punto único de contacto (SPOC) entre los usuarios y la organización de TI para gestionar incidentes, solicitudes y comunicaciones",
          c: "Centro de operaciones de seguridad (SOC), porque recibe y centraliza todos los reportes de eventos de seguridad de los usuarios",
          d: "Función de gestión de relaciones con el negocio, porque es el punto de contacto entre TI y las necesidades del negocio"
        },
        correct: "b",
        explanation: "La Mesa de Servicio (Service Desk) es el SPOC (Single Point of Contact) entre usuarios y TI, gestionando incidentes, solicitudes y comunicaciones. El NOC (opción a) monitorea infraestructura, no atiende usuarios. El SOC (opción c) gestiona eventos de seguridad, no solicitudes generales. La gestión de relaciones con el negocio (opción d) opera a nivel estratégico, no operativo con usuarios."
      },
      {
        id: 17,
        question: "Un administrador recibe un servidor nuevo con sistema operativo por defecto. Para prepararlo para producción, deshabilita servicios no requeridos, cierra puertos innecesarios, aplica configuraciones de seguridad recomendadas y elimina cuentas de usuario predeterminadas. ¿Cómo se denomina esta práctica?",
        options: {
          a: "Gestión de parches (Patch Management), porque el proceso incluye aplicar actualizaciones de seguridad al sistema operativo",
          b: "Hardening del sistema, porque su objetivo es reducir la superficie de ataque eliminando servicios y configuraciones innecesarias para minimizar vulnerabilidades explotables",
          c: "Evaluación de vulnerabilidades, porque el proceso identifica y remedia las debilidades de configuración del servidor",
          d: "Gestión de la configuración, porque se documenta el estado seguro del servidor en la CMDB como línea base"
        },
        correct: "b",
        explanation: "El hardening reduce la superficie de ataque eliminando servicios innecesarios, cerrando puertos, aplicando configuraciones seguras y eliminando cuentas predeterminadas. La gestión de parches (opción a) es sólo un elemento del hardening. La evaluación de vulnerabilidades (opción c) identifica debilidades, pero no las remedia activamente. La gestión de configuración (opción d) documenta el estado, pero no es el proceso de aseguramiento."
      },
      {
        id: 18,
        question: "Un proveedor de servicios de TI desea demostrar a sus clientes que su proceso de entrega y gestión de servicios cumple con un estándar internacional reconocido, y obtener una certificación formal para ello. ¿Cuál norma ISO debe implementar y certificar?",
        options: {
          a: "ISO 27001, porque es el estándar certificable más reconocido en el ámbito de TI a nivel mundial",
          b: "ISO 20000, porque es el estándar internacional certificable específicamente orientado a la gestión de servicios de TI (ITSM)",
          c: "ISO 9001, porque es el estándar de gestión de calidad aplicable a cualquier tipo de servicio, incluyendo servicios de TI",
          d: "ISO 38500, porque establece el marco de gobernanza corporativa de TI para proveedores de servicios"
        },
        correct: "b",
        explanation: "ISO 20000 es el estándar internacional certificable específico para la gestión de servicios de TI (ITSM), basado en las mejores prácticas de ITIL. ISO 27001 (opción a) es de seguridad de la información, no de gestión de servicios. ISO 9001 (opción c) es de gestión de calidad genérica, no específica de TI. ISO 38500 (opción d) es de gobernanza corporativa de TI, no de gestión de servicios."
      },
      {
        id: 19,
        question: "Un atacante llama por teléfono al departamento de TI haciéndose pasar por el Director Financiero y solicita el restablecimiento urgente de su contraseña, argumentando que está en una reunión crítica. El técnico, presionado, cumple sin verificar la identidad. ¿Qué tipo de ataque ocurrió?",
        options: {
          a: "Phishing, porque el atacante usó comunicación electrónica para obtener credenciales de forma fraudulenta",
          b: "Ingeniería social mediante pretexting, porque el atacante manipuló psicológicamente a una persona usando una identidad falsa y un pretexto creíble para obtener acceso no autorizado",
          c: "Ataque de suplantación de identidad (spoofing), porque el atacante falsificó su identidad para engañar al sistema de autenticación",
          d: "Ataque interno (insider threat), porque el atacante conocía el procedimiento interno de restablecimiento de contraseñas"
        },
        correct: "b",
        explanation: "El pretexting es una técnica de ingeniería social donde el atacante crea un escenario ficticio (pretexto) para manipular psicológicamente a la víctima y obtener información o acceso. El phishing (opción a) usa medios electrónicos como correo o sitios falsos, no llamadas telefónicas. El spoofing (opción c) falsifica señales técnicas (IP, email), no persuade a personas. No hay evidencia de que sea un insider (opción d)."
      },
      {
        id: 20,
        question: "Varios empleados reciben un correo electrónico aparentemente del banco corporativo de la empresa, solicitando verificar sus credenciales en un enlace que dirige a un sitio web visualmente idéntico al real pero con un dominio ligeramente diferente (ej: 'bancorp0rativo.com'). ¿Cuál tipo de ataque describe este escenario con mayor precisión?",
        options: {
          a: "Pharming, porque el ataque redirige a los usuarios a un sitio web falso alterando la resolución DNS",
          b: "Phishing, porque usa correos electrónicos y sitios web fraudulentos que suplantan entidades legítimas para robar credenciales e información personal",
          c: "Spear phishing, porque el ataque está dirigido específicamente a empleados de una sola organización con contenido personalizado",
          d: "Vishing, porque el ataque usa comunicación electrónica para suplantar la identidad de una entidad confiable"
        },
        correct: "b",
        explanation: "El phishing usa correos y sitios web fraudulentos que suplantan entidades legítimas para robar credenciales. El pharming (opción a) manipula DNS para redirigir tráfico, no usa correos engañosos. El spear phishing (opción c) sería correcto si el ataque fuera personalizado para individuos específicos con datos concretos de cada víctima; este ataque masivo no lo es. El vishing (opción d) usa llamadas de voz, no correo electrónico."
      },
      {
        id: 21,
        question: "El equipo de seguridad implementa una herramienta que analiza el tráfico de red en tiempo real, genera alertas cuando detecta patrones sospechosos, pero NO toma acciones automáticas para bloquear el tráfico. ¿Qué tipo de sistema implementaron?",
        options: {
          a: "Firewall de próxima generación (NGFW), porque analiza el tráfico a nivel de aplicación y genera alertas sobre comportamientos anómalos",
          b: "IDS (Intrusion Detection System), porque monitorea el tráfico de red para detectar actividades sospechosas y genera alertas, sin bloquear activamente el tráfico",
          c: "IPS (Intrusion Prevention System), porque inspecciona el tráfico en línea y puede tanto detectar como responder a intrusiones",
          d: "SIEM, porque correlaciona eventos de múltiples fuentes incluyendo el tráfico de red para detectar amenazas"
        },
        correct: "b",
        explanation: "Un IDS monitorea y detecta actividades sospechosas generando alertas, pero NO bloquea el tráfico automáticamente. El IPS (opción c) sí bloquea activamente las amenazas detectadas. El NGFW (opción a) puede bloquear tráfico y tiene capacidades de detección, pero también actúa activamente. El SIEM (opción d) correlaciona logs de múltiples fuentes, no sólo analiza tráfico de red en tiempo real."
      },
      {
        id: 22,
        question: "Una organización tiene implementado un sistema de seguridad de red. Durante un ataque, el sistema detecta el tráfico malicioso y genera una alerta, pero el ataque llega igualmente al servidor destino. ¿Qué sistema tiene implementado y cuál debería tener para haber bloqueado el ataque?",
        options: {
          a: "Tiene un firewall; debería tener un NGFW con inspección profunda de paquetes para bloquear el ataque automáticamente",
          b: "Tiene un IDS; debería tener un IPS, porque el IDS sólo detecta y alerta mientras que el IPS detecta Y bloquea automáticamente las amenazas sin intervención humana",
          c: "Tiene un IPS mal configurado; debería revisar las reglas de bloqueo porque el IPS tiene capacidad de prevención pero no la está usando",
          d: "Tiene un SIEM; debería tener un SOAR para automatizar la respuesta y bloquear las amenazas detectadas automáticamente"
        },
        correct: "b",
        explanation: "El IDS (Intrusion Detection System) sólo detecta y alerta, pero no bloquea. El IPS (Intrusion Prevention System) detecta Y bloquea automáticamente las amenazas. El escenario describe claramente un IDS (detecta y alerta pero el ataque pasa). Un SIEM/SOAR (opción d) podría automatizar respuestas, pero el concepto fundamental que se pregunta es la diferencia entre IDS e IPS."
      },
      {
        id: 23,
        question: "Una auditoría revela que la organización paga licencias de software para 500 usuarios, pero sólo 320 las utilizan activamente, y además tiene equipos de cómputo sin inventariar. ¿Qué disciplina de TI, si hubiera estado implementada correctamente, habría prevenido ambas situaciones?",
        options: {
          a: "Gestión de la configuración (ITIL), porque la CMDB debería registrar todos los activos y su estado de uso",
          b: "Gestión de activos de TI (ITAM), porque su función es contabilizar, rastrear, optimizar y gestionar el ciclo de vida completo de los activos de TI, incluyendo hardware y licencias de software",
          c: "Gestión financiera de TI, porque controla el presupuesto y debería detectar el gasto excesivo en licencias no utilizadas",
          d: "Gestión de la demanda (ITIL), porque analiza el uso de los servicios y optimiza la capacidad asignada a cada usuario"
        },
        correct: "b",
        explanation: "ITAM (IT Asset Management) gestiona el ciclo de vida completo de los activos de TI: inventario de hardware, rastreo de licencias, optimización del uso y retiro. Habría detectado tanto los equipos no inventariados como las licencias subutilizadas. La gestión de la configuración (opción a) se enfoca en CIs y sus relaciones para soporte de servicios, no en optimización de costos de activos. La gestión financiera (opción c) controla presupuestos, no inventarios de activos."
      },
      {
        id: 24,
        question: "El equipo de infraestructura necesita implementar una solución de almacenamiento que permita a múltiples servidores acceder a los mismos volúmenes de disco a alta velocidad como si fueran discos locales, usando acceso a nivel de bloque. ¿Cuál tecnología es la MÁS adecuada?",
        options: {
          a: "NAS (Network Attached Storage), porque permite compartir almacenamiento en red entre múltiples servidores a través de protocolos de archivos",
          b: "SAN (Storage Area Network), porque es una red de almacenamiento dedicada de alta velocidad que provee acceso a nivel de bloque a los servidores, como si fueran discos locales",
          c: "DAS (Direct Attached Storage), porque proporciona el acceso más directo y rápido al almacenamiento sin latencia de red",
          d: "Almacenamiento en nube (Cloud Storage), porque es la solución más escalable para compartir volúmenes entre múltiples servidores"
        },
        correct: "b",
        explanation: "Una SAN es una red dedicada de alta velocidad que proporciona acceso a nivel de bloque (como discos locales) a múltiples servidores. NAS (opción a) comparte almacenamiento a nivel de archivo (NFS, SMB), no de bloque. DAS (opción c) está conectado directamente a un solo servidor y no puede compartirse fácilmente entre múltiples servidores. El almacenamiento en nube (opción d) no equivale al acceso de bloque local requerido."
      },
      {
        id: 25,
        question: "El departamento de TI firma un compromiso con el área de Ventas de que el CRM tendrá 99.5% de disponibilidad mensual. Luego monitorea continuamente el servicio y genera reportes mensuales del cumplimiento. ¿Qué proceso de ITIL describe estas actividades en conjunto?",
        options: {
          a: "Gestión de la disponibilidad, porque su objetivo es asegurar que los servicios de TI cumplan los niveles de disponibilidad acordados",
          b: "Gestión de niveles de servicio (SLM), porque es el proceso que negocia, documenta, monitorea y reporta el cumplimiento de los acuerdos de nivel de servicio (SLAs)",
          c: "Gestión de la capacidad, porque garantizar el 99.5% de disponibilidad requiere planificar la capacidad adecuada de infraestructura",
          d: "Gestión de la continuidad del servicio, porque el compromiso del 99.5% requiere planes de contingencia para mantener el servicio"
        },
        correct: "b",
        explanation: "SLM es el proceso que negocia, acuerda, documenta, monitorea y reporta los SLAs. Describe el ciclo completo: negociar el 99.5%, documentarlo en el SLA y reportar su cumplimiento. La gestión de la disponibilidad (opción a) es un proceso técnico que contribuye a cumplir los SLAs, pero no los negocia ni reporta. La gestión de la capacidad (opción c) planifica recursos, no gestiona los compromisos de servicio."
      },
      {
        id: 26,
        question: "El sitio web de comercio electrónico de una empresa recibe simultáneamente millones de peticiones desde miles de direcciones IP distribuidas en todo el mundo, saturando el ancho de banda y haciendo el sitio inaccesible para clientes legítimos. Los sistemas internos no están comprometidos. ¿Qué tipo de ataque ocurrió?",
        options: {
          a: "DoS (Denial of Service), porque el objetivo es hacer el servicio inaccesible para usuarios legítimos mediante saturación",
          b: "DDoS (Distributed Denial of Service), porque el ataque proviene simultáneamente de miles de fuentes distribuidas para saturar el servicio y hacerlo inaccesible a usuarios legítimos",
          c: "Botnet attack, porque se utilizan miles de sistemas comprometidos coordinados para lanzar el ataque",
          d: "Amplification attack, porque el volumen de tráfico generado supera ampliamente la capacidad del servidor objetivo"
        },
        correct: "b",
        explanation: "Un DDoS es un ataque de denegación de servicio distribuido que usa miles de fuentes simultáneas para saturar el objetivo. Es 'distribuido' precisamente porque proviene de múltiples orígenes. Un DoS simple (opción a) proviene de una sola fuente. Una botnet (opción c) es el mecanismo que ejecuta el DDoS, no el tipo de ataque en sí. Un amplification attack (opción d) es una variante técnica específica de DDoS, no el término general."
      },
      {
        id: 27,
        question: "La alta dirección de una empresa necesita un framework que les permita gobernar y gestionar TI a nivel empresarial, estableciendo objetivos de control, métricas de desempeño y alineando TI con los objetivos del negocio. ¿Cuál framework es el MÁS apropiado para este propósito estratégico?",
        options: {
          a: "ITIL 4, porque proporciona las mejores prácticas para gestionar y entregar servicios de TI alineados con el negocio",
          b: "COBIT 2019, porque es un framework integral de gobierno y gestión de TI empresarial que establece objetivos de control, métricas y principios para alinear TI con los objetivos organizacionales",
          c: "ISO 27001, porque proporciona los requisitos para un sistema de gestión que controla los riesgos de TI organizacionales",
          d: "TOGAF, porque es el framework de arquitectura empresarial que alinea la arquitectura de TI con la estrategia del negocio"
        },
        correct: "b",
        explanation: "COBIT 2019 es el framework de gobierno y gestión de TI empresarial más completo, diseñado específicamente para la alta dirección con objetivos de control, métricas y alineación estratégica. ITIL (opción a) es de gestión de servicios, no de gobernanza empresarial. ISO 27001 (opción c) es de seguridad de la información, no de gobierno de TI general. TOGAF (opción d) es de arquitectura empresarial, no de gobierno y gestión de TI."
      },
      {
        id: 28,
        question: "El área de TI analiza las tendencias de crecimiento del negocio para los próximos 2 años y determina cuánto procesamiento, almacenamiento y ancho de banda adicional necesitará adquirir para mantener los niveles de servicio acordados. ¿Qué proceso de ITIL están ejecutando?",
        options: {
          a: "Gestión de la demanda, porque analiza los patrones de consumo del negocio para predecir la demanda futura de servicios",
          b: "Gestión de la capacidad (Capacity Planning), porque determina los recursos de TI necesarios para satisfacer las necesidades actuales y futuras del negocio manteniendo los niveles de servicio",
          c: "Gestión financiera de TI, porque la adquisición de recursos adicionales requiere presupuesto y justificación de inversión",
          d: "Gestión de la continuidad del servicio, porque planificar capacidad futura garantiza que los servicios no se interrumpan por falta de recursos"
        },
        correct: "b",
        explanation: "La gestión de la capacidad (Capacity Planning) determina los recursos de TI necesarios para satisfacer la demanda actual y futura. La gestión de la demanda (opción a) analiza y predice la demanda del negocio, siendo un insumo para la gestión de la capacidad, pero no incluye la determinación de recursos a adquirir. La gestión financiera (opción c) aprueba presupuestos, pero no determina qué capacidad se necesita."
      },
      {
        id: 29,
        question: "Un malware se detectó en la red corporativa. El análisis forense reveló que se propagó a 200 equipos en menos de una hora explotando una vulnerabilidad de red, sin que ningún usuario ejecutara un archivo ni abriera un correo. No se adjuntó a ningún programa existente. ¿Qué tipo de malware es?",
        options: {
          a: "Virus, porque se replica propagándose de un sistema a otro a través de la red corporativa",
          b: "Gusano (Worm), porque se replica y propaga automáticamente a través de la red sin necesitar un programa anfitrión ni interacción del usuario",
          c: "Troyano, porque se instaló en los sistemas sin que los usuarios supieran que estaban ejecutando código malicioso",
          d: "Exploit de red, porque aprovechó una vulnerabilidad técnica específica para propagarse entre sistemas"
        },
        correct: "b",
        explanation: "Un gusano se replica y propaga automáticamente a través de la red sin necesitar un programa anfitrión ni interacción del usuario, explotando vulnerabilidades de red. Un virus (opción a) requiere un programa anfitrión al que adjuntarse y generalmente necesita interacción del usuario para propagarse. Un troyano (opción c) se disfraza de software legítimo y no se autoreplica. Un exploit (opción d) es la técnica de propagación, no el tipo de malware."
      },
      {
        id: 30,
        question: "Los archivos del servidor de archivos corporativo aparecen con extensión '.encrypted' y los usuarios no pueden abrirlos. Aparece un mensaje en pantalla exigiendo el pago de 5 BTC en 72 horas a cambio de una clave de descifrado. ¿Cuál tipo de ataque sufrió la organización?",
        options: {
          a: "Ataque de denegación de servicio (DoS), porque los usuarios no pueden acceder a sus archivos y el servicio está efectivamente interrumpido",
          b: "Ransomware, porque es un malware que cifra los datos de la víctima y exige un pago (rescate) para restaurar el acceso a la información",
          c: "Cryptojacking, porque el atacante está usando los recursos del servidor para minar criptomonedas (BTC)",
          d: "Exfiltración de datos con extorsión, porque el atacante podría haber copiado los datos y amenaza con publicarlos si no se paga"
        },
        correct: "b",
        explanation: "El ransomware cifra los datos de la víctima y exige un pago (rescate) para devolver el acceso. El escenario describe exactamente este ataque: archivos cifrados y exigencia de pago en criptomonedas. Un DoS (opción a) hace el servicio inaccesible pero no cifra datos. El cryptojacking (opción c) usa recursos del sistema para minar, sin cifrar datos. La exfiltración (opción d) es una modalidad diferente aunque algunos ransomware modernos también exfiltran."
      },
      {
        id: 31,
        question: "Una organización busca implementar un marco de gestión de riesgos que sea aplicable a CUALQUIER tipo de riesgo organizacional (financiero, operacional, reputacional, de TI) y no esté limitado a un dominio específico. ¿Cuál norma ISO es la MÁS apropiada?",
        options: {
          a: "ISO 27005, porque proporciona directrices para la gestión de riesgos de seguridad de la información en sistemas de TI",
          b: "ISO 31000, porque proporciona principios, marco de referencia y proceso para la gestión de riesgos aplicable a cualquier tipo de organización y cualquier categoría de riesgo",
          c: "ISO 27001, porque su enfoque basado en riesgos se puede extender a todos los riesgos organizacionales, no sólo los de seguridad",
          d: "COSO ERM, porque es el marco de gestión de riesgos empresariales más completo y reconocido a nivel corporativo"
        },
        correct: "b",
        explanation: "ISO 31000 es el estándar de gestión de riesgos de aplicación general, válido para cualquier tipo de riesgo y organización. ISO 27005 (opción a) es específica para riesgos de seguridad de la información. ISO 27001 (opción c) es de SGSI, no un estándar general de gestión de riesgos. COSO ERM (opción d) es un marco de referencia, no una norma ISO, y aunque es reconocido, la pregunta pide la norma ISO aplicable."
      },
      {
        id: 32,
        question: "Un profesional de TI con experiencia en auditoría de controles de sistemas, evaluación de riesgos y cumplimiento normativo desea obtener la certificación internacional más reconocida para validar sus competencias específicas en auditoría de sistemas de información. ¿Cuál certificación debe obtener?",
        options: {
          a: "CISSP (Certified Information Systems Security Professional), porque valida competencias avanzadas en seguridad de sistemas de información",
          b: "CISA (Certified Information Systems Auditor), porque es la certificación de ISACA específicamente diseñada para profesionales que auditan, controlan, monitorean y evalúan sistemas de información y tecnología",
          c: "CISM (Certified Information Security Manager), porque valida competencias en gestión y gobierno de la seguridad de la información",
          d: "CRISC (Certified in Risk and Information Systems Control), porque valida competencias en gestión de riesgos y control de sistemas de información"
        },
        correct: "b",
        explanation: "CISA es la certificación de ISACA para auditores de sistemas de información. Aunque CISSP (opción a) y CISM (opción c) también son de ISACA/ISC², están enfocadas en seguridad y gestión de seguridad respectivamente, no en auditoría. CRISC (opción d) es de gestión de riesgos y control, no de auditoría. La especificidad en 'auditoría de sistemas de información' hace que CISA sea la respuesta correcta."
      },
      {
        id: 33,
        question: "El SLA con el área de Ventas compromete a TI a resolver incidentes críticos en máximo 2 horas. Para cumplirlo, el equipo de soporte de redes acuerda internamente con el equipo de servidores que proveerá soporte en máximo 45 minutos cuando sea requerido. ¿Cómo se denomina este último acuerdo?",
        options: {
          a: "SLA (Service Level Agreement), porque es un acuerdo formal con compromisos de tiempo de respuesta entre dos partes",
          b: "OLA (Operational Level Agreement), porque es un acuerdo interno entre equipos de TI que define responsabilidades y tiempos de respuesta para soportar el cumplimiento de los SLAs",
          c: "UC (Underpinning Contract), porque es un contrato entre el equipo de redes y el equipo de servidores como si fueran proveedores independientes",
          d: "KPI de servicio interno, porque define indicadores de desempeño para la operación interna entre equipos de TI"
        },
        correct: "b",
        explanation: "Un OLA es el acuerdo INTERNO entre equipos de TI que soporta el cumplimiento de los SLAs. En este caso, el acuerdo entre el equipo de soporte y el equipo de servidores es un OLA. Un SLA (opción a) es el acuerdo con el cliente (Ventas), no entre equipos internos. Un UC (opción c) es un contrato con un proveedor EXTERNO (tercero), no un acuerdo interno."
      },
      {
        id: 34,
        question: "Después de implementar un nuevo proceso de gestión de incidentes, el equipo de TI revisa las métricas del primer trimestre, detecta que el tiempo de resolución sigue siendo alto en incidentes de red, y decide ajustar el proceso de escalación. ¿En qué fase del ciclo de Deming (PDCA) se encuentra el equipo al revisar las métricas y decidir ajustes?",
        options: {
          a: "Planificar (Plan), porque están identificando el problema y planificando la solución al ajustar el proceso de escalación",
          b: "Verificar (Check) y Actuar (Act), porque primero revisan los resultados contra los objetivos (Check) y luego deciden los ajustes necesarios (Act) antes de un nuevo ciclo",
          c: "Hacer (Do), porque están implementando cambios en el proceso de gestión de incidentes",
          d: "Actuar (Act) únicamente, porque la decisión de ajustar el proceso es la acción correctiva del ciclo"
        },
        correct: "b",
        explanation: "El ciclo PDCA: Plan (planificar la mejora), Do (ejecutar), Check (verificar resultados contra objetivos) y Act (actuar: estandarizar si funciona o ajustar si no). Revisar métricas es la fase Check; decidir ajustes es Act. Ambas fases ocurren en secuencia. Planificar (opción a) sería definir el proceso desde el inicio. Hacer (opción c) sería implementar el proceso ajustado en el próximo ciclo."
      },
      {
        id: 35,
        question: "El SLA del sistema de nómina compromete una disponibilidad del 99.9% mensual (equivalente a máximo ~43 minutos de inactividad al mes). El equipo de TI diseña arquitecturas redundantes, implementa monitoreo continuo y planifica mantenimientos fuera de horario para cumplir este objetivo. ¿Qué proceso de ITIL coordina todas estas actividades?",
        options: {
          a: "Gestión de niveles de servicio (SLM), porque es el proceso que negocia y monitorea el cumplimiento del 99.9% comprometido en el SLA",
          b: "Gestión de la disponibilidad, porque su objetivo es asegurar que los servicios de TI cumplan los niveles acordados de disponibilidad mediante diseño, monitoreo y mejora de la infraestructura",
          c: "Gestión de la continuidad del servicio (ITSCM), porque planifica cómo mantener el servicio disponible ante interrupciones o desastres",
          d: "Gestión de la capacidad, porque la redundancia y el monitoreo continuo requieren recursos de infraestructura adecuados"
        },
        correct: "b",
        explanation: "La gestión de la disponibilidad asegura que los servicios cumplan los niveles acordados, mediante diseño de arquitecturas redundantes, monitoreo continuo y planificación de mantenimientos. SLM (opción a) negocia y reporta los SLAs, pero no diseña la arquitectura técnica para cumplirlos. ITSCM (opción c) se ocupa de recuperación ante desastres, no de la disponibilidad operativa normal. La gestión de capacidad (opción d) asegura recursos suficientes, no disponibilidad."
      },
      {
        id: 36,
        question: "Los logs del servidor de autenticación muestran 10,000 intentos fallidos de inicio de sesión contra la cuenta 'admin' en los últimos 30 minutos, probando combinaciones sistemáticas de contraseñas como 'admin123', 'Admin2024', 'Admin2025', etc. ¿Qué tipo de ataque se está ejecutando y cuál control lo mitigaría MÁS eficazmente?",
        options: {
          a: "Ataque de diccionario; la solución es usar contraseñas complejas que no estén en diccionarios de palabras comunes",
          b: "Ataque de fuerza bruta; el control más eficaz es implementar bloqueo de cuenta después de N intentos fallidos (account lockout) y autenticación multifactor (MFA)",
          c: "Credential stuffing; la solución es implementar un WAF que detecte patrones de autenticación masiva",
          d: "Ataque de fuerza bruta; el control más eficaz es cambiar el nombre de usuario 'admin' por uno no predecible para evitar ser objetivo"
        },
        correct: "b",
        explanation: "Un ataque de fuerza bruta prueba sistemáticamente combinaciones de contraseñas. El control más eficaz es el bloqueo de cuenta tras N intentos fallidos (impide continuar) más MFA (hace inútil la contraseña aunque se descubra). Un ataque de diccionario (opción a) usa listas de palabras comunes, no combinaciones sistemáticas. El credential stuffing (opción c) usa credenciales robadas de otras brechas. Cambiar el usuario (opción d) es oscuridad, no un control robusto."
      },
      {
        id: 37,
        question: "Una empresa que procesa datos de ciudadanos europeos, tarjetas de pago y reportes financieros para una empresa pública, debe asegurar que sus sistemas de TI se ajusten a los requerimientos de GDPR, PCI DSS y SOX simultáneamente. ¿Qué disciplina de TI gestiona de forma integral este conjunto de obligaciones?",
        options: {
          a: "Gestión de riesgos de TI, porque el incumplimiento de regulaciones representa un riesgo que debe identificarse y mitigarse",
          b: "Cumplimiento normativo (Compliance) de TI, porque es la disciplina que asegura que los procesos, sistemas y actividades de TI cumplan con todas las leyes, regulaciones y estándares aplicables",
          c: "Gobernanza de TI, porque es la función de alto nivel responsable de asegurar que TI opere dentro del marco legal y regulatorio",
          d: "Auditoría de TI, porque verifica periódicamente que los sistemas de TI cumplan con los requisitos de GDPR, PCI DSS y SOX"
        },
        correct: "b",
        explanation: "El Compliance de TI es la disciplina que gestiona de forma continua el cumplimiento de todas las obligaciones legales, regulatorias y normativas aplicables a los sistemas de TI. La gestión de riesgos (opción a) identifica y mitiga riesgos, incluyendo los de incumplimiento, pero no gestiona el cumplimiento en sí. La gobernanza (opción c) establece el marco, pero el compliance es la ejecución. La auditoría (opción d) verifica el cumplimiento, pero no lo gestiona."
      },
      {
        id: 38,
        question: "El sistema de nómina ha presentado 8 incidentes de lentitud extrema en los últimos 2 meses, siempre entre las 10 y 11 AM. Cada vez el equipo reinicia el servicio y el problema desaparece temporalmente. La dirección exige que el problema no vuelva a ocurrir. ¿Qué proceso de ITIL debe activarse y cuál es su objetivo principal?",
        options: {
          a: "Gestión de incidentes con prioridad crítica, porque la recurrencia e impacto en nómina justifica escalar la prioridad del incidente",
          b: "Gestión de problemas, porque su objetivo es identificar y eliminar la causa raíz de incidentes recurrentes para prevenir su repetición de forma permanente",
          c: "Gestión de cambios, porque solucionar la causa raíz requerirá implementar un cambio en la infraestructura o aplicación",
          d: "Gestión de la disponibilidad, porque el patrón recurrente indica un problema de capacidad que afecta la disponibilidad del servicio en horas pico"
        },
        correct: "b",
        explanation: "La gestión de problemas identifica la causa raíz de incidentes recurrentes y busca soluciones permanentes. Los reinicios repetidos son gestión de incidentes (alivio temporal), no gestión de problemas. La gestión de cambios (opción c) puede resultar de la investigación del problema, pero no es el proceso que investiga la causa raíz. La gestión de disponibilidad (opción d) monitorea la disponibilidad pero no investiga causas raíz de incidentes específicos."
      },
      {
        id: 39,
        question: "Un empleado pierde una laptop corporativa que contiene bases de datos con información confidencial de clientes. La organización informa que no habrá brecha de datos porque la información está protegida. ¿Qué control de seguridad haría válida esta afirmación?",
        options: {
          a: "Cifrado de datos en tránsito (TLS/SSL), porque protege la información cuando se transmite entre la laptop y los servidores corporativos",
          b: "Cifrado de datos en reposo (Full Disk Encryption), porque protege los datos almacenados en el disco de la laptop contra acceso no autorizado aunque el dispositivo sea robado o perdido",
          c: "Autenticación multifactor (MFA), porque sin las credenciales correctas nadie puede acceder al sistema operativo de la laptop",
          d: "Control de acceso basado en roles (RBAC), porque los permisos de acceso a la base de datos protegen la información aunque se tenga acceso físico al dispositivo"
        },
        correct: "b",
        explanation: "El cifrado de datos en reposo (como BitLocker o FileVault) protege los datos almacenados en el disco. Si el disco está cifrado, robar la laptop no da acceso a los datos sin la clave de descifrado. El cifrado en tránsito (opción a) protege datos mientras se transmiten, no cuando están almacenados. MFA (opción c) protege el acceso al SO, pero un atacante con acceso físico puede extraer el disco. RBAC (opción d) funciona dentro del sistema operativo, no contra acceso físico directo al disco."
      },
      {
        id: 40,
        question: "Una empresa migra su ERP a un servicio SaaS en la nube. Semanas después sufre una brecha de datos porque los usuarios tenían permisos excesivos dentro de la aplicación. El proveedor de nube argumenta que la infraestructura no fue comprometida. ¿Quién es responsable de la brecha según el modelo de responsabilidad compartida?",
        options: {
          a: "El proveedor de nube, porque en SaaS el proveedor gestiona toda la aplicación incluyendo la configuración de permisos de usuarios",
          b: "El cliente (la empresa), porque en SaaS el proveedor es responsable de la seguridad DE la nube (infraestructura y aplicación) pero el cliente es responsable de la seguridad EN la nube, incluyendo la gestión de identidades y accesos de sus usuarios",
          c: "Responsabilidad compartida al 50%, porque el proveedor gestiona la aplicación pero el cliente define los roles de negocio que se configuran",
          d: "El proveedor de nube, porque el SaaS no transfiere responsabilidades de control de acceso al cliente ya que gestiona toda la plataforma"
        },
        correct: "b",
        explanation: "En el modelo de responsabilidad compartida para SaaS, el proveedor gestiona la infraestructura y la aplicación (seguridad DE la nube), pero el cliente es responsable de la gestión de identidades, accesos y datos (seguridad EN la nube). Los permisos excesivos de usuarios son responsabilidad del cliente. La opción a es incorrecta: en SaaS el cliente sigue siendo responsable de IAM. La opción c no refleja la distribución real de responsabilidades del modelo."
      },
      {
        id: 41,
        question: "Una organización sufre ataques de ciberseguridad fuera del horario laboral y necesita capacidad de detección, investigación y respuesta a incidentes de seguridad las 24 horas del día, los 7 días de la semana. ¿Qué función o unidad organizacional debe establecer o contratar?",
        options: {
          a: "CSIRT (Computer Security Incident Response Team), porque es el equipo especializado en responder a incidentes de seguridad informática",
          b: "SOC (Security Operations Center), porque es el centro con personal especializado que monitorea, detecta, investiga y responde a amenazas de ciberseguridad de forma continua 24/7",
          c: "NOC (Network Operations Center), porque monitorea la infraestructura de red continuamente y puede detectar anomalías de seguridad",
          d: "Red Team, porque simula ataques continuamente para detectar vulnerabilidades antes de que los atacantes reales las exploten"
        },
        correct: "b",
        explanation: "Un SOC es la función que monitorea, detecta, investiga y responde a amenazas de ciberseguridad de forma continua 24/7. Un CSIRT (opción a) responde a incidentes pero no necesariamente monitorea continuamente. Un NOC (opción c) monitorea la disponibilidad de la red, no la seguridad. Un Red Team (opción d) realiza simulaciones de ataque periódicas, no monitoreo continuo de amenazas."
      },
      {
        id: 42,
        question: "Un fabricante de software publica un parche crítico que corrige una vulnerabilidad de ejecución remota de código (RCE). El equipo de TI debe aplicarlo en 200 servidores de producción sin causar interrupciones. ¿Qué proceso formal debe seguirse antes de aplicar el parche en producción?",
        options: {
          a: "Aplicar el parche inmediatamente en todos los servidores porque una vulnerabilidad RCE crítica no puede esperar aprobaciones formales",
          b: "Gestión de parches (Patch Management) integrada con gestión de cambios: identificar el parche, probarlo en ambiente de pruebas, obtener aprobación de cambio y desplegarlo controladamente minimizando interrupciones",
          c: "Registrar un incidente de seguridad crítico y escalar al CISO para que autorice la aplicación inmediata del parche en producción",
          d: "Ejecutar primero una evaluación de vulnerabilidades completa para confirmar que los servidores son realmente vulnerables antes de aplicar el parche"
        },
        correct: "b",
        explanation: "Patch management es el proceso de identificar, probar, aprobar e instalar parches de forma controlada. Integrado con gestión de cambios, garantiza que el parche se pruebe antes de producción y se despliegue con mínimo impacto. Aplicar sin pruebas (opción a) puede causar interrupciones. Escalar al CISO (opción c) puede ser parte del proceso pero no describe el proceso completo. La evaluación de vulnerabilidades (opción d) puede ser un paso previo, pero no es el proceso que gestiona el despliegue."
      },
      {
        id: 43,
        question: "En el departamento de cuentas por pagar, la misma persona puede crear nuevos proveedores en el sistema, registrar facturas y autorizar pagos. Una auditoría señala esto como un riesgo crítico de control interno. ¿Qué principio de seguridad se está violando?",
        options: {
          a: "Principio de mínimo privilegio, porque el empleado tiene más permisos de los estrictamente necesarios para su función específica",
          b: "Segregación de funciones, porque una sola persona tiene control completo sobre un proceso crítico (crear proveedores, registrar facturas y autorizar pagos), eliminando los controles de revisión y aprobación independiente",
          c: "Control de acceso basado en roles (RBAC), porque los roles del sistema no están correctamente definidos para limitar las acciones por perfil de usuario",
          d: "Principio de necesidad de conocer (need-to-know), porque el empleado tiene acceso a información financiera más allá de lo que su función requiere"
        },
        correct: "b",
        explanation: "La segregación de funciones (SoD) divide responsabilidades críticas entre diferentes personas para que ninguna persona tenga control total sobre un proceso, previniendo fraude y errores. El principio de mínimo privilegio (opción a) limita permisos técnicos; la SoD divide responsabilidades de proceso. RBAC (opción c) es el mecanismo técnico para implementar SoD, pero no es el principio violado. Need-to-know (opción d) es de confidencialidad de información, no de separación de responsabilidades transaccionales."
      },
      {
        id: 44,
        question: "El CISO contrata a un equipo externo de seguridad para que intente vulnerar activamente los sistemas de la organización usando las mismas técnicas que usaría un atacante real, con el objetivo de descubrir vulnerabilidades explotables antes de que lo hagan actores maliciosos. ¿Cómo se denomina esta evaluación?",
        options: {
          a: "Evaluación de vulnerabilidades, porque el equipo identifica y clasifica las debilidades técnicas de los sistemas",
          b: "Prueba de penetración (Pentest), porque es una evaluación autorizada que simula ataques reales para identificar y demostrar la explotabilidad de vulnerabilidades en los sistemas",
          c: "Auditoría de seguridad, porque el equipo externo evalúa los controles de seguridad de los sistemas contra estándares establecidos",
          d: "Ejercicio Red Team/Blue Team, porque un equipo externo ataca mientras el equipo interno de seguridad defiende"
        },
        correct: "b",
        explanation: "Un pentest es una evaluación autorizada que simula ataques reales para descubrir vulnerabilidades explotables. La evaluación de vulnerabilidades (opción a) identifica debilidades pero generalmente no las explota activamente. Una auditoría de seguridad (opción c) compara controles contra estándares, no simula ataques. Un ejercicio Red Team/Blue Team (opción d) es una variante más compleja y continua del pentest, pero no es la descripción estándar del término."
      },
      {
        id: 45,
        question: "El equipo de desarrollo de una aplicación web necesita una lista de referencia de las vulnerabilidades de seguridad más críticas y frecuentes en aplicaciones web para incorporar controles desde las etapas tempranas del desarrollo. ¿Cuál recurso es el estándar de la industria para este propósito?",
        options: {
          a: "CWE (Common Weakness Enumeration), porque es el catálogo oficial de debilidades de software que incluye vulnerabilidades de aplicaciones web",
          b: "OWASP Top 10, porque es la lista publicada por la Open Web Application Security Project que documenta las vulnerabilidades web más críticas, siendo el estándar de referencia para el desarrollo seguro",
          c: "CVE (Common Vulnerabilities and Exposures), porque es la base de datos oficial de vulnerabilidades conocidas con identificadores únicos para referenciar amenazas específicas",
          d: "NIST SP 800-53, porque proporciona los controles de seguridad necesarios para proteger aplicaciones web en organizaciones gubernamentales"
        },
        correct: "b",
        explanation: "OWASP Top 10 es el estándar de referencia de la industria para las vulnerabilidades web más críticas (como SQL Injection, XSS, etc.), publicado por la Open Web Application Security Project. CWE (opción a) es un catálogo de debilidades de software más amplio y técnico, no específico de aplicaciones web. CVE (opción c) es un catálogo de vulnerabilidades específicas ya descubiertas, no una lista de categorías de riesgos. NIST SP 800-53 (opción d) es un marco de controles, no una lista de vulnerabilidades."
      },
      {
        id: 46,
        question: "Una inundación destruyó el centro de datos principal de la organización. El área de TI activó un plan previamente elaborado que permitió restaurar los servicios críticos en el sitio alterno dentro del RTO establecido. ¿Qué proceso de ITIL fue el que diseñó y mantuvo este plan?",
        options: {
          a: "Gestión de incidentes, porque la inundación es un incidente mayor que activa el proceso de restauración de servicios",
          b: "Gestión de la continuidad del servicio de TI (ITSCM), porque es el proceso que asegura que los servicios de TI puedan recuperarse y continuar dentro de los tiempos acordados tras un desastre",
          c: "Plan de Continuidad del Negocio (BCP), porque el BCP contempla todos los escenarios de desastre incluyendo la pérdida del centro de datos",
          d: "Gestión de la disponibilidad, porque mantener la disponibilidad de los servicios críticos durante y después de una catástrofe es su objetivo principal"
        },
        correct: "b",
        explanation: "ITSCM es el proceso de ITIL que diseña, implementa y mantiene los planes para recuperar servicios de TI dentro de los tiempos acordados tras un desastre, soportando el BCP. La gestión de incidentes (opción a) gestiona interrupciones operativas normales, no desastres de gran escala. El BCP (opción c) es el marco de continuidad del negocio más amplio del que ITSCM es parte. La gestión de disponibilidad (opción d) se ocupa de la disponibilidad operativa normal, no de recuperación ante desastres."
      },
      {
        id: 47,
        question: "Durante el Buen Fin, el tráfico del sitio de e-commerce se multiplica por 20x en comparación con un día normal. La infraestructura en nube automáticamente agrega servidores para absorber la carga y los reduce cuando el tráfico vuelve a la normalidad, sin afectar el rendimiento. ¿Qué característica de los servicios de TI describe este comportamiento?",
        options: {
          a: "Alta disponibilidad, porque el servicio se mantuvo operativo y accesible durante todo el periodo de alta demanda",
          b: "Escalabilidad, porque es la capacidad del servicio de TI para aumentar o reducir recursos dinámicamente según la demanda, manteniendo los niveles de servicio acordados",
          c: "Elasticidad, porque la infraestructura en nube ajusta automáticamente los recursos en tiempo real según la demanda fluctuante",
          d: "Resiliencia, porque el sistema se adaptó y recuperó automáticamente ante una condición de estrés extremo sin intervención humana"
        },
        correct: "b",
        explanation: "La escalabilidad es la capacidad de un servicio para crecer o reducirse según la demanda manteniendo la calidad. Nota: en contexto de nube, la elasticidad (opción c) es una forma de escalabilidad automática y también sería una respuesta técnicamente válida; sin embargo, en el contexto de gestión de servicios de TI (ITIL), el término general es escalabilidad. La alta disponibilidad (opción a) se refiere a estar operativo, no a adaptarse a la demanda. La resiliencia (opción d) es la capacidad de recuperarse de fallas."
      },
      {
        id: 48,
        question: "Al evaluar la seguridad física de la infraestructura crítica de TI, el auditor inspecciona una instalación que aloja los servidores, sistemas de almacenamiento y equipos de red, con controles de acceso biométrico, sistema de extinción de incendios, UPS, generadores y redundancia de conectividad. ¿Qué tipo de instalación está auditando?",
        options: {
          a: "Sala de servidores (server room), porque es el espacio físico donde se alojan los equipos de cómputo de una organización",
          b: "Centro de datos (Data Center), porque es la instalación física especializada que aloja la infraestructura de TI crítica con sistemas integrados de energía, refrigeración, seguridad física y conectividad redundante",
          c: "Sitio de recuperación ante desastres (DR site), porque tiene la infraestructura necesaria para operar si el sitio principal falla",
          d: "Punto de presencia (PoP), porque concentra la conectividad de red y los equipos de telecomunicaciones de la organización"
        },
        correct: "b",
        explanation: "Un Data Center es la instalación física especializada que aloja infraestructura de TI crítica con sistemas de energía redundante, refrigeración, seguridad física y conectividad. Una sala de servidores (opción a) es un espacio más pequeño y menos especializado, sin todos los sistemas de soporte descritos. Un DR site (opción c) puede ser un data center secundario, pero su función principal es la recuperación, no alojar operaciones primarias. Un PoP (opción d) es un punto de conectividad de red, no una instalación de cómputo general."
      },
      {
        id: 49,
        question: "La dirección aprueba que los empleados usen sus smartphones y laptops personales para acceder al correo corporativo y sistemas de la empresa. El equipo de seguridad advierte sobre los riesgos de esta decisión. ¿Cuál es el riesgo de seguridad MÁS CRÍTICO que introduce esta política?",
        options: {
          a: "Mayor consumo de ancho de banda de red porque los dispositivos personales generan más tráfico que los corporativos",
          b: "Pérdida de control sobre los datos corporativos, porque los dispositivos personales no gestionados pueden tener malware, carecer de cifrado y dificultar el borrado remoto de datos si el empleado renuncia o pierde el dispositivo",
          c: "Incumplimiento de licencias de software, porque el uso de aplicaciones corporativas en dispositivos personales puede violar los términos de las licencias",
          d: "Complejidad de soporte técnico, porque el área de TI debe dar soporte a múltiples plataformas y versiones de sistemas operativos"
        },
        correct: "b",
        explanation: "El riesgo más crítico de BYOD es la pérdida de control sobre los datos corporativos: dispositivos sin gestión (MDM) pueden tener malware, carecer de cifrado, y si el empleado sale de la empresa, borrar los datos corporativos selectivamente es difícil. El ancho de banda (opción a) es un riesgo operativo menor. El incumplimiento de licencias (opción c) es un riesgo real pero no el más crítico de seguridad. La complejidad de soporte (opción d) es un reto operativo, no un riesgo de seguridad crítico."
      },
      {
        id: 50,
        question: "Un empleado envía por correo no cifrado un documento que contiene los estados financieros no publicados de la empresa. El CISO indica que este incidente no habría ocurrido si se hubiera aplicado el proceso correcto al crear el documento. ¿Qué proceso habría definido que ese documento requería controles de transmisión cifrada?",
        options: {
          a: "Análisis de riesgos, porque habría identificado que los estados financieros representan un riesgo alto de divulgación no autorizada",
          b: "Clasificación de la información, porque categoriza la información según su nivel de sensibilidad y define las medidas de protección requeridas, incluyendo el cifrado para información confidencial",
          c: "Política de uso aceptable, porque establece las reglas de comportamiento de los empleados respecto al manejo de información corporativa",
          d: "Control de prevención de pérdida de datos (DLP), porque es el control técnico que habría bloqueado el envío del documento no cifrado"
        },
        correct: "b",
        explanation: "La clasificación de la información categoriza los datos según su sensibilidad (pública, interna, confidencial, secreta) y define los controles requeridos para cada nivel, incluyendo el cifrado en tránsito para información confidencial. El análisis de riesgos (opción a) evalúa amenazas, pero no define controles por tipo de documento. La política de uso aceptable (opción c) regula el comportamiento, pero se apoya en la clasificación para saber qué proteger. DLP (opción d) es el control técnico que implementa las reglas de la clasificación."
      },
      {
        id: 51,
        question: "El equipo de seguridad detecta un ataque sofisticado correlacionando eventos aparentemente aislados: un inicio de sesión inusual en el firewall, un escaneo de puertos detectado por el IDS, y un acceso a datos sensibles registrado en el servidor de archivos, todos ocurridos en la misma hora. ¿Qué herramienta permitió esta correlación entre múltiples fuentes?",
        options: {
          a: "IDS (Intrusion Detection System), porque monitorea el tráfico de red y detecta patrones de ataque en tiempo real",
          b: "SIEM (Security Information and Event Management), porque recopila y correlaciona eventos de seguridad de múltiples fuentes en tiempo real para detectar amenazas que no serían evidentes analizando cada fuente por separado",
          c: "SOC (Security Operations Center), porque el personal del SOC analiza manualmente los logs de todas las fuentes para detectar patrones de ataque",
          d: "SOAR (Security Orchestration, Automation and Response), porque automatiza la correlación de eventos y la respuesta a incidentes entre múltiples herramientas de seguridad"
        },
        correct: "b",
        explanation: "El SIEM recopila logs de múltiples fuentes (firewall, IDS, servidores) y los correlaciona en tiempo real para detectar amenazas que no serían visibles analizando cada fuente individualmente. El IDS (opción a) sólo analiza tráfico de red, no correlaciona con otras fuentes. El SOC (opción c) es la función humana y organizacional que usa el SIEM, no una herramienta. SOAR (opción d) automatiza respuestas, pero el SIEM es la base de correlación de eventos."
      },
      {
        id: 52,
        question: "Una empresa descubre que el mismo cliente está registrado con diferentes formatos de nombre en tres sistemas distintos, que nadie sabe quién es el propietario de ciertos conjuntos de datos críticos, y que no existen reglas claras sobre qué datos pueden compartirse con terceros. ¿Qué disciplina debe implementar para resolver sistemáticamente estos problemas?",
        options: {
          a: "Gestión de bases de datos, porque la inconsistencia de datos entre sistemas es un problema técnico de sincronización e integración de datos",
          b: "Gobernanza de datos, porque establece las políticas, procesos, estándares y roles (como data owners y data stewards) para gestionar los datos como un activo asegurando calidad, integridad y uso adecuado",
          c: "Arquitectura de datos empresarial, porque define el modelo de datos corporativo que garantiza consistencia entre los sistemas de la organización",
          d: "Gestión de la seguridad de la información, porque el problema de no saber qué datos pueden compartirse con terceros es un problema de clasificación y control de acceso"
        },
        correct: "b",
        explanation: "La gobernanza de datos aborda sistemáticamente la calidad, propiedad, estándares y políticas de uso de los datos como activo organizacional. Los tres problemas descritos (inconsistencia, falta de propietarios, reglas de uso) son exactamente lo que resuelve la gobernanza. La gestión de bases de datos (opción a) es técnica, no de gobernanza. La arquitectura de datos (opción c) diseña la estructura, pero no define políticas de propiedad y uso. La gestión de seguridad (opción d) controla el acceso, pero no la calidad ni la propiedad de los datos."
      },
      {
        id: 53,
        question: "La aplicación web de la empresa es vulnerable a ataques de SQL Injection y Cross-Site Scripting (XSS). El equipo no puede corregir el código fuente inmediatamente. ¿Qué control de seguridad puede implementarse como medida inmediata para proteger la aplicación sin modificar el código?",
        options: {
          a: "Firewall de red tradicional (Network Firewall), porque puede bloquear el tráfico HTTP malicioso inspeccionando los puertos y protocolos de red",
          b: "WAF (Web Application Firewall), porque es un firewall especializado que filtra y monitorea el tráfico HTTP/HTTPS bloqueando ataques como SQL Injection y XSS a nivel de capa de aplicación",
          c: "IPS (Intrusion Prevention System), porque detecta y bloquea automáticamente los patrones de ataque de SQL Injection y XSS en el tráfico de red",
          d: "Revisión de código seguro (SAST), porque analiza el código fuente para identificar y permitir corregir las vulnerabilidades de SQL Injection y XSS directamente"
        },
        correct: "b",
        explanation: "Un WAF protege aplicaciones web a nivel de capa de aplicación (Layer 7), filtrando ataques como SQL Injection y XSS sin requerir cambios en el código. Es el control más apropiado como medida inmediata. Un firewall de red (opción a) opera en capas de red/transporte y no puede analizar el contenido HTTP para detectar SQL Injection. Un IPS (opción c) puede detectar algunos patrones, pero el WAF está específicamente diseñado para ataques de aplicaciones web. SAST (opción d) requiere modificar el código, lo contrario de lo pedido."
      },
      {
        id: 54,
        question: "Una organización detectó que atacantes que lograron acceso a la red interna se movieron lateralmente durante semanas, aprovechando que los sistemas internos se confiaban mutuamente sin verificación adicional. ¿Qué modelo de seguridad habría limitado este movimiento lateral?",
        options: {
          a: "Defensa en profundidad, porque múltiples capas de seguridad habrían dificultado el movimiento lateral entre sistemas",
          b: "Zero Trust (Confianza Cero), porque asume que ninguna entidad dentro o fuera de la red es confiable por defecto, verificando y autorizando explícitamente cada solicitud de acceso y limitando el movimiento lateral",
          c: "Seguridad perimetral reforzada, porque un firewall más robusto en el perímetro habría prevenido la entrada inicial del atacante",
          d: "Microsegmentación de red, porque divide la red en segmentos con controles estrictos entre ellos, aislando al atacante tras comprometer un segmento"
        },
        correct: "b",
        explanation: "Zero Trust asume que ninguna entidad es confiable por defecto, incluso dentro de la red interna, verificando cada acceso explícitamente y limitando el movimiento lateral. Defensa en profundidad (opción a) es un principio más general. La seguridad perimetral (opción c) es el modelo obsoleto que generó el problema. La microsegmentación (opción d) es una técnica de implementación de Zero Trust, no el modelo conceptual."
      },
      {
        id: 55,
        question: "Durante una auditoría de software, se detecta que la empresa tiene instaladas 150 copias de una suite ofimática pero sólo tiene licencias para 100, y además paga por 80 licencias de un sistema que nadie usa. ¿Qué proceso habría prevenido ambas situaciones si estuviera implementado correctamente?",
        options: {
          a: "Gestión de activos de TI (ITAM), porque registra todo el hardware y software instalado en los equipos de la organización",
          b: "Gestión de licencias de software, porque controla la adquisición, el despliegue, el uso activo y el cumplimiento de licencias, optimizando costos y evitando riesgos legales por sobreutilización o subutilización",
          c: "Auditoría de TI, porque una revisión periódica habría detectado la discrepancia entre licencias adquiridas y software instalado",
          d: "Gestión de la configuración (CMDB), porque el repositorio de elementos de configuración debería registrar el software instalado en cada equipo"
        },
        correct: "b",
        explanation: "La gestión de licencias de software controla activamente la adquisición, uso y cumplimiento, previniendo tanto el uso sin licencia (riesgo legal) como el pago por licencias no utilizadas (costo innecesario). ITAM (opción a) incluye la gestión de licencias pero es un concepto más amplio. La auditoría (opción c) detecta problemas pero no los gestiona continuamente. La CMDB (opción d) registra el estado pero no gestiona el cumplimiento de licencias."
      },
      {
        id: 56,
        question: "Un usuario en una red Wi-Fi pública ingresa sus credenciales bancarias. Un atacante en la misma red captura el tráfico y modifica silenciosamente las respuestas del servidor para redirigir transferencias sin que el usuario o el banco lo detecten. ¿Qué tipo de ataque describe este escenario?",
        options: {
          a: "Ataque de sniffing, porque el atacante captura el tráfico de red para obtener información sensible como credenciales",
          b: "Ataque Man-in-the-Middle (MITM), porque el atacante se posiciona entre el usuario y el servidor, interceptando y modificando la comunicación entre ambas partes sin que lo detecten",
          c: "Ataque de sesión (Session Hijacking), porque el atacante toma control de la sesión autenticada del usuario para realizar acciones en su nombre",
          d: "Ataque de ARP Spoofing, porque el atacante envenenó la caché ARP de la red para redirigir el tráfico hacia su equipo"
        },
        correct: "b",
        explanation: "Un ataque MITM posiciona al atacante entre dos partes comunicantes para interceptar y modificar el tráfico. El sniffing (opción a) sólo captura pasivamente sin modificar. El session hijacking (opción c) toma control de una sesión ya establecida. ARP Spoofing (opción d) es la técnica que permite ejecutar el MITM en redes locales, no el tipo de ataque en sí."
      },
      {
        id: 57,
        question: "Un profesional de TI descubre que su empresa usa software sin licencia para reducir costos. El director le pide que no lo reporte. ¿Qué principio de ética profesional en TI aplica principalmente en este dilema?",
        options: {
          a: "Confidencialidad profesional, porque el profesional debe mantener reserva sobre los asuntos internos de la organización que lo emplea",
          b: "Integridad y responsabilidad profesional, porque el profesional de TI debe actuar con honestidad y reportar prácticas ilegales aunque implique conflicto con la dirección",
          c: "Competencia técnica, porque el profesional debe conocer las leyes de licenciamiento para poder asesorar correctamente a la empresa",
          d: "Lealtad organizacional, porque el deber primario del profesional es hacia la organización que lo emplea, lo que incluye proteger sus intereses económicos"
        },
        correct: "b",
        explanation: "La ética profesional en TI (códigos como el de ACM o IEEE) establece que el profesional debe actuar con integridad incluso ante presión organizacional. El uso de software sin licencia viola la propiedad intelectual, y el profesional tiene la responsabilidad de no ser cómplice. La confidencialidad profesional no ampara actividades ilegales; la lealtad organizacional no puede superar la obligación ética-legal."
      },
      {
        id: 58,
        question: "Una empresa implementó RBAC con tres roles: Administrador, Analista y Auditor. Un analista necesita acceso temporal a un módulo restringido para un proyecto específico. ¿Cuál es la práctica CORRECTA dentro del modelo RBAC?",
        options: {
          a: "Asignar al analista el rol de Administrador de forma temporal y retirarlo al concluir el proyecto",
          b: "Crear un rol específico para el proyecto con los permisos mínimos necesarios y asignarlo al analista durante la duración del proyecto",
          c: "Otorgar los permisos directamente al usuario (sin rol) como excepción, ya que RBAC permite permisos individuales complementarios",
          d: "Modificar el rol de Analista para incluir los permisos adicionales, beneficiando a todos los analistas con el nuevo acceso"
        },
        correct: "b",
        explanation: "RBAC se basa en el principio de mínimo privilegio: se deben crear roles con los permisos estrictamente necesarios. Asignar el rol de Administrador viola el mínimo privilegio. Otorgar permisos directamente al usuario rompe el modelo RBAC (convierte en DAC). Modificar el rol Analista daría permisos innecesarios a todos los analistas. La práctica correcta es crear un rol temporal de proyecto con permisos acotados."
      },
      {
        id: 59,
        question: "Una organización adopta VDI (Virtual Desktop Infrastructure) para sus 500 empleados remotos. El CISO argumenta que VDI mejora la seguridad. ¿Cuál es el argumento de seguridad MÁS sólido a favor de VDI frente a laptops corporativas tradicionales?",
        options: {
          a: "VDI cifra todas las comunicaciones entre el cliente y el servidor, lo que equivale a implementar una VPN corporativa completa",
          b: "En VDI los datos nunca residen en el dispositivo del usuario; si el dispositivo es robado o comprometido, los datos corporativos permanecen en el servidor centralizado",
          c: "VDI elimina la necesidad de antivirus en los endpoints, ya que todo el procesamiento ocurre en el servidor y los clientes delgados no pueden ser infectados",
          d: "VDI implementa automáticamente controles de acceso basados en atributos (ABAC) que son superiores a los controles de una laptop corporativa convencional"
        },
        correct: "b",
        explanation: "El principal beneficio de seguridad de VDI es la centralización de datos: los datos nunca se almacenan en el dispositivo del usuario, lo que minimiza el riesgo de pérdida o robo de información. VDI no es un sustituto de VPN. Los clientes delgados pueden tener vulnerabilidades y no eliminan la necesidad de seguridad endpoint. VDI no implementa ABAC automáticamente."
      },
      {
        id: 60,
        question: "Durante una auditoría SOX Sección 404, el auditor solicita evidencia de los controles de TI sobre el sistema ERP que procesa nómina. ¿Qué tipo de controles de TI son los MÁS relevantes para cumplir con SOX?",
        options: {
          a: "Controles de disponibilidad del sistema, como el RTO y RPO del plan de continuidad, porque SOX requiere que los sistemas financieros estén siempre disponibles",
          b: "Controles de acceso lógico y pistas de auditoría (audit trails) sobre quién modifica los datos financieros, asegurando integridad y no repudio de las transacciones",
          c: "Controles de rendimiento del sistema, como tiempos de respuesta y capacidad del servidor, porque SOX exige que los reportes financieros se generen en tiempo real",
          d: "Controles de gestión de proveedores de TI, porque SOX Sección 404 evalúa específicamente los riesgos de la cadena de suministro tecnológico"
        },
        correct: "b",
        explanation: "SOX Sección 404 exige que las organizaciones establezcan y evalúen controles internos sobre la información financiera. En TI, esto se traduce principalmente en: controles de acceso (quién puede modificar datos financieros), segregación de funciones, y audit trails completas que permitan rastrear toda modificación. La disponibilidad y rendimiento son importantes operacionalmente, pero no son el foco principal de SOX."
      },
      {
        id: 61,
        question: "El departamento de TI de una empresa mantiene un catálogo de servicios con 45 servicios listados, pero los usuarios frecuentemente solicitan servicios que no están en el catálogo porque desconocen que existen. ¿Cuál es el problema principal y su solución en términos de ITIL?",
        options: {
          a: "El catálogo tiene demasiados servicios; debe reducirse a los 10 más utilizados para simplificar la experiencia del usuario",
          b: "Existe una falla en la comunicación del catálogo: el catálogo de servicios al cliente (visible externamente) debe diferenciarse del catálogo técnico, y debe promoverse activamente entre los usuarios",
          c: "El problema es que el Service Desk no está registrado como punto único de contacto (SPOC); implementar SPOC resolverá el desconocimiento del catálogo automáticamente",
          d: "El catálogo debe migrarse a un portal de autoservicio con IA para que el sistema sugiera servicios basándose en el historial de solicitudes del usuario"
        },
        correct: "b",
        explanation: "ITIL distingue entre el catálogo de servicios al negocio (orientado al usuario, con lenguaje no técnico, visible externamente) y el catálogo técnico (para el equipo de TI). El problema descrito indica que los usuarios no conocen los servicios disponibles, lo que es una falla de comunicación y diseño del catálogo de cara al cliente. La solución es asegurar que el catálogo del cliente sea accesible, comprensible y esté activamente comunicado."
      },
      {
        id: 62,
        question: "Un NOC recibe una alerta de que el uso de CPU en un servidor de base de datos llegó al 85% durante las últimas 3 horas. El sistema aún funciona normalmente y ningún usuario ha reportado problemas. ¿Qué proceso de ITIL debe iniciar el NOC?",
        options: {
          a: "Gestión de incidentes, porque el umbral del 85% de CPU representa un incidente que debe registrarse y escalarse inmediatamente al equipo de base de datos",
          b: "Gestión de eventos, clasificando la alerta como una condición de advertencia que debe investigarse proactivamente antes de que se convierta en un incidente que afecte usuarios",
          c: "Gestión de problemas, porque el uso elevado de CPU indica una causa raíz desconocida que debe analizarse mediante análisis de causa raíz (RCA)",
          d: "Gestión de cambios, porque cualquier anomalía en el rendimiento del servidor requiere un RFC para modificar la configuración del sistema"
        },
        correct: "b",
        explanation: "Según ITIL, la gestión de eventos clasifica las alertas en: informativas, de advertencia, y excepciones. Un CPU al 85% sin impacto a usuarios es una advertencia que activa el monitoreo proactivo para prevenir un incidente. No es aún un incidente (no hay interrupción del servicio). No corresponde a gestión de problemas (no hay causa raíz que investigar todavía) ni a gestión de cambios (no se ha identificado necesidad de cambio)."
      },
      {
        id: 63,
        question: "Una empresa mexicana vende productos a clientes en España y Francia a través de su sitio web, recopilando nombre, email y dirección. ¿Qué regulación aplica principalmente a esta recopilación de datos?",
        options: {
          a: "Únicamente la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México, porque la empresa está constituida en México",
          b: "El GDPR de la Unión Europea aplica porque los datos son de ciudadanos europeos, independientemente de dónde esté establecida la empresa que los recopila",
          c: "PCI DSS, porque la empresa realiza transacciones comerciales con ciudadanos de la UE y debe cumplir estándares internacionales de protección de datos de pago",
          d: "ISO 27001, porque es el estándar internacional reconocido para la protección de datos personales y su certificación exime del cumplimiento de regulaciones locales"
        },
        correct: "b",
        explanation: "El GDPR aplica extraterritorialmente: cualquier organización que recopile o procese datos personales de residentes de la UE debe cumplirlo, sin importar dónde esté establecida. La LFPDPPP aplica también (para datos de mexicanos), pero el GDPR es el más relevante para los clientes europeos. PCI DSS regula datos de tarjetas de pago, no datos personales en general. ISO 27001 es un estándar de gestión de seguridad, no una regulación legal."
      },
      {
        id: 64,
        question: "El área de gestión de la demanda de TI detecta que cada año en diciembre la carga del sistema de ventas aumenta un 300% por la temporada navideña, causando degradación del servicio. ¿Cuál es la respuesta CORRECTA desde la gestión de la demanda en ITIL?",
        options: {
          a: "Transferir el problema a gestión de la capacidad para que aprovisione más servidores permanentes, ya que la demanda predecible debe resolverse con infraestructura adicional definitiva",
          b: "Modelar el Patrón de Actividad del Negocio (PBA) de la temporada navideña y coordinarse con gestión de la capacidad para provisionar recursos adicionales de forma planificada y temporal",
          c: "Implementar throttling (limitación de velocidad) en diciembre para distribuir equitativamente la carga entre todos los usuarios y proteger la estabilidad del sistema",
          d: "Escalar a gestión de niveles de servicio para renegociar el SLA de disponibilidad en diciembre, estableciendo un nivel de servicio reducido aceptable durante la temporada alta"
        },
        correct: "b",
        explanation: "La gestión de la demanda en ITIL trabaja con Patrones de Actividad del Negocio (PBA): identifica, analiza y modela las variaciones predecibles en la demanda. La demanda navideña predecible debe gestionarse proactivamente coordinándose con gestión de la capacidad para el aprovisionamiento temporal. Aprovisionar capacidad permanente para picos es ineficiente económicamente. El throttling degrada el servicio intencionalmente. Renegociar el SLA a la baja no es la primera solución."
      },
      {
        id: 65,
        question: "Un usuario accede a su banco en línea y el navegador muestra un candado verde con 'https://'. Sin embargo, el analista de seguridad advierte que esto NO garantiza que el sitio sea legítimo. ¿Por qué?",
        options: {
          a: "Porque HTTPS solo protege datos en tránsito mediante cifrado TLS, pero no verifica que el destino sea el servidor bancario legítimo y no un sitio de phishing con certificado válido",
          b: "Porque los certificados SSL/TLS solo son confiables si fueron emitidos por autoridades certificadoras gubernamentales, y los bancos frecuentemente usan CAs comerciales no reguladas",
          c: "Porque el protocolo TLS 1.2 tiene vulnerabilidades conocidas que permiten descifrar el tráfico en tiempo real, por lo que solo TLS 1.3 proporciona seguridad real",
          d: "Porque el candado verde solo indica que el sitio usa HTTP Strict Transport Security (HSTS), no que el certificado sea válido o que la identidad del servidor haya sido verificada"
        },
        correct: "a",
        explanation: "Un certificado SSL/TLS válido solo garantiza que la comunicación está cifrada y que el dominio coincide con el certificado. Un atacante puede obtener un certificado válido para un dominio de phishing y el candado verde aparecerá. La validación extendida (EV) agrega verificación de identidad, pero los certificados DV (Domain Validation) solo verifican el dominio, no la legitimidad de la organización."
      },
      {
        id: 66,
        question: "El equipo de problem management identifica que los cortes recurrentes del sistema de correo se deben a un bug en el servidor de autenticación que el proveedor tardará 3 semanas en parchear. Mientras tanto, ¿qué deben documentar y cómo se llama?",
        options: {
          a: "Un Known Error (Error Conocido) en la KEDB, junto con el workaround de reiniciar manualmente el servicio de autenticación cada vez que ocurra la falla",
          b: "Un incidente mayor (P1) en el sistema de tickets, escalándolo a la dirección de TI para exigir al proveedor una solución urgente en menos de 72 horas",
          c: "Un RFC de emergencia para implementar un servidor de autenticación alternativo de forma inmediata, omitiendo el proceso estándar de gestión de cambios",
          d: "Un registro de problema en estado 'investigación' hasta que el proveedor entregue el parche, sin documentar soluciones temporales para no confundir al equipo de soporte"
        },
        correct: "a",
        explanation: "En ITIL, cuando se identifica la causa raíz de un problema y se conoce un workaround (aunque no la solución definitiva), el problema pasa al estado de 'Known Error' y se documenta en la Known Error Database (KEDB). El workaround permite al equipo de Service Desk resolver incidentes recurrentes rápidamente mientras llega el parche. Un incidente mayor y RFC de emergencia son respuestas desproporcionadas para una falla con causa identificada y workaround disponible."
      },
      {
        id: 67,
        question: "El CIO presenta al Consejo de Administración el presupuesto de TI. El CFO pregunta cómo se justifica que TI represente el 8% del presupuesto total de la empresa. ¿Qué concepto de gestión financiera de TI responde mejor esta pregunta?",
        options: {
          a: "TCO (Total Cost of Ownership): presentar el costo total de cada activo de TI incluyendo adquisición, operación y disposición para demostrar eficiencia en el gasto",
          b: "ROI (Return on Investment) y Value on Investment: cuantificar los beneficios que TI genera (reducción de costos operativos, habilitación de nuevos ingresos, reducción de riesgos) versus la inversión realizada",
          c: "Chargeback model: demostrar que cada área de negocio paga exactamente por los servicios de TI que consume, distribuyendo el costo de forma justa y transparente",
          d: "Benchmarking de costos de TI contra la industria, mostrando que el 8% está por debajo del promedio del sector y que por tanto el presupuesto de TI es eficiente"
        },
        correct: "b",
        explanation: "La gestión financiera de TI debe demostrar el valor que TI entrega al negocio, no solo controlar costos. El ROI y el Value on Investment (VoI) son los argumentos más convincentes para el Consejo, ya que relacionan la inversión en TI con resultados de negocio medibles. El TCO solo habla de costos sin beneficios. El chargeback es un mecanismo de distribución de costos, no de justificación de valor. El benchmarking puede complementar pero no justifica el valor por sí solo."
      },
      {
        id: 68,
        question: "Una empresa tiene su centro de datos principal en Ciudad de México. Tras el análisis de riesgos, decide establecer un DR site. El BIA indica que el RTO máximo es de 4 horas y el RPO es de 1 hora. ¿Qué tipo de DR site es el MÍNIMO necesario?",
        options: {
          a: "Cold site, porque con 4 horas de RTO hay tiempo suficiente para instalar y configurar equipos en el sitio alterno desde cero",
          b: "Hot site con replicación continua de datos, porque el RPO de 1 hora requiere que los datos estén casi en tiempo real y el RTO de 4 horas es factible con un sitio completamente equipado",
          c: "Warm site con respaldos diarios, porque un warm site puede activarse en 2-4 horas y los respaldos diarios satisfacen el RPO de 1 hora",
          d: "Mirror site (activo-activo), porque es el único tipo de DR site que garantiza un RPO cercano a cero y un RTO inmediato"
        },
        correct: "b",
        explanation: "El RPO de 1 hora es el factor más restrictivo: significa que como máximo se puede perder 1 hora de datos, lo que requiere replicación casi continua (no respaldos diarios). Un cold site requiere horas o días para configurar, incumpliendo el RTO de 4 horas. Un warm site con respaldos diarios incumple el RPO de 1 hora. Un mirror site es ideal pero excesivo si 4 horas de RTO son aceptables. El hot site con replicación continua es el mínimo que satisface ambos requisitos."
      },
      {
        id: 69,
        question: "Una empresa opera un hot site para su DR. El director financiero propone migrar a un warm site para reducir costos un 40%. El director de TI se opone. ¿Cuál es el argumento técnico MÁS válido del director de TI?",
        options: {
          a: "Un warm site no puede alojar el mismo número de servidores que un hot site, por lo que la capacidad de procesamiento sería insuficiente para las operaciones críticas",
          b: "Migrar a warm site aumentaría el RTO de horas a días, lo que podría incumplir los SLAs con clientes y violar compromisos regulatorios de continuidad operativa",
          c: "Un warm site requiere personal técnico adicional para su activación, lo que elimina el ahorro del 40% al sumar los costos de recursos humanos de emergencia",
          d: "Los warm sites solo son apropiados para empresas con menos de 100 empleados; para una empresa de mayor tamaño, un hot site es el estándar requerido por las mejores prácticas"
        },
        correct: "b",
        explanation: "El argumento técnico clave es el impacto en el RTO: un hot site puede activarse en minutos/horas porque está completamente equipado y los datos están replicados. Un warm site requiere tiempo adicional para configurar software, cargar datos de respaldo y probar sistemas, elevando el RTO a horas o días. Si los SLAs o regulaciones exigen un RTO corto, el warm site lo incumple. La capacidad y el personal son consideraciones válidas pero secundarias."
      },
      {
        id: 70,
        question: "Una empresa con arquitectura de seguridad perimetral tradicional sufre una brecha: un atacante que comprometió las credenciales de un empleado remoto accedió libremente a todos los sistemas internos. ¿Qué limitación fundamental de la seguridad perimetral evidencia este incidente?",
        options: {
          a: "El firewall perimetral no estaba correctamente configurado; con reglas más restrictivas de firewall, el acceso lateral interno habría sido bloqueado",
          b: "La seguridad perimetral asume que todo lo que está dentro de la red es confiable; una vez que el atacante supera el perímetro, puede moverse lateralmente sin restricciones",
          c: "El IDS/IPS perimetral no detectó el ataque porque el atacante usó credenciales legítimas, lo que demuestra que se necesita un IPS de siguiente generación (NGIPS)",
          d: "La seguridad perimetral no incluye autenticación multifactor; implementar MFA en el perímetro habría prevenido completamente la brecha"
        },
        correct: "b",
        explanation: "Este escenario ilustra la limitación fundamental del modelo 'castle-and-moat' de la seguridad perimetral: confiar implícitamente en todo dentro del perímetro. Una vez que el atacante supera el perímetro (con credenciales robadas), la falta de controles internos permite el movimiento lateral libre. Esta es la razón por la que Zero Trust reemplaza el modelo perimetral con 'nunca confiar, siempre verificar', independientemente de la ubicación de red."
      },
      {
        id: 71,
        question: "Una empresa aloja su servidor web público en una DMZ. Un atacante logra comprometer el servidor web. ¿Qué protección adicional ofrece la DMZ en este escenario respecto a no tenerla?",
        options: {
          a: "La DMZ cifra automáticamente todo el tráfico entre el servidor web comprometido y la red interna, protegiendo la confidencialidad de los datos internos",
          b: "Al estar el servidor web en la DMZ, el atacante queda aislado de la red interna corporativa por un segundo firewall; comprometer el servidor web no equivale a comprometer la red interna",
          c: "La DMZ registra todo el tráfico malicioso en logs inmutables que se transfieren automáticamente a la red interna para análisis forense",
          d: "La DMZ implementa inspección profunda de paquetes (DPI) entre el servidor comprometido y la red interna, detectando y bloqueando cualquier tráfico de comando y control"
        },
        correct: "b",
        explanation: "La función principal de la DMZ es crear una zona intermedia con dos firewalls: uno entre internet y la DMZ, otro entre la DMZ y la red interna. Si un servidor en la DMZ es comprometido, el atacante aún debe superar el segundo firewall para llegar a la red interna. Sin DMZ, el servidor web estaría directamente en la red interna y su compromiso daría acceso inmediato a todos los sistemas internos."
      },
      {
        id: 72,
        question: "Un CISO presenta la estrategia de seguridad basada en defensa en profundidad. El CEO pregunta: 'Si tenemos un firewall de última generación, ¿por qué necesitamos también antivirus, EDR, DLP y segmentación de red?' ¿Cuál es la respuesta MÁS precisa?",
        options: {
          a: "Porque los reguladores exigen múltiples capas de seguridad como requisito de cumplimiento, independientemente de su efectividad técnica real",
          b: "Porque ningún control de seguridad es infalible; cada capa cubre los puntos ciegos de las otras, de modo que un atacante debe superar múltiples controles independientes para comprometer el activo final",
          c: "Porque el firewall protege el perímetro de red pero no puede inspeccionar tráfico cifrado HTTPS, lo que requiere que las capas internas compensen esta limitación específica",
          d: "Porque la defensa en profundidad es un requisito del modelo OSI: cada capa del modelo de red debe tener su propio control de seguridad dedicado"
        },
        correct: "b",
        explanation: "La defensa en profundidad (Defense in Depth) se basa en el principio de que ningún control único es suficiente. Si el firewall falla o es eludido, el antivirus puede detectar el malware. Si el malware evade el antivirus, el EDR puede detectar comportamiento anómalo. Si el EDR falla, la segmentación de red limita el movimiento lateral. El DLP protege contra exfiltración. Cada capa asume que las otras pueden fallar. El cumplimiento es una consecuencia, no la razón. La limitación HTTPS del firewall es real pero es solo un ejemplo, no la razón principal."
      },
      {
        id: 73,
        question: "Una empresa contrata a un consultor externo para auditar su infraestructura de TI. Antes de comenzar, el consultor firma un NDA. Dos años después del proyecto, el consultor menciona en una conferencia detalles sobre las vulnerabilidades que encontró (sin nombrar a la empresa). ¿Qué aplica legalmente?",
        options: {
          a: "El NDA ya no aplica porque transcurrieron más de 12 meses desde el fin del contrato, periodo estándar de vigencia de los acuerdos de confidencialidad",
          b: "El consultor puede haber violado el NDA si el acuerdo no establecía fecha de expiración o si el período de confidencialidad aún estaba vigente; revelar información confidencial aunque no se nombre a la empresa puede constituir incumplimiento",
          c: "El consultor no viola el NDA porque no nombró a la empresa; los NDAs solo prohíben la divulgación de información identificable directamente con el firmante del acuerdo",
          d: "El NDA solo protege información marcada explícitamente como 'Confidencial' en los documentos del proyecto; los hallazgos de auditoría verbales no están cubiertos"
        },
        correct: "b",
        explanation: "Un NDA obliga a las partes a mantener confidencial la información durante el período especificado (que puede ser indefinido para cierta información). Revelar detalles de vulnerabilidades de un cliente, aunque sin nombrarlo, puede constituir violación del NDA si esa información permite identificar al cliente o si el acuerdo cubre la información técnica del proyecto. Los NDAs no requieren que la información esté etiquetada como 'Confidencial' para ser protegida si el contexto la hace evidentemente sensible."
      },
      {
        id: 74,
        question: "El área de gestión de la capacidad proyecta que en 6 meses el almacenamiento del data center llegará al 90% de su capacidad. ¿Cuál es la acción MÁS apropiada dentro de este proceso de ITIL?",
        options: {
          a: "Escalar inmediatamente a gestión de incidentes porque el 90% de uso de almacenamiento representa un umbral crítico que podría causar interrupción del servicio",
          b: "Desarrollar un plan de capacidad que presente opciones (expansión física, tiering de datos, migración a nube) con análisis de costo-beneficio, para que la dirección tome una decisión informada antes de llegar al límite",
          c: "Implementar políticas de cuotas de almacenamiento para todos los usuarios y eliminar archivos duplicados, ya que la gestión de la demanda del usuario es responsabilidad de gestión de la capacidad",
          d: "Solicitar un RFC de emergencia para adquirir almacenamiento adicional inmediatamente, porque la gestión de la capacidad debe resolver restricciones de infraestructura antes de que ocurran"
        },
        correct: "b",
        explanation: "La gestión de la capacidad en ITIL es un proceso proactivo que planifica con anticipación. Con 6 meses de margen, la respuesta correcta es desarrollar un plan de capacidad que evalúe opciones. No es un incidente (no hay interrupción). Las cuotas y eliminación de duplicados son tácticas válidas pero no la respuesta completa de gestión de capacidad. Un RFC de emergencia es prematuro con 6 meses de anticipación."
      },
      {
        id: 75,
        question: "El equipo de desarrollo termina una nueva versión del sistema de ventas con 47 correcciones de bugs y 3 nuevas funcionalidades. ¿Qué proceso de ITIL gestiona el despliegue a producción y cuál es su relación con gestión de cambios?",
        options: {
          a: "Gestión de cambios gestiona el despliegue directamente; release management es un subproceso obsoleto en ITIL 4 que fue absorbido completamente por gestión de cambios",
          b: "Release management empaqueta y planifica el despliegue del release completo, mientras que gestión de cambios evalúa y autoriza los cambios individuales; ambos procesos son complementarios y deben coordinarse",
          c: "En ITIL, los releases de software son responsabilidad exclusiva del equipo de desarrollo hasta que llegan a producción; gestión de cambios solo aplica a cambios de infraestructura",
          d: "Release management reemplaza a gestión de cambios para releases de software: un RFC no es necesario si el cambio ha pasado por el proceso formal de release management"
        },
        correct: "b",
        explanation: "En ITIL, release management y gestión de cambios son procesos distintos pero complementarios. Release management planifica, construye, prueba y despliega releases (agrupaciones de cambios), coordinando todos los aspectos logísticos. Gestión de cambios evalúa el riesgo e impacto y autoriza (mediante CAB si es necesario) cada cambio individual. Un release normalmente requiere RFCs aprobados por gestión de cambios antes de poder desplegarse."
      },
      {
        id: 76,
        question: "Una tienda en línea mexicana procesa pagos con tarjeta pero subcontrata el procesamiento a un gateway de pagos certificado PCI DSS. El gerente de TI concluye que la empresa ya no necesita cumplir PCI DSS porque el gateway lo hace por ellos. ¿Es correcta esta conclusión?",
        options: {
          a: "Sí, es correcta: si el gateway de pagos está certificado PCI DSS y la tienda no almacena datos de tarjeta, la tienda queda completamente exenta de los requisitos PCI DSS",
          b: "No es correcta: la tienda sigue siendo responsable de cumplir PCI DSS en su propio entorno (red, aplicación web, acceso al gateway), aunque el alcance se reduce significativamente al usar un gateway certificado",
          c: "Parcialmente correcta: la tienda queda exenta de PCI DSS pero debe obtener una certificación ISO 27001 como estándar equivalente para el procesamiento de datos de pago",
          d: "No es correcta porque PCI DSS requiere que TODAS las empresas que acepten pagos con tarjeta obtengan certificación propia nivel 1, independientemente de los procesadores que usen"
        },
        correct: "b",
        explanation: "PCI DSS aplica a cualquier entidad que almacene, procese o transmita datos de tarjetas de pago. Usar un gateway certificado reduce el alcance del PCI DSS de la tienda, pero no lo elimina: la tienda sigue siendo responsable de proteger la red desde la que accede al gateway, asegurar su aplicación web, y cumplir los requisitos aplicables a su entorno. El nivel de cumplimiento requerido depende del volumen de transacciones."
      },
      {
        id: 77,
        question: "Un empleado es promovido de analista de ventas a gerente de finanzas. El sistema IAM le asigna automáticamente los permisos del rol de gerente de finanzas, pero conserva todos los permisos anteriores de analista de ventas. ¿Qué principio de IAM se está violando?",
        options: {
          a: "Separación de funciones (SoD): un usuario no puede tener roles en dos departamentos diferentes simultáneamente sin aprobación del Comité de Seguridad",
          b: "Revisión de acceso periódica (Access Review): los permisos deben revisarse trimestralmente y el problema se resolverá en la próxima revisión programada",
          c: "Provisioning y deprovisioning: al cambiar de rol, los permisos del rol anterior deben revocarse (deprovisioning) al mismo tiempo que se otorgan los nuevos (provisioning), aplicando el principio de mínimo privilegio",
          d: "Autenticación multifactor: con MFA habilitado, el usuario necesitaría autenticarse dos veces para acceder a sistemas de diferentes departamentos, mitigando el riesgo de acceso excesivo"
        },
        correct: "c",
        explanation: "El principio violado es el de mínimo privilegio aplicado al proceso de provisioning/deprovisioning. En IAM, cuando un usuario cambia de rol, debe haber un proceso de deprovisioning que revoque los accesos anteriores simultáneamente con el provisioning de los nuevos. Mantener accesos acumulados (privilege creep o access creep) viola el mínimo privilegio y puede resultar en separación de funciones comprometida, pero el problema raíz es el proceso de gestión del ciclo de vida de identidades."
      },
      {
        id: 78,
        question: "El data center de una empresa tiene UPS con autonomía de 15 minutos y un generador diésel que tarda 45 segundos en arrancar. Durante una tormenta, el suministro eléctrico se interrumpe por 8 horas. ¿Qué evaluación es correcta?",
        options: {
          a: "El diseño es inadecuado: 15 minutos de UPS son insuficientes para un corte de 8 horas; se necesita más capacidad de UPS o un segundo generador de respaldo",
          b: "El diseño es adecuado: el UPS proporciona el puente entre el corte eléctrico y el arranque del generador (45 segundos); para las 8 horas restantes el generador es suficiente con combustible adecuado",
          c: "El diseño es inadecuado porque los UPS solo protegen contra cortes de menos de 5 minutos; para cortes mayores siempre se requieren dos generadores en configuración activo-activo",
          d: "El diseño es adecuado pero subóptimo: el UPS debería tener autonomía de al menos 30 minutos para cumplir con las mejores prácticas de continuidad del negocio"
        },
        correct: "b",
        explanation: "El propósito del UPS es proporcionar energía de respaldo durante el tiempo que tarda en activarse el generador (45 segundos), no reemplazar el generador durante horas. Con 15 minutos de autonomía, el UPS cubre ampliamente los 45 segundos de arranque del generador. El generador diésel entonces provee energía por tiempo indefinido mientras tenga combustible. El diseño descrito es técnicamente correcto para un corte de 8 horas, siempre que el generador tenga suficiente combustible."
      },
      {
        id: 79,
        question: "Una empresa busca reducir su huella de carbono en TI. El equipo propone cuatro iniciativas. ¿Cuál tiene el mayor impacto en sostenibilidad desde la perspectiva de Green IT?",
        options: {
          a: "Imprimir todos los reportes en papel reciclado y usar bolígrafos de tinta ecológica en las oficinas de TI",
          b: "Consolidar 200 servidores físicos subutilizados en 20 servidores virtualizados, reduciendo el consumo eléctrico y el espacio de data center en un 85%",
          c: "Cambiar el esquema de colores de todas las pantallas a modo oscuro, reduciendo el consumo de energía de los monitores OLED",
          d: "Migrar las reuniones de TI de presencial a videoconferencia para reducir las emisiones de transporte del personal de TI"
        },
        correct: "b",
        explanation: "Green IT busca reducir el impacto ambiental de la infraestructura tecnológica. La virtualización de servidores es una de las medidas de mayor impacto: consolidar 200 servidores en 20 reduce el consumo eléctrico, refrigeración, espacio físico y hardware (e-waste) en ~85-90%. El papel reciclado tiene impacto mínimo en el contexto de TI. El modo oscuro ahorra energía solo en pantallas OLED (impacto marginal). Las videoconferencias reducen emisiones de transporte pero no el consumo energético de TI."
      },
      {
        id: 80,
        question: "Una empresa implementa cifrado completo de disco en todas las laptops corporativas. El CISO exige que las claves de cifrado sean depositadas en key escrow. El equipo de seguridad se opone argumentando que esto debilita el cifrado. ¿Quién tiene razón y por qué?",
        options: {
          a: "El equipo de seguridad tiene razón: el key escrow crea un punto único de fallo; si el repositorio de escrow es comprometido, todas las claves quedan expuestas",
          b: "El CISO tiene razón en el contexto corporativo: el key escrow permite recuperar datos de laptops de empleados que abandonen la empresa o pierdan su contraseña, siendo un requisito operativo legítimo que debe implementarse con controles estrictos sobre el repositorio",
          c: "Ambos tienen razón parcialmente: la solución correcta es usar un HSM (Hardware Security Module) que elimina la necesidad de key escrow al almacenar las claves en hardware inviolable",
          d: "El equipo de seguridad tiene razón porque el cifrado de disco debe ser siempre unidireccional; si los datos se pueden recuperar mediante escrow, técnicamente el sistema no implementa cifrado real"
        },
        correct: "b",
        explanation: "En entornos corporativos, el key escrow es una práctica legítima y necesaria: las empresas deben poder recuperar datos de equipos corporativos cuando un empleado olvida su contraseña, fallece, o abandona la empresa sin transferir acceso. El riesgo real del key escrow debe mitigarse con controles estrictos (acceso restringido, HSM para almacenar las claves de escrow, auditorías). El escrow no debilita el cifrado en sí, sino que crea un canal de recuperación controlado."
      },
      {
        id: 81,
        question: "Durante un incidente mayor que afecta al sistema de nómina de una empresa, el equipo de TI trabaja en la solución pero no comunica avances. Los empleados y directivos empiezan a llamar al Service Desk cada 10 minutos. ¿Qué elemento del plan de comunicación de crisis de TI falló?",
        options: {
          a: "El plan de escalación: el incidente de nómina debió haber escalado automáticamente al CIO en los primeros 5 minutos, quien habría coordinado la comunicación",
          b: "La cadencia de comunicación proactiva: el plan de comunicación debe establecer actualizaciones periódicas (ej. cada 30 minutos) a todos los grupos de interés, incluso cuando no hay novedades, para evitar el bombardeo de llamadas reactivas",
          c: "El SLA de comunicación: el acuerdo de nivel de servicio debió incluir penalizaciones por falta de comunicación durante incidentes, incentivando al equipo a mantener actualizados a los usuarios",
          d: "La matriz RACI de comunicación: no estaba claro quién era el Responsable de comunicar, por lo que nadie lo hizo; actualizar la RACI resolverá el problema en futuros incidentes"
        },
        correct: "b",
        explanation: "El problema descrito es clásico en gestión de incidentes: la ausencia de comunicación proactiva genera un volumen de llamadas reactivas que sobrecarga al Service Desk y distrae al equipo de resolución. Un plan de comunicación efectivo para crisis de TI debe establecer: frecuencia fija de actualizaciones (aunque sea 'seguimos trabajando'), canales definidos (email masivo, intranet), y audiencias específicas. La escalación y la RACI son elementos importantes pero secundarios al problema de comunicación proactiva."
      },
      {
        id: 82,
        question: "Un banco implementa los siguientes controles: (1) firewall que bloquea puertos no autorizados, (2) cifrado AES-256 en bases de datos, (3) política de contraseñas complejas, (4) entrenamiento anti-phishing obligatorio. ¿Todos son controles preventivos?",
        options: {
          a: "Sí, todos son preventivos porque están implementados antes de cualquier incidente y buscan reducir la probabilidad de que ocurra un ataque exitoso",
          b: "Sí, todos son preventivos, pero el cifrado es también un control correctivo porque puede revertir el daño de una brecha al hacer los datos ilegibles para el atacante",
          c: "No todos: el firewall, el cifrado y las contraseñas son preventivos, pero el entrenamiento anti-phishing es principalmente un control de concientización/disuasivo, no estrictamente preventivo",
          d: "No todos: el cifrado es un control correctivo/compensatorio porque no previene la brecha sino que mitiga su impacto; los demás tres sí son preventivos"
        },
        correct: "a",
        explanation: "Todos los controles mencionados son controles preventivos: (1) el firewall bloquea accesos no autorizados antes de que ocurran; (2) el cifrado previene que datos robados sean útiles para el atacante; (3) las contraseñas complejas previenen accesos no autorizados; (4) el entrenamiento anti-phishing previene que los usuarios caigan en ataques de ingeniería social. El cifrado es preventivo en su función primaria aunque también tiene componente compensatorio. El entrenamiento es preventivo en la taxonomía estándar."
      },
      {
        id: 83,
        question: "El equipo de seguridad implementa un SIEM que correlaciona logs de 50 fuentes distintas y genera alertas cuando detecta patrones anómalos. El mes siguiente instala también un IDS en el segmento de red crítico. ¿Cómo se clasifican correctamente estos controles?",
        options: {
          a: "Ambos son controles detectivos: el SIEM detecta patrones anómalos en logs históricos y en tiempo real; el IDS detecta patrones de ataque en el tráfico de red en tiempo real",
          b: "El SIEM es un control correctivo y el IDS es un control detectivo: el SIEM puede ejecutar playbooks automatizados (SOAR) para remediar incidentes, lo que lo convierte en correctivo",
          c: "El SIEM es detectivo y el IDS es preventivo, porque el IDS puede configurarse para bloquear tráfico malicioso, convirtiéndolo en un IPS (Intrusion Prevention System)",
          d: "Ambos son controles preventivos porque su sola presencia disuade a los atacantes de intentar comprometer la red, actuando como controles disuasivos antes de cualquier ataque"
        },
        correct: "a",
        explanation: "Un SIEM correlaciona y analiza eventos/logs para detectar anomalías e incidentes: es un control detectivo. Un IDS monitorea el tráfico de red para detectar patrones de ataque conocidos: también es un control detectivo. La distinción importante es IDS vs IPS: el IDS solo detecta y alerta; el IPS detecta y también bloquea activamente. Si el SIEM incluye capacidades SOAR de respuesta automática, agrega un componente correctivo, pero su función primaria sigue siendo detectiva."
      },
      {
        id: 84,
        question: "El equipo de operaciones tiene los siguientes datos de un servidor crítico: falla en promedio cada 720 horas, y cuando falla, tarda en promedio 4 horas en ser restaurado. ¿Cuál es la disponibilidad del servidor expresada en porcentaje?",
        options: {
          a: "99.45%, calculado como (720-4)/720 × 100, usando la diferencia entre MTBF y MTTR dividida entre MTBF",
          b: "94.74%, calculado como MTBF/(MTBF+MTTR+MTBF) porque la disponibilidad debe considerar el ciclo completo incluyendo el tiempo previo y posterior a la falla",
          c: "99.45%, calculado como MTBF/(MTBF+MTTR) = 720/(720+4) × 100",
          d: "99.44%, porque un MTTR de 4 horas en un ciclo de 724 horas equivale a 0.5525% de inactividad redondeado"
        },
        correct: "c",
        explanation: "La fórmula de disponibilidad usando MTBF y MTTR es: Disponibilidad = MTBF / (MTBF + MTTR). Con MTBF = 720 horas y MTTR = 4 horas: 720 / (720 + 4) = 720 / 724 = 0.9945 = 99.45%. La opción A llega al mismo resultado numérico pero con una fórmula diferente. La opción C es la única que muestra la fórmula estándar correcta. Un MTTR bajo indica mayor capacidad de recuperación y contribuye directamente a mayor disponibilidad."
      },
      {
        id: 85,
        question: "Un equipo de operaciones compara dos servidores: Servidor A tiene MTBF de 2,000 horas y MTTR de 2 horas. Servidor B tiene MTBF de 500 horas y MTTR de 1 hora. ¿Cuál ofrece mayor disponibilidad y cuál mayor confiabilidad?",
        options: {
          a: "Servidor B tiene mayor disponibilidad porque su MTTR de 1 hora es menor, reduciendo el tiempo de inactividad; Servidor A tiene mayor confiabilidad por su MTBF más alto",
          b: "Servidor A: disponibilidad = 2000/2002 = 99.90%, confiabilidad mayor (MTBF 2,000h). Servidor B: disponibilidad = 500/501 = 99.80%, confiabilidad menor (MTBF 500h). Servidor A es superior en ambas métricas",
          c: "Ambos servidores tienen disponibilidad equivalente porque la diferencia de 0.10% no es estadísticamente significativa en un año de operación",
          d: "Servidor B tiene mayor disponibilidad Y mayor confiabilidad porque su MTTR más corto compensa el menor MTBF al reducir el impacto total de cada falla"
        },
        correct: "b",
        explanation: "Disponibilidad Servidor A = 2000/(2000+2) = 99.90%. Disponibilidad Servidor B = 500/(500+1) = 99.80%. Confiabilidad se mide con MTBF: Servidor A (2,000h) falla con menos frecuencia que Servidor B (500h), siendo más confiable. Servidor A es superior en ambas métricas. La opción A confunde el efecto del MTTR: aunque el MTTR de B es menor, la mayor frecuencia de fallas (menor MTBF) resulta en menor disponibilidad total. La diferencia de 0.10% equivale a ~8.7 horas adicionales de downtime al año."
      },
      {
        id: 86,
        question: "El equipo de Service Desk resuelve el mismo tipo de incidente (impresora sin conexión) de forma diferente cada vez: algunos técnicos reinician el spooler, otros reinstalan el driver, otros reinician la impresora. El tiempo de resolución varía de 5 a 45 minutos. ¿Qué práctica de ITIL 4 resolvería este problema directamente?",
        options: {
          a: "Gestión de incidentes: estandarizar el proceso de registro y priorización de incidentes de impresora para asegurar que siempre se escale al mismo técnico especialista",
          b: "Gestión del conocimiento: crear y mantener artículos de conocimiento (knowledge articles) con procedimientos paso a paso para incidentes de impresora, basados en los casos resueltos exitosamente",
          c: "Gestión de problemas: abrir un problema para identificar la causa raíz de por qué las impresoras se desconectan frecuentemente y eliminar el incidente de raíz",
          d: "Mejora continua: implementar un proceso de revisión mensual de los incidentes de impresora para identificar tendencias y proponer mejoras al proceso de soporte"
        },
        correct: "b",
        explanation: "El problema descrito es exactamente el que resuelve la gestión del conocimiento: la falta de procedimientos documentados y compartidos genera inconsistencia en la resolución. Knowledge articles (artículos de conocimiento) con pasos reproducibles estandarizan la resolución, reducen el tiempo de resolución y aseguran consistencia independientemente del técnico. Gestión de problemas también sería útil para eliminar la causa raíz, pero no resuelve la inconsistencia inmediata."
      },
      {
        id: 87,
        question: "El equipo de infraestructura necesita actualizar el sistema operativo de 30 servidores de producción durante el fin de semana. ¿Cuántos RFCs deben generar y de qué tipo, asumiendo que todos los servidores son idénticos en configuración?",
        options: {
          a: "30 RFCs individuales, uno por servidor, porque cada servidor de producción es un elemento de configuración (CI) único que requiere su propia autorización de cambio",
          b: "1 RFC de cambio estándar (pre-aprobado), porque actualizar el SO en servidores de producción idénticos es un cambio rutinario con procedimiento probado que no requiere revisión del CAB",
          c: "1 RFC que cubra los 30 servidores con el mismo procedimiento, clasificado como cambio normal (con revisión del CAB) dado el impacto potencial en sistemas de producción, con plan de rollback documentado",
          d: "1 RFC de cambio de emergencia, porque cualquier cambio en servidores de producción debe tratarse como emergencia para minimizar el tiempo de exposición al riesgo"
        },
        correct: "c",
        explanation: "En ITIL, un RFC puede cubrir múltiples CIs si el cambio es idéntico para todos. La clasificación correcta es 'cambio normal' (no estándar ni de emergencia): actualizar el SO de 30 servidores de producción tiene impacto potencial significativo, requiere revisión del CAB, plan de rollback, y ventana de mantenimiento aprobada. No es 'estándar' porque los cambios estándar son pre-aprobados para cambios de bajo riesgo rutinarios; 30 servidores de producción implica riesgo elevado. No es emergencia porque se planificó con anticipación."
      },
      {
        id: 88,
        question: "Una empresa usa virtualización de aplicaciones (App-V) para distribuir Microsoft Office a 1,000 empleados. Un auditor señala que este enfoque tiene implicaciones de licenciamiento que deben evaluarse. ¿Cuál es la consideración de licenciamiento MÁS relevante?",
        options: {
          a: "La virtualización de aplicaciones requiere licencias especiales 'Virtual Use Rights' que son más costosas que las licencias estándar de escritorio",
          b: "Con virtualización de aplicaciones, el conteo de licencias debe basarse en el número de dispositivos o usuarios que pueden acceder a la aplicación, no en el número de instancias virtuales en ejecución simultánea",
          c: "La virtualización de aplicaciones solo es legal bajo contratos de licenciamiento por volumen (VL) con Software Assurance; las licencias FPP (retail) no permiten virtualización",
          d: "Al usar virtualización de aplicaciones, la empresa puede compartir una sola licencia entre múltiples usuarios, ya que la aplicación se ejecuta en el servidor y no se instala en los dispositivos"
        },
        correct: "b",
        explanation: "El principio fundamental del licenciamiento en virtualización de aplicaciones es que el número de licencias requeridas se basa en los usuarios o dispositivos autorizados a acceder a la aplicación, no en las instancias virtuales concurrentes. El hecho de que la aplicación no esté 'instalada' en el dispositivo del usuario no reduce la necesidad de licencias; cada usuario o dispositivo que pueda usar la aplicación necesita su propia licencia. Software Assurance sí ofrece beneficios adicionales para virtualización, pero no es el único camino legal."
      },
      {
        id: 89,
        question: "Tras un ciberataque, el equipo de seguridad realiza análisis forense digital en el servidor comprometido. ¿Cuál es el ERROR más grave que pueden cometer durante la recolección de evidencia?",
        options: {
          a: "Analizar la evidencia en el servidor original en lugar de en una copia forense, porque cualquier acción de análisis en el sistema original puede modificar metadatos y contaminar la evidencia",
          b: "Usar herramientas forenses de código abierto (como Autopsy) en lugar de herramientas comerciales certificadas, lo que podría invalidar la evidencia en procedimientos legales",
          c: "Documentar la evidencia en un formulario digital en lugar de en papel, porque los documentos digitales pueden ser manipulados y no son admisibles como registro de cadena de custodia",
          d: "Apagar el servidor inmediatamente para preservar la evidencia en disco, porque el sistema operativo en ejecución podría sobrescribir archivos temporales y logs antes de que sean recopilados"
        },
        correct: "a",
        explanation: "El principio fundamental del análisis forense digital es trabajar siempre con copias forenses (imágenes bit a bit), nunca con la evidencia original. Analizar el servidor original puede modificar timestamps de acceso (atime), crear archivos temporales, o sobrescribir espacio no asignado, contaminando la evidencia. Las herramientas de código abierto como Autopsy son ampliamente aceptadas en procedimientos legales. Apagar el servidor sin capturar memoria RAM primero (volatile data) también es un error, pero es menos grave que trabajar en el original."
      },
      {
        id: 90,
        question: "Un investigador forense recopila evidencia digital de un incidente. Semanas después, en el juicio, el abogado defensor argumenta que la evidencia digital no es confiable porque no hay certeza de que no fue modificada entre su recolección y su presentación en el tribunal. ¿Qué debió haber hecho el investigador para refutar este argumento?",
        options: {
          a: "Almacenar la evidencia en medios de solo lectura (WORM) para garantizar que físicamente no pudo ser modificada después de su grabación",
          b: "Generar y documentar hashes criptográficos (MD5/SHA-256) de cada elemento de evidencia en el momento de su recolección, y verificar que los hashes coincidan en cada transferencia de custodia",
          c: "Mantener la evidencia digital en un servidor desconectado de internet (air-gapped) con acceso físico restringido y cámara de seguridad, demostrando que no hubo acceso no autorizado",
          d: "Obtener una declaración notariada en el momento de la recolección certificando que la evidencia es auténtica, lo que tiene valor legal equivalente a la verificación técnica de integridad"
        },
        correct: "b",
        explanation: "Los hashes criptográficos (MD5 para velocidad, SHA-256 para seguridad) son el mecanismo estándar para demostrar la integridad de la evidencia digital. Al generar el hash en el momento de recolección y verificarlo en cada transferencia de custodia, cualquier modificación (incluso cambiar un solo bit) sería detectable porque el hash cambiaría. Esto refuta directamente el argumento de que la evidencia pudo haber sido modificada. Los medios WORM y el servidor air-gapped son capas adicionales útiles pero secundarias."
      },
      {
        id: 91,
        question: "Durante una auditoría, se descubre que el inventario de la CMDB tiene 340 servidores registrados, pero el equipo de infraestructura identifica 412 servidores físicos y virtuales realmente en operación. ¿Qué implica esta discrepancia y cuál es el riesgo principal?",
        options: {
          a: "La CMDB tiene datos desactualizados por falta de mantenimiento; el riesgo es operativo: los 72 servidores no registrados podrían no recibir parches de seguridad, monitoreo ni soporte adecuado",
          b: "La discrepancia indica que el equipo de infraestructura desplegó servidores sin seguir el proceso de gestión de cambios; el riesgo es de auditoría, no operativo",
          c: "La CMDB solo debe registrar servidores de producción; si los 72 servidores adicionales son de desarrollo o pruebas, no es necesario registrarlos y no hay discrepancia real",
          d: "El problema es de herramienta: la solución es automatizar el discovery de la CMDB con una herramienta de auto-descubrimiento, eliminando las discrepancias por actualización manual"
        },
        correct: "a",
        explanation: "Una CMDB desactualizada crea riesgos operativos y de seguridad serios: los CIs no registrados no están bajo gestión formal, lo que significa que pueden no recibir actualizaciones de seguridad, no estar monitoreados, no estar incluidos en el alcance de auditorías de seguridad, ni considerados en el BIA para continuidad del negocio. También viola el principio de visibilidad completa de la infraestructura. La automatización del discovery (opción D) es la solución técnica, pero la opción A identifica correctamente el riesgo principal."
      },
      {
        id: 92,
        question: "Un equipo de desarrollo adopta DevSecOps. El líder de seguridad propone implementar SAST (Static Application Security Testing) en el pipeline de CI/CD. Un desarrollador argumenta que esto ralentizará los despliegues. ¿Cuál es la respuesta MÁS correcta del líder de seguridad?",
        options: {
          a: "El argumento del desarrollador es válido: SAST debe ejecutarse solo en releases trimestrales de seguridad, no en cada commit, para no impactar la velocidad de desarrollo",
          b: "SAST en CI/CD detecta vulnerabilidades en el código fuente de forma automática en cada commit, previniendo que vulnerabilidades lleguen a producción; el costo de una vulnerabilidad en producción supera ampliamente el tiempo adicional de pipeline",
          c: "La alternativa es implementar DAST (Dynamic Application Security Testing) en lugar de SAST, ya que DAST es más rápido de ejecutar en el pipeline y detecta las mismas vulnerabilidades",
          d: "El desarrollador tiene razón en que SAST ralentiza el pipeline; la solución DevSecOps correcta es ejecutar SAST solo en la rama main/master, no en ramas de feature, manteniendo la velocidad en desarrollo"
        },
        correct: "b",
        explanation: "DevSecOps integra seguridad en cada fase del ciclo de vida de desarrollo, incluyendo el análisis estático de código (SAST) en el pipeline de CI/CD. El principio 'shift-left' busca detectar vulnerabilidades lo más temprano posible: corregir una vulnerabilidad en tiempo de desarrollo cuesta ~10x menos que en pruebas y ~100x menos que en producción. DAST y SAST son complementarios, no excluyentes, y DAST requiere la aplicación en ejecución, siendo menos adecuado para cada commit."
      },
      {
        id: 93,
        question: "El CISO descubre que varios departamentos de la empresa usan Dropbox, WhatsApp Business y Google Sheets para compartir información confidencial de clientes, sin aprobación de TI. Estas herramientas no están en el catálogo de servicios corporativo. ¿Qué término describe esta situación y cuál es el riesgo MÁS crítico?",
        options: {
          a: "BYOD (Bring Your Own Device): los empleados usan sus propios dispositivos para acceder a datos corporativos; el riesgo es la pérdida del dispositivo personal con datos de la empresa",
          b: "Shadow IT: uso de tecnología sin aprobación de TI; el riesgo más crítico es que los datos confidenciales de clientes están siendo procesados en servicios externos no auditados, posiblemente violando GDPR/LFPDPPP y acuerdos de confidencialidad",
          c: "Gestión de acceso no controlada: los empleados tienen permisos excesivos que les permiten instalar y usar herramientas externas; el riesgo es la violación del principio de mínimo privilegio",
          d: "Fuga de datos (Data Leakage): la información confidencial ya salió de los controles de la empresa; el riesgo principal es reputacional y debe manejarse como un incidente de seguridad activo"
        },
        correct: "b",
        explanation: "Shadow IT describe exactamente el uso de tecnología sin aprobación o conocimiento del departamento de TI. El riesgo más crítico es regulatorio y de seguridad: datos confidenciales de clientes procesados en servicios externos (Dropbox, WhatsApp, Google) pueden violar GDPR, LFPDPPP, acuerdos de confidencialidad con clientes, y controles de seguridad corporativos. Estos servicios pueden no cumplir con los requisitos de retención, cifrado o auditoría de la empresa. BYOD es un concepto diferente (dispositivos, no aplicaciones)."
      },
      {
        id: 94,
        question: "Una empresa contrata un pentest de caja negra para su aplicación web de banca en línea. El pentester logra acceder a cuentas de otros usuarios explotando una vulnerabilidad de IDOR (Insecure Direct Object Reference). ¿Qué diferencia habría si hubiera sido un pentest de caja blanca?",
        options: {
          a: "En caja blanca el pentester no habría encontrado la vulnerabilidad IDOR porque tendría acceso al código fuente y habría buscado vulnerabilidades más sofisticadas a nivel de arquitectura",
          b: "En caja blanca el pentester habría tenido acceso al código fuente, documentación de arquitectura y credenciales de prueba, permitiendo una revisión más exhaustiva del código para identificar IDOR y otras vulnerabilidades más rápidamente y con mayor cobertura",
          c: "En caja blanca el pentester habría necesitado más tiempo para encontrar IDOR porque tendría que revisar todo el código fuente en lugar de usar técnicas de prueba automática de caja negra",
          d: "No habría diferencia en los resultados: las vulnerabilidades de tipo IDOR son igualmente detectables con cualquier metodología de pentest; la diferencia está solo en el tiempo empleado"
        },
        correct: "b",
        explanation: "Caja negra simula un atacante externo sin conocimiento del sistema: el pentester prueba la aplicación como un atacante real. Caja blanca da acceso completo al código fuente, documentación y arquitectura: permite una revisión más exhaustiva que puede identificar más vulnerabilidades de forma más eficiente. En caja blanca, IDOR podría identificarse revisando el código directamente además de probarlo, reduciendo el tiempo y aumentando la cobertura. La combinación (caja gris) es frecuentemente el enfoque más equilibrado."
      },
      {
        id: 95,
        question: "Una empresa mexicana del sector financiero busca implementar un SGSI. El área legal recomienda certificarse en NMX-I-27001-NYCE mientras que el área de TI recomienda ISO 27001. ¿Cuál es la relación correcta entre ambas normas?",
        options: {
          a: "Son normas diferentes: ISO 27001 es para organizaciones globales y NMX-I-27001-NYCE es para el sector industrial mexicano; una empresa financiera debe certificarse en ISO 27001",
          b: "NMX-I-27001-NYCE es la adopción mexicana idéntica en requisitos a ISO 27001; obtener la certificación NMX equivale a cumplir ISO 27001, siendo reconocida tanto por reguladores mexicanos como internacionalmente como equivalente",
          c: "ISO 27001 es un estándar más riguroso que NMX-I-27001-NYCE porque incluye requisitos adicionales específicos para el sector financiero que la norma mexicana omite",
          d: "La empresa debe certificarse en ambas normas simultáneamente: NMX-I-27001-NYCE para cumplimiento regulatorio mexicano e ISO 27001 para clientes internacionales, ya que los certificados no son mutuamente reconocidos"
        },
        correct: "b",
        explanation: "La NMX-I-27001-NYCE es la adopción mexicana de ISO/IEC 27001, desarrollada por NYCE (Normalización y Certificación Electrónica). Sus requisitos son idénticos al estándar internacional; la diferencia es que el certificado NMX es emitido por organismos de certificación acreditados en México y puede tener mayor reconocimiento ante reguladores nacionales (CNBV, CONDUSEF para el sector financiero). En la práctica, muchas organizaciones obtienen ISO 27001 que también satisface los requisitos de NMX. No son normas separadas ni requieren certificación doble."
      },
      {
        id: 96,
        question: "El sistema de monitoreo genera los siguientes eventos en un servidor de producción: (1) usuario_admin inició sesión a las 2:00 AM, (2) CPU al 95% durante 20 minutos, (3) transferencia de 50GB de datos a IP externa desconocida, (4) reinicio no programado del servidor. ¿Cómo debe clasificar la gestión de eventos estos registros?",
        options: {
          a: "Todos son eventos informativos que deben registrarse en los logs para análisis posterior en la próxima revisión semanal de seguridad",
          b: "Los eventos (1) y (4) son advertencias; los eventos (2) y (3) son excepciones críticas que deben activar respuesta inmediata del equipo de seguridad",
          c: "Los cuatro eventos en conjunto forman un patrón que debe clasificarse como excepción crítica indicativa de un posible incidente de seguridad activo (posible exfiltración de datos), requiriendo respuesta inmediata del CSIRT",
          d: "Evento (1) es informativo, (2) es advertencia, (3) es excepción que debe escalar a incidente de seguridad, (4) es incidente operativo; deben gestionarse por separado en sus respectivos procesos"
        },
        correct: "c",
        explanation: "La gestión de eventos efectiva no solo clasifica eventos individuales sino también correlaciona patrones. Los cuatro eventos en secuencia: acceso nocturno inusual + CPU alta + transferencia masiva a IP desconocida + reinicio no programado, forman una correlación que indica con alta probabilidad un incidente de seguridad activo (posiblemente ransomware o exfiltración de datos). La correlación de estos eventos debe activar la respuesta del CSIRT inmediatamente. Esta es la función clave del SIEM: correlación de eventos para detectar lo que individualmente podría parecer menos grave."
      },
      {
        id: 97,
        question: "Una empresa tiene un hot site y considera migrar a un warm site para reducir costos. El BIA actualizado indica: RTO = 8 horas, RPO = 4 horas. ¿Es técnicamente viable el warm site con estos requisitos?",
        options: {
          a: "No es viable: un warm site nunca puede cumplir un RTO menor a 24 horas porque requiere configuración completa de software y carga de datos desde respaldos",
          b: "Sí es viable: un warm site con hardware preinstalado y respaldos incrementales cada 4 horas puede activarse dentro de las 8 horas de RTO y satisfacer el RPO de 4 horas",
          c: "No es viable porque el RPO de 4 horas requiere replicación continua, que solo está disponible en un hot site con sincronización en tiempo real",
          d: "Sí es viable, pero solo si el warm site está en la misma ciudad que el sitio principal para minimizar el tiempo de activación del personal técnico"
        },
        correct: "b",
        explanation: "Un warm site es viable para estos requisitos: tiene hardware preinstalado y conectividad configurada, requiriendo principalmente cargar los respaldos más recientes. Con un RPO de 4 horas, los respaldos incrementales cada 4 horas satisfacen el requisito (máximo 4 horas de pérdida de datos). Con un RTO de 8 horas, el tiempo de activación de un warm site (típicamente 2-8 horas dependiendo de la complejidad) es factible. Un hot site sería excesivo para estos requisitos y más costoso."
      },
      {
        id: 98,
        question: "Un empleado solicita acceso a un sistema de RH confidencial argumentando que lo necesita para un proyecto especial. Su gerente aprueba el acceso por email. El administrador de sistemas otorga el acceso. Tres meses después, el empleado deja la empresa. ¿Qué fallas en el proceso de gestión de acceso de ITIL existen en este escenario?",
        options: {
          a: "Solo una falla: el acceso no fue revocado al momento de la baja del empleado (deprovisioning); el proceso de aprobación por email del gerente es aceptable como evidencia de autorización",
          b: "Múltiples fallas: (1) la aprobación informal por email no es una solicitud de acceso formal, (2) no se definió una fecha de expiración del acceso temporal, (3) el acceso no fue revocado al terminar la relación laboral",
          c: "Solo una falla: el sistema de RH debería requerir aprobación del director de RH además del gerente directo; con doble aprobación el proceso sería correcto",
          d: "No hay fallas en el proceso descrito: el gerente tiene autoridad para aprobar accesos en su área, y la baja del empleado es responsabilidad de RH, no de gestión de acceso de TI"
        },
        correct: "b",
        explanation: "La gestión de acceso de ITIL requiere un proceso formal con múltiples controles: (1) Solicitud formal documentada (no solo email informal); (2) Para accesos temporales, definir fecha de expiración desde el inicio; (3) Deprovisioning coordinado al terminar la relación laboral. El escenario tiene las tres fallas: aprobación informal, sin fecha de expiración para acceso 'especial', y sin revocación al momento de la baja. La responsabilidad del deprovisioning es compartida entre RH y TI/gestión de acceso."
      },
      {
        id: 99,
        question: "El CIO reporta las siguientes métricas al Consejo: disponibilidad del 99.8%, tiempo medio de resolución de incidentes de 4 horas, y satisfacción del usuario del 72%. El Consejo señala que las métricas de TI no reflejan el impacto en el negocio. ¿Qué tipo de métricas están faltando?",
        options: {
          a: "Métricas de rendimiento técnico: agregar velocidad de red, latencia de aplicaciones y uso de CPU para completar el cuadro técnico que el Consejo necesita evaluar",
          b: "KPIs de negocio vinculados a TI: métricas como 'transacciones procesadas por hora', 'ingresos habilitados por el e-commerce', o 'costo de downtime por hora' que conecten el rendimiento de TI con resultados de negocio",
          c: "Métricas de comparación: benchmarks contra el promedio de la industria para cada métrica técnica, demostrando si el 99.8% de disponibilidad es superior o inferior al estándar del sector",
          d: "Métricas de proyectos de TI: porcentaje de proyectos entregados a tiempo y dentro del presupuesto, que es lo que el Consejo necesita para evaluar la eficiencia operativa de TI"
        },
        correct: "b",
        explanation: "Las métricas presentadas (disponibilidad, MTTR, satisfacción) son métricas de proceso/operación de TI que miden la eficiencia interna. El Consejo necesita métricas de resultado de negocio que demuestren el valor que TI aporta: transacciones procesadas, tiempo de ciclo de negocio, ingresos habilitados, costo de cada hora de downtime, etc. Este concepto se alinea con COBIT 2019 y el modelo de cascada de metas: las metas de TI deben vincularse con metas de negocio. Los benchmarks y métricas de proyectos son complementarios pero no responden a la crítica del Consejo."
      },
      {
        id: 100,
        question: "El equipo de TI implementa mejoras continuas usando el ciclo CSI de ITIL. Tras mejorar el proceso de gestión de incidentes, el MTTR se redujo de 4 horas a 2.5 horas. Sin embargo, el número de incidentes aumentó un 30% en el mismo período. ¿Cómo debe interpretar el equipo de CSI estos resultados?",
        options: {
          a: "Los resultados son contradictorios: si la mejora fue exitosa, el número de incidentes debería haber disminuido; el aumento indica que la mejora empeoró la situación",
          b: "El MTTR mejorado es un éxito de gestión de incidentes, pero el aumento de incidentes es una señal que debe analizarse: puede indicar que gestión de problemas debe intervenir para eliminar causas raíz, o que hay nuevas fuentes de incidentes no relacionadas con la mejora",
          c: "El aumento de incidentes es esperado y positivo: significa que más usuarios están reportando problemas al Service Desk gracias a la mejora en el proceso, lo que indica mayor confianza del usuario en TI",
          d: "La métrica de MTTR no es suficiente para evaluar el éxito de la mejora; el CSI debe enfocarse únicamente en la satisfacción del usuario como medida definitiva del valor de la mejora"
        },
        correct: "b",
        explanation: "El CSI (Continual Service Improvement) de ITIL evalúa el impacto de las mejoras de forma holística. Reducir el MTTR de 4h a 2.5h es una mejora real en gestión de incidentes. Sin embargo, el aumento del 30% en incidentes es una señal que requiere análisis: ¿hay nuevas fuentes de fallas? ¿problemas de capacidad? ¿cambios recientes? Esto activa gestión de problemas para análisis de causa raíz del aumento de incidentes. La opción C puede ser parcialmente verdad pero no es la interpretación principal. El CSI debe usar múltiples métricas, no solo satisfacción del usuario."
      }
    ]
  }
};

module.exports = questions;
