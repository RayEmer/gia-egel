// Banco de preguntas recopiladas de internet para EGEL Plus INFO
// Basadas en guias oficiales CENEVAL, simuladores y examenes de practica
// Cubren las 4 areas de la seccion disciplinar del EGEL Plus Informatica

const questionsInternet = {
  area1_internet: {
    name: "Area 1: Necesidades Informaticas (Internet)",
    questions: [
      {
        id: 1,
        question: "En el modelo de negocios Canvas, el bloque que describe los segmentos de mercado a los que se dirige la empresa se denomina:",
        options: {
          a: "Propuesta de valor",
          b: "Segmentos de clientes",
          c: "Canales de distribucion",
          d: "Relaciones con clientes"
        },
        correct: "b",
        explanation: "El bloque de 'Segmentos de clientes' en el modelo Canvas define los diferentes grupos de personas u organizaciones a los que la empresa pretende llegar y servir. Es el punto de partida para disenar el modelo de negocio."
      },
      {
        id: 2,
        question: "En un analisis FODA, una regulacion gubernamental que beneficia a la empresa se clasifica como:",
        options: {
          a: "Fortaleza",
          b: "Oportunidad",
          c: "Debilidad",
          d: "Amenaza"
        },
        correct: "b",
        explanation: "Las oportunidades son factores externos positivos que la organizacion puede aprovechar. Una regulacion favorable del gobierno es un factor del entorno externo que beneficia a la empresa, por lo tanto es una oportunidad."
      },
      {
        id: 3,
        question: "El diagrama de Ishikawa (causa-efecto) se utiliza principalmente para:",
        options: {
          a: "Planificar el cronograma de un proyecto",
          b: "Identificar las causas raiz de un problema",
          c: "Modelar procesos de negocio",
          d: "Disenar la arquitectura de red"
        },
        correct: "b",
        explanation: "El diagrama de Ishikawa, tambien conocido como diagrama de espina de pescado o causa-efecto, es una herramienta que permite identificar y organizar sistematicamente las posibles causas de un problema o efecto."
      },
      {
        id: 4,
        question: "En el modelo Canvas, los 'Recursos Clave' se refieren a:",
        options: {
          a: "Las fuentes de ingresos principales del negocio",
          b: "Los activos mas importantes para que el modelo de negocio funcione",
          c: "Las alianzas estrategicas con proveedores",
          d: "Los canales de comunicacion con el cliente"
        },
        correct: "b",
        explanation: "Los Recursos Clave son los activos mas importantes requeridos para hacer que un modelo de negocio funcione. Pueden ser fisicos, intelectuales, humanos o financieros."
      },
      {
        id: 5,
        question: "Una empresa tiene personal altamente capacitado en TI. En el analisis FODA esto se clasifica como:",
        options: {
          a: "Oportunidad",
          b: "Fortaleza",
          c: "Debilidad",
          d: "Amenaza"
        },
        correct: "b",
        explanation: "El personal capacitado es un recurso interno de la organizacion. Las fortalezas son factores internos positivos que le dan una ventaja competitiva, por lo que personal capacitado es una fortaleza."
      },
      {
        id: 6,
        question: "Un estudio de factibilidad tecnica evalua principalmente:",
        options: {
          a: "Si el proyecto generara ganancias suficientes",
          b: "Si se cuenta con la tecnologia y recursos tecnicos necesarios para el proyecto",
          c: "Si el proyecto cumple con las leyes vigentes",
          d: "Si los usuarios aceptaran el nuevo sistema"
        },
        correct: "b",
        explanation: "La factibilidad tecnica determina si la organizacion cuenta con el hardware, software, expertise tecnico y herramientas necesarias para desarrollar e implementar la solucion propuesta."
      },
      {
        id: 7,
        question: "En un sistema ERP (Enterprise Resource Planning), su principal ventaja es:",
        options: {
          a: "Permite el comercio electronico B2C",
          b: "Integra los procesos de negocio de la organizacion en un solo sistema",
          c: "Reemplaza completamente al personal de TI",
          d: "Elimina la necesidad de bases de datos"
        },
        correct: "b",
        explanation: "Un ERP integra los principales procesos de negocio (finanzas, recursos humanos, produccion, ventas, etc.) en una sola plataforma, permitiendo el flujo de informacion en tiempo real entre departamentos."
      },
      {
        id: 8,
        question: "El proposito de un estudio de factibilidad operativa es determinar:",
        options: {
          a: "Si la tecnologia necesaria esta disponible",
          b: "Si el sistema propuesto sera utilizado efectivamente por los usuarios",
          c: "El costo total del proyecto",
          d: "Los requerimientos legales del proyecto"
        },
        correct: "b",
        explanation: "La factibilidad operativa evalua si el sistema propuesto sera aceptado y utilizado por los usuarios finales, si resolvera los problemas identificados y si se integrara adecuadamente en las operaciones diarias de la organizacion."
      },
      {
        id: 9,
        question: "En el modelo Canvas, las 'Actividades Clave' representan:",
        options: {
          a: "Los costos principales del negocio",
          b: "Las acciones mas importantes que la empresa debe realizar para operar exitosamente",
          c: "Los segmentos de mercado objetivo",
          d: "Las fuentes de financiamiento"
        },
        correct: "b",
        explanation: "Las Actividades Clave son las acciones mas importantes que una empresa debe llevar a cabo para operar con exito, como produccion, resolucion de problemas, o gestion de plataformas."
      },
      {
        id: 10,
        question: "Un CRM (Customer Relationship Management) se utiliza principalmente para:",
        options: {
          a: "Administrar la cadena de suministro",
          b: "Gestionar las relaciones e interacciones con clientes actuales y potenciales",
          c: "Controlar los inventarios del almacen",
          d: "Programar la produccion de manufactura"
        },
        correct: "b",
        explanation: "Un CRM es un sistema que permite gestionar todas las interacciones de la empresa con sus clientes y prospectos, centralizando informacion de contacto, historial de compras, preferencias y comunicaciones para mejorar las relaciones comerciales."
      },
      {
        id: 11,
        question: "La principal diferencia entre un analisis FODA y un analisis PESTEL es que:",
        options: {
          a: "FODA solo analiza factores internos",
          b: "PESTEL se enfoca exclusivamente en factores del macroentorno externo",
          c: "FODA no considera amenazas",
          d: "PESTEL incluye fortalezas y debilidades"
        },
        correct: "b",
        explanation: "El analisis PESTEL (Politico, Economico, Social, Tecnologico, Ecologico y Legal) se centra exclusivamente en los factores del macroentorno externo, mientras que FODA analiza tanto factores internos (fortalezas y debilidades) como externos (oportunidades y amenazas)."
      },
      {
        id: 12,
        question: "En la arquitectura cliente-servidor, el componente que procesa las solicitudes y proporciona servicios se denomina:",
        options: {
          a: "Cliente ligero",
          b: "Servidor",
          c: "Middleware",
          d: "Gateway"
        },
        correct: "b",
        explanation: "En la arquitectura cliente-servidor, el servidor es el componente que recibe las solicitudes de los clientes, las procesa y devuelve los resultados. Proporciona servicios como almacenamiento de datos, procesamiento o aplicaciones."
      },
      {
        id: 13,
        question: "Un KPI (Key Performance Indicator) se define como:",
        options: {
          a: "Un tipo de diagrama para modelar procesos",
          b: "Un indicador clave que mide el rendimiento de una actividad o proceso",
          c: "Una metodologia de desarrollo de software",
          d: "Un protocolo de comunicacion de red"
        },
        correct: "b",
        explanation: "Un KPI es una metrica cuantificable que se utiliza para evaluar el exito de una organizacion, proyecto o proceso en el logro de sus objetivos estrategicos. Permite monitorear el desempenio y tomar decisiones informadas."
      },
      {
        id: 14,
        question: "La computacion en la nube que ofrece infraestructura como servicio (IaaS) proporciona:",
        options: {
          a: "Aplicaciones listas para usar via navegador web",
          b: "Recursos de computo virtualizados como servidores, almacenamiento y redes",
          c: "Unicamente plataformas de desarrollo de software",
          d: "Solo servicios de correo electronico"
        },
        correct: "b",
        explanation: "IaaS proporciona recursos de infraestructura de TI virtualizados a traves de internet, como servidores virtuales, almacenamiento, redes y sistemas operativos. El usuario gestiona la infraestructura sin invertir en hardware fisico."
      },
      {
        id: 15,
        question: "La diferencia principal entre SaaS y PaaS en computacion en la nube es:",
        options: {
          a: "SaaS es mas barato que PaaS",
          b: "SaaS ofrece aplicaciones listas para usar, mientras PaaS proporciona una plataforma para desarrollar aplicaciones",
          c: "PaaS no requiere internet",
          d: "SaaS solo funciona en dispositivos moviles"
        },
        correct: "b",
        explanation: "SaaS (Software as a Service) entrega aplicaciones completas al usuario final a traves de internet. PaaS (Platform as a Service) proporciona un entorno de desarrollo y despliegue para que los desarrolladores creen sus propias aplicaciones."
      },
      {
        id: 16,
        question: "El analisis de las cinco fuerzas de Porter se utiliza para:",
        options: {
          a: "Evaluar la satisfaccion del cliente",
          b: "Analizar el entorno competitivo de una industria",
          c: "Disenar la estructura organizacional",
          d: "Planificar la capacitacion del personal"
        },
        correct: "b",
        explanation: "El modelo de las cinco fuerzas de Porter analiza: amenaza de nuevos competidores, poder de negociacion de proveedores, poder de negociacion de clientes, amenaza de productos sustitutos y rivalidad entre competidores existentes."
      },
      {
        id: 17,
        question: "En el estudio de factibilidad economica, el indicador que mide el tiempo necesario para recuperar la inversion inicial es:",
        options: {
          a: "Valor Presente Neto (VPN)",
          b: "Periodo de recuperacion de la inversion (Payback)",
          c: "Tasa Interna de Retorno (TIR)",
          d: "Indice de rentabilidad"
        },
        correct: "b",
        explanation: "El periodo de recuperacion (Payback) calcula el tiempo necesario para que los flujos de efectivo acumulados del proyecto igualen la inversion inicial. Es un indicador simple y rapido para evaluar la viabilidad economica."
      },
      {
        id: 18,
        question: "Una topologia de red en la que todos los dispositivos estan conectados a un unico cable central se denomina:",
        options: {
          a: "Topologia estrella",
          b: "Topologia bus",
          c: "Topologia anillo",
          d: "Topologia malla"
        },
        correct: "b",
        explanation: "En la topologia bus, todos los dispositivos comparten un unico cable central (bus) para la transmision de datos. Es simple y economica pero vulnerable a fallas en el cable principal."
      },
      {
        id: 19,
        question: "El proceso de reingenieria de procesos de negocio (BPR) se caracteriza por:",
        options: {
          a: "Realizar mejoras incrementales a los procesos existentes",
          b: "Redisenar radicalmente los procesos para lograr mejoras dramaticas",
          c: "Mantener los procesos actuales sin cambios",
          d: "Automatizar unicamente los procesos manuales"
        },
        correct: "b",
        explanation: "La Reingenieria de Procesos de Negocio (BPR) implica un rediseno radical y fundamental de los procesos del negocio para lograr mejoras significativas en costo, calidad, servicio y velocidad. No es una mejora incremental sino un cambio disruptivo."
      },
      {
        id: 20,
        question: "En un diagrama de flujo de datos (DFD), un almacen de datos representa:",
        options: {
          a: "Un proceso que transforma datos",
          b: "Un repositorio donde se guardan datos para uso posterior",
          c: "Una entidad externa al sistema",
          d: "El flujo de informacion entre procesos"
        },
        correct: "b",
        explanation: "En un DFD, el almacen de datos es un componente que representa un repositorio temporal o permanente de datos dentro del sistema. Se dibuja como dos lineas paralelas o un rectangulo abierto y almacena datos que seran utilizados por uno o mas procesos."
      },
      {
        id: 21,
        question: "La propuesta de valor en el modelo Canvas responde fundamentalmente a la pregunta:",
        options: {
          a: "Cuanto cuesta producir el producto?",
          b: "Que problema del cliente resolvemos o que necesidad satisfacemos?",
          c: "Cuantos empleados necesitamos?",
          d: "Que tecnologia utilizamos?"
        },
        correct: "b",
        explanation: "La Propuesta de Valor describe el conjunto de productos y servicios que crean valor para un segmento de clientes especifico. Responde a por que los clientes eligen una empresa sobre otra, resolviendo un problema o satisfaciendo una necesidad."
      },
      {
        id: 22,
        question: "Una organizacion desea implementar un sistema de Business Intelligence (BI). El componente que almacena datos historicos integrados de multiples fuentes se denomina:",
        options: {
          a: "Base de datos transaccional",
          b: "Data Warehouse",
          c: "Servidor de aplicaciones",
          d: "Sistema OLTP"
        },
        correct: "b",
        explanation: "Un Data Warehouse es un repositorio central de datos integrados provenientes de multiples fuentes, orientado a temas, que almacena datos historicos y esta optimizado para consultas y analisis, no para transacciones operativas."
      },
      {
        id: 23,
        question: "En el contexto de redes, un firewall tiene como funcion principal:",
        options: {
          a: "Aumentar la velocidad de la red",
          b: "Filtrar el trafico de red segun reglas de seguridad predefinidas",
          c: "Asignar direcciones IP a los dispositivos",
          d: "Convertir senialesr analogicas en digitales"
        },
        correct: "b",
        explanation: "Un firewall es un sistema de seguridad que monitorea y controla el trafico de red entrante y saliente basandose en un conjunto de reglas de seguridad predeterminadas. Actua como barrera entre una red de confianza y redes no confiables."
      },
      {
        id: 24,
        question: "El comercio electronico tipo B2B (Business to Business) se refiere a:",
        options: {
          a: "Transacciones entre una empresa y consumidores finales",
          b: "Transacciones comerciales entre dos empresas",
          c: "Transacciones entre consumidores",
          d: "Transacciones entre gobierno y ciudadanos"
        },
        correct: "b",
        explanation: "B2B (Business to Business) describe las transacciones comerciales electronicas realizadas entre empresas, como la compra de materias primas, componentes o servicios de un proveedor corporativo a otro."
      },
      {
        id: 25,
        question: "La virtualizacion de servidores permite principalmente:",
        options: {
          a: "Eliminar la necesidad de sistemas operativos",
          b: "Ejecutar multiples sistemas operativos en un solo servidor fisico",
          c: "Reemplazar todos los servidores por computadoras personales",
          d: "Eliminar la necesidad de respaldos"
        },
        correct: "b",
        explanation: "La virtualizacion de servidores permite crear multiples maquinas virtuales independientes en un unico servidor fisico, cada una con su propio sistema operativo y aplicaciones, optimizando el uso de recursos de hardware."
      },
      {
        id: 26,
        question: "En las categorias del diagrama de Ishikawa, las 6M se refieren a:",
        options: {
          a: "Mercado, Marketing, Meta, Medicion, Mejora, Mantenimiento",
          b: "Mano de obra, Metodo, Maquinaria, Material, Medicion, Medio ambiente",
          c: "Meta, Mision, Mercado, Manufactura, Mejora, Medicion",
          d: "Modelo, Metodo, Maquina, Modulo, Medio, Monitor"
        },
        correct: "b",
        explanation: "Las 6M del diagrama de Ishikawa son: Mano de obra (personal), Metodo (procesos), Maquinaria (equipos), Material (insumos), Medicion (metricas) y Medio ambiente (entorno). Son las categorias clasicas para clasificar las causas de un problema."
      },
      {
        id: 27,
        question: "Un sistema SCM (Supply Chain Management) gestiona:",
        options: {
          a: "Las relaciones con los clientes",
          b: "La cadena de suministro desde proveedores hasta el cliente final",
          c: "Los recursos humanos de la empresa",
          d: "La contabilidad financiera"
        },
        correct: "b",
        explanation: "Un SCM gestiona el flujo completo de bienes, datos e informacion financiera en toda la cadena de suministro, desde la adquisicion de materias primas hasta la entrega del producto final al consumidor."
      },
      {
        id: 28,
        question: "En el modelo OSI, la capa encargada del enrutamiento de paquetes entre redes diferentes es:",
        options: {
          a: "Capa de enlace de datos",
          b: "Capa de red",
          c: "Capa de transporte",
          d: "Capa de sesion"
        },
        correct: "b",
        explanation: "La capa de red (capa 3) del modelo OSI se encarga del enrutamiento de paquetes, determinando la ruta optima para enviar datos desde el origen hasta el destino a traves de multiples redes interconectadas."
      },
      {
        id: 29,
        question: "La metodologia Balanced Scorecard (Cuadro de Mando Integral) evalua el desempenio organizacional desde:",
        options: {
          a: "Unicamente la perspectiva financiera",
          b: "Cuatro perspectivas: financiera, cliente, procesos internos, y aprendizaje y crecimiento",
          c: "Solo la perspectiva del cliente",
          d: "Dos perspectivas: interna y externa"
        },
        correct: "b",
        explanation: "El Balanced Scorecard, creado por Kaplan y Norton, mide el desempenio organizacional desde cuatro perspectivas equilibradas: financiera, del cliente, de procesos internos, y de aprendizaje y crecimiento, proporcionando una vision integral."
      },
      {
        id: 30,
        question: "La diferencia fundamental entre una red LAN y una red WAN es:",
        options: {
          a: "LAN usa cables y WAN es inalambrica",
          b: "LAN cubre un area geografica limitada mientras WAN conecta areas geograficamente distantes",
          c: "LAN es mas lenta que WAN",
          d: "WAN no puede conectar redes LAN"
        },
        correct: "b",
        explanation: "Una LAN (Local Area Network) cubre un area geografica pequena como un edificio o campus, mientras que una WAN (Wide Area Network) conecta redes que se encuentran en ubicaciones geograficamente separadas, pudiendo abarcar ciudades o paises."
      },
      {
        id: 31,
        question: "En el modelo Canvas, el bloque de 'Estructura de Costos' describe:",
        options: {
          a: "Los precios de los productos",
          b: "Todos los costos en los que se incurre para operar el modelo de negocio",
          c: "Solo los costos de produccion",
          d: "Los costos de publicidad unicamente"
        },
        correct: "b",
        explanation: "La Estructura de Costos describe los costos mas importantes en los que se incurre al operar un modelo de negocio particular, incluyendo costos fijos, variables, economias de escala y de alcance."
      },
      {
        id: 32,
        question: "Un sistema DSS (Decision Support System) se utiliza principalmente para:",
        options: {
          a: "Procesar transacciones diarias",
          b: "Apoyar la toma de decisiones semiestructuradas y no estructuradas",
          c: "Gestionar correo electronico corporativo",
          d: "Disenar paginas web"
        },
        correct: "b",
        explanation: "Un DSS es un sistema de informacion interactivo que ayuda a los tomadores de decisiones a utilizar datos y modelos analiticos para resolver problemas semiestructurados y no estructurados, proporcionando informacion util para la toma de decisiones."
      },
      {
        id: 33,
        question: "El protocolo DHCP tiene como funcion principal:",
        options: {
          a: "Traducir nombres de dominio a direcciones IP",
          b: "Asignar direcciones IP de forma automatica a los dispositivos de una red",
          c: "Encriptar la comunicacion entre dispositivos",
          d: "Transferir archivos entre computadoras"
        },
        correct: "b",
        explanation: "DHCP (Dynamic Host Configuration Protocol) asigna automaticamente direcciones IP y otros parametros de configuracion de red a los dispositivos que se conectan a la red, simplificando la administracion de direcciones."
      },
      {
        id: 34,
        question: "La principal ventaja de usar una VPN (Virtual Private Network) es:",
        options: {
          a: "Aumentar la velocidad de navegacion",
          b: "Crear un tunel seguro y cifrado para transmitir datos a traves de redes publicas",
          c: "Eliminar la necesidad de antivirus",
          d: "Reemplazar la conexion a internet"
        },
        correct: "b",
        explanation: "Una VPN crea un tunel cifrado entre el dispositivo del usuario y un servidor remoto, protegiendo los datos transmitidos a traves de redes publicas como internet, garantizando confidencialidad y privacidad."
      },
      {
        id: 35,
        question: "En el analisis FODA, la entrada de un nuevo competidor fuerte al mercado se clasifica como:",
        options: {
          a: "Debilidad",
          b: "Amenaza",
          c: "Fortaleza",
          d: "Oportunidad"
        },
        correct: "b",
        explanation: "Las amenazas son factores externos negativos que pueden afectar a la organizacion. Un nuevo competidor fuerte es un factor del entorno externo que representa un riesgo para la posicion de mercado de la empresa."
      },
      {
        id: 36,
        question: "La arquitectura de microservicios se diferencia de la arquitectura monolitica en que:",
        options: {
          a: "No utiliza bases de datos",
          b: "Divide la aplicacion en servicios pequenios e independientes que se comunican entre si",
          c: "Solo funciona en servidores locales",
          d: "Requiere un unico lenguaje de programacion"
        },
        correct: "b",
        explanation: "La arquitectura de microservicios descompone una aplicacion en servicios pequenios, independientes y desplegables por separado, cada uno ejecutando un proceso unico y comunicandose a traves de APIs, a diferencia del monolito que es una unidad unica."
      },
      {
        id: 37,
        question: "En el estudio de necesidades de informacion, la tecnica JAD (Joint Application Development) se caracteriza por:",
        options: {
          a: "Recopilar informacion solo a traves de encuestas",
          b: "Reunir a usuarios finales y desarrolladores en sesiones estructuradas de trabajo conjunto",
          c: "Analizar unicamente documentos existentes",
          d: "Observar a los usuarios sin su conocimiento"
        },
        correct: "b",
        explanation: "JAD es una tecnica de recopilacion de requerimientos que reune a usuarios clave, gerentes y profesionales de TI en sesiones de trabajo estructuradas y facilitadas para definir conjuntamente los requerimientos del sistema."
      },
      {
        id: 38,
        question: "Un Data Mart se diferencia de un Data Warehouse en que:",
        options: {
          a: "No almacena datos historicos",
          b: "Esta orientado a un area o departamento especifico de la organizacion",
          c: "Es mas grande que un Data Warehouse",
          d: "No permite consultas analiticas"
        },
        correct: "b",
        explanation: "Un Data Mart es un subconjunto de un Data Warehouse orientado a un area de negocio especifica (como ventas, finanzas o marketing), conteniendo datos relevantes para ese departamento particular."
      },
      {
        id: 39,
        question: "El protocolo DNS se utiliza para:",
        options: {
          a: "Asignar direcciones IP automaticamente",
          b: "Traducir nombres de dominio legibles en direcciones IP numericas",
          c: "Cifrar las comunicaciones web",
          d: "Administrar el ancho de banda de la red"
        },
        correct: "b",
        explanation: "DNS (Domain Name System) traduce los nombres de dominio que los humanos pueden recordar (como www.ejemplo.com) en direcciones IP numericas que las computadoras usan para identificarse en la red."
      },
      {
        id: 40,
        question: "En el contexto de IoT (Internet de las Cosas), un sensor inteligente en una fabrica que monitorea temperatura y envia datos a la nube es un ejemplo de:",
        options: {
          a: "Computacion cuantica",
          b: "Dispositivo IoT industrial",
          c: "Realidad virtual",
          d: "Blockchain"
        },
        correct: "b",
        explanation: "Un sensor inteligente que recopila datos del entorno fisico y los transmite a traves de internet para su procesamiento es un ejemplo clasico de dispositivo IoT industrial, parte de la Industria 4.0."
      },
      {
        id: 41,
        question: "La principal funcion de un switch de red es:",
        options: {
          a: "Conectar redes diferentes mediante enrutamiento",
          b: "Enviar tramas de datos al dispositivo de destino correcto dentro de una misma red",
          c: "Asignar direcciones IP a los dispositivos",
          d: "Filtrar virus y malware"
        },
        correct: "b",
        explanation: "Un switch opera en la capa 2 del modelo OSI y se encarga de reenviar las tramas de datos al puerto correcto donde se encuentra el dispositivo destino, utilizando la direccion MAC para tomar decisiones de envio."
      },
      {
        id: 42,
        question: "La cadena de valor de Porter identifica actividades de la empresa clasificadas en:",
        options: {
          a: "Actividades tecnicas y no tecnicas",
          b: "Actividades primarias y actividades de apoyo",
          c: "Actividades internas y externas",
          d: "Actividades operativas y financieras"
        },
        correct: "b",
        explanation: "La cadena de valor de Michael Porter clasifica las actividades en primarias (logistica, operaciones, marketing, ventas, servicio) y de apoyo (infraestructura, RRHH, desarrollo tecnologico, abastecimiento)."
      },
      {
        id: 43,
        question: "Un estudio de factibilidad legal evalua:",
        options: {
          a: "La rentabilidad financiera del proyecto",
          b: "Si el proyecto cumple con leyes, regulaciones y normativas aplicables",
          c: "La disponibilidad de recursos tecnicos",
          d: "La aceptacion del usuario"
        },
        correct: "b",
        explanation: "La factibilidad legal determina si el proyecto propuesto cumple con todas las leyes, regulaciones, normas, licencias y permisos necesarios para su implementacion y operacion."
      },
      {
        id: 44,
        question: "En redes, la mascara de subred se utiliza para:",
        options: {
          a: "Encriptar los datos de la red",
          b: "Dividir una direccion IP en la porcion de red y la porcion de host",
          c: "Asignar nombres de dominio",
          d: "Medir la velocidad de la red"
        },
        correct: "b",
        explanation: "La mascara de subred permite a los dispositivos de red determinar que parte de una direccion IP identifica la red y que parte identifica al host dentro de esa red, facilitando el enrutamiento de paquetes."
      },
      {
        id: 45,
        question: "El modelo de negocio freemium se caracteriza por:",
        options: {
          a: "Cobrar una suscripcion mensual fija",
          b: "Ofrecer un servicio basico gratuito y cobrar por funciones premium adicionales",
          c: "Regalar todos los productos",
          d: "Vender solo productos fisicos"
        },
        correct: "b",
        explanation: "El modelo freemium ofrece un producto o servicio basico sin costo, atrayendo una amplia base de usuarios, y genera ingresos cobrando por funcionalidades avanzadas, mayor capacidad o contenido premium."
      },
      {
        id: 46,
        question: "La tecnologia blockchain se caracteriza fundamentalmente por:",
        options: {
          a: "Almacenar datos en un servidor central",
          b: "Ser un registro distribuido, inmutable y transparente de transacciones",
          c: "Funcionar solo para criptomonedas",
          d: "Requerir una autoridad central para validar transacciones"
        },
        correct: "b",
        explanation: "Blockchain es una tecnologia de registro distribuido donde las transacciones se agrupan en bloques encadenados criptograficamente. Es descentralizada, inmutable (no se pueden alterar registros previos) y transparente."
      },
      {
        id: 47,
        question: "Al realizar un levantamiento de requerimientos, la tecnica de prototipado es util porque:",
        options: {
          a: "Reemplaza la documentacion de requerimientos",
          b: "Permite a los usuarios visualizar e interactuar con una version preliminar del sistema",
          c: "Elimina la necesidad de pruebas",
          d: "Es la forma mas rapida de desarrollar el sistema final"
        },
        correct: "b",
        explanation: "El prototipado permite crear una version preliminar del sistema que los usuarios pueden ver y probar, facilitando la validacion de requerimientos, la identificacion de problemas y la retroalimentacion temprana antes del desarrollo completo."
      },
      {
        id: 48,
        question: "En la nube, el modelo de despliegue que combina infraestructura publica y privada se denomina:",
        options: {
          a: "Nube publica",
          b: "Nube hibrida",
          c: "Nube privada",
          d: "Nube comunitaria"
        },
        correct: "b",
        explanation: "La nube hibrida combina infraestructura de nube publica y privada, permitiendo que los datos y aplicaciones se compartan entre ambas. Ofrece mayor flexibilidad y opciones de despliegue optimizado."
      },
      {
        id: 49,
        question: "El ancho de banda de una red se refiere a:",
        options: {
          a: "La distancia fisica que cubre la red",
          b: "La cantidad maxima de datos que pueden transmitirse en un periodo de tiempo determinado",
          c: "El numero de dispositivos conectados",
          d: "La seguridad de la red"
        },
        correct: "b",
        explanation: "El ancho de banda es la capacidad maxima de transmision de datos de una red, medida generalmente en bits por segundo (bps). Indica cuantos datos pueden fluir a traves de la conexion en un tiempo dado."
      },
      {
        id: 50,
        question: "En el modelo Canvas, las 'Asociaciones Clave' se refieren a:",
        options: {
          a: "Los empleados de la empresa",
          b: "La red de proveedores y socios que contribuyen al funcionamiento del modelo de negocio",
          c: "Los clientes mas importantes",
          d: "Los inversionistas de la empresa"
        },
        correct: "b",
        explanation: "Las Asociaciones Clave describen la red de proveedores y socios que hacen que el modelo de negocio funcione. Las empresas crean alianzas para optimizar, reducir riesgos o adquirir recursos."
      }
    ]
  },
  area2_internet: {
    name: "Area 2: Gestion de Proyectos (Internet)",
    questions: [
      {
        id: 1,
        question: "Segun el PMBOK, el grupo de procesos que define un nuevo proyecto o fase obteniendo autorizacion para iniciarlo es:",
        options: {
          a: "Planificacion",
          b: "Inicio",
          c: "Ejecucion",
          d: "Monitoreo y control"
        },
        correct: "b",
        explanation: "El grupo de procesos de Inicio comprende aquellos procesos realizados para definir un nuevo proyecto o una nueva fase, obteniendo la autorizacion formal para comenzar. Incluye el Acta de Constitucion del Proyecto."
      },
      {
        id: 2,
        question: "En Scrum, el artefacto que contiene la lista priorizada de todo el trabajo pendiente del producto se denomina:",
        options: {
          a: "Sprint Backlog",
          b: "Product Backlog",
          c: "Burndown Chart",
          d: "Definition of Done"
        },
        correct: "b",
        explanation: "El Product Backlog es una lista ordenada y priorizada de todo lo que se conoce que es necesario en el producto. Es la unica fuente de requisitos para cualquier cambio a realizarse en el producto y es gestionado por el Product Owner."
      },
      {
        id: 3,
        question: "El diagrama de Gantt se utiliza principalmente para:",
        options: {
          a: "Modelar procesos de negocio",
          b: "Representar graficamente el cronograma de actividades del proyecto",
          c: "Calcular los costos del proyecto",
          d: "Identificar los riesgos del proyecto"
        },
        correct: "b",
        explanation: "El diagrama de Gantt es una herramienta de planificacion que muestra graficamente las actividades del proyecto en un eje de tiempo, permitiendo visualizar la duracion, secuencia y superposicion de las tareas."
      },
      {
        id: 4,
        question: "En la gestion de proyectos, la 'triple restriccion' se compone de:",
        options: {
          a: "Personas, procesos y tecnologia",
          b: "Alcance, tiempo y costo",
          c: "Calidad, riesgo y comunicacion",
          d: "Inicio, planeacion y cierre"
        },
        correct: "b",
        explanation: "La triple restriccion (tambien llamada triangulo de hierro) establece que alcance, tiempo y costo estan interrelacionados. Un cambio en cualquiera de ellos afecta a los otros, y la calidad esta en el centro como resultado del equilibrio."
      },
      {
        id: 5,
        question: "En Scrum, la reunion diaria (Daily Scrum) tiene una duracion maxima de:",
        options: {
          a: "30 minutos",
          b: "15 minutos",
          c: "1 hora",
          d: "45 minutos"
        },
        correct: "b",
        explanation: "El Daily Scrum es una reunion de sincronizacion del equipo de desarrollo con duracion maxima de 15 minutos, donde cada miembro responde: que hice ayer, que hare hoy, y que impedimentos tengo."
      },
      {
        id: 6,
        question: "El metodo de la ruta critica (CPM) identifica:",
        options: {
          a: "Las actividades con menor costo",
          b: "La secuencia mas larga de actividades dependientes que determina la duracion minima del proyecto",
          c: "Los recursos humanos necesarios",
          d: "Los riesgos del proyecto"
        },
        correct: "b",
        explanation: "La ruta critica es la secuencia mas larga de actividades dependientes en un proyecto, que determina la duracion total minima del proyecto. Cualquier retraso en una actividad de la ruta critica retrasa todo el proyecto."
      },
      {
        id: 7,
        question: "El documento que autoriza formalmente un proyecto y le otorga al director del proyecto la autoridad para asignar recursos es:",
        options: {
          a: "Plan de gestion del proyecto",
          b: "Acta de constitucion del proyecto (Project Charter)",
          c: "Estructura de desglose del trabajo (EDT/WBS)",
          d: "Registro de interesados"
        },
        correct: "b",
        explanation: "El Acta de Constitucion del Proyecto (Project Charter) es el documento que autoriza formalmente la existencia del proyecto, confiere al director del proyecto la autoridad para aplicar recursos organizacionales y documenta los requisitos iniciales."
      },
      {
        id: 8,
        question: "En Scrum, el rol responsable de maximizar el valor del producto y gestionar el Product Backlog es:",
        options: {
          a: "Scrum Master",
          b: "Product Owner",
          c: "Equipo de desarrollo",
          d: "Stakeholder"
        },
        correct: "b",
        explanation: "El Product Owner es responsable de maximizar el valor del producto resultante del trabajo del equipo de desarrollo. Es la unica persona responsable de gestionar el Product Backlog, priorizando los elementos segun el valor de negocio."
      },
      {
        id: 9,
        question: "La estructura de desglose del trabajo (EDT/WBS) descompone:",
        options: {
          a: "Los costos del proyecto",
          b: "El alcance total del proyecto en componentes mas pequenos y manejables",
          c: "El equipo de trabajo en roles",
          d: "Los riesgos en categorias"
        },
        correct: "b",
        explanation: "La EDT/WBS es una descomposicion jerarquica del alcance total del trabajo que debe realizar el equipo del proyecto para cumplir con los objetivos y crear los entregables requeridos, descomponiendolo en paquetes de trabajo manejables."
      },
      {
        id: 10,
        question: "En la gestion de riesgos, la estrategia de 'mitigar' un riesgo consiste en:",
        options: {
          a: "Aceptar el riesgo sin tomar accion",
          b: "Reducir la probabilidad y/o el impacto del riesgo a un nivel aceptable",
          c: "Transferir el riesgo a un tercero",
          d: "Eliminar completamente la amenaza"
        },
        correct: "b",
        explanation: "Mitigar implica tomar acciones tempranas para reducir la probabilidad de ocurrencia del riesgo y/o reducir su impacto a un umbral aceptable, sin necesariamente eliminarlo por completo."
      },
      {
        id: 11,
        question: "Un Sprint en Scrum es:",
        options: {
          a: "Una reunion de planificacion",
          b: "Un periodo de tiempo fijo durante el cual se crea un incremento de producto potencialmente entregable",
          c: "Una herramienta de seguimiento",
          d: "Un documento de requerimientos"
        },
        correct: "b",
        explanation: "El Sprint es el corazon de Scrum, un periodo de tiempo (time-box) de un mes o menos durante el cual se crea un incremento de producto 'Terminado', utilizable y potencialmente desplegable."
      },
      {
        id: 12,
        question: "El analisis de valor ganado (EVM) utiliza el indicador CPI (Cost Performance Index) para medir:",
        options: {
          a: "La desviacion del cronograma",
          b: "La eficiencia del costo del trabajo realizado",
          c: "La calidad del producto",
          d: "La satisfaccion del cliente"
        },
        correct: "b",
        explanation: "El CPI (Indice de Rendimiento de Costos) mide la eficiencia del costo del trabajo realizado. Se calcula como EV/AC (Valor Ganado/Costo Real). Un CPI mayor a 1 indica que se esta gastando menos de lo planificado."
      },
      {
        id: 13,
        question: "En la metodologia Kanban, el concepto de WIP (Work In Progress) limit se refiere a:",
        options: {
          a: "El numero total de tareas del proyecto",
          b: "La cantidad maxima de tareas que pueden estar en proceso simultaneamente en cada etapa",
          c: "El presupuesto maximo del proyecto",
          d: "La duracion maxima de una tarea"
        },
        correct: "b",
        explanation: "El limite WIP en Kanban establece la cantidad maxima de elementos de trabajo que pueden estar en proceso en cada etapa del flujo. Esto evita la sobrecarga, reduce los cuellos de botella y mejora el flujo continuo de trabajo."
      },
      {
        id: 14,
        question: "El Scrum Master tiene como responsabilidad principal:",
        options: {
          a: "Definir los requerimientos del producto",
          b: "Facilitar los eventos de Scrum y eliminar impedimentos que afectan al equipo",
          c: "Asignar tareas a los miembros del equipo",
          d: "Aprobar el presupuesto del proyecto"
        },
        correct: "b",
        explanation: "El Scrum Master es un lider servil que ayuda al equipo Scrum a entender y aplicar la teoria, practicas y reglas de Scrum. Facilita los eventos, elimina impedimentos y protege al equipo de interferencias externas."
      },
      {
        id: 15,
        question: "En la gestion de proyectos, un hito (milestone) es:",
        options: {
          a: "Una actividad con duracion prolongada",
          b: "Un punto significativo o evento en el proyecto con duracion cero",
          c: "Un recurso del proyecto",
          d: "Un tipo de riesgo"
        },
        correct: "b",
        explanation: "Un hito es un punto o evento significativo dentro del proyecto que marca la finalizacion de un entregable importante o una fase. Tiene duracion cero y se usa para monitorear el avance del proyecto."
      },
      {
        id: 16,
        question: "La estimacion por analogia en gestion de proyectos se basa en:",
        options: {
          a: "Formulas matematicas complejas",
          b: "La experiencia y datos historicos de proyectos similares anteriores",
          c: "Opiniones aleatorias del equipo",
          d: "Exclusivamente en software de estimacion"
        },
        correct: "b",
        explanation: "La estimacion por analogia (o estimacion top-down) utiliza informacion historica de proyectos similares previos como base para estimar. Es menos costosa y rapida pero menos precisa que otras tecnicas."
      },
      {
        id: 17,
        question: "En Scrum, la Sprint Retrospective tiene como proposito:",
        options: {
          a: "Revisar el producto con el cliente",
          b: "Que el equipo inspeccione su forma de trabajar e identifique mejoras para el siguiente Sprint",
          c: "Planificar las tareas del siguiente Sprint",
          d: "Actualizar el Product Backlog"
        },
        correct: "b",
        explanation: "La Sprint Retrospective es la oportunidad para que el Equipo Scrum se inspeccione a si mismo y cree un plan de mejoras para el siguiente Sprint, enfocandose en personas, relaciones, procesos y herramientas."
      },
      {
        id: 18,
        question: "La tecnica PERT (Program Evaluation and Review Technique) se diferencia de CPM en que:",
        options: {
          a: "No utiliza diagramas de red",
          b: "Utiliza tres estimaciones de duracion (optimista, mas probable y pesimista) para manejar la incertidumbre",
          c: "Solo se aplica a proyectos de software",
          d: "No considera dependencias entre actividades"
        },
        correct: "b",
        explanation: "PERT maneja la incertidumbre utilizando tres estimaciones de tiempo: optimista (O), mas probable (M) y pesimista (P), calculando la duracion esperada como (O + 4M + P) / 6, a diferencia de CPM que usa estimaciones deterministas."
      },
      {
        id: 19,
        question: "En gestion de proyectos, el 'alcance del proyecto' define:",
        options: {
          a: "Solo el presupuesto disponible",
          b: "El trabajo que debe realizarse para entregar el producto con las funciones y caracteristicas especificadas",
          c: "Unicamente las fechas de entrega",
          d: "Los nombres del equipo de trabajo"
        },
        correct: "b",
        explanation: "El alcance del proyecto define y controla que se incluye y que no se incluye en el proyecto. Describe todo el trabajo requerido para completar los entregables del proyecto con las funciones y caracteristicas acordadas."
      },
      {
        id: 20,
        question: "La Sprint Review en Scrum tiene como objetivo:",
        options: {
          a: "Evaluar el desempenio individual de cada desarrollador",
          b: "Inspeccionar el incremento de producto y adaptar el Product Backlog si es necesario",
          c: "Asignar tareas para el proximo Sprint",
          d: "Resolver conflictos del equipo"
        },
        correct: "b",
        explanation: "La Sprint Review se realiza al final del Sprint para inspeccionar el incremento y adaptar el Product Backlog. Es una reunion informal donde el equipo presenta lo completado y se recibe retroalimentacion de los stakeholders."
      },
      {
        id: 21,
        question: "En el PMBOK, el area de conocimiento de Gestion de la Comunicacion se encarga de:",
        options: {
          a: "Disenar los canales de red del proyecto",
          b: "Asegurar que la informacion del proyecto se planifique, recopile, distribuya y almacene oportunamente",
          c: "Gestionar solo las reuniones presenciales",
          d: "Administrar el correo electronico del equipo"
        },
        correct: "b",
        explanation: "La Gestion de las Comunicaciones incluye los procesos necesarios para asegurar que la planificacion, recopilacion, creacion, distribucion, almacenamiento y disposicion final de la informacion del proyecto sean oportunos y adecuados."
      },
      {
        id: 22,
        question: "En la gestion de riesgos, la matriz de probabilidad e impacto sirve para:",
        options: {
          a: "Calcular el costo del proyecto",
          b: "Priorizar los riesgos combinando su probabilidad de ocurrencia con su impacto potencial",
          c: "Asignar recursos humanos",
          d: "Definir el alcance del proyecto"
        },
        correct: "b",
        explanation: "La matriz de probabilidad e impacto es una herramienta que permite clasificar y priorizar los riesgos multiplicando la probabilidad de que ocurran por el impacto que tendrian, identificando cuales requieren atencion inmediata."
      },
      {
        id: 23,
        question: "La metodologia XP (Extreme Programming) promueve la practica de:",
        options: {
          a: "Documentacion exhaustiva antes de codificar",
          b: "Programacion en parejas (pair programming) para mejorar la calidad del codigo",
          c: "Equipos de trabajo de mas de 50 personas",
          d: "Entregas unicamente al final del proyecto"
        },
        correct: "b",
        explanation: "XP promueve la programacion en parejas donde dos programadores trabajan juntos en una sola estacion: uno escribe codigo y otro revisa, alternando roles. Esto mejora la calidad del codigo y facilita la transferencia de conocimiento."
      },
      {
        id: 24,
        question: "El indicador SPI (Schedule Performance Index) en valor ganado indica:",
        options: {
          a: "El costo total del proyecto",
          b: "La eficiencia del uso del tiempo en el proyecto",
          c: "El numero de defectos encontrados",
          d: "La satisfaccion del equipo"
        },
        correct: "b",
        explanation: "El SPI (Indice de Rendimiento del Cronograma) mide la eficiencia del tiempo. Se calcula como EV/PV (Valor Ganado/Valor Planificado). Un SPI mayor a 1 indica que el proyecto esta adelantado respecto al cronograma."
      },
      {
        id: 25,
        question: "En la gestion de riesgos, 'transferir' un riesgo significa:",
        options: {
          a: "Ignorar el riesgo",
          b: "Trasladar el impacto negativo del riesgo a un tercero, como mediante un seguro",
          c: "Eliminar el riesgo completamente",
          d: "Documentar el riesgo sin actuar"
        },
        correct: "b",
        explanation: "La transferencia de riesgos implica trasladar el impacto negativo de un riesgo a un tercero. Ejemplos comunes son la contratacion de seguros, garantias contractuales o la subcontratacion de actividades riesgosas."
      },
      {
        id: 26,
        question: "En Scrum, el timebox recomendado para un Sprint es:",
        options: {
          a: "Exactamente 1 semana",
          b: "De 1 a 4 semanas, siendo 2 semanas lo mas comun",
          c: "De 2 a 6 meses",
          d: "No tiene limite de tiempo"
        },
        correct: "b",
        explanation: "El Sprint tiene una duracion fija (time-box) de un mes o menos para mantener consistencia. Aunque puede ser de 1 a 4 semanas, 2 semanas es la duracion mas comunmente adoptada por los equipos Scrum."
      },
      {
        id: 27,
        question: "El ciclo de vida predictivo (cascada) se caracteriza por:",
        options: {
          a: "Iteraciones cortas con entregas frecuentes",
          b: "Fases secuenciales donde cada fase se completa antes de iniciar la siguiente",
          c: "No tener planificacion inicial",
          d: "Cambios constantes en los requerimientos"
        },
        correct: "b",
        explanation: "El modelo de cascada (predictivo) organiza el proyecto en fases secuenciales: requerimientos, diseno, implementacion, pruebas y mantenimiento. Cada fase debe completarse antes de iniciar la siguiente, con poca tolerancia a cambios."
      },
      {
        id: 28,
        question: "La tecnica de estimacion Planning Poker en metodologias agiles se utiliza para:",
        options: {
          a: "Asignar presupuesto al proyecto",
          b: "Estimar el esfuerzo relativo de las historias de usuario mediante consenso del equipo",
          c: "Seleccionar al Product Owner",
          d: "Definir los roles del equipo"
        },
        correct: "b",
        explanation: "Planning Poker es una tecnica de estimacion agil donde los miembros del equipo usan cartas numeradas (generalmente serie Fibonacci) para estimar independientemente el esfuerzo de cada historia de usuario, luego discuten hasta alcanzar consenso."
      },
      {
        id: 29,
        question: "En un proyecto, el 'gold plating' (baniado en oro) se refiere a:",
        options: {
          a: "Completar el proyecto antes de tiempo",
          b: "Agregar funcionalidades no solicitadas al producto, excediendo el alcance definido",
          c: "Utilizar materiales de alta calidad",
          d: "Aumentar el presupuesto del proyecto"
        },
        correct: "b",
        explanation: "Gold plating es la practica de agregar caracteristicas o funcionalidades extras que no fueron solicitadas por el cliente ni estan en el alcance del proyecto. Es considerado una mala practica porque consume recursos sin agregar valor aprobado."
      },
      {
        id: 30,
        question: "En la gestion de la calidad del proyecto, el costo de la NO calidad incluye:",
        options: {
          a: "Costos de capacitacion del personal",
          b: "Costos por retrabajo, desperdicios, garantias y perdida de reputacion",
          c: "Costos de equipos nuevos",
          d: "Costos de planificacion"
        },
        correct: "b",
        explanation: "Los costos de no calidad (costos de fallas) incluyen: retrabajo, scrap, reparaciones, garantias, devoluciones, multas y perdida de reputacion. Son consecuencia de no cumplir con los estandares de calidad."
      },
      {
        id: 31,
        question: "En el PMBOK, la Gestion de los Interesados (Stakeholders) incluye:",
        options: {
          a: "Solo la comunicacion con el patrocinador",
          b: "Identificar, planificar, gestionar y monitorear la participacion de todas las personas afectadas por el proyecto",
          c: "Unicamente los clientes finales",
          d: "Solo el equipo de desarrollo"
        },
        correct: "b",
        explanation: "La Gestion de los Interesados incluye los procesos para identificar a las personas, grupos u organizaciones que pueden afectar o ser afectados por el proyecto, analizar sus expectativas y desarrollar estrategias de participacion."
      },
      {
        id: 32,
        question: "La velocidad (velocity) en Scrum mide:",
        options: {
          a: "La rapidez de cada desarrollador individual",
          b: "La cantidad de trabajo completado por el equipo en un Sprint, medida en puntos de historia",
          c: "El tiempo de respuesta del sistema",
          d: "La cantidad de errores encontrados"
        },
        correct: "b",
        explanation: "La velocidad es la cantidad total de puntos de historia (o unidades de trabajo) que un equipo Scrum completa en un Sprint. Se usa para planificar sprints futuros y estimar cuando se completara el Product Backlog."
      },
      {
        id: 33,
        question: "La diferencia principal entre un lider de proyecto y un Scrum Master es que:",
        options: {
          a: "No hay diferencia, son el mismo rol",
          b: "El Scrum Master facilita y sirve al equipo, mientras el lider de proyecto dirige y controla las actividades",
          c: "El Scrum Master tiene mas autoridad",
          d: "El lider de proyecto no planifica"
        },
        correct: "b",
        explanation: "El lider de proyecto tradicional dirige, controla y toma decisiones sobre el trabajo. El Scrum Master es un lider servil que facilita el proceso, elimina impedimentos y coaching al equipo, sin asignar tareas directamente."
      },
      {
        id: 34,
        question: "En gestion de proyectos, la 'linea base del cronograma' es:",
        options: {
          a: "El primer borrador del cronograma",
          b: "La version aprobada del cronograma que sirve como referencia para medir el desempenio",
          c: "Un cronograma tentativo",
          d: "El cronograma del proyecto anterior"
        },
        correct: "b",
        explanation: "La linea base del cronograma es la version aprobada del modelo de programacion del proyecto que se usa como punto de comparacion para medir el desempenio real del cronograma contra lo planificado."
      },
      {
        id: 35,
        question: "Las historias de usuario en metodologias agiles siguen generalmente el formato:",
        options: {
          a: "Si... entonces... de lo contrario...",
          b: "Como [rol], quiero [funcionalidad] para [beneficio]",
          c: "El sistema debe... cuando... porque...",
          d: "Dado que... cuando... entonces..."
        },
        correct: "b",
        explanation: "La estructura estandar de una historia de usuario es: 'Como [tipo de usuario], quiero [una funcionalidad] para [obtener un beneficio]'. Esto asegura que se capture quien necesita la funcionalidad, que necesita y por que."
      },
      {
        id: 36,
        question: "En la gestion de adquisiciones del proyecto, el contrato de Precio Fijo (FFP) significa que:",
        options: {
          a: "El costo final se determina al terminar el trabajo",
          b: "El precio total esta fijado desde el inicio y no cambia independientemente del costo real",
          c: "El cliente paga por horas trabajadas",
          d: "No hay contrato formal"
        },
        correct: "b",
        explanation: "En un contrato de Precio Fijo Firme (FFP), el precio se establece al inicio y permanece fijo. El vendedor asume el riesgo de sobrecostos, lo que lo incentiva a controlar los costos eficientemente."
      },
      {
        id: 37,
        question: "El concepto de 'Definicion de Terminado' (Definition of Done) en Scrum es:",
        options: {
          a: "Una lista de tareas asignadas al equipo",
          b: "Un entendimiento compartido de los criterios que un incremento debe cumplir para considerarse completo",
          c: "La fecha de fin del proyecto",
          d: "Un documento de requerimientos"
        },
        correct: "b",
        explanation: "La Definicion de Terminado es un entendimiento compartido y formal de lo que significa que el trabajo este completo. Asegura transparencia y que todos tengan el mismo criterio sobre cuando un incremento esta verdaderamente terminado."
      },
      {
        id: 38,
        question: "En la tecnica de valor ganado, si el CPI es 0.8, significa que:",
        options: {
          a: "El proyecto esta adelantado en costos",
          b: "Por cada peso gastado, solo se obtuvo 80 centavos de valor de trabajo realizado",
          c: "El proyecto esta dentro del presupuesto",
          d: "El cronograma esta atrasado"
        },
        correct: "b",
        explanation: "Un CPI de 0.8 indica que por cada peso invertido, solo se esta generando 0.80 de valor de trabajo. El proyecto esta sobrepresupuestado: se esta gastando mas de lo planificado para el trabajo realizado."
      },
      {
        id: 39,
        question: "El proposito del Sprint Planning en Scrum es:",
        options: {
          a: "Revisar el trabajo completado",
          b: "Planificar el trabajo que se realizara durante el Sprint, definiendo el objetivo y seleccionando items del Product Backlog",
          c: "Evaluar el desempenio del equipo",
          d: "Aprobar el presupuesto del proyecto"
        },
        correct: "b",
        explanation: "El Sprint Planning es el evento donde todo el equipo Scrum colabora para definir el Sprint Goal (objetivo del Sprint) y seleccionar los elementos del Product Backlog que se abordaran, creando el Sprint Backlog."
      },
      {
        id: 40,
        question: "En la gestion de riesgos, un riesgo positivo se denomina:",
        options: {
          a: "Amenaza",
          b: "Oportunidad",
          c: "Vulnerabilidad",
          d: "Impacto"
        },
        correct: "b",
        explanation: "Un riesgo positivo o 'oportunidad' es un evento incierto que, si ocurre, tiene un efecto positivo en los objetivos del proyecto. Las estrategias para oportunidades incluyen explotar, mejorar, compartir y aceptar."
      },
      {
        id: 41,
        question: "La tecnica MoSCoW en priorizacion de requerimientos clasifica los requisitos en:",
        options: {
          a: "Alto, medio, bajo, critico",
          b: "Must have, Should have, Could have, Won't have",
          c: "Urgente, importante, normal, opcional",
          d: "Funcional, no funcional, tecnico, operativo"
        },
        correct: "b",
        explanation: "MoSCoW es una tecnica de priorizacion que clasifica requisitos en: Must have (imprescindibles), Should have (importantes), Could have (deseables) y Won't have (descartados para esta iteracion)."
      },
      {
        id: 42,
        question: "En gestion de proyectos, el 'scope creep' (corrupcion del alcance) se refiere a:",
        options: {
          a: "Reducir el alcance del proyecto",
          b: "La expansion no controlada del alcance del proyecto sin ajustar tiempo, costo y recursos",
          c: "Completar el proyecto antes de tiempo",
          d: "Eliminar requerimientos innecesarios"
        },
        correct: "b",
        explanation: "El scope creep es el crecimiento no controlado del alcance del proyecto, cuando se agregan funcionalidades o requerimientos sin pasar por el proceso formal de control de cambios, sin ajustar el cronograma ni el presupuesto."
      },
      {
        id: 43,
        question: "El Burndown Chart en Scrum muestra:",
        options: {
          a: "Los costos acumulados del proyecto",
          b: "La cantidad de trabajo restante en funcion del tiempo durante un Sprint",
          c: "La asignacion de recursos por tarea",
          d: "Los defectos encontrados por dia"
        },
        correct: "b",
        explanation: "El Burndown Chart es una grafica que muestra la cantidad de trabajo restante (eje Y) contra el tiempo (eje X) durante un Sprint. Permite visualizar si el equipo va en camino de completar todo el trabajo comprometido."
      },
      {
        id: 44,
        question: "En el modelo de madurez CMMI, el nivel 2 (Gestionado) se caracteriza porque:",
        options: {
          a: "Los procesos son impredecibles y reactivos",
          b: "Los proyectos tienen procesos planificados, ejecutados, medidos y controlados",
          c: "La organizacion se enfoca en la mejora continua",
          d: "Los procesos estan estandarizados en toda la organizacion"
        },
        correct: "b",
        explanation: "En CMMI nivel 2 (Gestionado), los proyectos tienen procesos planificados y ejecutados de acuerdo con politicas, empleando personal capacitado y con recursos adecuados. Los procesos se monitorean, controlan y revisan."
      },
      {
        id: 45,
        question: "La tecnica de estimacion de tres puntos calcula la duracion esperada usando la formula:",
        options: {
          a: "(O + M + P) / 3",
          b: "(O + 4M + P) / 6",
          c: "(O + P) / 2",
          d: "(O * M * P) / 3"
        },
        correct: "b",
        explanation: "La estimacion PERT de tres puntos utiliza la formula (O + 4M + P) / 6 donde O = optimista, M = mas probable y P = pesimista. El valor mas probable recibe mas peso (4x) por ser la estimacion con mayor probabilidad de ocurrencia."
      },
      {
        id: 46,
        question: "En el manifiesto agil, se valora mas:",
        options: {
          a: "Procesos y herramientas sobre individuos",
          b: "Individuos e interacciones sobre procesos y herramientas",
          c: "Documentacion exhaustiva sobre software funcionando",
          d: "Seguir un plan sobre responder al cambio"
        },
        correct: "b",
        explanation: "El primer valor del Manifiesto Agil establece: 'Individuos e interacciones sobre procesos y herramientas'. Aunque los procesos y herramientas son importantes, se valoran mas las personas y su interaccion."
      },
      {
        id: 47,
        question: "La gestion de la configuracion del proyecto se encarga de:",
        options: {
          a: "Configurar los servidores del proyecto",
          b: "Identificar, documentar y controlar los cambios a los productos del proyecto",
          c: "Configurar las herramientas de desarrollo",
          d: "Instalar el software del equipo"
        },
        correct: "b",
        explanation: "La gestion de la configuracion controla los cambios en las caracteristicas fisicas y funcionales de los productos del proyecto, asegurando que los cambios se documenten, rastreen y aprueben formalmente."
      },
      {
        id: 48,
        question: "En Scrum, cuando el Product Owner desea agregar un nuevo requerimiento urgente durante un Sprint activo, debe:",
        options: {
          a: "Agregar la tarea directamente al Sprint actual",
          b: "Negociar con el equipo, posiblemente reemplazando un item de igual tamano del Sprint Backlog",
          c: "Cancelar el Sprint actual y comenzar uno nuevo",
          d: "Esperar a que termine el Sprint sin hacer nada"
        },
        correct: "b",
        explanation: "Si surge un requerimiento urgente durante un Sprint, el Product Owner puede negociar con el equipo para incluirlo, generalmente reemplazando un item de igual esfuerzo. El alcance del Sprint puede renegociarse, pero no debe imponerse trabajo adicional."
      },
      {
        id: 49,
        question: "La nivelacion de recursos en gestion de proyectos se utiliza para:",
        options: {
          a: "Reducir el numero de miembros del equipo",
          b: "Resolver conflictos de sobreasignacion de recursos ajustando el cronograma",
          c: "Aumentar el presupuesto del proyecto",
          d: "Definir los roles del equipo"
        },
        correct: "b",
        explanation: "La nivelacion de recursos es una tecnica que ajusta las fechas de inicio y fin de las actividades para resolver la sobreasignacion de recursos, asegurando que ningun recurso este asignado mas alla de su capacidad disponible."
      },
      {
        id: 50,
        question: "En el cierre del proyecto, la leccion aprendida tiene como proposito:",
        options: {
          a: "Evaluar el desempenio individual de cada miembro",
          b: "Documentar las experiencias positivas y negativas para beneficio de futuros proyectos",
          c: "Calcular las ganancias del proyecto",
          d: "Asignar nuevos proyectos al equipo"
        },
        correct: "b",
        explanation: "Las lecciones aprendidas documentan las experiencias obtenidas durante el proyecto: que funciono bien, que no funciono y que se haria diferente. Esta informacion se almacena como activos de los procesos organizacionales para mejorar futuros proyectos."
      }
    ]
  },
  area3_internet: {
    name: "Area 3: Implementacion de Sistemas (Internet)",
    questions: [
      {
        id: 1,
        question: "En el modelo relacional de bases de datos, una clave primaria tiene como funcion:",
        options: {
          a: "Encriptar los datos de la tabla",
          b: "Identificar de forma unica cada registro en una tabla",
          c: "Ordenar los registros alfabeticamente",
          d: "Conectar la base de datos a internet"
        },
        correct: "b",
        explanation: "La clave primaria (Primary Key) es un atributo o conjunto de atributos que identifica de manera unica cada fila (tupla) en una tabla relacional. No puede contener valores nulos ni duplicados."
      },
      {
        id: 2,
        question: "La normalizacion de bases de datos tiene como objetivo principal:",
        options: {
          a: "Aumentar la velocidad de todas las consultas",
          b: "Reducir la redundancia de datos y evitar anomalias de actualizacion, insercion y eliminacion",
          c: "Eliminar todas las tablas de la base de datos",
          d: "Convertir la base de datos a formato NoSQL"
        },
        correct: "b",
        explanation: "La normalizacion es un proceso de diseno que organiza las tablas y sus relaciones para minimizar la redundancia de datos y las dependencias, evitando anomalias que pueden ocurrir al insertar, actualizar o eliminar datos."
      },
      {
        id: 3,
        question: "En SQL, la instruccion para recuperar datos de una o mas tablas es:",
        options: {
          a: "INSERT",
          b: "SELECT",
          c: "UPDATE",
          d: "DELETE"
        },
        correct: "b",
        explanation: "SELECT es la instruccion SQL utilizada para consultar y recuperar datos de una o mas tablas. Es la sentencia mas utilizada en SQL y permite filtrar, ordenar, agrupar y combinar datos."
      },
      {
        id: 4,
        question: "El patron de diseno MVC (Modelo-Vista-Controlador) separa una aplicacion en:",
        options: {
          a: "Frontend, Backend y Base de datos",
          b: "Datos/logica de negocio, interfaz de usuario y control del flujo",
          c: "Cliente, servidor y red",
          d: "Hardware, software y firmware"
        },
        correct: "b",
        explanation: "MVC divide la aplicacion en: Modelo (datos y logica de negocio), Vista (presentacion e interfaz de usuario) y Controlador (maneja las solicitudes del usuario y coordina Modelo y Vista)."
      },
      {
        id: 5,
        question: "Una clave foranea (Foreign Key) en una base de datos relacional:",
        options: {
          a: "Identifica de forma unica cada registro",
          b: "Es un campo que hace referencia a la clave primaria de otra tabla, estableciendo una relacion",
          c: "Encripta los datos de la tabla",
          d: "Genera valores automaticos"
        },
        correct: "b",
        explanation: "Una clave foranea es un atributo o conjunto de atributos en una tabla que referencia la clave primaria de otra tabla, estableciendo una relacion entre ambas tablas y manteniendo la integridad referencial."
      },
      {
        id: 6,
        question: "En la programacion orientada a objetos, la herencia permite:",
        options: {
          a: "Ocultar los detalles de implementacion",
          b: "Que una clase hija adquiera los atributos y metodos de una clase padre",
          c: "Crear multiples instancias de una clase",
          d: "Definir metodos con el mismo nombre pero diferente comportamiento"
        },
        correct: "b",
        explanation: "La herencia es un mecanismo de la POO que permite crear nuevas clases (hijas o derivadas) basadas en clases existentes (padres o base), heredando sus atributos y metodos, promoviendo la reutilizacion de codigo."
      },
      {
        id: 7,
        question: "La tercera forma normal (3FN) en normalizacion de bases de datos requiere que:",
        options: {
          a: "Solo exista una clave primaria",
          b: "No existan dependencias funcionales transitivas de atributos no clave sobre la clave primaria",
          c: "Todos los campos sean numericos",
          d: "La tabla no tenga mas de 10 columnas"
        },
        correct: "b",
        explanation: "La 3FN requiere que la tabla este en 2FN y que ningun atributo no clave dependa transitivamente de la clave primaria. Es decir, cada atributo no clave debe depender directa y unicamente de la clave primaria."
      },
      {
        id: 8,
        question: "En el ciclo de vida del desarrollo de software, las pruebas unitarias verifican:",
        options: {
          a: "El sistema completo en produccion",
          b: "El correcto funcionamiento de componentes o modulos individuales del codigo",
          c: "La interfaz grafica del usuario",
          d: "La documentacion del proyecto"
        },
        correct: "b",
        explanation: "Las pruebas unitarias se enfocan en verificar el funcionamiento correcto de las unidades mas pequenas del software (funciones, metodos, clases) de forma aislada, asegurando que cada componente individual funcione correctamente."
      },
      {
        id: 9,
        question: "El diagrama Entidad-Relacion (E-R) se utiliza en bases de datos para:",
        options: {
          a: "Programar consultas SQL",
          b: "Representar graficamente las entidades, atributos y relaciones del modelo conceptual de datos",
          c: "Medir el rendimiento de la base de datos",
          d: "Realizar respaldos de datos"
        },
        correct: "b",
        explanation: "El diagrama E-R es una herramienta de modelado conceptual que representa graficamente las entidades (objetos), sus atributos (propiedades) y las relaciones entre ellas, siendo el paso previo al diseno logico de la base de datos."
      },
      {
        id: 10,
        question: "En programacion orientada a objetos, el polimorfismo permite:",
        options: {
          a: "Crear clases sin atributos",
          b: "Que objetos de diferentes clases respondan de manera distinta al mismo mensaje o metodo",
          c: "Eliminar la herencia",
          d: "Compilar codigo sin errores"
        },
        correct: "b",
        explanation: "El polimorfismo permite que objetos de diferentes clases puedan responder al mismo mensaje (metodo) de maneras diferentes. Por ejemplo, un metodo 'calcularArea()' puede comportarse diferente en un Circulo que en un Rectangulo."
      },
      {
        id: 11,
        question: "La clausula JOIN en SQL se utiliza para:",
        options: {
          a: "Insertar datos en multiples tablas",
          b: "Combinar filas de dos o mas tablas basandose en una condicion de relacion entre ellas",
          c: "Eliminar tablas duplicadas",
          d: "Crear indices en la base de datos"
        },
        correct: "b",
        explanation: "JOIN combina filas de dos o mas tablas basandose en una columna comun (generalmente clave primaria y foranea). Tipos comunes incluyen INNER JOIN, LEFT JOIN, RIGHT JOIN y FULL JOIN."
      },
      {
        id: 12,
        question: "En el desarrollo de software, un caso de uso describe:",
        options: {
          a: "El codigo fuente de una funcion",
          b: "Una interaccion entre un actor y el sistema para lograr un objetivo especifico",
          c: "El diagrama de clases del sistema",
          d: "La arquitectura del hardware"
        },
        correct: "b",
        explanation: "Un caso de uso es una descripcion de como un actor (usuario u otro sistema) interactua con el sistema para lograr un objetivo especifico. Documenta los pasos del flujo principal y los flujos alternativos de la interaccion."
      },
      {
        id: 13,
        question: "El encapsulamiento en POO se refiere a:",
        options: {
          a: "La capacidad de heredar metodos",
          b: "Ocultar los detalles internos de implementacion y exponer solo una interfaz publica controlada",
          c: "Crear copias de objetos",
          d: "Ejecutar multiples hilos de ejecucion"
        },
        correct: "b",
        explanation: "El encapsulamiento es el principio de POO que agrupa datos (atributos) y los metodos que operan sobre ellos dentro de una unidad (clase), y restringe el acceso directo a los componentes internos mediante modificadores de acceso."
      },
      {
        id: 14,
        question: "En SQL, la clausula GROUP BY se utiliza para:",
        options: {
          a: "Ordenar los resultados",
          b: "Agrupar filas que tienen los mismos valores en columnas especificadas para aplicar funciones de agregacion",
          c: "Filtrar registros individuales",
          d: "Crear nuevas tablas"
        },
        correct: "b",
        explanation: "GROUP BY agrupa filas con valores identicos en las columnas especificadas, permitiendo aplicar funciones de agregacion como COUNT, SUM, AVG, MAX, MIN sobre cada grupo de datos resultante."
      },
      {
        id: 15,
        question: "Las pruebas de integracion en software verifican:",
        options: {
          a: "El rendimiento bajo carga",
          b: "Que los modulos o componentes funcionen correctamente cuando se combinan entre si",
          c: "Que la interfaz sea atractiva",
          d: "Que el codigo este bien documentado"
        },
        correct: "b",
        explanation: "Las pruebas de integracion verifican que los diferentes modulos o componentes del sistema funcionen correctamente cuando se integran, probando las interfaces y la interaccion entre los componentes ya probados individualmente."
      },
      {
        id: 16,
        question: "En el modelo relacional, una relacion de muchos a muchos (M:N) se implementa mediante:",
        options: {
          a: "Una clave foranea en una de las tablas",
          b: "Una tabla intermedia (tabla pivote) que contiene las claves foraneas de ambas tablas",
          c: "Un campo de tipo array",
          d: "Un trigger automatico"
        },
        correct: "b",
        explanation: "Una relacion M:N no puede implementarse directamente en el modelo relacional. Se requiere una tabla intermedia (tabla asociativa o pivote) que contenga como claves foraneas las claves primarias de las dos tablas relacionadas."
      },
      {
        id: 17,
        question: "El principio SOLID de 'Responsabilidad Unica' (SRP) establece que:",
        options: {
          a: "Una clase debe tener multiples responsabilidades",
          b: "Una clase debe tener una sola razon para cambiar, es decir, una unica responsabilidad",
          c: "Solo se debe crear una instancia de cada clase",
          d: "Cada proyecto debe tener un solo programador responsable"
        },
        correct: "b",
        explanation: "El Principio de Responsabilidad Unica establece que una clase debe tener una sola razon para cambiar, lo que significa que debe tener solo una responsabilidad o proposito bien definido."
      },
      {
        id: 18,
        question: "Un procedimiento almacenado (stored procedure) en base de datos es:",
        options: {
          a: "Un archivo de respaldo",
          b: "Un conjunto de instrucciones SQL precompiladas que se almacenan y ejecutan en el servidor de base de datos",
          c: "Una tabla temporal",
          d: "Un tipo de indice"
        },
        correct: "b",
        explanation: "Un procedimiento almacenado es un bloque de codigo SQL precompilado que se guarda en el servidor de base de datos. Se ejecuta en el servidor, reduciendo el trafico de red y mejorando el rendimiento y la seguridad."
      },
      {
        id: 19,
        question: "En UML, el diagrama de secuencia muestra:",
        options: {
          a: "La estructura estatica de clases",
          b: "La interaccion entre objetos a lo largo del tiempo, mostrando el orden de los mensajes intercambiados",
          c: "La arquitectura fisica del sistema",
          d: "Los estados de un objeto"
        },
        correct: "b",
        explanation: "El diagrama de secuencia es un diagrama de interaccion UML que muestra como los objetos se comunican entre si a traves de mensajes en un orden temporal, representando la secuencia de eventos en un escenario especifico."
      },
      {
        id: 20,
        question: "La inyeccion SQL es una vulnerabilidad que permite a un atacante:",
        options: {
          a: "Robar hardware del servidor",
          b: "Insertar codigo SQL malicioso a traves de entradas no validadas para manipular la base de datos",
          c: "Desconectar el servidor de la red",
          d: "Instalar un sistema operativo diferente"
        },
        correct: "b",
        explanation: "La inyeccion SQL ocurre cuando un atacante inserta codigo SQL malicioso a traves de campos de entrada que no son validados adecuadamente, pudiendo leer, modificar o eliminar datos de la base de datos sin autorizacion."
      },
      {
        id: 21,
        question: "En desarrollo de software, el principio DRY (Don't Repeat Yourself) promueve:",
        options: {
          a: "No ejecutar el codigo mas de una vez",
          b: "Evitar la duplicacion de logica, manteniendo cada pieza de conocimiento en un unico lugar",
          c: "No reutilizar componentes de otros proyectos",
          d: "Escribir el codigo solo una vez sin probarlo"
        },
        correct: "b",
        explanation: "DRY establece que cada pieza de conocimiento o logica debe tener una representacion unica, inequivoca y autoritativa dentro del sistema. Evitar duplicacion reduce errores y facilita el mantenimiento."
      },
      {
        id: 22,
        question: "La segunda forma normal (2FN) requiere que:",
        options: {
          a: "Todos los atributos sean claves",
          b: "La tabla este en 1FN y todos los atributos no clave dependan completamente de toda la clave primaria",
          c: "No existan claves foraneas",
          d: "La tabla tenga maximo dos columnas"
        },
        correct: "b",
        explanation: "La 2FN requiere que la tabla este en 1FN y que cada atributo no clave dependa funcionalmente de toda la clave primaria, no solo de una parte de ella. Esto elimina las dependencias parciales."
      },
      {
        id: 23,
        question: "Un API REST utiliza los metodos HTTP para las operaciones CRUD. El metodo para crear un nuevo recurso es:",
        options: {
          a: "GET",
          b: "POST",
          c: "DELETE",
          d: "PATCH"
        },
        correct: "b",
        explanation: "En REST, POST se utiliza para crear nuevos recursos. El mapeo CRUD tipico es: Create=POST, Read=GET, Update=PUT/PATCH, Delete=DELETE."
      },
      {
        id: 24,
        question: "En pruebas de software, la prueba de caja negra se enfoca en:",
        options: {
          a: "Revisar la estructura interna del codigo",
          b: "Verificar la funcionalidad del sistema sin conocer su implementacion interna",
          c: "Medir el consumo de memoria",
          d: "Revisar la documentacion"
        },
        correct: "b",
        explanation: "Las pruebas de caja negra (funcionales) evaluan la funcionalidad del software sin examinar su codigo interno. Se basan en los requerimientos y especificaciones, probando entradas y verificando las salidas esperadas."
      },
      {
        id: 25,
        question: "En bases de datos, un indice se utiliza para:",
        options: {
          a: "Encriptar los datos",
          b: "Acelerar la busqueda y recuperacion de datos en una tabla",
          c: "Comprimir la base de datos",
          d: "Eliminar datos duplicados"
        },
        correct: "b",
        explanation: "Un indice es una estructura de datos que mejora la velocidad de las operaciones de recuperacion de datos en una tabla a costa de espacio de almacenamiento adicional y mayor tiempo en operaciones de escritura."
      },
      {
        id: 26,
        question: "El patron de diseno Singleton garantiza que:",
        options: {
          a: "Una clase tenga multiples instancias",
          b: "Una clase tenga exactamente una instancia y proporcione un punto de acceso global a ella",
          c: "Todas las clases hereden de una sola clase base",
          d: "Un metodo se ejecute solo una vez"
        },
        correct: "b",
        explanation: "Singleton es un patron de diseno creacional que restringe la instanciacion de una clase a un unico objeto, proporcionando un punto de acceso global a esa instancia. Util para recursos compartidos como conexiones a BD."
      },
      {
        id: 27,
        question: "En SQL, la clausula HAVING se diferencia de WHERE en que:",
        options: {
          a: "HAVING es mas rapida",
          b: "HAVING filtra grupos de registros despues de GROUP BY, mientras WHERE filtra registros individuales antes de agrupar",
          c: "WHERE no puede usarse con SELECT",
          d: "No hay diferencia entre ambas"
        },
        correct: "b",
        explanation: "WHERE filtra filas individuales antes de la agrupacion (GROUP BY), mientras que HAVING filtra grupos de filas despues de la agrupacion. HAVING se usa tipicamente con funciones de agregacion como COUNT, SUM, AVG."
      },
      {
        id: 28,
        question: "El modelo de desarrollo en espiral combina elementos de:",
        options: {
          a: "Solo programacion extrema",
          b: "Desarrollo iterativo con analisis de riesgos sistematico en cada iteracion",
          c: "Unicamente pruebas y documentacion",
          d: "Solo diseno de interfaces"
        },
        correct: "b",
        explanation: "El modelo en espiral de Boehm combina el desarrollo iterativo con el analisis de riesgos. Cada iteracion (vuelta de la espiral) incluye planificacion, analisis de riesgos, ingenieria y evaluacion, permitiendo refinar el producto progresivamente."
      },
      {
        id: 29,
        question: "En UML, el diagrama de clases representa:",
        options: {
          a: "El flujo de datos entre sistemas",
          b: "La estructura estatica del sistema mostrando clases, atributos, metodos y sus relaciones",
          c: "La secuencia temporal de eventos",
          d: "La arquitectura de hardware"
        },
        correct: "b",
        explanation: "El diagrama de clases es el diagrama UML mas utilizado. Muestra la estructura estatica del sistema: las clases con sus atributos y metodos, y las relaciones entre ellas (asociacion, herencia, composicion, etc.)."
      },
      {
        id: 30,
        question: "Una transaccion en base de datos debe cumplir las propiedades ACID, donde la 'A' (Atomicidad) significa:",
        options: {
          a: "Los datos se almacenan de forma atractiva",
          b: "La transaccion se ejecuta completamente o no se ejecuta en absoluto",
          c: "Los datos se actualizan automaticamente",
          d: "La transaccion es asicrona"
        },
        correct: "b",
        explanation: "La Atomicidad garantiza que una transaccion se trate como una unidad indivisible: o se ejecutan todas las operaciones exitosamente (commit) o no se ejecuta ninguna (rollback). No existen ejecuciones parciales."
      },
      {
        id: 31,
        question: "En testing de software, la prueba de regresion se realiza para:",
        options: {
          a: "Probar nuevas funcionalidades unicamente",
          b: "Verificar que los cambios recientes no hayan introducido defectos en funcionalidades previamente correctas",
          c: "Medir la velocidad del sistema",
          d: "Probar la interfaz de usuario"
        },
        correct: "b",
        explanation: "Las pruebas de regresion verifican que las modificaciones recientes al codigo (correcciones, nuevas funcionalidades) no hayan afectado negativamente las funcionalidades que ya funcionaban correctamente."
      },
      {
        id: 32,
        question: "En bases de datos NoSQL, MongoDB es un ejemplo de base de datos tipo:",
        options: {
          a: "Grafo",
          b: "Documento",
          c: "Columnar",
          d: "Clave-valor"
        },
        correct: "b",
        explanation: "MongoDB es una base de datos NoSQL orientada a documentos que almacena datos en formato BSON (similar a JSON). Cada documento puede tener una estructura diferente, ofreciendo flexibilidad en el esquema."
      },
      {
        id: 33,
        question: "El principio de Abierto/Cerrado (OCP) en SOLID establece que:",
        options: {
          a: "Las clases deben estar cerradas a toda modificacion",
          b: "Las entidades de software deben estar abiertas para extension pero cerradas para modificacion",
          c: "Solo se pueden abrir archivos de solo lectura",
          d: "Las bases de datos deben estar abiertas permanentemente"
        },
        correct: "b",
        explanation: "El Principio Abierto/Cerrado establece que las entidades de software (clases, modulos, funciones) deben estar abiertas para extension (agregar nuevo comportamiento) pero cerradas para modificacion (no alterar codigo existente)."
      },
      {
        id: 34,
        question: "En SQL, una vista (VIEW) es:",
        options: {
          a: "Una copia fisica de una tabla",
          b: "Una tabla virtual basada en el resultado de una consulta SQL almacenada",
          c: "Un tipo de indice",
          d: "Un procedimiento almacenado"
        },
        correct: "b",
        explanation: "Una vista es una tabla virtual cuyo contenido esta definido por una consulta SQL. No almacena datos fisicamente sino que ejecuta la consulta cada vez que se accede. Simplifica consultas complejas y controla el acceso a datos."
      },
      {
        id: 35,
        question: "Las pruebas de aceptacion del usuario (UAT) tienen como objetivo:",
        options: {
          a: "Verificar que el codigo no tenga errores de sintaxis",
          b: "Validar que el sistema cumple con los requerimientos del negocio y es aceptable para el usuario final",
          c: "Medir el tiempo de respuesta del sistema",
          d: "Probar la seguridad del sistema"
        },
        correct: "b",
        explanation: "Las pruebas UAT son realizadas por los usuarios finales o el cliente para validar que el sistema cumple con sus requerimientos de negocio y expectativas antes de la puesta en produccion. Son la ultima fase de pruebas antes del despliegue."
      },
      {
        id: 36,
        question: "En desarrollo web, el protocolo HTTPS se diferencia de HTTP en que:",
        options: {
          a: "HTTPS es mas lento",
          b: "HTTPS cifra la comunicacion usando SSL/TLS para proteger los datos transmitidos",
          c: "HTTP no funciona en navegadores",
          d: "HTTPS no soporta formularios"
        },
        correct: "b",
        explanation: "HTTPS (HTTP Secure) utiliza SSL/TLS para cifrar la comunicacion entre el navegador y el servidor web, protegiendo los datos transmitidos contra interceptacion y manipulacion. Es esencial para datos sensibles."
      },
      {
        id: 37,
        question: "Un trigger (disparador) en base de datos se ejecuta:",
        options: {
          a: "Solo cuando el administrador lo invoca manualmente",
          b: "Automaticamente en respuesta a eventos especificos como INSERT, UPDATE o DELETE en una tabla",
          c: "Cada vez que se abre la base de datos",
          d: "Solo durante los respaldos"
        },
        correct: "b",
        explanation: "Un trigger es un procedimiento que se ejecuta automaticamente cuando ocurre un evento especifico (INSERT, UPDATE, DELETE) en una tabla. Puede ejecutarse antes (BEFORE) o despues (AFTER) del evento."
      },
      {
        id: 38,
        question: "En el diseno de software, el acoplamiento entre modulos debe ser:",
        options: {
          a: "Lo mas alto posible",
          b: "Lo mas bajo posible para facilitar el mantenimiento y la reutilizacion",
          c: "Igual para todos los modulos",
          d: "Irrelevante para el diseno"
        },
        correct: "b",
        explanation: "El bajo acoplamiento (loose coupling) es deseable porque los modulos con pocas dependencias entre si son mas faciles de mantener, probar, reutilizar y modificar sin afectar otros modulos del sistema."
      },
      {
        id: 39,
        question: "En control de versiones con Git, un 'branch' (rama) permite:",
        options: {
          a: "Eliminar el repositorio",
          b: "Crear una linea de desarrollo independiente sin afectar la rama principal",
          c: "Comprimir el codigo fuente",
          d: "Ejecutar el programa"
        },
        correct: "b",
        explanation: "Una rama en Git crea una linea de desarrollo independiente donde se pueden hacer cambios sin afectar la rama principal (main/master). Permite trabajar en funcionalidades o correcciones en paralelo y luego integrar los cambios."
      },
      {
        id: 40,
        question: "La primera forma normal (1FN) requiere que:",
        options: {
          a: "No existan claves foraneas",
          b: "Cada celda de la tabla contenga un unico valor atomico y no haya grupos repetitivos",
          c: "La tabla tenga maximo una columna",
          d: "Todos los valores sean numericos"
        },
        correct: "b",
        explanation: "La 1FN establece que cada columna debe contener valores atomicos (indivisibles), no debe haber grupos de columnas repetitivas y cada fila debe ser unica (identificable por una clave primaria)."
      },
      {
        id: 41,
        question: "En metodologias de desarrollo, el Desarrollo Basado en Pruebas (TDD) sigue el ciclo:",
        options: {
          a: "Codificar, probar, documentar",
          b: "Escribir la prueba, ejecutar y verificar que falle, escribir el codigo minimo para pasar la prueba, refactorizar",
          c: "Disenar, implementar, desplegar",
          d: "Analizar, disenar, probar"
        },
        correct: "b",
        explanation: "TDD sigue el ciclo Red-Green-Refactor: 1) Escribir una prueba que falle (Red), 2) Escribir el codigo minimo necesario para que pase (Green), 3) Refactorizar el codigo manteniendo las pruebas en verde."
      },
      {
        id: 42,
        question: "En bases de datos, la propiedad de Aislamiento (Isolation) en ACID garantiza que:",
        options: {
          a: "Los datos se guardan en multiples copias",
          b: "Las transacciones concurrentes se ejecutan como si fueran secuenciales, sin interferir entre si",
          c: "La base de datos se aislacon de internet",
          d: "Solo un usuario puede acceder a la base de datos"
        },
        correct: "b",
        explanation: "El Aislamiento garantiza que las transacciones concurrentes no interfieran entre si. Cada transaccion se ejecuta como si fuera la unica en el sistema, previniendo problemas como lecturas sucias o escrituras fantasma."
      },
      {
        id: 43,
        question: "En programacion, una interfaz (interface) define:",
        options: {
          a: "La implementacion completa de metodos",
          b: "Un contrato que especifica que metodos debe implementar una clase, sin definir como",
          c: "La interfaz grafica del usuario",
          d: "La conexion a base de datos"
        },
        correct: "b",
        explanation: "Una interfaz define un contrato especificando los metodos que las clases deben implementar, sin proporcionar la implementacion. Permite la abstraccion y facilita el polimorfismo y el desacoplamiento."
      },
      {
        id: 44,
        question: "En SQL, la instruccion para eliminar una tabla completa de la base de datos es:",
        options: {
          a: "DELETE TABLE",
          b: "DROP TABLE",
          c: "REMOVE TABLE",
          d: "ERASE TABLE"
        },
        correct: "b",
        explanation: "DROP TABLE elimina completamente una tabla y todos sus datos de la base de datos. A diferencia de DELETE que solo borra registros, DROP TABLE elimina la estructura completa de la tabla."
      },
      {
        id: 45,
        question: "Las pruebas de estres (stress testing) en software evaluan:",
        options: {
          a: "La facilidad de uso de la interfaz",
          b: "El comportamiento del sistema bajo condiciones extremas que exceden su capacidad normal",
          c: "La correctitud de los calculos",
          d: "La documentacion del codigo"
        },
        correct: "b",
        explanation: "Las pruebas de estres someten al sistema a cargas que exceden su capacidad normal de operacion para determinar como se comporta bajo condiciones extremas, identificando el punto de ruptura y como se recupera."
      },
      {
        id: 46,
        question: "En la arquitectura de tres capas, las capas tipicas son:",
        options: {
          a: "CPU, memoria y disco",
          b: "Presentacion, logica de negocio y acceso a datos",
          c: "Red, servidor y cliente",
          d: "Entrada, proceso y salida"
        },
        correct: "b",
        explanation: "La arquitectura de tres capas separa la aplicacion en: Capa de Presentacion (interfaz de usuario), Capa de Logica de Negocio (procesamiento y reglas) y Capa de Acceso a Datos (comunicacion con la base de datos)."
      },
      {
        id: 47,
        question: "En Git, el comando 'merge' se utiliza para:",
        options: {
          a: "Eliminar una rama",
          b: "Integrar los cambios de una rama en otra",
          c: "Crear un repositorio nuevo",
          d: "Revertir todos los cambios"
        },
        correct: "b",
        explanation: "Git merge integra los cambios realizados en una rama de origen dentro de la rama actual, combinando las lineas de desarrollo. Si hay conflictos, deben resolverse manualmente antes de completar el merge."
      },
      {
        id: 48,
        question: "La metodologia DevOps busca principalmente:",
        options: {
          a: "Eliminar al equipo de operaciones",
          b: "Integrar y automatizar los procesos entre los equipos de desarrollo y operaciones para entregas continuas",
          c: "Reemplazar a los programadores con herramientas automaticas",
          d: "Documentar exhaustivamente cada paso del desarrollo"
        },
        correct: "b",
        explanation: "DevOps es una cultura y conjunto de practicas que integra desarrollo (Dev) y operaciones (Ops), promoviendo la automatizacion, integracion continua, entrega continua y colaboracion para acelerar el ciclo de vida del software."
      },
      {
        id: 49,
        question: "En bases de datos, la integridad referencial asegura que:",
        options: {
          a: "Todos los campos tengan valores",
          b: "Las claves foraneas referencien siempre valores existentes en la tabla referenciada",
          c: "Los datos esten cifrados",
          d: "Las tablas tengan el mismo numero de columnas"
        },
        correct: "b",
        explanation: "La integridad referencial garantiza que toda clave foranea en una tabla referencia un valor existente de la clave primaria en la tabla relacionada. No se pueden tener referencias a registros inexistentes."
      },
      {
        id: 50,
        question: "En programacion, el patron de diseno Observer se utiliza cuando:",
        options: {
          a: "Se necesita crear un unico objeto",
          b: "Un objeto necesita notificar automaticamente a otros objetos cuando cambia su estado",
          c: "Se requiere ordenar una lista",
          d: "Se necesita conectar a una base de datos"
        },
        correct: "b",
        explanation: "Observer define una dependencia uno-a-muchos entre objetos: cuando un objeto (sujeto) cambia de estado, todos sus dependientes (observadores) son notificados y actualizados automaticamente. Comun en interfaces graficas y eventos."
      }
    ]
  },
  area4_internet: {
    name: "Area 4: Funcion Informatica (Internet)",
    questions: [
      {
        id: 1,
        question: "El marco de referencia COBIT se utiliza principalmente para:",
        options: {
          a: "Programar aplicaciones web",
          b: "Gobernar y gestionar las tecnologias de informacion de la organizacion",
          c: "Disenar bases de datos",
          d: "Desarrollar software agil"
        },
        correct: "b",
        explanation: "COBIT (Control Objectives for Information and Related Technologies) es un marco de referencia para el gobierno y la gestion de TI empresarial, que ayuda a las organizaciones a alinear TI con los objetivos del negocio."
      },
      {
        id: 2,
        question: "ITIL (Information Technology Infrastructure Library) se enfoca en:",
        options: {
          a: "Desarrollo de software",
          b: "La gestion de servicios de TI basada en mejores practicas",
          c: "El diseno de hardware",
          d: "La programacion de redes"
        },
        correct: "b",
        explanation: "ITIL es un conjunto de mejores practicas para la gestion de servicios de TI (ITSM), proporcionando un marco para planificar, entregar y dar soporte a los servicios de TI de forma eficiente y alineada con las necesidades del negocio."
      },
      {
        id: 3,
        question: "Una auditoria informatica tiene como proposito principal:",
        options: {
          a: "Desarrollar nuevo software",
          b: "Evaluar y verificar que los sistemas de informacion y controles de TI sean adecuados, eficientes y cumplan con las politicas",
          c: "Instalar nuevos servidores",
          d: "Capacitar al personal en nuevas tecnologias"
        },
        correct: "b",
        explanation: "La auditoria informatica evalua los sistemas de informacion, infraestructura, politicas y operaciones de TI para verificar su adecuacion, eficiencia, confiabilidad, seguridad y cumplimiento normativo."
      },
      {
        id: 4,
        question: "En seguridad de la informacion, la triada CIA se compone de:",
        options: {
          a: "Computacion, Internet, Automatizacion",
          b: "Confidencialidad, Integridad y Disponibilidad",
          c: "Control, Investigacion, Auditoria",
          d: "Cifrado, Identidad, Autenticacion"
        },
        correct: "b",
        explanation: "La triada CIA es el modelo fundamental de seguridad de la informacion: Confidencialidad (solo acceden usuarios autorizados), Integridad (datos no alterados sin autorizacion) y Disponibilidad (informacion accesible cuando se necesite)."
      },
      {
        id: 5,
        question: "En ITIL, la Gestion de Incidentes tiene como objetivo:",
        options: {
          a: "Prevenir todos los incidentes futuros",
          b: "Restaurar la operacion normal del servicio lo mas rapido posible minimizando el impacto",
          c: "Investigar las causas raiz de los problemas",
          d: "Implementar cambios en la infraestructura"
        },
        correct: "b",
        explanation: "La Gestion de Incidentes en ITIL busca restaurar el servicio a su operacion normal tan pronto como sea posible, minimizando el impacto adverso en las operaciones del negocio."
      },
      {
        id: 6,
        question: "El plan de continuidad del negocio (BCP) incluye:",
        options: {
          a: "Solo la estrategia de marketing",
          b: "Procedimientos y estrategias para mantener las funciones criticas del negocio durante y despues de un desastre",
          c: "Unicamente el plan de capacitacion",
          d: "Solo el presupuesto anual"
        },
        correct: "b",
        explanation: "El BCP documenta los procedimientos e informacion necesarios para mantener la continuidad de las funciones criticas del negocio durante y despues de un evento disruptivo, incluyendo planes de recuperacion, roles y procedimientos."
      },
      {
        id: 7,
        question: "La norma ISO 27001 se relaciona con:",
        options: {
          a: "Gestion de calidad de productos",
          b: "Sistema de Gestion de Seguridad de la Informacion (SGSI)",
          c: "Gestion de proyectos de software",
          d: "Estandares de redes de comunicacion"
        },
        correct: "b",
        explanation: "ISO/IEC 27001 es un estandar internacional que especifica los requisitos para establecer, implementar, mantener y mejorar continuamente un Sistema de Gestion de Seguridad de la Informacion (SGSI)."
      },
      {
        id: 8,
        question: "En ITIL, la diferencia entre un incidente y un problema es:",
        options: {
          a: "No hay diferencia, son sinonimos",
          b: "Un incidente es una interrupcion no planificada; un problema es la causa raiz de uno o mas incidentes",
          c: "Un problema es menos grave que un incidente",
          d: "Un incidente solo ocurre una vez"
        },
        correct: "b",
        explanation: "Un incidente es una interrupcion no planificada o reduccion en la calidad de un servicio de TI. Un problema es la causa subyacente de uno o mas incidentes. La Gestion de Problemas busca identificar y eliminar la causa raiz."
      },
      {
        id: 9,
        question: "El gobierno de TI (IT Governance) se encarga de:",
        options: {
          a: "Solo la administracion de servidores",
          b: "Asegurar que TI soporte y extienda los objetivos y estrategias de la organizacion",
          c: "Programar las aplicaciones de la empresa",
          d: "Disenar la red local"
        },
        correct: "b",
        explanation: "El gobierno de TI es el marco de liderazgo, estructuras y procesos que aseguran que la funcion de TI soporta y extiende las estrategias y objetivos de la organizacion, optimizando la inversion y gestionando los riesgos de TI."
      },
      {
        id: 10,
        question: "Un ataque de phishing consiste en:",
        options: {
          a: "Inundar un servidor con solicitudes",
          b: "Engaiar a los usuarios para que revelen informacion sensible haciendose pasar por una entidad confiable",
          c: "Interceptar comunicaciones de red",
          d: "Instalar software no autorizado"
        },
        correct: "b",
        explanation: "El phishing es una tecnica de ingenieria social donde el atacante se hace pasar por una entidad legitima (banco, servicio, etc.) para engainar a las victimas y obtener informacion confidencial como contrasenias, datos bancarios o datos personales."
      },
      {
        id: 11,
        question: "El RPO (Recovery Point Objective) en un plan de recuperacion ante desastres define:",
        options: {
          a: "El tiempo maximo para recuperar los servicios",
          b: "La cantidad maxima de datos que se pueden perder, medido en tiempo",
          c: "El costo de la recuperacion",
          d: "El numero de personal necesario"
        },
        correct: "b",
        explanation: "El RPO define el punto maximo en el tiempo al cual se pueden recuperar los datos, es decir, la cantidad maxima de datos que la organizacion puede permitirse perder. Determina la frecuencia de los respaldos."
      },
      {
        id: 12,
        question: "En seguridad, la autenticacion multifactor (MFA) combina al menos dos de las siguientes categorias:",
        options: {
          a: "Dos contrasenias diferentes",
          b: "Algo que sabes, algo que tienes, algo que eres",
          c: "Nombre de usuario y correo electronico",
          d: "IP y direccion MAC"
        },
        correct: "b",
        explanation: "La MFA requiere al menos dos factores de categorias diferentes: algo que sabes (contraseina), algo que tienes (token, telefono) y algo que eres (biometria como huella digital). Dos elementos de la misma categoria no constituyen MFA."
      },
      {
        id: 13,
        question: "El RTO (Recovery Time Objective) define:",
        options: {
          a: "La cantidad de datos que se pueden perder",
          b: "El tiempo maximo aceptable para restaurar un sistema o servicio despues de una interrupcion",
          c: "El presupuesto para recuperacion",
          d: "El tipo de respaldo a utilizar"
        },
        correct: "b",
        explanation: "El RTO es el tiempo maximo tolerable que un sistema, aplicacion o proceso puede estar fuera de servicio despues de un desastre. Define que tan rapido se debe recuperar el servicio."
      },
      {
        id: 14,
        question: "Un SLA (Service Level Agreement) es:",
        options: {
          a: "Un lenguaje de programacion",
          b: "Un acuerdo formal entre el proveedor de servicios y el cliente que define los niveles de servicio esperados",
          c: "Un tipo de base de datos",
          d: "Un protocolo de red"
        },
        correct: "b",
        explanation: "Un SLA es un acuerdo formal que define los parametros de servicio acordados entre el proveedor y el cliente, incluyendo metricas de rendimiento, disponibilidad, tiempos de respuesta, responsabilidades y penalizaciones."
      },
      {
        id: 15,
        question: "En COBIT, los procesos de gobierno se diferencian de los procesos de gestion en que:",
        options: {
          a: "No hay diferencia",
          b: "El gobierno establece direccion y monitorea; la gestion planifica, construye, ejecuta y monitorea las actividades",
          c: "La gestion es mas importante que el gobierno",
          d: "El gobierno solo se aplica a grandes empresas"
        },
        correct: "b",
        explanation: "En COBIT, el gobierno se encarga de evaluar, dirigir y monitorear (EDM), mientras que la gestion se encarga de planificar, construir, ejecutar y monitorear (PBRM) las actividades alineadas con la direccion establecida por el gobierno."
      },
      {
        id: 16,
        question: "Un ataque DDoS (Distributed Denial of Service) tiene como objetivo:",
        options: {
          a: "Robar informacion confidencial",
          b: "Hacer que un servicio o sistema sea inaccesible inundandolo con trafico desde multiples fuentes",
          c: "Modificar los datos de la base de datos",
          d: "Instalar un keylogger"
        },
        correct: "b",
        explanation: "Un ataque DDoS busca hacer inaccesible un servicio sobrecargandolo con un volumen masivo de solicitudes provenientes de multiples sistemas comprometidos (botnet), agotando los recursos del servidor objetivo."
      },
      {
        id: 17,
        question: "La Gestion de Cambios en ITIL tiene como objetivo:",
        options: {
          a: "Evitar cualquier cambio en la infraestructura",
          b: "Controlar el ciclo de vida de todos los cambios, minimizando la interrupcion de servicios de TI",
          c: "Solo documentar los cambios realizados",
          d: "Cambiar el personal de TI"
        },
        correct: "b",
        explanation: "La Gestion de Cambios controla el ciclo de vida de todos los cambios en el entorno de TI. Su objetivo es permitir que los cambios beneficiosos se realicen con minima interrupcion a los servicios de TI."
      },
      {
        id: 18,
        question: "El cifrado simetrico se caracteriza por:",
        options: {
          a: "Usar dos claves diferentes: una publica y una privada",
          b: "Usar la misma clave para cifrar y descifrar los datos",
          c: "No requerir clave alguna",
          d: "Ser imposible de descifrar"
        },
        correct: "b",
        explanation: "El cifrado simetrico utiliza una unica clave secreta compartida tanto para cifrar como para descifrar la informacion. Es rapido pero requiere un canal seguro para distribuir la clave. Ejemplos: AES, DES."
      },
      {
        id: 19,
        question: "En la gestion de riesgos de seguridad, un analisis de vulnerabilidades tiene como proposito:",
        options: {
          a: "Atacar los sistemas de la organizacion",
          b: "Identificar debilidades en los sistemas que podrian ser explotadas por amenazas",
          c: "Instalar parches de seguridad",
          d: "Capacitar al personal"
        },
        correct: "b",
        explanation: "Un analisis de vulnerabilidades es un proceso sistematico para identificar, cuantificar y priorizar las debilidades de seguridad en sistemas, redes y aplicaciones que podrian ser explotadas por atacantes."
      },
      {
        id: 20,
        question: "La norma ISO 9001 se relaciona con:",
        options: {
          a: "Seguridad de la informacion",
          b: "Sistema de gestion de calidad",
          c: "Gestion ambiental",
          d: "Seguridad ocupacional"
        },
        correct: "b",
        explanation: "ISO 9001 es un estandar internacional que establece los requisitos para un Sistema de Gestion de Calidad (SGC). Permite a las organizaciones demostrar su capacidad para proporcionar productos y servicios que satisfagan los requisitos del cliente."
      },
      {
        id: 21,
        question: "Un IDS (Intrusion Detection System) tiene como funcion:",
        options: {
          a: "Bloquear todo el trafico de red",
          b: "Monitorear el trafico de red o actividad del sistema para detectar actividades maliciosas o violaciones de politicas",
          c: "Reemplazar al firewall",
          d: "Cifrar las comunicaciones"
        },
        correct: "b",
        explanation: "Un IDS monitorea la red o los sistemas en busca de actividades maliciosas, violaciones de politicas o anomalias. Detecta y alerta sobre posibles intrusiones pero no las bloquea (a diferencia de un IPS que si puede bloquear)."
      },
      {
        id: 22,
        question: "En ITIL, el Catalogo de Servicios es:",
        options: {
          a: "Una lista de proveedores de TI",
          b: "Un repositorio centralizado de informacion sobre los servicios de TI activos disponibles para los usuarios",
          c: "El inventario de hardware",
          d: "La lista de personal de soporte"
        },
        correct: "b",
        explanation: "El Catalogo de Servicios es una base de datos o documento que contiene informacion sobre todos los servicios de TI activos, incluyendo sus detalles, estado, interfaces y relaciones. Es el unico recurso de informacion de servicios para los clientes."
      },
      {
        id: 23,
        question: "La ingenieria social en ciberseguridad se refiere a:",
        options: {
          a: "El desarrollo de redes sociales",
          b: "Tecnicas de manipulacion psicologica para engainar a las personas y obtener informacion o acceso no autorizado",
          c: "El diseno de interfaces de usuario",
          d: "La gestion de equipos de trabajo"
        },
        correct: "b",
        explanation: "La ingenieria social explota la psicologia humana en lugar de vulnerabilidades tecnicas. Incluye tecnicas como phishing, pretexting, baiting y tailgating para manipular a personas y obtener acceso a sistemas o informacion."
      },
      {
        id: 24,
        question: "Un respaldo incremental almacena:",
        options: {
          a: "Todos los datos del sistema completo",
          b: "Solo los datos que han cambiado desde el ultimo respaldo (sea completo o incremental)",
          c: "Solo los archivos del sistema operativo",
          d: "Los datos que no han cambiado"
        },
        correct: "b",
        explanation: "El respaldo incremental copia unicamente los datos que han sido modificados o creados desde el ultimo respaldo de cualquier tipo. Es rapido y requiere poco espacio, pero la restauracion requiere el respaldo completo mas todos los incrementales."
      },
      {
        id: 25,
        question: "En seguridad, el principio de minimo privilegio establece que:",
        options: {
          a: "Todos los usuarios deben tener acceso de administrador",
          b: "Los usuarios deben tener solo los permisos minimos necesarios para realizar su trabajo",
          c: "No se deben otorgar privilegios a ningun usuario",
          d: "Solo el CEO debe tener acceso a los sistemas"
        },
        correct: "b",
        explanation: "El principio de minimo privilegio dicta que cada usuario, proceso o sistema debe tener solo los permisos estrictamente necesarios para realizar sus funciones. Reduce la superficie de ataque y limita el dano potencial."
      },
      {
        id: 26,
        question: "El TCO (Total Cost of Ownership) en TI incluye:",
        options: {
          a: "Solo el costo de compra del hardware",
          b: "Todos los costos directos e indirectos asociados al ciclo de vida completo de un activo de TI",
          c: "Solo los salarios del personal de TI",
          d: "Unicamente el costo de las licencias de software"
        },
        correct: "b",
        explanation: "El TCO incluye todos los costos asociados a un activo durante su ciclo de vida: adquisicion, instalacion, operacion, mantenimiento, capacitacion, soporte, actualizaciones y disposicion final."
      },
      {
        id: 27,
        question: "La Gestion de Niveles de Servicio en ITIL se encarga de:",
        options: {
          a: "Instalar software en los equipos",
          b: "Negociar, acordar, documentar y monitorear los niveles de servicio con los clientes",
          c: "Desarrollar aplicaciones",
          d: "Administrar las bases de datos"
        },
        correct: "b",
        explanation: "La Gestion de Niveles de Servicio negocia y acuerda los SLAs con los clientes, monitorea que se cumplan los niveles de servicio acordados y toma acciones cuando no se alcanzan los objetivos establecidos."
      },
      {
        id: 28,
        question: "El cifrado asimetrico utiliza:",
        options: {
          a: "Una sola clave compartida",
          b: "Un par de claves: una publica para cifrar y una privada para descifrar",
          c: "Ningun tipo de clave",
          d: "Tres claves diferentes"
        },
        correct: "b",
        explanation: "El cifrado asimetrico usa un par de claves matematicamente relacionadas: la clave publica (que se comparte) para cifrar y la clave privada (que se mantiene secreta) para descifrar. Ejemplos: RSA, ECC."
      },
      {
        id: 29,
        question: "En la auditoria de TI, los controles preventivos tienen como funcion:",
        options: {
          a: "Detectar incidentes despues de que ocurren",
          b: "Evitar que los errores, omisiones o incidentes de seguridad ocurran en primer lugar",
          c: "Corregir los problemas encontrados",
          d: "Documentar los incidentes pasados"
        },
        correct: "b",
        explanation: "Los controles preventivos se implementan para prevenir que ocurran errores o incidentes de seguridad. Ejemplos: politicas de acceso, segregacion de funciones, capacitacion, firewalls. Actuan antes de que el evento no deseado suceda."
      },
      {
        id: 30,
        question: "Un certificado digital sirve para:",
        options: {
          a: "Aumentar la velocidad de internet",
          b: "Verificar la identidad de una entidad y establecer comunicaciones seguras",
          c: "Reemplazar las contrasenias",
          d: "Almacenar archivos en la nube"
        },
        correct: "b",
        explanation: "Un certificado digital es un documento electronico emitido por una Autoridad Certificadora (CA) que vincula una clave publica con la identidad de una entidad, permitiendo verificar su autenticidad y establecer conexiones cifradas."
      },
      {
        id: 31,
        question: "La matriz RACI en gestion de TI define para cada actividad:",
        options: {
          a: "Los costos y plazos",
          b: "Quien es Responsable, Aprobador, Consultado e Informado",
          c: "Los riesgos y oportunidades",
          d: "Las herramientas tecnologicas a usar"
        },
        correct: "b",
        explanation: "La matriz RACI asigna roles para cada actividad: Responsible (quien ejecuta), Accountable (quien aprueba/es duenio), Consulted (quien se consulta) e Informed (quien se informa). Clarifica responsabilidades y evita confusion."
      },
      {
        id: 32,
        question: "En seguridad informatica, un ataque de fuerza bruta consiste en:",
        options: {
          a: "Destruir fisicamente el hardware",
          b: "Probar sistematicamente todas las combinaciones posibles de contrasenias hasta encontrar la correcta",
          c: "Enviar correos falsos",
          d: "Interceptar comunicaciones de red"
        },
        correct: "b",
        explanation: "Un ataque de fuerza bruta intenta descifrar una contraseina probando sistematicamente todas las combinaciones posibles hasta encontrar la correcta. Es efectivo contra contrasenias debiles pero consume mucho tiempo contra contrasenias largas y complejas."
      },
      {
        id: 33,
        question: "La Gestion de la Capacidad en ITIL se encarga de:",
        options: {
          a: "Capacitar al personal de TI",
          b: "Asegurar que la capacidad de los servicios e infraestructura de TI cubra los requerimientos actuales y futuros",
          c: "Medir la satisfaccion del cliente",
          d: "Gestionar los contratos con proveedores"
        },
        correct: "b",
        explanation: "La Gestion de la Capacidad asegura que la capacidad de los servicios e infraestructura de TI sea suficiente para cumplir con los niveles de servicio acordados de forma oportuna y rentable, tanto ahora como en el futuro."
      },
      {
        id: 34,
        question: "Un respaldo diferencial almacena:",
        options: {
          a: "Todos los datos del sistema",
          b: "Solo los datos que han cambiado desde el ultimo respaldo completo",
          c: "Solo los archivos de configuracion",
          d: "Los datos que no han sido modificados"
        },
        correct: "b",
        explanation: "El respaldo diferencial copia todos los datos modificados desde el ultimo respaldo completo (no desde el ultimo diferencial). Es mas rapido de restaurar que el incremental ya que solo necesita el respaldo completo mas el ultimo diferencial."
      },
      {
        id: 35,
        question: "En COBIT 2019, el modelo de capacidad de procesos tiene cuantos niveles:",
        options: {
          a: "3 niveles",
          b: "5 niveles (0 a 4, mas el nivel 0 de proceso incompleto)",
          c: "10 niveles",
          d: "2 niveles"
        },
        correct: "b",
        explanation: "COBIT 2019 utiliza un modelo de capacidad con niveles del 0 al 4: Nivel 0 (Proceso incompleto), Nivel 1 (Proceso realizado), Nivel 2 (Proceso gestionado), Nivel 3 (Proceso establecido), Nivel 4 (Proceso optimizado)."
      },
      {
        id: 36,
        question: "La segregacion de funciones (Separation of Duties) en control interno significa:",
        options: {
          a: "Que cada departamento use software diferente",
          b: "Que ninguna persona tenga control completo sobre todas las fases de una transaccion o proceso critico",
          c: "Que los servidores esten en ubicaciones separadas",
          d: "Que se usen redes diferentes para cada departamento"
        },
        correct: "b",
        explanation: "La segregacion de funciones divide las responsabilidades de un proceso entre diferentes personas para prevenir errores y fraude. Nadie debe poder autorizar, ejecutar, registrar y custodiar una transaccion completa."
      },
      {
        id: 37,
        question: "En gestion de servicios de TI, el CMDB (Configuration Management Database) almacena:",
        options: {
          a: "Solo las contrasenias del sistema",
          b: "Informacion sobre los elementos de configuracion (CIs) y sus relaciones en la infraestructura de TI",
          c: "Unicamente los reportes de incidentes",
          d: "Solo el inventario de software"
        },
        correct: "b",
        explanation: "El CMDB es una base de datos que contiene informacion detallada sobre los elementos de configuracion (CIs) de la infraestructura de TI: hardware, software, documentacion, personas, y las relaciones entre ellos."
      },
      {
        id: 38,
        question: "Un analisis de impacto al negocio (BIA) identifica:",
        options: {
          a: "Los mejores proveedores de TI",
          b: "Los procesos criticos del negocio y el impacto que tendria su interrupcion en la organizacion",
          c: "Las nuevas tecnologias disponibles",
          d: "Los costos de los equipos de computo"
        },
        correct: "b",
        explanation: "El BIA (Business Impact Analysis) identifica las funciones criticas del negocio, evalua el impacto (financiero, operacional, legal) de su interrupcion y determina los tiempos de recuperacion necesarios (RTO, RPO)."
      },
      {
        id: 39,
        question: "La norma ISO 20000 se relaciona con:",
        options: {
          a: "Seguridad de la informacion",
          b: "Gestion de servicios de TI",
          c: "Gestion ambiental",
          d: "Desarrollo de software"
        },
        correct: "b",
        explanation: "ISO/IEC 20000 es un estandar internacional para la Gestion de Servicios de TI (ITSM). Define los requisitos para que un proveedor de servicios planifique, implemente, opere, monitoree y mejore un sistema de gestion de servicios."
      },
      {
        id: 40,
        question: "En seguridad, el concepto de 'defensa en profundidad' se refiere a:",
        options: {
          a: "Tener un solo control de seguridad muy fuerte",
          b: "Implementar multiples capas de controles de seguridad para proteger los activos",
          c: "Ocultar los sistemas de la vista publica",
          d: "Capacitar solo al personal de seguridad"
        },
        correct: "b",
        explanation: "La defensa en profundidad es una estrategia de seguridad que emplea multiples capas de controles (fisicos, tecnicos, administrativos) para que si una capa falla, las demas sigan protegiendo los activos."
      },
      {
        id: 41,
        question: "El RGPD/GDPR es una regulacion que se enfoca en:",
        options: {
          a: "La gestion de proyectos",
          b: "La proteccion de datos personales y la privacidad de los individuos",
          c: "La calidad del software",
          d: "El diseno de redes"
        },
        correct: "b",
        explanation: "El GDPR (Reglamento General de Proteccion de Datos) es una regulacion europea que establece reglas sobre la recopilacion, almacenamiento y uso de datos personales, dando a los individuos control sobre su informacion."
      },
      {
        id: 42,
        question: "En la mesa de servicio (Service Desk), la primera linea de soporte se encarga de:",
        options: {
          a: "Resolver problemas complejos de infraestructura",
          b: "Recibir, registrar, clasificar y resolver incidentes sencillos o escalarlos al nivel apropiado",
          c: "Desarrollar nuevas aplicaciones",
          d: "Disenar la arquitectura de red"
        },
        correct: "b",
        explanation: "La primera linea de soporte (Nivel 1) es el punto de contacto inicial con el usuario. Registra, clasifica y prioriza los incidentes, resolviendo los mas sencillos y escalando los mas complejos a niveles superiores."
      },
      {
        id: 43,
        question: "Un pentest (prueba de penetracion) tiene como objetivo:",
        options: {
          a: "Instalar parches de seguridad",
          b: "Simular un ataque real para identificar vulnerabilidades explotables en los sistemas",
          c: "Crear politicas de seguridad",
          d: "Capacitar a los usuarios"
        },
        correct: "b",
        explanation: "Un pentest es una evaluacion de seguridad autorizada que simula ataques reales contra los sistemas para identificar vulnerabilidades que podrian ser explotadas, evaluar el impacto potencial y recomendar medidas correctivas."
      },
      {
        id: 44,
        question: "La Gestion de Problemas en ITIL busca:",
        options: {
          a: "Resolver incidentes rapidamente",
          b: "Identificar la causa raiz de los incidentes recurrentes y prevenir su reocurrencia",
          c: "Gestionar los cambios en la infraestructura",
          d: "Administrar los niveles de servicio"
        },
        correct: "b",
        explanation: "La Gestion de Problemas tiene como objetivo principal identificar la causa raiz de los incidentes (especialmente los recurrentes) para eliminarla y prevenir que vuelvan a ocurrir, reduciendo el impacto de los incidentes."
      },
      {
        id: 45,
        question: "En auditoria de TI, los controles detectivos tienen como funcion:",
        options: {
          a: "Prevenir que ocurran errores",
          b: "Identificar y reportar cuando un error, anomalia o actividad no autorizada ha ocurrido",
          c: "Corregir los errores encontrados",
          d: "Planificar la respuesta ante incidentes"
        },
        correct: "b",
        explanation: "Los controles detectivos estan disenados para identificar y reportar errores, anomalias o actividades no autorizadas despues de que han ocurrido. Ejemplos: logs de auditoria, sistemas IDS, revisiones de acceso, conciliaciones."
      },
      {
        id: 46,
        question: "El concepto de gobernanza de TI segun COBIT se basa en cinco principios. Uno de ellos es:",
        options: {
          a: "Maximizar las ganancias",
          b: "Satisfacer las necesidades de las partes interesadas",
          c: "Eliminar todos los riesgos",
          d: "Reducir al minimo el personal de TI"
        },
        correct: "b",
        explanation: "Uno de los principios fundamentales de COBIT es 'Satisfacer las necesidades de las partes interesadas'. La gobernanza de TI existe para crear valor para los stakeholders, manteniendo el equilibrio entre beneficios, riesgos y recursos."
      },
      {
        id: 47,
        question: "Un WAF (Web Application Firewall) protege contra:",
        options: {
          a: "Virus en correo electronico",
          b: "Ataques dirigidos a aplicaciones web como inyeccion SQL, XSS y CSRF",
          c: "Fallas de hardware",
          d: "Perdida de energia electrica"
        },
        correct: "b",
        explanation: "Un WAF es un firewall especializado que monitorea, filtra y bloquea trafico HTTP malicioso dirigido a aplicaciones web. Protege contra ataques comunes como inyeccion SQL, Cross-Site Scripting (XSS), CSRF y otros ataques del OWASP Top 10."
      },
      {
        id: 48,
        question: "En la alineacion estrategica de TI, el modelo de Henderson y Venkatraman propone:",
        options: {
          a: "Eliminar el departamento de TI",
          b: "Alinear la estrategia de negocio con la estrategia de TI en cuatro dominios",
          c: "Separar completamente TI del negocio",
          d: "Solo invertir en hardware"
        },
        correct: "b",
        explanation: "El Modelo de Alineacion Estrategica de Henderson y Venkatraman propone la alineacion en cuatro dominios: estrategia de negocio, estrategia de TI, infraestructura organizacional e infraestructura de TI, con alineacion estrategica y funcional."
      },
      {
        id: 49,
        question: "La Ley Federal de Proteccion de Datos Personales en Posesion de Particulares en Mexico regula:",
        options: {
          a: "Los derechos de autor de software",
          b: "El tratamiento de datos personales por entidades privadas, garantizando los derechos ARCO",
          c: "Las telecomunicaciones",
          d: "El comercio electronico"
        },
        correct: "b",
        explanation: "Esta ley mexicana regula el tratamiento de datos personales en posesion de particulares. Garantiza los derechos ARCO: Acceso, Rectificacion, Cancelacion y Oposicion al uso de datos personales."
      },
      {
        id: 50,
        question: "En la evaluacion de proveedores de TI, el proceso de RFP (Request for Proposal) sirve para:",
        options: {
          a: "Reportar fallas del sistema",
          b: "Solicitar formalmente a proveedores que presenten propuestas detalladas para un proyecto o servicio",
          c: "Registrar los incidentes de TI",
          d: "Respaldar la base de datos"
        },
        correct: "b",
        explanation: "Un RFP es un documento formal que una organizacion emite para solicitar a los proveedores que presenten propuestas detalladas de solucion, incluyendo especificaciones tecnicas, costos, plazos y condiciones para un requerimiento especifico."
      }
    ]
  }
};

module.exports = questionsInternet;
