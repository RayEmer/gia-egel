// Preguntas oficiales de la Guia Interactiva EGEL Plus INFO de CENEVAL
// https://guias-egel.ceneval.edu.mx/info/PracticaG.php
// 36 reactivos reales con retroalimentacion detallada

const questionsCeneval = {
  ceneval_oficial: {
    name: "Practica Oficial CENEVAL",
    questions: [
      {
            "id": 1,
            "question": "Una empresa de renta de embarcaciones para transporte de mercancías requiere llevar el control de sus navíos y las solicitudes de servicio, así como cumplir con el reporte normativo en línea de las transacciones efectuadas que le exigen las autoridades y registrar sus entradas y salidas del puerto en el sistema portuario.\n\n¿Qué sistemas corresponden a las necesidades informáticas para operar de acuerdo con lo requerido?",
            "options": {
                  "a": "Dos sistemas ad hoc para el control de solicitudes de servicio y el registro de acceso",
                  "b": "Dos sistemas externos y un sistema ad hoc para llevar el control de navíos y solicitudes de servicios",
                  "c": "Tres sistemas ad hoc desarrollados por la empresa para atender los controles internos y externos"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) porque la empresa necesita dos sistemas externos (reporte normativo en linea a autoridades y registro en el sistema portuario, ambos ajenos a la empresa) y un sistema ad hoc interno para controlar navios y solicitudes de servicio. La opcion a) ignora el reporte normativo y solo contempla dos sistemas. La opcion c) es incorrecta porque los sistemas de reporte a autoridades y registro portuario son externos, no desarrollados por la empresa."
      },
      {
            "id": 2,
            "question": "Una entidad gubernamental necesita actualizar sus equipos de seguridad informática de acuerdo con su planeación de negocios, la cual dicta la priorización de medidas de seguridad ante amenazas informáticas. Por ello, la entidad se ha enfocado en la intercepción de las conexiones de red efectuadas desde los dispositivos clientes hasta los ordenadores destino, así como el soporte a una navegación web segura y con alto rendimiento.\n\n¿Qué equipo se requiere de acuerdo con la clasificación de las necesidades a nivel de hardware para seguridad informática?",
            "options": {
                  "a": "Proxy",
                  "b": "Firewall",
                  "c": "HSM"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Proxy porque este equipo intercepta conexiones de red entre clientes y servidores destino, y ademas soporta navegacion web segura con alto rendimiento mediante cache. La opcion b) Firewall filtra trafico por reglas de seguridad pero no se enfoca en interceptar conexiones ni en rendimiento de navegacion web. La opcion c) HSM (Hardware Security Module) se usa para gestion de claves criptograficas, no para interceptar conexiones de red."
      },
      {
            "id": 3,
            "question": "Una organización aumentó en el último año el número de productos que ofrece, el reto de los directivos es poner cada producto nuevo en potenciales clientes usando el comercio electrónico en páginas existentes y tener la información completa al interior de la empresa respecto a los productos comercializados, las ventas, los costos, las existencias, los envíos, etcétera, para cada personal en diferentes departamentos y contar con la información necesaria para tomar decisiones acertadas.\n\nCon base en la clasificación de las necesidades de infraestructura informáticas para la comunicación interna de la organización, ¿qué decisiones se deben tomar?",
            "options": {
                  "a": "Adquirir equipos de cómputo y servidores de internet",
                  "b": "Adquirir un servidor web y de base de datos",
                  "c": "Usar servidores de ficheros y software interno"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) porque para la comunicacion interna de la organizacion se necesitan servidores de ficheros para compartir informacion entre departamentos y software interno para gestionar productos, ventas, costos y existencias. La opcion a) se enfoca en equipos de computo y servidores de internet, lo cual aplica a comunicacion externa. La opcion b) un servidor web y de base de datos se orienta mas a infraestructura para comercio electronico externo, no a la comunicacion interna."
      },
      {
            "id": 4,
            "question": "Una empresa requiere automatizar el seguimiento de control de los objetivos de su plan estratégico en cada una de las áreas que la integran, ya que por el crecimiento de su portafolio de servicios se abrieron nuevas gerencias. El Área de Sistemas utiliza el BSC (balanced scorecard) como herramienta para definir el plan estratégico para la propuesta de solución, por lo que se requiere la definición de...",
            "options": {
                  "a": "las estrategias por cada perspectiva por trabajar",
                  "b": "el tiempo en que se empleará el tablero de control",
                  "c": "el cronograma de trabajo de las áreas por integrar"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque el BSC (Balanced Scorecard) se fundamenta en definir estrategias por cada una de sus cuatro perspectivas (financiera, cliente, procesos internos, aprendizaje). La opcion b) es incorrecta porque el BSC no se define por el tiempo de uso del tablero, sino por las estrategias alineadas a objetivos. La opcion c) es incorrecta porque un cronograma de trabajo es una herramienta de gestion de proyectos, no un elemento definitorio del BSC."
      },
      {
            "id": 5,
            "question": "Una empresa del ramo de las telecomunicaciones con 10 años de experiencia solicitó al Área Financiera e Informática el análisis de tendencias y prospectiva para apoyo en la toma de decisiones de nuevas estrategias, usando los datos históricos obtenidos como resultado de su operación.\n\nConsiderando que se desea trabajar con toda la información recopilada, ¿qué herramienta tecnológica apoya el análisis de datos?",
            "options": {
                  "a": "DSS",
                  "b": "Workbench",
                  "c": "ETL"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) DSS (Decision Support System) porque es la herramienta disenada para el analisis de datos historicos y apoyo en la toma de decisiones estrategicas. La opcion b) Workbench es un entorno de desarrollo o administracion de bases de datos, no una herramienta de analisis para toma de decisiones. La opcion c) ETL (Extract, Transform, Load) es un proceso para extraer, transformar y cargar datos, pero no realiza el analisis de tendencias ni prospectiva por si mismo."
      },
      {
            "id": 6,
            "question": "Debido a su crecimiento en los últimos años, en una organización dedicada a la ciencia y el análisis de datos se requiere el servicio de infraestructura de un proveedor externo, en el que sea posible administrar, ajustar y permitir la actualización de datos en tiempo real para distintas franquicias.\n\n¿Qué tipo de infraestructura tecnológica se ajusta al modelo de trabajo de la organización?",
            "options": {
                  "a": "IoT",
                  "b": "Cloud computing",
                  "c": "BYOD"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) Cloud computing porque ofrece infraestructura como servicio de un proveedor externo, permite administrar, ajustar y escalar recursos, y actualizar datos en tiempo real para multiples franquicias. La opcion a) IoT (Internet of Things) se refiere a dispositivos conectados que recopilan datos, no a infraestructura de servicios externos. La opcion c) BYOD (Bring Your Own Device) es una politica que permite a empleados usar sus dispositivos personales, no un modelo de infraestructura tecnologica."
      },
      {
            "id": 7,
            "question": "Una pequeña empresa papelera que actualmente cuenta con un sistema ad hoc para la administración de los pedidos de sus clientes y las compras a sus proveedores decide solicitar el desarrollo de un sistema para el control del inventario. Se requiere que este sistema identifique los artículos homólogos de diferentes marcas, solicite pedidos a proveedores e integre el sistema de facturación con el que actualmente opera.\n\n¿Qué catálogo proporcionará la información que se necesita retrabajar para soportar el sistema?",
            "options": {
                  "a": "De proveedores",
                  "b": "De artículos",
                  "c": "De clientes"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) el catalogo de articulos porque el sistema necesita identificar articulos homologos de diferentes marcas, lo cual requiere un catalogo de articulos bien estructurado como base. La opcion a) el catalogo de proveedores sirve para gestionar compras pero no resuelve la identificacion de articulos homologos entre marcas. La opcion c) el catalogo de clientes se relaciona con pedidos y ventas, no con la identificacion y control de inventario de articulos."
      },
      {
            "id": 8,
            "question": "En una empresa dedicada a la conmutación de datos es necesaria la instalación de una red local administrable de varias computadoras conectadas a la misma red, para así poder compartir información relevante acerca de los procesos que se llevan a cabo.\n\n¿Cuál es el hardware que hace posible esta conexión entre varios equipos para obtener una administración del tráfico en la red?",
            "options": {
                  "a": "Hubs",
                  "b": "Puentes",
                  "c": "Switch"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) Switch porque permite conectar varios equipos en una red local y administrar el trafico de red de forma inteligente, enviando datos solo al puerto destino. La opcion a) Hubs retransmiten datos a todos los puertos sin administrar el trafico, lo cual no permite una administracion eficiente de la red. La opcion b) Puentes (bridges) conectan segmentos de red pero son limitados comparados con un switch para administrar trafico en redes con varias computadoras."
      },
      {
            "id": 9,
            "question": "Una empresa de servicios de comida requiere un sistema que automatice todo el proceso del servicio de restaurantes, desde la recepción de la comanda hasta la producción y el control del inventario, en un lapso corto de tiempo. Asimismo, desea verificar los avances del proyecto por cada módulo que se va desarrollando, en un marco de trabajo ágil mediante una programación extrema (XP), y un enfoque orientado a objetos.\n\nPara determinar la planeación del desarrollo, ¿qué elementos del proyecto es necesario considerar?",
            "options": {
                  "a": "Historias de usuario y criterios de pruebas de aceptación",
                  "b": "Diseño simple y tarjetas CRC",
                  "c": "Pruebas unitarias e integración continua"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque en XP (Extreme Programming), la planeacion del desarrollo se basa en historias de usuario que definen los requerimientos y criterios de pruebas de aceptacion para verificar cada entrega. La opcion b) diseno simple y tarjetas CRC son elementos de la fase de diseno de XP, no de la planeacion. La opcion c) pruebas unitarias e integracion continua corresponden a la fase de codificacion y pruebas, no a la planeacion del desarrollo."
      },
      {
            "id": 10,
            "question": "Se creó una propuesta para solucionar el problema de conectividad de una empresa que opera un sistema de información propio para facturar a sus clientes. El sistema está almacenado en un servidor web y la empresa accede a él de forma remota mediante internet. El problema es la localización geográfica de la empresa, ya que el internet satelital es malo y no hay infraestructura tecnológica para ofrecer el servicio por cable o fibra óptica, por lo que las actividades de facturación y venta se ven seriamente afectadas. Por ello, se ha determinado migrar el sistema de información y la base de datos a un entorno local.\n\n¿Qué elemento de hardware es un entregable necesario para el proyecto?",
            "options": {
                  "a": "Servidor",
                  "b": "Router",
                  "c": "NAS"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Servidor porque al migrar el sistema de informacion y la base de datos a un entorno local, se necesita un servidor que aloje ambos componentes. La opcion b) Router gestiona el enrutamiento de red pero no aloja sistemas ni bases de datos. La opcion c) NAS (Network Attached Storage) es un dispositivo de almacenamiento en red, no un equipo para ejecutar un sistema de informacion y facturacion."
      },
      {
            "id": 11,
            "question": "Una empresa desarrolladora de software tiene la propuesta de realizar un MIS aplicativo al Área de Recursos Humanos de una dependencia gubernamental, y se encuentra analizando las estimaciones primarias de costos de su implementación en la primera fase.\n\nLos datos preliminares de inicio y planificación se presentan en la siguiente tabla:\n\n<table class=\"q-table\"><tr><th>Tareas</th><th>Inicio (actividad)</th><th>Planificación (actividades)</th></tr><tr><td>Alcance</td><td>1</td><td>4</td></tr><tr><td>Tiempo</td><td></td><td>6</td></tr><tr><td>Costos</td><td></td><td>3</td></tr><tr><td>Tarifa por actividad</td><td>$12,000</td><td>$15,000</td></tr></table>\n\nDetermine la estimación inicial considerando omitir las actividades de inicio y ofreciendo un 25 % de descuento en las tareas de costos.",
            "options": {
                  "a": "$183,750",
                  "b": "$195,000",
                  "c": "$207,000"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) $183,750 porque se omiten las actividades de inicio y se calcula: Planificacion tiene 4+6+3=13 actividades a $15,000 = $195,000, y con 25% de descuento en las tareas de costos (3 actividades x $15,000 = $45,000 x 0.25 = $11,250 de descuento), el total es $195,000 - $11,250 = $183,750. La opcion b) $195,000 no aplica el descuento del 25% en costos. La opcion c) $207,000 incluye las actividades de inicio que debian omitirse."
      },
      {
            "id": 12,
            "question": "En una empresa se va a llevar a cabo un proyecto denominado Telecomunicaciones IP; el equipo encargado de desarrollar el sistema se encuentra en la etapa de identificación de las necesidades del cliente. En una reunión el gerente informa sobre la importancia de este proyecto para cubrir una porción de demanda del mercado insatisfecha, a la cual han querido ofrecer servicios desde hace 3 años. Por ello, se requiere información de los servicios, del proceso para realizar la oferta y de la demanda insatisfecha. \n\nDetermine qué actividad se debe realizar para arrancar el proyecto.",
            "options": {
                  "a": "Recolección de requerimientos",
                  "b": "Inicio del proyecto",
                  "c": "Desarrollo de propuesta"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Recoleccion de requerimientos porque el equipo esta en la etapa de identificacion de necesidades del cliente y necesita recopilar informacion sobre servicios, oferta y demanda insatisfecha antes de arrancar el proyecto. La opcion b) Inicio del proyecto es una etapa mas general que no se enfoca en obtener la informacion especifica requerida. La opcion c) Desarrollo de propuesta viene despues de conocer los requerimientos, no antes."
      },
      {
            "id": 13,
            "question": "Una agencia de autos requiere un sistema informático que le permita controlar la contabilidad, el inventario con registro de fecha de venta, el número de factura, el porcentaje de ganancias y el porcentaje de impuestos. Asimismo, el sistema debe enlazarse con el módulo de inventario para que esté actualizado y se inicie el proyecto.\n\nConsiderando los requerimientos del cliente, determine los criterios para iniciar el proyecto informático.",
            "options": {
                  "a": "Costo y tiempo",
                  "b": "Riesgos y calidad",
                  "c": "Modelo de datos e infraestructura"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Costo y tiempo porque son los criterios fundamentales para iniciar un proyecto informatico, ya que determinan la viabilidad y planificacion del desarrollo. La opcion b) Riesgos y calidad son criterios que se evaluan durante la ejecucion y control del proyecto, no para su inicio. La opcion c) Modelo de datos e infraestructura son elementos tecnicos que se definen en fases posteriores de diseno, no como criterios de inicio."
      },
      {
            "id": 14,
            "question": "Un corporativo industrial proyecta un adelgazamiento (downsizing) de sus aplicaciones computarizadas localizadas en mainframes para hacerlas trabajar en PC.\n\nDetermine los riesgos que pueden presentarse durante la planeación de este proyecto.",
            "options": {
                  "a": "Pérdida de seguridad y aumento en la dificultad de recuperación",
                  "b": "Aumento en la dificultad de recuperación y reajuste en los costos",
                  "c": "Pérdida de seguridad y disminución en la integridad de datos"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque el downsizing de mainframes a PC conlleva perdida de seguridad (las PC son menos seguras que los mainframes) y aumento en la dificultad de recuperacion (los mainframes tienen mecanismos de recuperacion mas robustos). La opcion b) menciona reajuste en costos, pero el downsizing busca reducir costos, no es un riesgo principal. La opcion c) menciona disminucion en integridad de datos, pero este no es un riesgo tipico del downsizing si se migra correctamente."
      },
      {
            "id": 15,
            "question": "El director de una escuela de nivel medio superior le ha solicitado al Departamento de Informática que elabore un sistema para el Área de Control Escolar, con el fin de que los alumnos puedan registrar sus materias de manera fácil y desde cualquier lugar.\n\nConsiderando que el proyecto se encuentra en la etapa de ejecución, determine las actividades del programa necesarias para llevarlo a cabo.",
            "options": {
                  "a": "Crear la EDT, el cronograma y el presupuesto",
                  "b": "Controlar el alcance, tiempo y recursos humanos",
                  "c": "Planificar el alcance, recopilar requisitos, crear la EDT"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) porque en la etapa de ejecucion se controla el alcance, tiempo y recursos humanos para asegurar que el proyecto avance segun lo planeado. La opcion a) Crear la EDT, cronograma y presupuesto corresponde a la etapa de planificacion, no de ejecucion. La opcion c) Planificar el alcance, recopilar requisitos y crear la EDT tambien son actividades de planificacion, no de la fase de ejecucion."
      },
      {
            "id": 16,
            "question": "Se autorizó un proyecto de implementación de un ERP en una empresa, por lo que una vez que se libere el presupuesto y se asigne el personal que se integrará al equipo de trabajo, el líder lo ejecutará y determinará los requerimientos para su desarrollo.\n\n¿Cuál es el requerimiento en esa etapa?",
            "options": {
                  "a": "Licitar la capacitación de los integrantes del equipo",
                  "b": "Determinar especificaciones de calidad para el ERP",
                  "c": "Establecer un cronograma de trabajo para la implementación"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque al ejecutar el proyecto e integrar al equipo de trabajo, el primer requerimiento es licitar la capacitacion de los integrantes para que esten preparados para implementar el ERP. La opcion b) Determinar especificaciones de calidad es una actividad de fases posteriores de diseno y desarrollo. La opcion c) Establecer un cronograma de trabajo deberia haberse realizado en la etapa de planificacion, no en la ejecucion."
      },
      {
            "id": 17,
            "question": "Una empresa contrató la implementación de un proyecto de BI, el cual es cubierto por etapas en diferentes sucursales en todo el país. La liberación del presupuesto de la siguiente etapa está condicionada por la evaluación del sexto mes: se logra siempre y cuando se obtenga un ROI que indique al menos un retorno del doble de la inversión al final del primer semestre como promedio de las tres primeras sucursales contempladas. En caso de obtener un ROI negativo o igual a 0, se tendrían que redefinir estrategias y recalendarizar los pagos o detener el proyecto.\n\nLa inversión total del proyecto para el primer semestre es de $900,000. De acuerdo con los resultados mostrados en la tabla, ¿qué se debe realizar?\n\n<table class=\"q-table\"><tr><th>Sucursal</th><th>Mes 1 ($)</th><th>Mes 2 ($)</th><th>Mes 3 ($)</th><th>Mes 4 ($)</th><th>Mes 5 ($)</th><th>Mes 6 ($)</th></tr><tr><td>1</td><td>1,300,000</td><td>1,350,000</td><td>1,360,000</td><td>1,370,000</td><td>1,380,000</td><td>1,185,000</td></tr><tr><td>2</td><td>1,050,000</td><td>1,050,000</td><td>1,000,000</td><td>1,000,000</td><td>1,000,000</td><td>1,050,000</td></tr><tr><td>3</td><td>350,000</td><td>360,000</td><td>370,000</td><td>390,000</td><td>590,000</td><td>475,000</td></tr></table>",
            "options": {
                  "a": "Detener el proyecto por contar con un promedio de ROI igual a 0",
                  "b": "Retener la segunda etapa presupuestal por contar con un ROI de 2 %",
                  "c": "Liberar la segunda etapa presupuestal por obtener un ROI de 200 %"
            },
            "correct": "c",
            "explanation": "La formula del ROI es: ROI = ((Ganancia - Inversion) / Inversion) x 100. La inversion por sucursal es $900,000 / 3 = $300,000. Calculo por sucursal: Sucursal 1: ganancia del mes 6 = $1,185,000. ROI = ((1,185,000 - 300,000) / 300,000) x 100 = 295%. Sucursal 2: ganancia del mes 6 = $1,050,000. ROI = ((1,050,000 - 300,000) / 300,000) x 100 = 250%. Sucursal 3: ganancia del mes 6 = $475,000. ROI = ((475,000 - 300,000) / 300,000) x 100 = 58.3%. Promedio ROI = (295 + 250 + 58.3) / 3 = 201.1%, que se redondea a 200%. Como la condicion es obtener al menos el doble de la inversion (ROI >= 200%), se cumple y se debe liberar la segunda etapa presupuestal (opcion c). La opcion a) es incorrecta porque el ROI no es 0. La opcion b) es incorrecta porque 2% no corresponde al calculo real."
      },
      {
            "id": 18,
            "question": "Una empresa consultora desarrolla una aplicación emergente para posicionar a su cliente en un mercado de oportunidad, por lo que se requiere un desarrollo rápido de aplicaciones. Ante esa situación, el control del trabajo del proyecto se reduce a un método en el que la aplicación es evaluada y mejorada sobre la marcha.\n\n¿Qué actividad permite monitorear la evolución de la aplicación?",
            "options": {
                  "a": "Prototipado",
                  "b": "Validación",
                  "c": "Codificación"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Prototipado porque permite evaluar y mejorar la aplicacion sobre la marcha mediante versiones incrementales que el cliente puede revisar, ideal para desarrollo rapido. La opcion b) Validacion es una actividad de verificacion final, no un metodo de monitoreo continuo de la evolucion. La opcion c) Codificacion es la actividad de escribir codigo, pero no permite por si sola monitorear la evolucion de la aplicacion."
      },
      {
            "id": 19,
            "question": "Se planeó la elaboración de una página web para una empresa de capacitación en la que los clientes puedan observar su cartera de cursos, fechas de inicio y duración e incluso registrarse y hacer el pago en línea.\n\nPara la elaboración de la página se utiliza la metodología del modelo de cascada. El proyecto dura 24 semanas, de las cuales la fase de diseño y la especificación de las interfaces abarcan 4 y la fase de desarrollo de procesos, 8. Ambas fases están programadas para iniciar en la semana 5. Sin embargo, debido a un ajuste en el módulo de pago en línea, el proceso de desarrollo sufrió una simplificación y se redujo 2 semanas de lo planeado, lo cual provocó un retraso de 2 semanas al iniciar la fase de diseño.\n\n¿Cómo afecta el ajuste del cronograma a la terminación del proyecto?",
            "options": {
                  "a": "Se adelanta 2 semanas",
                  "b": "Se mantiene igual",
                  "c": "Se atrasa 2 semanas"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Se adelanta 2 semanas porque aunque el diseno se retrasa 2 semanas (inicia en semana 7 y termina en semana 10), el desarrollo se redujo 2 semanas (de 8 a 6), y como ambas fases inician en paralelo, el desarrollo (6 semanas desde semana 7 = semana 12) termina antes que con el plan original (semana 12 vs semana 12), resultando en un adelanto neto de 2 semanas en el proyecto total. La opcion b) es incorrecta porque la reduccion del desarrollo compensa el retraso y ademas adelanta. La opcion c) es incorrecta porque no se atrasa, la reduccion en desarrollo mas que compensa el retraso en diseno."
      },
      {
            "id": 20,
            "question": "Una empresa quiere automatizar el registro de entrada y salida de los trabajadores con una aplicación de software. Se han definido los objetivos generales y el equipo de trabajo inició el desarrollo basado en las especificaciones del producto; sin embargo, no se han establecido los requisitos detallados de funcionamiento, los cuales serán considerados en la entrega posterior del avance del proyecto.\n\n¿Cuál es la metodología de desarrollo utilizada en este proyecto?",
            "options": {
                  "a": "Cascada",
                  "b": "V",
                  "c": "Prototipos"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) Prototipos porque esta metodologia permite iniciar el desarrollo con objetivos generales sin requisitos detallados, los cuales se van refinando con entregas posteriores de avances del proyecto. La opcion a) Cascada requiere definir todos los requisitos detallados antes de iniciar el desarrollo. La opcion b) Modelo en V tambien exige requisitos detallados desde el inicio y los vincula directamente con fases de prueba."
      },
      {
            "id": 21,
            "question": "Se ha solicitado el desarrollo de un sistema de gestión de ventas para una empresa que requiere controlar las ventas de sus productos. El sistema se encuentra en la fase de diseño, en la que se define la planificación del sistema, el entorno tecnológico y la especificación detallada de los componentes. Para ello, se requiere establecer las actividades con el fin de delimitar el modelo de diseño del proceso de ciclo de vida del software.\n\n¿Qué actividades se requieren para determinar el diseño del sistema de información para la gestión de ventas?",
            "options": {
                  "a": "Especificación de la arquitectura de soporte, definición de la interfaz de usuario y la estructura física de datos",
                  "b": "Definición de requisitos, elaboración de diagramas de casos de uso, clases y definición de interfaces de usuario",
                  "c": "Preparación del entorno de construcción, generación del código, ejecución de pruebas unitarias y de integración"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque en la fase de diseno se especifica la arquitectura de soporte, se define la interfaz de usuario y la estructura fisica de datos, que son actividades propias del diseno del sistema. La opcion b) incluye definicion de requisitos y casos de uso, que corresponden a la fase de analisis, no de diseno. La opcion c) describe actividades de la fase de construccion e implementacion como generacion de codigo y pruebas, no de diseno."
      },
      {
            "id": 22,
            "question": "Una empresa dedicada al giro de las telecomunicaciones desarrolla un sistema informático de atención al cliente, el cual está en la fase de diseño. En este proyecto se ha detectado en los módulos del sistema que no se delimitan y presentan un traslape en las opciones del menú que describe las transacciones que se pueden realizar, como pago de servicios, consulta de estado de cuenta, consulta de movimientos entre otros.\n\nDetermine el concepto de calidad interna abordado en la situación.",
            "options": {
                  "a": "Cohesión",
                  "b": "Acoplamiento",
                  "c": "Modularidad"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Cohesion porque se refiere a que las funcionalidades dentro de un modulo deben estar relacionadas y bien delimitadas; el traslape en las opciones del menu indica baja cohesion. La opcion b) Acoplamiento mide la dependencia entre modulos diferentes, no el traslape de funcionalidades dentro de un mismo contexto. La opcion c) Modularidad se refiere a la division del sistema en modulos, pero el problema descrito es especificamente la falta de delimitacion funcional, que es un tema de cohesion."
      },
      {
            "id": 23,
            "question": "Se está realizando un control de votaciones de tres planillas en las elecciones del sindicato de una empresa, con un total de 185 votantes, considerando que si el total de los votantes no asiste se puede terminar la captura de los votos con el código 700. Sin embargo, no se puede ejecutar el programa porque se presenta un error en la instrucción que imprime los totales de los votos.\n\n¿Cuál es el error que se presentó durante el proceso del programa?",
            "options": {
                  "a": "Lógico",
                  "b": "De ejecución",
                  "c": "De compilación"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) De compilacion porque el programa no se puede ejecutar debido a un error en la instruccion que imprime los totales, lo que indica un error de sintaxis detectado en compilacion. La opcion a) Logico seria si el programa se ejecutara pero produjera resultados incorrectos. La opcion b) De ejecucion seria si el programa compilara correctamente pero fallara al correr, por ejemplo por division entre cero."
      },
      {
            "id": 24,
            "question": "Durante el desarrollo de una aplicación de software requerida por una organización, en uno de los módulos se generó una lista de datos numéricos guardados en un arreglo sin orden asignado; uno de los requerimientos es añadir un proceso para ordenar estos datos del arreglo, y se ha sugerido un proceso de ordenamiento por intercambio directo.\n\n¿Cuál es el código que se aplica en esta situación?",
            "options": {
                  "a": "for ( i=0 ; i< longitud ; j--)\n\n{    for ( j = longitud-1 ; j >= i; i++)\n\n     {    if (arreglo [ j ] < arreglo [ j-1 ])\n\n          {  aux= arreglo [ j ];\n\n             arreglo [ j ]= arreglo [ j-1 ];\n\n             arreglo [ j-1 ]= aux;\n\n          }//if\n\n     }//for j\n\n}//for i",
                  "b": "for ( i=0 ; i< longitud ; i++)\n\n{    for ( j = longitud-1 ; j >= i; j--)\n\n     {    if (arreglo [ j ] < arreglo [ j ])\n\n          {  aux= arreglo [ j ];\n\n             arreglo [ j ]= arreglo [ j ];\n\n             arreglo [ j ]= aux;\n\n          }//if\n\n     }//for j\n\n}//for i",
                  "c": "for ( i=0 ; i< longitud ; i++)\n\n{    for ( j = longitud-1 ; j >= i; j--)\n\n     {    if (arreglo [ j ] < arreglo [ j-1 ])\n\n          {  aux= arreglo [ j ];\n\n             arreglo [ j ]= arreglo [ j-1 ];\n\n             arreglo [ j-1 ]= aux;\n\n          }//if\n\n     }//for j\n\n}"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) porque implementa correctamente el algoritmo de burbuja (intercambio directo): el for externo incrementa i (i++), el for interno decrementa j (j--), y la comparacion usa arreglo[j] < arreglo[j-1] para intercambiar elementos adyacentes. La opcion a) es incorrecta porque el for externo usa j-- y el interno usa i++, invirtiendo los incrementos y decrementos. La opcion b) es incorrecta porque compara arreglo[j] < arreglo[j] (el mismo elemento consigo mismo) y asigna arreglo[j] a si mismo, lo cual nunca produce intercambio."
      },
      {
            "id": 25,
            "question": "Un plantel de bachillerato que ofrece a sus alumnos actividades extraescolares como guitarra, danza, beisbol, karate, etcétera, y por las cuales cobra cuotas, está en proceso de reinscripción a ellas, por lo que se le debe cobrar a cada alumno la cuota correspondiente según la actividad.\n\nDado el siguiente fragmento del esquema de la base de datos, determine la consulta SQL que arrojará como salida la tabla que indica únicamente al alumno y el costo que debe cubrir por su actividad extraescolar.\n\n<img src=\"img-bach-tables.png\" class=\"q-image\" alt=\"Esquema: alumnoActividad(alumno, actividad) y actividadCosto(actividad, costo)\">",
            "options": {
                  "a": "select alumno,costo from alumnoActividad, actividadCosto\n\nwhere alumnoActividad.alumno = actividadCosto.actividad",
                  "b": "select alumnoActividad.alumno, actividadCosto.costo from alumnoActividad, actividadCosto\n\nwhere alumnoActividad.actividad = actividadCosto.actividad",
                  "c": "select alumnoActividad.alumno, actividadCosto.costo from alumnoActividad, actividadCosto\n\nwhere actividad = actividad"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) porque usa nombres de tabla calificados (alumnoActividad.alumno, actividadCosto.costo) y la condicion WHERE une correctamente las tablas por el campo actividad comun. La opcion a) es incorrecta porque la condicion WHERE compara alumnoActividad.alumno con actividadCosto.actividad, que son campos de diferente tipo y no relacionados. La opcion c) es incorrecta porque la condicion WHERE \"actividad = actividad\" es ambigua al no especificar la tabla de origen, siempre evaluara como verdadero."
      },
      {
            "id": 26,
            "question": "El equipo de Tecnologías de Información está trabajando para controlar la seguridad de los datos en una base de datos mediante el control del acceso de los usuarios. El usuario Supervisor1 puede insertar, actualizar y consultar registros de las tablas Clientes y Proveedores; sin embargo, el administrador requiere delimitar sus privilegios para que no pueda insertar y actualizar registros en la tabla Proveedores.\n\n¿Qué instrucción se debe utilizar para restringir los permisos del usuario Supervisor1?",
            "options": {
                  "a": "REVOKE SELECT ON Proveedores TO Supervisor1;",
                  "b": "REVOKE INSERT, UPDATE ON Proveedores TO Supervisor1;",
                  "c": "REVOKE INSERT, UPDATE ON Clientes TO Supervisor1;"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) REVOKE INSERT, UPDATE ON Proveedores TO Supervisor1 porque revoca exactamente los permisos de insertar y actualizar en la tabla Proveedores, que son los que el administrador quiere restringir. La opcion a) revoca SELECT (consulta) en Proveedores, pero el administrador no quiere quitar el permiso de consulta. La opcion c) revoca permisos en la tabla Clientes, pero los permisos que se deben restringir son sobre la tabla Proveedores."
      },
      {
            "id": 27,
            "question": "Una empresa administra más de 1 000 transacciones diarias en la base de datos, por lo que esto conlleva un crecimiento mayor a 100 MB diarios. Los datos almacenados son importantes. El mejor proveedor de servicios de internet llega a tener un éxito de conexión 97 % del tiempo. Aunado a lo anterior, debido a los problemas energéticos llegan a tener dos o tres veces por año cortes de luz de aproximadamente 10 minutos. Por lo anterior, se requiere una solución viable para que no tenga problemas respecto a la pérdida de los datos.\n\nDetermine el sistema confiable para la recuperación y respaldo de la información de la base de datos descrita.",
            "options": {
                  "a": "Usar servicios de almacenamiento de datos en nube",
                  "b": "Replicar los datos en un servidor externo",
                  "c": "Realizar copias locales de datos"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) Realizar copias locales de datos porque con la conexion a internet al 97% (no es 100% confiable) y cortes de luz ocasionales, las copias locales garantizan disponibilidad inmediata del respaldo sin depender de conectividad. La opcion a) almacenamiento en nube depende de la conexion a internet que solo tiene 97% de exito, lo cual es un riesgo para datos criticos. La opcion b) replicar en servidor externo tambien depende de la conectividad a internet, que no es completamente confiable en este escenario."
      },
      {
            "id": 28,
            "question": "Una empresa requiere un sistema de gestión empresarial debido a que tiene diversos tipos de software para cada área. Tiene sus nóminas externas; realiza varias inversiones iniciales; paga por el mantenimiento, la licencia de cada programa y las actualizaciones futuras. Cuando se requiere información de los departamentos, debe solicitarse informes a cada uno. El director recibirá varios correos de las diferentes áreas, cada uno con formato y estructura propia; deberá imprimirlos para analizarlos y solicitar datos no incluidos.\n\n¿Qué tipo de sistemas de gestión empresarial se deben implementar para optimizar e integrar procesos entre varios departamentos?",
            "options": {
                  "a": "Software a la medida",
                  "b": "ERP",
                  "c": "Best of Breed (BoB)"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) ERP porque integra todos los procesos y departamentos de la empresa en un solo sistema, eliminando la necesidad de multiples programas con diferentes formatos. La opcion a) Software a la medida resuelve necesidades especificas pero no garantiza la integracion entre todos los departamentos de forma estandarizada. La opcion c) Best of Breed (BoB) selecciona el mejor software por area, pero mantendria el problema de multiples sistemas sin integracion completa."
      },
      {
            "id": 29,
            "question": "El Departamento de Servicio Social de una universidad considera desarrollar un sistema de administración que le permita llevar un adecuado control de toda la gestión de sus procesos, e implementar inicialmente los módulos primarios que involucren a los oferentes de las diversas opciones de servicio social, incluido el proceso CRUD.\n\n¿Cuáles son los módulos para que el sistema responda a las necesidades institucionales de la primera fase?",
            "options": {
                  "a": "Administración de aspirantes, usuarios, programas o convenios; respaldos, y mantenimiento",
                  "b": "Administración de prestadores sociales, usuarios, programas o convenios; seguimiento, y acreditación",
                  "c": "Administración de usuarios, programas o convenios; auditoría integral; acreditación y soporte técnico"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) porque incluye los modulos primarios necesarios: administracion de prestadores sociales (quienes realizan el servicio), usuarios, programas o convenios (oferentes), seguimiento y acreditacion, que cubren el proceso CRUD completo del servicio social. La opcion a) incluye aspirantes y mantenimiento/respaldos que no son modulos primarios del proceso de servicio social. La opcion c) incluye auditoria integral y soporte tecnico que son funciones secundarias, no modulos primarios para la gestion del servicio social."
      },
      {
            "id": 30,
            "question": "El Departamento de Recursos Materiales de un corporativo farmacéutico necesita aplicaciones tecnológicas que ayuden a la selección de proveedores de la compañía. Es necesario que éstas posean capacidades funcionales orientadas al apoyo en la toma de decisiones antes que a la solución de los problemas y que sean amigables, es decir, que enfaticen la facilidad de uso y la interactividad con el usuario.\n\nSeleccione los elementos de software que engloban esta necesidad.",
            "options": {
                  "a": "TPS",
                  "b": "KWS",
                  "c": "DSS"
            },
            "correct": "c",
            "explanation": "La respuesta correcta es c) DSS (Decision Support System) porque es un sistema orientado al apoyo en la toma de decisiones, con interfaces amigables e interactivas para el usuario, ideal para seleccion de proveedores. La opcion a) TPS (Transaction Processing System) procesa transacciones operativas del dia a dia, no esta orientado al apoyo en la toma de decisiones. La opcion b) KWS (Knowledge Work System) esta disenado para apoyar a trabajadores del conocimiento en la creacion de nuevo conocimiento, no especificamente para la toma de decisiones."
      },
      {
            "id": 31,
            "question": "La Dirección de Tecnologías de la Información y Comunicación de un corporativo de telecomunicaciones en el ámbito nacional resolvió añadir acciones a la presentación de proyectos informáticos al involucrar un modelo para el análisis de interesados que permita agruparlos con base en su nivel de autoridad y participación.\n\n¿Qué acción debe llevar a cabo para responder a las necesidades de los proyectos?",
            "options": {
                  "a": "Generar un modelo de poder e interés respecto a los resultados",
                  "b": "Desarrollar un modelo de poder e influencia enfocado en las actividades",
                  "c": "Implementar un modelo de influencia e impacto acorde con la ejecución de cambio"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) porque un modelo de poder e influencia agrupa a los interesados segun su nivel de autoridad (poder) y su participacion (influencia) enfocandose en las actividades del proyecto. La opcion a) modelo de poder e interes se enfoca en resultados, no en la participacion activa de los interesados. La opcion c) modelo de influencia e impacto se orienta a la ejecucion de cambio, lo cual no corresponde al analisis basado en autoridad y participacion solicitado."
      },
      {
            "id": 32,
            "question": "Una empresa textil ha recibido el resultado de una auditoría informática realizada a la organización, en la que se ha priorizado, por cuestión de costos y tiempos, la actividad de outsourcing para todos los proyectos que impliquen el uso de tecnología.\n\nEn función del diagnóstico, determine los elementos de riesgo a los que se expone la compañía al hacer el outsourcing.",
            "options": {
                  "a": "Renuencias a entregas de información",
                  "b": "Pronósticos ajustados a los costos",
                  "c": "Renuncias a tecnologías de vanguardia in site"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Renuencias a entregas de informacion porque al hacer outsourcing, el proveedor externo puede resistirse a compartir informacion completa, generando un riesgo de dependencia y falta de transparencia. La opcion b) Pronosticos ajustados a los costos no es un riesgo sino un beneficio esperado del outsourcing. La opcion c) Renuncias a tecnologias de vanguardia in site no es un riesgo principal; el outsourcing puede incluso dar acceso a mejor tecnologia."
      },
      {
            "id": 33,
            "question": "Un corporativo bancario recibió el informe de la auditoría informática realizada a la empresa. En él se recomienda tener una ventaja competitiva al hacer un adelgazamiento (downsizing) de sus equipos servidores de alta gama.\n\nDetermine la referencia principal de la recomendación para la toma de decisiones.",
            "options": {
                  "a": "Procesos de virtualización",
                  "b": "Costos de transición",
                  "c": "Software heredado"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Procesos de virtualizacion porque el downsizing de servidores de alta gama se logra mediante virtualizacion, que permite consolidar multiples servidores fisicos en menos equipos, obteniendo ventaja competitiva. La opcion b) Costos de transicion son un factor a considerar pero no son la referencia principal de la recomendacion de downsizing. La opcion c) Software heredado es una preocupacion de migracion pero no la referencia principal para la decision de adelgazamiento de servidores."
      },
      {
            "id": 34,
            "question": "Una empresa de telecomunicaciones instala un sistema de gestión de pedidos de sus clientes y tiene como política la seguridad e integridad de los datos personales ante fenómenos naturales que puedan ocurrir de manera fortuita.\n\n¿Qué tipo de procedimiento de seguridad debe considerarse para garantizar la disponibilidad de la infraestructura física?",
            "options": {
                  "a": "Diseñar y establecer un plan de contingencia",
                  "b": "Configurar e instalar un site alterno",
                  "c": "Planificar y realizar respaldos en sitio"
            },
            "correct": "b",
            "explanation": "La respuesta correcta es b) Configurar e instalar un site alterno porque ante fenomenos naturales fortuitos, un sitio alterno en otra ubicacion geografica garantiza la disponibilidad de la infraestructura fisica y la continuidad del servicio. La opcion a) un plan de contingencia es importante pero no garantiza por si solo la disponibilidad de la infraestructura fisica ante desastres naturales. La opcion c) respaldos en sitio no protegen la infraestructura fisica ante fenomenos naturales ya que estan en la misma ubicacion que podria verse afectada."
      },
      {
            "id": 35,
            "question": "Un consorcio empresarial del área de la construcción de complejos industriales implementará un proyecto informático que le permitirá tener información útil y pertinente para tomar decisiones que puedan hacer realmente eficiente el uso de los recursos humanos, materiales y financieros disponibles, al minimizar costos y proporcionar seguridad que posibilite la preservación de la integridad de los datos procesados.\n\nDetermine los procedimientos que deben considerarse para garantizar la disponibilidad de la infraestructura física.",
            "options": {
                  "a": "Seguridad del cableado, ubicación y mantenimiento adecuado de los equipos",
                  "b": "Controles biométricos, controles de privilegios e inicios de sesión seguros",
                  "c": "Derechos de acceso de usuario, acceso a las redes y control de uso de los equipos"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) porque la seguridad del cableado, ubicacion y mantenimiento adecuado de los equipos son procedimientos de seguridad fisica que garantizan la disponibilidad de la infraestructura. La opcion b) Controles biometricos, privilegios e inicios de sesion seguros son medidas de seguridad logica y de acceso, no de infraestructura fisica. La opcion c) Derechos de acceso, acceso a redes y control de uso son controles de seguridad logica orientados a usuarios, no a la disponibilidad de infraestructura fisica."
      },
      {
            "id": 36,
            "question": "En un hotel se habilita un espacio con un equipo de cómputo conectado a la red para que los clientes puedan obtener boletos de avión, consultar eventos públicos, restaurantes de moda y zonas de interés en la ciudad.\n\nPara medir la satisfacción de los clientes que visitan dichas instalaciones, ¿qué indicador permite a la gerencia evaluar el software?",
            "options": {
                  "a": "Usabilidad",
                  "b": "Estabilidad",
                  "c": "Accesibilidad"
            },
            "correct": "a",
            "explanation": "La respuesta correcta es a) Usabilidad porque mide la facilidad con la que los clientes del hotel pueden interactuar con el software para realizar consultas y obtener boletos, lo cual se relaciona directamente con la satisfaccion del usuario. La opcion b) Estabilidad mide si el software funciona sin fallos, pero no evalua la experiencia ni satisfaccion del usuario al usarlo. La opcion c) Accesibilidad se refiere a que el software pueda ser usado por personas con diferentes capacidades, no es un indicador general de satisfaccion del cliente."
      }
]
  }
};

module.exports = questionsCeneval;
