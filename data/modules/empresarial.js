const modulo = {
  name: "Sistemas Empresariales (ERP, CRM, SCM)",
  questions: [
    {
      id: 1,
      question: "¿Cuál es la principal característica de un sistema ERP (Enterprise Resource Planning)?",
      options: {
        a: "Gestiona exclusivamente las relaciones con los clientes",
        b: "Integra los procesos de negocio de toda la organización en una sola plataforma",
        c: "Se enfoca únicamente en la cadena de suministro",
        d: "Administra solo los recursos humanos de la empresa"
      },
      correct: "b",
      explanation: "Un ERP integra todos los procesos de negocio de una organización (finanzas, producción, ventas, recursos humanos, etc.) en una única plataforma centralizada, eliminando silos de información y mejorando la eficiencia operativa."
    },
    {
      id: 2,
      question: "¿Cuál de los siguientes NO es un módulo típico de un sistema ERP?",
      options: {
        a: "Gestión financiera y contabilidad",
        b: "Recursos humanos y nómina",
        c: "Análisis de sentimientos en redes sociales",
        d: "Gestión de la cadena de suministro"
      },
      correct: "c",
      explanation: "El análisis de sentimientos en redes sociales no es un módulo estándar de un ERP. Los módulos típicos incluyen finanzas, recursos humanos, producción, cadena de suministro, ventas y compras, entre otros."
    },
    {
      id: 3,
      question: "En una implementación de SAP ERP, ¿qué significa la sigla «ASAP»?",
      options: {
        a: "Automated SAP Adjustment Process",
        b: "Accelerated SAP (metodología de implementación rápida de SAP)",
        c: "Advanced System for Application Planning",
        d: "Adaptive Software Architecture Protocol"
      },
      correct: "b",
      explanation: "ASAP (Accelerated SAP) es la metodología estándar de implementación de SAP que proporciona una hoja de ruta estructurada con cinco fases: Preparación del proyecto, Plano empresarial, Realización, Preparación final y Salida en productivo."
    },
    {
      id: 4,
      question: "¿Cuál es el principal riesgo asociado con la implementación de un sistema ERP en una organización?",
      options: {
        a: "La reducción en el número de empleados de TI",
        b: "El alto costo, la resistencia al cambio y la complejidad de la migración de datos",
        c: "La imposibilidad de integrar módulos adicionales en el futuro",
        d: "La dependencia exclusiva de un proveedor de hardware"
      },
      correct: "b",
      explanation: "Las implementaciones de ERP son proyectos complejos y costosos. Los principales riesgos incluyen el alto costo de licencias y consultoría, la resistencia al cambio organizacional, la complejidad de migrar datos históricos y la posible interrupción de operaciones durante la transición."
    },
    {
      id: 5,
      question: "¿Qué diferencia principal existe entre SAP ECC y SAP S/4HANA?",
      options: {
        a: "SAP S/4HANA está diseñado exclusivamente para pequeñas empresas",
        b: "SAP S/4HANA utiliza la base de datos in-memory HANA, ofreciendo procesamiento en tiempo real",
        c: "SAP ECC es la versión más reciente y avanzada",
        d: "No existe diferencia significativa entre ambas plataformas"
      },
      correct: "b",
      explanation: "SAP S/4HANA es la versión moderna del ERP de SAP, construida sobre la base de datos in-memory SAP HANA, lo que permite el procesamiento de grandes volúmenes de datos en tiempo real, simplificación del modelo de datos y nuevas capacidades de análisis integradas."
    },
    {
      id: 6,
      question: "¿Cuál es la definición correcta de CRM (Customer Relationship Management)?",
      options: {
        a: "Sistema para gestionar exclusivamente las quejas de los clientes",
        b: "Estrategia y tecnología para gestionar las interacciones y relaciones con clientes actuales y potenciales",
        c: "Herramienta de contabilidad orientada a la facturación de clientes",
        d: "Software para administrar los contratos con proveedores"
      },
      correct: "b",
      explanation: "CRM es tanto una estrategia de negocio como una tecnología que permite a las organizaciones gestionar y analizar las interacciones con clientes a lo largo de su ciclo de vida, con el objetivo de mejorar las relaciones, retener clientes y impulsar el crecimiento de ventas."
    },
    {
      id: 7,
      question: "El CRM operacional se distingue por:",
      options: {
        a: "Analizar grandes volúmenes de datos para identificar patrones de comportamiento del cliente",
        b: "Automatizar los procesos de cara al cliente: ventas, marketing y servicio al cliente",
        c: "Facilitar la colaboración entre la empresa y sus socios de canal",
        d: "Generar reportes estratégicos para la alta dirección"
      },
      correct: "b",
      explanation: "El CRM operacional se enfoca en la automatización de procesos de negocio que involucran interacciones directas con el cliente, como la automatización de la fuerza de ventas (SFA), la automatización del marketing y el servicio al cliente."
    },
    {
      id: 8,
      question: "¿Qué tipo de CRM analiza datos históricos de clientes para identificar patrones y tendencias que apoyen la toma de decisiones?",
      options: {
        a: "CRM operacional",
        b: "CRM colaborativo",
        c: "CRM analítico",
        d: "CRM estratégico"
      },
      correct: "c",
      explanation: "El CRM analítico utiliza técnicas de minería de datos, análisis estadístico y business intelligence para extraer información valiosa del comportamiento de los clientes, permitiendo segmentación, predicción de churn y personalización de ofertas."
    },
    {
      id: 9,
      question: "Salesforce es reconocido principalmente en el mercado como:",
      options: {
        a: "El ERP más utilizado en el mundo",
        b: "Una plataforma líder de CRM basada en la nube",
        c: "Un sistema de gestión de cadena de suministro",
        d: "Una herramienta de Business Intelligence on-premise"
      },
      correct: "b",
      explanation: "Salesforce es la plataforma de CRM en la nube líder a nivel mundial, ofreciendo soluciones para ventas (Sales Cloud), servicio al cliente (Service Cloud), marketing (Marketing Cloud) y más, todo bajo un modelo SaaS."
    },
    {
      id: 10,
      question: "En la gestión de la cadena de suministro (SCM), ¿qué representa el «efecto látigo» (Bullwhip Effect)?",
      options: {
        a: "La reducción progresiva de inventarios a lo largo de la cadena",
        b: "La amplificación de las variaciones de la demanda conforme se asciende en la cadena de suministro",
        c: "El impacto de las promociones en los niveles de producción",
        d: "La aceleración del tiempo de entrega en pedidos urgentes"
      },
      correct: "b",
      explanation: "El efecto látigo describe el fenómeno donde pequeñas variaciones en la demanda del consumidor final se amplifican progresivamente conforme se sube en la cadena de suministro (minorista, mayorista, fabricante, proveedor), generando excesos o faltantes de inventario."
    },
    {
      id: 11,
      question: "¿Cuál de los siguientes indicadores se utiliza comúnmente para medir la eficiencia de la gestión de inventarios en SCM?",
      options: {
        a: "Tasa de retención de clientes",
        b: "Rotación de inventarios (Inventory Turnover)",
        c: "Net Promoter Score (NPS)",
        d: "Costo por adquisición de cliente (CAC)"
      },
      correct: "b",
      explanation: "La rotación de inventarios mide cuántas veces se vende y reemplaza el inventario en un período. Una rotación alta indica eficiencia en la gestión de inventarios, mientras que una baja puede señalar exceso de stock o baja demanda."
    },
    {
      id: 12,
      question: "El modelo SCOR (Supply Chain Operations Reference) define cuáles procesos fundamentales en la cadena de suministro:",
      options: {
        a: "Planificar, Abastecer, Fabricar, Entregar, Devolver y Habilitar",
        b: "Comprar, Producir, Almacenar, Vender y Distribuir",
        c: "Pronosticar, Ordenar, Recibir, Inspeccionar y Pagar",
        d: "Diseñar, Desarrollar, Lanzar, Sostener y Retirar"
      },
      correct: "a",
      explanation: "El modelo SCOR define seis procesos de gestión: Plan (planificar), Source (abastecer), Make (fabricar), Deliver (entregar), Return (devolver) y Enable (habilitar). Es el estándar de referencia más utilizado para describir, medir y mejorar cadenas de suministro."
    },
    {
      id: 13,
      question: "¿Qué es la Gestión de Relaciones con Proveedores (SRM - Supplier Relationship Management)?",
      options: {
        a: "Un módulo del ERP exclusivo para el área de contabilidad de proveedores",
        b: "Enfoque sistemático para evaluar, seleccionar y gestionar las relaciones con los proveedores estratégicos",
        c: "Sistema de pago electrónico a proveedores",
        d: "Herramienta para negociar contratos de forma automatizada"
      },
      correct: "b",
      explanation: "SRM es un enfoque integral que permite a las organizaciones gestionar las relaciones con sus proveedores de manera estratégica, evaluando su desempeño, fomentando la colaboración, reduciendo riesgos y generando valor mutuo a lo largo del tiempo."
    },
    {
      id: 14,
      question: "En el contexto de Business Intelligence, ¿qué es un Data Warehouse?",
      options: {
        a: "Un sistema operacional que procesa transacciones en tiempo real",
        b: "Un repositorio centralizado de datos históricos integrados y orientado a la toma de decisiones",
        c: "Una base de datos NoSQL para almacenar datos no estructurados",
        d: "Un servidor de archivos para documentos empresariales"
      },
      correct: "b",
      explanation: "Un Data Warehouse es un repositorio centralizado que almacena datos históricos integrados, consolidados y depurados provenientes de diversas fuentes operacionales, diseñado específicamente para soportar el análisis y la toma de decisiones estratégicas."
    },
    {
      id: 15,
      question: "¿Qué proceso describe correctamente el flujo ETL en Business Intelligence?",
      options: {
        a: "Encrypt, Transfer, Load — cifrado y carga segura de datos",
        b: "Extract, Transform, Load — extracción, transformación y carga de datos desde fuentes origen al Data Warehouse",
        c: "Evaluate, Test, Launch — evaluación y despliegue de sistemas de BI",
        d: "Export, Translate, Link — exportación y vinculación de reportes"
      },
      correct: "b",
      explanation: "ETL (Extract, Transform, Load) es el proceso mediante el cual se extraen datos de diversas fuentes, se transforman (limpieza, integración, formato) y se cargan en el Data Warehouse. Es la columna vertebral de cualquier solución de Business Intelligence."
    },
    {
      id: 16,
      question: "¿Qué permite realizar el procesamiento OLAP (Online Analytical Processing) en Business Intelligence?",
      options: {
        a: "Procesar transacciones en línea de manera eficiente",
        b: "Analizar datos multidimensionales desde diferentes perspectivas mediante operaciones como drill-down, roll-up y slice-and-dice",
        c: "Almacenar datos no estructurados en la nube",
        d: "Automatizar el envío de reportes por correo electrónico"
      },
      correct: "b",
      explanation: "OLAP permite el análisis multidimensional de datos empresariales. Las operaciones clave incluyen: drill-down (mayor detalle), roll-up (mayor agregación), slice (filtrar una dimensión) y dice (seleccionar múltiples dimensiones), facilitando el análisis desde distintas perspectivas."
    },
    {
      id: 17,
      question: "Un dashboard ejecutivo en Business Intelligence se caracteriza principalmente por:",
      options: {
        a: "Mostrar el código fuente de las consultas SQL utilizadas",
        b: "Presentar visualmente KPIs y métricas clave en tiempo real para apoyar la toma de decisiones",
        c: "Almacenar respaldos de la base de datos transaccional",
        d: "Gestionar los permisos de acceso de los usuarios al sistema"
      },
      correct: "b",
      explanation: "Un dashboard ejecutivo presenta de forma visual y consolidada los indicadores clave de desempeño (KPIs) más relevantes para la organización, permitiendo a los directivos monitorear el estado del negocio de un vistazo y tomar decisiones informadas."
    },
    {
      id: 18,
      question: "¿Cuál de los siguientes modelos de comercio electrónico describe la transacción entre una empresa y sus clientes finales?",
      options: {
        a: "B2B (Business to Business)",
        b: "C2C (Consumer to Consumer)",
        c: "B2C (Business to Consumer)",
        d: "G2C (Government to Consumer)"
      },
      correct: "c",
      explanation: "El modelo B2C (Business to Consumer) describe las transacciones comerciales electrónicas donde una empresa vende productos o servicios directamente a consumidores finales. Ejemplos incluyen Amazon, Mercado Libre y tiendas en línea de marcas como Nike o Zara."
    },
    {
      id: 19,
      question: "El modelo de comercio electrónico C2C (Consumer to Consumer) se caracteriza por:",
      options: {
        a: "Transacciones entre una empresa y sus empleados",
        b: "Transacciones entre consumidores, generalmente facilitadas por una plataforma intermediaria",
        c: "Ventas directas del fabricante al consumidor final",
        d: "Compras gubernamentales a empresas privadas"
      },
      correct: "b",
      explanation: "En el modelo C2C, los consumidores realizan transacciones directamente entre sí, con una plataforma que actúa como intermediario. Ejemplos típicos son eBay, Mercado Libre (sección de particulares), Facebook Marketplace y Airbnb."
    },
    {
      id: 20,
      question: "En el modelo de comercio electrónico B2B, ¿cuál es la principal ventaja respecto al comercio tradicional?",
      options: {
        a: "Permite la venta de productos a un mayor número de consumidores individuales",
        b: "Reduce costos de transacción, agiliza procesos de compra y facilita la integración de sistemas entre empresas",
        c: "Elimina la necesidad de contratos formales entre organizaciones",
        d: "Está orientado exclusivamente a empresas del sector tecnológico"
      },
      correct: "b",
      explanation: "El e-commerce B2B entre empresas permite automatizar órdenes de compra, integrar catálogos y sistemas ERP, reducir costos administrativos, acelerar los ciclos de compra y mejorar la transparencia en las relaciones comerciales interempresariales."
    },
    {
      id: 21,
      question: "¿Qué modelo de computación en la nube proporciona infraestructura de TI virtualizada (servidores, almacenamiento, redes) como servicio?",
      options: {
        a: "SaaS (Software as a Service)",
        b: "PaaS (Platform as a Service)",
        c: "IaaS (Infrastructure as a Service)",
        d: "DaaS (Data as a Service)"
      },
      correct: "c",
      explanation: "IaaS provee recursos de infraestructura computacional virtualizados a través de internet: servidores virtuales, almacenamiento, redes y sistemas operativos. El usuario gestiona las aplicaciones y datos, mientras el proveedor mantiene la infraestructura física. Ejemplos: AWS EC2, Azure Virtual Machines, Google Compute Engine."
    },
    {
      id: 22,
      question: "¿Cuál es la principal diferencia entre PaaS y IaaS en computación en la nube?",
      options: {
        a: "PaaS ofrece aplicaciones completas listas para usar, mientras IaaS ofrece plataformas de desarrollo",
        b: "PaaS proporciona un entorno de desarrollo y despliegue de aplicaciones, mientras IaaS proporciona solo la infraestructura subyacente",
        c: "No existe diferencia significativa entre ambos modelos",
        d: "IaaS está disponible solo en nubes privadas y PaaS solo en nubes públicas"
      },
      correct: "b",
      explanation: "PaaS ofrece una plataforma completa para desarrollar, probar y desplegar aplicaciones sin gestionar la infraestructura subyacente (servidores, redes, SO). IaaS, en cambio, provee solo los recursos de infraestructura virtualizados, dejando al usuario gestionar el SO y capas superiores. Ejemplos de PaaS: Heroku, Google App Engine, Azure App Service."
    },
    {
      id: 23,
      question: "El modelo SaaS (Software as a Service) en computación en la nube se caracteriza por:",
      options: {
        a: "Requerir la instalación del software en los servidores del cliente",
        b: "Proveer aplicaciones de software accesibles vía internet bajo suscripción, sin necesidad de instalación local",
        c: "Ofrecer solo servicios de almacenamiento en línea",
        d: "Estar disponible únicamente para grandes corporaciones"
      },
      correct: "b",
      explanation: "SaaS entrega aplicaciones de software completas a través de internet bajo un modelo de suscripción. El proveedor gestiona toda la infraestructura, plataforma y software. El usuario accede desde cualquier dispositivo con navegador. Ejemplos: Microsoft 365, Salesforce, Google Workspace, Zoom."
    },
    {
      id: 24,
      question: "Una nube híbrida en computación en la nube combina:",
      options: {
        a: "Servicios IaaS y PaaS del mismo proveedor",
        b: "Infraestructura de nube pública y privada, permitiendo compartir datos y aplicaciones entre ambas",
        c: "Múltiples proveedores de nube pública exclusivamente",
        d: "Servidores físicos y virtuales dentro del mismo centro de datos"
      },
      correct: "b",
      explanation: "La nube híbrida combina infraestructura de nube privada (on-premise o dedicada) con nube pública, conectadas mediante tecnología que permite la portabilidad de datos y aplicaciones. Permite mantener cargas de trabajo sensibles en la nube privada y usar la nube pública para escalar."
    },
    {
      id: 25,
      question: "¿Cuál de las siguientes opciones describe mejor el concepto de transformación digital en las organizaciones?",
      options: {
        a: "La simple automatización de procesos manuales mediante software",
        b: "La integración de tecnología digital en todas las áreas del negocio, cambiando fundamentalmente cómo opera y entrega valor a sus clientes",
        c: "La migración de todos los sistemas de TI a la nube",
        d: "La implementación obligatoria de un ERP en la empresa"
      },
      correct: "b",
      explanation: "La transformación digital implica un cambio cultural y organizacional profundo que va más allá de la tecnología. Supone repensar procesos, modelos de negocio y experiencias del cliente mediante la adopción de tecnologías digitales, con el fin de ser más competitivos en la era digital."
    },
    {
      id: 26,
      question: "El Business Model Canvas fue desarrollado por Alexander Osterwalder y se compone de:",
      options: {
        a: "5 bloques: clientes, valor, canales, ingresos y costos",
        b: "9 bloques que describen los elementos fundamentales de un modelo de negocio",
        c: "12 bloques que incluyen análisis de competencia y entorno",
        d: "4 bloques basados en las 4P del marketing"
      },
      correct: "b",
      explanation: "El Business Model Canvas de Osterwalder se compone de 9 bloques: Segmentos de clientes, Propuesta de valor, Canales, Relaciones con clientes, Fuentes de ingresos, Recursos clave, Actividades clave, Socios clave y Estructura de costos."
    },
    {
      id: 27,
      question: "En el Business Model Canvas, ¿cuál bloque describe la promesa de valor que una empresa ofrece a sus segmentos de clientes?",
      options: {
        a: "Segmentos de clientes",
        b: "Fuentes de ingresos",
        c: "Propuesta de valor",
        d: "Actividades clave"
      },
      correct: "c",
      explanation: "La «Propuesta de Valor» es el bloque central del Business Model Canvas. Describe el conjunto de productos y servicios que crean valor para un segmento específico de clientes, explicando por qué los clientes elegirían esta empresa sobre la competencia."
    },
    {
      id: 28,
      question: "En el análisis FODA (SWOT), las Fortalezas y Debilidades corresponden a:",
      options: {
        a: "Factores externos del entorno que afectan a la organización",
        b: "Factores internos de la organización que se pueden controlar",
        c: "Tendencias del mercado y comportamiento de la competencia",
        d: "Aspectos regulatorios y legales del sector"
      },
      correct: "b",
      explanation: "En el análisis FODA, las Fortalezas y Debilidades son factores internos de la organización (capacidades, recursos, procesos) sobre los que tiene control directo. Las Oportunidades y Amenazas son factores externos del entorno que la organización no puede controlar directamente."
    },
    {
      id: 29,
      question: "¿Qué estrategia surge en el análisis FODA cuando se combinan Fortalezas con Oportunidades?",
      options: {
        a: "Estrategia defensiva (FA)",
        b: "Estrategia de reorientación (DO)",
        c: "Estrategia ofensiva o de crecimiento (FO)",
        d: "Estrategia de supervivencia (DA)"
      },
      correct: "c",
      explanation: "La combinación de Fortalezas + Oportunidades (FO) genera estrategias ofensivas o de crecimiento, donde la organización aprovecha sus capacidades internas para capitalizar las oportunidades del entorno. Es la posición estratégica más favorable."
    },
    {
      id: 30,
      question: "La planeación estratégica de TI (PETI) tiene como objetivo principal:",
      options: {
        a: "Reducir el presupuesto de TI al mínimo posible",
        b: "Alinear los sistemas y recursos de TI con los objetivos estratégicos del negocio a mediano y largo plazo",
        c: "Definir los procedimientos operativos del área de soporte técnico",
        d: "Seleccionar el proveedor de hardware más económico del mercado"
      },
      correct: "b",
      explanation: "La Planeación Estratégica de Tecnologías de Información (PETI) busca alinear las iniciativas, recursos y capacidades de TI con los objetivos estratégicos de la organización, asegurando que la inversión tecnológica genere valor de negocio y ventaja competitiva."
    },
    {
      id: 31,
      question: "¿Qué es COBIT (Control Objectives for Information and Related Technologies)?",
      options: {
        a: "Un lenguaje de programación para aplicaciones empresariales",
        b: "Un marco de referencia para el gobierno y gestión de TI corporativa",
        c: "Una metodología ágil para el desarrollo de software",
        d: "Un estándar de seguridad para pagos electrónicos"
      },
      correct: "b",
      explanation: "COBIT es un marco de referencia internacional desarrollado por ISACA para el gobierno y gestión de TI empresarial. Proporciona principios, prácticas y herramientas para que los líderes empresariales optimicen la inversión en TI, aseguren la entrega de servicios y establezcan controles adecuados."
    },
    {
      id: 32,
      question: "El gobierno de TI (IT Governance) se diferencia de la gestión de TI en que:",
      options: {
        a: "El gobierno de TI se ocupa de las actividades operativas diarias del área de TI",
        b: "El gobierno de TI establece la dirección estratégica, evaluación y supervisión, mientras la gestión ejecuta los planes",
        c: "Son términos equivalentes que se usan de manera intercambiable",
        d: "El gobierno de TI se limita a la seguridad de la información"
      },
      correct: "b",
      explanation: "El gobierno de TI es responsabilidad de la dirección ejecutiva y el consejo, y se enfoca en la evaluación estratégica, la dirección y la supervisión de TI. La gestión de TI, en cambio, se encarga de planificar, construir, ejecutar y monitorear las actividades de TI según las directrices del gobierno."
    },
    {
      id: 33,
      question: "¿Cuáles son las 5 V's que caracterizan el paradigma de Big Data?",
      options: {
        a: "Velocidad, Volumen, Variedad, Veracidad y Valor",
        b: "Virtualización, Visualización, Verificación, Validación y Vectorización",
        c: "Visibilidad, Vínculo, Volatilidad, Vectores y Vanguardia",
        d: "Versión, Verificación, Visión, Vigilancia y Vulnerabilidad"
      },
      correct: "a",
      explanation: "Las 5 V's del Big Data son: Volumen (cantidad masiva de datos), Velocidad (rapidez de generación y procesamiento), Variedad (diversidad de tipos y fuentes de datos), Veracidad (calidad y confiabilidad de los datos) y Valor (utilidad de los datos para generar insights de negocio)."
    },
    {
      id: 34,
      question: "¿Cuál de las siguientes herramientas es un ecosistema de código abierto diseñado para el procesamiento distribuido de grandes volúmenes de datos (Big Data)?",
      options: {
        a: "Microsoft Access",
        b: "Apache Hadoop",
        c: "Oracle Forms",
        d: "MySQL Workbench"
      },
      correct: "b",
      explanation: "Apache Hadoop es un framework de código abierto que permite el procesamiento distribuido de grandes conjuntos de datos a través de clústeres de computadoras. Sus componentes principales son HDFS (almacenamiento distribuido) y MapReduce (procesamiento paralelo)."
    },
    {
      id: 35,
      question: "¿Qué es el Internet de las Cosas (IoT) en el contexto empresarial?",
      options: {
        a: "La red de computadoras conectadas a internet dentro de una empresa",
        b: "La interconexión de dispositivos físicos con sensores y software que recopilan y comparten datos a través de internet",
        c: "El conjunto de aplicaciones web utilizadas por los empleados",
        d: "La infraestructura de red inalámbrica del corporativo"
      },
      correct: "b",
      explanation: "El IoT empresarial (IIoT - Industrial Internet of Things) conecta maquinaria, equipos y sensores a internet para recopilar datos en tiempo real sobre procesos productivos, activos y entornos. Esto permite mantenimiento predictivo, optimización de procesos y mayor visibilidad operacional."
    },
    {
      id: 36,
      question: "¿Cuál es una aplicación representativa del IoT en la gestión de la cadena de suministro?",
      options: {
        a: "El uso de chatbots para atención al cliente en línea",
        b: "El seguimiento en tiempo real de envíos mediante sensores GPS y RFID integrados a la red",
        c: "La automatización del correo electrónico interno de la empresa",
        d: "La gestión de contraseñas de los empleados"
      },
      correct: "b",
      explanation: "En SCM, el IoT permite el rastreo en tiempo real de mercancías mediante GPS, sensores de temperatura, humedad y RFID. Esto mejora la visibilidad de la cadena, permite detectar desviaciones, optimiza rutas de entrega y reduce pérdidas por condiciones inadecuadas de transporte."
    },
    {
      id: 37,
      question: "Oracle ERP Cloud es un competidor directo de SAP. ¿Cuál es una de sus características distintivas?",
      options: {
        a: "Es un sistema únicamente on-premise sin opción en la nube",
        b: "Ofrece una suite completa de aplicaciones empresariales en la nube con inteligencia artificial integrada",
        c: "Está diseñado exclusivamente para el sector público",
        d: "Solo gestiona procesos financieros y de recursos humanos"
      },
      correct: "b",
      explanation: "Oracle ERP Cloud ofrece una suite completa de aplicaciones empresariales (finanzas, cadena de suministro, manufactura, RRHH) disponibles en la nube, con capacidades de inteligencia artificial y machine learning integradas para automatización y análisis avanzado."
    },
    {
      id: 38,
      question: "¿Qué concepto describe la capacidad de un sistema de información empresarial para crecer y adaptarse al aumento de la carga de trabajo o al crecimiento de la organización?",
      options: {
        a: "Interoperabilidad",
        b: "Escalabilidad",
        c: "Disponibilidad",
        d: "Portabilidad"
      },
      correct: "b",
      explanation: "La escalabilidad es la capacidad de un sistema para manejar una carga de trabajo creciente o su potencial para acomodar el crecimiento. Un sistema escalable puede agregar recursos (escalabilidad horizontal) o potenciar los existentes (escalabilidad vertical) para mantener el rendimiento."
    },
    {
      id: 39,
      question: "En el contexto del CRM colaborativo, ¿cuál es su función principal?",
      options: {
        a: "Automatizar las campañas de marketing masivo",
        b: "Facilitar la comunicación y colaboración entre la empresa y sus clientes a través de múltiples canales",
        c: "Analizar el historial de compras para predecir comportamientos futuros",
        d: "Gestionar la fuerza de ventas y sus comisiones"
      },
      correct: "b",
      explanation: "El CRM colaborativo gestiona y sincroniza las interacciones con los clientes a través de múltiples canales de comunicación (teléfono, email, chat, redes sociales, tiendas físicas), asegurando una experiencia consistente y compartiendo la información entre todos los departamentos que interactúan con el cliente."
    },
    {
      id: 40,
      question: "¿Cuál es el objetivo principal de implementar un sistema SCM (Supply Chain Management) en una empresa manufacturera?",
      options: {
        a: "Reemplazar al personal de almacén con tecnología automatizada",
        b: "Optimizar el flujo de materiales, información y recursos financieros desde proveedores hasta clientes finales",
        c: "Gestionar exclusivamente las relaciones con los clientes clave",
        d: "Controlar el desempeño individual de los empleados de producción"
      },
      correct: "b",
      explanation: "El SCM optimiza todo el flujo de la cadena de suministro: desde la adquisición de materias primas con proveedores, pasando por la manufactura, hasta la distribución y entrega al cliente final. Su objetivo es reducir costos, mejorar tiempos de entrega y aumentar la satisfacción del cliente."
    },
    {
      id: 41,
      question: "¿Qué es un Data Mart en el contexto de Business Intelligence?",
      options: {
        a: "Una versión reducida y especializada del Data Warehouse orientada a un área o departamento específico",
        b: "Un mercado digital para la compra y venta de datos empresariales",
        c: "Una herramienta de visualización de datos para usuarios finales",
        d: "Un sistema de respaldo y recuperación de bases de datos transaccionales"
      },
      correct: "a",
      explanation: "Un Data Mart es un subconjunto del Data Warehouse enfocado en las necesidades de análisis de un área o departamento específico (finanzas, ventas, marketing). Es más pequeño, específico y más fácil de implementar, permitiendo análisis focalizados con mejor rendimiento."
    },
    {
      id: 42,
      question: "En el modelo de computación en la nube, ¿cuál es la principal ventaja del modelo de nube pública frente a la nube privada?",
      options: {
        a: "Mayor nivel de seguridad y control sobre los datos",
        b: "Menores costos iniciales y mayor elasticidad al pagar solo por lo que se consume",
        c: "Cumplimiento garantizado con todas las regulaciones de datos del país",
        d: "Rendimiento superior para aplicaciones críticas de misión"
      },
      correct: "b",
      explanation: "La nube pública ofrece un modelo de pago por uso (pay-as-you-go) que elimina inversiones de capital en infraestructura, con alta elasticidad para escalar recursos según demanda. La nube privada, aunque más costosa, ofrece mayor control, seguridad y cumplimiento normativo."
    },
    {
      id: 43,
      question: "¿Cuál de las siguientes opciones describe el concepto de «omnicanalidad» en el contexto empresarial digital?",
      options: {
        a: "La estrategia de vender en el mayor número posible de canales independientes entre sí",
        b: "La integración fluida de todos los canales de venta e interacción para ofrecer una experiencia de cliente unificada y consistente",
        c: "El uso exclusivo de canales digitales, eliminando la presencia física",
        d: "La gestión de múltiples redes sociales de forma simultánea"
      },
      correct: "b",
      explanation: "La omnicanalidad integra todos los puntos de contacto con el cliente (tienda física, web, app móvil, redes sociales, call center) de forma coherente y sincronizada. El cliente puede iniciar una interacción en un canal y continuarla en otro sin perder contexto ni consistencia."
    },
    {
      id: 44,
      question: "¿Qué es el «churn rate» (tasa de abandono) en el contexto del CRM?",
      options: {
        a: "La tasa de crecimiento mensual de nuevos clientes adquiridos",
        b: "El porcentaje de clientes que dejan de usar los productos o servicios de la empresa en un período determinado",
        c: "La velocidad de procesamiento de transacciones del sistema CRM",
        d: "El índice de satisfacción promedio de los clientes"
      },
      correct: "b",
      explanation: "El churn rate mide el porcentaje de clientes que cancelan su suscripción o dejan de comprar en un período dado. Es un KPI crítico en CRM, especialmente en modelos de suscripción. Reducirlo es más rentable que adquirir nuevos clientes, por lo que el CRM analítico se enfoca en predecirlo y prevenirlo."
    },
    {
      id: 45,
      question: "En la metodología de implementación de ERP, ¿qué es un «go-live»?",
      options: {
        a: "La fase inicial de diagnóstico y análisis de requerimientos",
        b: "El momento en que el sistema ERP entra en producción y los usuarios comienzan a operar con él",
        c: "La demostración del sistema ante los directivos para su aprobación",
        d: "El proceso de capacitación del equipo de TI interno"
      },
      correct: "b",
      explanation: "El «go-live» es el hito más crítico de una implementación de ERP: el momento en que el sistema pasa del ambiente de pruebas al productivo y los usuarios finales comienzan a realizar sus operaciones reales en él. Requiere preparación exhaustiva en migración de datos, capacitación y soporte post-arranque."
    },
    {
      id: 46,
      question: "¿Cuál es el objetivo del «Análisis de Brechas» (Gap Analysis) durante la implementación de un ERP?",
      options: {
        a: "Evaluar el desempeño de los empleados del área de TI",
        b: "Identificar las diferencias entre los procesos actuales de la empresa y las funcionalidades estándar del ERP",
        c: "Calcular el retorno de inversión esperado del proyecto",
        d: "Determinar el número de licencias de software necesarias"
      },
      correct: "b",
      explanation: "El Gap Analysis en implementaciones de ERP compara los procesos de negocio actuales («as-is») con los procesos que soporta el sistema estándar («to-be»). Las brechas identificadas determinan si se requieren personalizaciones (customizations) o si los procesos de negocio deben adaptarse al estándar."
    },
    {
      id: 47,
      question: "¿Qué son los KPIs (Key Performance Indicators) en el contexto de los sistemas empresariales?",
      options: {
        a: "Los contratos de licenciamiento de los sistemas de información",
        b: "Métricas cuantificables que evalúan el grado de cumplimiento de los objetivos estratégicos y operativos de la organización",
        c: "Los protocolos de seguridad para el acceso a los sistemas ERP",
        d: "Las especificaciones técnicas de los servidores del centro de datos"
      },
      correct: "b",
      explanation: "Los KPIs son indicadores clave de desempeño que permiten medir objetivamente el progreso hacia los objetivos organizacionales. En sistemas empresariales, los KPIs se monitorean a través de dashboards de BI y deben ser específicos, medibles, alcanzables, relevantes y con límite de tiempo (SMART)."
    },
    {
      id: 48,
      question: "¿Qué describe mejor el concepto de «Industria 4.0» en relación con los sistemas empresariales?",
      options: {
        a: "La cuarta versión del estándar de calidad ISO para manufactura",
        b: "La integración de tecnologías digitales avanzadas (IoT, IA, Big Data, robótica) en los procesos industriales y empresariales",
        c: "El cuarto módulo del sistema ERP de una empresa manufacturera",
        d: "La estrategia de tener cuatro proveedores por cada categoría de compra"
      },
      correct: "b",
      explanation: "La Industria 4.0 representa la cuarta revolución industrial, caracterizada por la integración de sistemas ciber-físicos, IoT, Big Data, inteligencia artificial, computación en la nube y manufactura avanzada. Transforma los modelos de producción hacia fábricas inteligentes y conectadas."
    },
    {
      id: 49,
      question: "En el marco de gobierno de TI COBIT, ¿cuál de los siguientes es uno de sus principios fundamentales?",
      options: {
        a: "La TI debe operar de forma completamente independiente del negocio",
        b: "Satisfacer las necesidades de las partes interesadas (stakeholders) generando valor mediante el uso óptimo de la información y la tecnología",
        c: "Minimizar la inversión en tecnología para maximizar las ganancias",
        d: "Centralizar todas las decisiones de TI en el departamento de sistemas"
      },
      correct: "b",
      explanation: "Uno de los principios centrales de COBIT es la orientación hacia las partes interesadas y la creación de valor. COBIT 2019 establece que el objetivo del gobierno de TI es generar valor para la organización satisfaciendo las necesidades de stakeholders, equilibrando beneficios, riesgos y recursos."
    },
    {
      id: 50,
      question: "¿Cuál de las siguientes describe mejor la diferencia entre un sistema OLTP y un sistema OLAP?",
      options: {
        a: "OLTP procesa grandes volúmenes de transacciones en tiempo real, mientras OLAP está optimizado para el análisis de datos históricos multidimensionales",
        b: "OLTP es exclusivo para análisis de datos y OLAP para procesamiento de transacciones",
        c: "Ambos sistemas cumplen la misma función pero para diferentes tamaños de empresa",
        d: "OLTP se usa en la nube y OLAP únicamente en servidores locales"
      },
      correct: "a",
      explanation: "OLTP (Online Transaction Processing) gestiona transacciones operativas en tiempo real con alta concurrencia y operaciones de lectura/escritura frecuentes (ej. sistemas ERP, POS). OLAP (Online Analytical Processing) está optimizado para consultas analíticas complejas sobre grandes volúmenes de datos históricos, base de los sistemas de BI y Data Warehouse."
    }
  ]
};

module.exports = modulo;
