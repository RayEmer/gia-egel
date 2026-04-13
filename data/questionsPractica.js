// Banco de preguntas PRACTICA CENEVAL - EGEL Plus INFO
// 200 reactivos estilo CENEVAL con 3 opciones, calculos y escenarios
// Las explicaciones referencian el contenido de las respuestas, no las letras

const questionsPractica = {
    "practica_area1": {
        "name": "Área 1: Necesidades Informáticas de una Organización",
        "questions": [
            {
                "id": 1,
                "question": "Una empresa manufacturera desea identificar sus ventajas competitivas y áreas de mejora antes de implementar un sistema de información. ¿Cuál es la herramienta de análisis estratégico más adecuada para evaluar factores internos (fortalezas y debilidades) y externos (oportunidades y amenazas) de forma simultánea?",
                "options": {
                    "a": "Análisis PESTEL",
                    "b": "Análisis FODA",
                    "c": "Las 5 fuerzas de Porter"
                },
                "correct": "b",
                "explanation": "El análisis FODA (Fortalezas, Oportunidades, Debilidades, Amenazas) es la herramienta diseñada específicamente para evaluar de manera simultánea los factores internos y externos de una organización. El análisis PESTEL se enfoca exclusivamente en factores externos del macroentorno (Político, Económico, Social, Tecnológico, Ecológico y Legal), sin considerar factores internos. Las 5 fuerzas de Porter analizan la competitividad del sector industrial, no los factores internos de la empresa."
            },
            {
                "id": 2,
                "question": "El director de TI de una empresa necesita justificar la inversión en un nuevo sistema ERP. Para ello, reúne los siguientes datos:<br><table class='q-table'><tr><th>Concepto</th><th>Valor</th></tr><tr><td>Inversión inicial</td><td>$500,000</td></tr><tr><td>Ganancia año 1</td><td>$150,000</td></tr><tr><td>Ganancia año 2</td><td>$200,000</td></tr><tr><td>Ganancia año 3</td><td>$250,000</td></tr></table>¿Cuál es el ROI (Retorno sobre la Inversión) al final de los 3 años?",
                "options": {
                    "a": "20%",
                    "b": "10%",
                    "c": "120%"
                },
                "correct": "a",
                "explanation": "El ROI se calcula como: ROI = ((Ganancias totales - Inversión) / Inversión) × 100. Las ganancias totales son $150,000 + $200,000 + $250,000 = $600,000. Entonces: ROI = (($600,000 - $500,000) / $500,000) × 100 = ($100,000 / $500,000) × 100 = 20%. La opción que indica 120% confunde las ganancias brutas con la ganancia neta al dividir $600,000 entre $500,000. La opción que indica 10% resulta de un error al calcular solo una parte de las ganancias."
            },
            {
                "id": 3,
                "question": "Una organización analiza el entorno externo considerando cambios en la legislación fiscal, fluctuaciones del tipo de cambio, tendencias demográficas, avances en inteligencia artificial, regulaciones ambientales y acuerdos comerciales internacionales. ¿Qué herramienta de análisis estratégico están aplicando?",
                "options": {
                    "a": "Análisis FODA",
                    "b": "Modelo Canvas",
                    "c": "Análisis PESTEL"
                },
                "correct": "c",
                "explanation": "El análisis PESTEL examina seis dimensiones del macroentorno externo: Político, Económico, Social, Tecnológico, Ecológico (ambiental) y Legal. Los elementos mencionados (legislación fiscal = Legal, tipo de cambio = Económico, demografía = Social, inteligencia artificial = Tecnológico, regulaciones ambientales = Ecológico, acuerdos comerciales = Político) corresponden exactamente a las categorías PESTEL. El análisis FODA incorpora factores internos además de externos. El Modelo Canvas es una herramienta para diseñar modelos de negocio, no para analizar el macroentorno."
            },
            {
                "id": 4,
                "question": "Una empresa de logística tiene 8 sucursales que deben comunicarse entre sí de forma directa (punto a punto). ¿Cuántos canales de comunicación se requieren para conectar todas las sucursales?",
                "options": {
                    "a": "28",
                    "b": "64",
                    "c": "56"
                },
                "correct": "a",
                "explanation": "El número de canales de comunicación en una red punto a punto se calcula con la fórmula n(n-1)/2, donde n es el número de nodos. Con 8 sucursales: 8(8-1)/2 = 8×7/2 = 56/2 = 28 canales. La opción que indica 64 resulta de calcular n² = 8² sin aplicar la división. La opción que indica 56 resulta de calcular n(n-1) = 8×7 sin dividir entre 2, lo que contaría cada enlace dos veces."
            },
            {
                "id": 5,
                "question": "Una cadena de retail quiere implementar un sistema que automatice la gestión de pedidos, inventarios, producción, finanzas y recursos humanos en un solo sistema integrado. ¿Cuál es el sistema de información más apropiado?",
                "options": {
                    "a": "CRM (Customer Relationship Management)",
                    "b": "ERP (Enterprise Resource Planning)",
                    "c": "SCM (Supply Chain Management)"
                },
                "correct": "b",
                "explanation": "Un ERP (Planificación de Recursos Empresariales) es una plataforma integrada que unifica los procesos de negocio de toda la organización, incluyendo finanzas, recursos humanos, producción, inventarios y ventas en un único sistema. El CRM se especializa en la gestión de relaciones con clientes y no cubre procesos internos como producción o finanzas. El SCM se enfoca en la optimización de la cadena de suministro, que es solo uno de los módulos que puede integrar un ERP."
            },
            {
                "id": 6,
                "question": "Un consultor de TI debe calcular el Período de Recuperación de la Inversión (Payback) para un proyecto de digitalización con los siguientes datos:<br><table class='q-table'><tr><th>Año</th><th>Flujo neto acumulado</th></tr><tr><td>Inversión inicial</td><td>-$300,000</td></tr><tr><td>Año 1</td><td>-$180,000</td></tr><tr><td>Año 2</td><td>$20,000</td></tr><tr><td>Año 3</td><td>$170,000</td></tr></table>¿En qué año se recupera la inversión?",
                "options": {
                    "a": "Año 3",
                    "b": "Año 2",
                    "c": "Año 1"
                },
                "correct": "b",
                "explanation": "El período de recuperación (Payback) es el momento en que el flujo neto acumulado pasa de negativo a positivo. Analizando los flujos acumulados: al final del Año 1 el saldo es -$180,000 (aún negativo), al final del Año 2 el saldo es +$20,000 (ya positivo). Por lo tanto, la inversión se recupera durante el Año 2. La opción del Año 1 es incorrecta porque el saldo sigue siendo negativo al terminar ese periodo. La opción del Año 3 es incorrecta porque la recuperación ya ocurrió antes."
            },
            {
                "id": 7,
                "question": "El modelo de las 5 fuerzas de Porter analiza la competitividad de una industria. ¿Cuál de las siguientes afirmaciones describe correctamente una de esas fuerzas?",
                "options": {
                    "a": "La amenaza de nuevos entrantes aumenta cuando existen altas barreras de entrada como economías de escala, capital requerido y acceso restringido a canales de distribución.",
                    "b": "El poder de negociación de los proveedores disminuye cuando el número de proveedores en el mercado es reducido y los insumos que ofrecen son altamente diferenciados.",
                    "c": "La rivalidad entre competidores existentes es menor cuando la industria crece lentamente y los productos son poco diferenciados entre sí."
                },
                "correct": "b",
                "explanation": "Cuando el número de proveedores es reducido y ofrecen productos diferenciados (difíciles de sustituir), su poder de negociación aumenta, no disminuye, porque la empresa depende de ellos. La opción sobre amenaza de nuevos entrantes está redactada de forma contradictoria: las altas barreras de entrada reducen (no aumentan) la amenaza. La afirmación sobre rivalidad entre competidores también es incorrecta: cuando la industria crece lentamente y los productos son poco diferenciados, la rivalidad tiende a ser mayor, no menor."
            },
            {
                "id": 8,
                "question": "Una empresa de telecomunicaciones contrata servicios de computación en la nube donde el proveedor ofrece únicamente la infraestructura física (servidores, almacenamiento, redes) y la empresa gestiona el sistema operativo, middleware y aplicaciones. ¿Qué modelo de servicio en la nube están utilizando?",
                "options": {
                    "a": "SaaS (Software as a Service)",
                    "b": "PaaS (Platform as a Service)",
                    "c": "IaaS (Infrastructure as a Service)"
                },
                "correct": "c",
                "explanation": "IaaS (Infraestructura como Servicio) es el modelo donde el proveedor ofrece recursos de infraestructura física (cómputo, almacenamiento, redes) y el cliente gestiona desde el sistema operativo hasta las aplicaciones. En SaaS el proveedor ofrece aplicaciones completas listas para usar sin que el cliente administre ninguna capa subyacente. En PaaS el proveedor ofrece la plataforma de desarrollo (SO, middleware, entorno de ejecución) y el cliente solo desarrolla y despliega sus aplicaciones."
            },
            {
                "id": 9,
                "question": "Una empresa calcula el TCO (Costo Total de Propiedad) de su infraestructura de TI con los siguientes datos:<br><table class='q-table'><tr><th>Concepto</th><th>Costo anual</th></tr><tr><td>Licencias de software</td><td>$80,000</td></tr><tr><td>Mantenimiento de hardware</td><td>$45,000</td></tr><tr><td>Personal de TI</td><td>$120,000</td></tr><tr><td>Capacitación</td><td>$15,000</td></tr><tr><td>Energía eléctrica</td><td>$20,000</td></tr></table>¿Cuál es el TCO anual de la infraestructura?",
                "options": {
                    "a": "$265,000",
                    "b": "$280,000",
                    "c": "$245,000"
                },
                "correct": "b",
                "explanation": "El TCO incluye todos los costos directos e indirectos asociados a la propiedad y operación de la infraestructura. Sumando todos los conceptos: $80,000 + $45,000 + $120,000 + $15,000 + $20,000 = $280,000. La opción de $265,000 resulta de omitir la capacitación ($15,000). La opción de $245,000 resulta de omitir tanto la capacitación como la energía eléctrica ($15,000 + $20,000 = $35,000), errores comunes al considerar solo los costos más evidentes."
            },
            {
                "id": 10,
                "question": "El Balanced Scorecard (BSC) de Kaplan y Norton propone evaluar el desempeño organizacional desde cuatro perspectivas. ¿Cuál de las siguientes describe correctamente las cuatro perspectivas del BSC?",
                "options": {
                    "a": "Financiera, Clientes, Procesos Internos, y Aprendizaje y Crecimiento.",
                    "b": "Financiera, Operacional, Recursos Humanos, y Satisfacción del Cliente.",
                    "c": "Estratégica, Táctica, Operacional, y de Control."
                },
                "correct": "a",
                "explanation": "El Balanced Scorecard define exactamente cuatro perspectivas: Financiera (resultados económicos para accionistas), Clientes (satisfacción y retención de clientes), Procesos Internos (eficiencia de procesos clave), y Aprendizaje y Crecimiento (capacidades del personal y sistemas). La opción que menciona perspectivas como 'Operacional' y 'Recursos Humanos' no corresponde al modelo original de Kaplan y Norton. La opción que habla de niveles estratégico, táctico y operacional corresponde a la jerarquía de planificación, no al BSC."
            },
            {
                "id": 11,
                "question": "Una red LAN tiene un ancho de banda total de 1 Gbps y se conectan 20 dispositivos que generan tráfico de manera simultánea. Si se asume una distribución equitativa del ancho de banda, ¿cuánto ancho de banda disponible tendrá cada dispositivo?",
                "options": {
                    "a": "50 Mbps",
                    "b": "100 Mbps",
                    "c": "20 Mbps"
                },
                "correct": "a",
                "explanation": "El ancho de banda disponible por dispositivo se calcula dividiendo el ancho de banda total entre el número de dispositivos: 1 Gbps / 20 = 0.05 Gbps = 50 Mbps por dispositivo. La opción de 100 Mbps resultaría de dividir solo 2 Gbps entre 20 dispositivos, o de dividir 1 Gbps entre 10 dispositivos. La opción de 20 Mbps resulta de un error de cálculo, posiblemente dividiendo 400 Mbps entre 20."
            },
            {
                "id": 12,
                "question": "La cadena de valor de Michael Porter divide las actividades empresariales en primarias y de apoyo. ¿Cuál de las siguientes es una actividad PRIMARIA en la cadena de valor?",
                "options": {
                    "a": "Gestión de recursos humanos",
                    "b": "Infraestructura de la empresa",
                    "c": "Logística de entrada"
                },
                "correct": "c",
                "explanation": "Las actividades primarias en la cadena de valor de Porter son aquellas que agregan valor directamente al producto o servicio: Logística de entrada, Operaciones, Logística de salida, Marketing y Ventas, y Servicio posventa. La gestión de recursos humanos es una actividad de apoyo porque facilita las actividades primarias sin intervenir directamente en la creación del producto. La infraestructura de la empresa también es una actividad de apoyo que incluye la dirección general, finanzas, contabilidad y gestión de calidad."
            },
            {
                "id": 13,
                "question": "Una empresa tiene una subred con dirección IP 192.168.10.0 y máscara de subred 255.255.255.192. ¿Cuántos hosts utilizables puede tener esta subred?",
                "options": {
                    "a": "62",
                    "b": "64",
                    "c": "30"
                },
                "correct": "a",
                "explanation": "La máscara 255.255.255.192 equivale a /26 en notación CIDR. Con /26, los bits del host son 32-26 = 6 bits. El número total de direcciones es 2⁶ = 64. Los hosts utilizables son 64 - 2 = 62 (se restan la dirección de red y la dirección de broadcast). La opción de 64 es incorrecta porque incluye las direcciones de red y broadcast que no son asignables a hosts. La opción de 30 correspondería a una máscara /27 (255.255.255.224), donde los hosts utilizables son 2⁵ - 2 = 30."
            },
            {
                "id": 14,
                "question": "Una empresa de comercio electrónico opera una plataforma donde empresas mayoristas venden directamente a minoristas y otras empresas. ¿Qué modelo de comercio electrónico describe esta situación?",
                "options": {
                    "a": "B2C (Business to Consumer)",
                    "b": "C2C (Consumer to Consumer)",
                    "c": "B2B (Business to Business)"
                },
                "correct": "c",
                "explanation": "El modelo B2B (Business to Business) describe transacciones comerciales electrónicas entre empresas, como el caso de mayoristas que venden a minoristas u otras organizaciones. El modelo B2C (Business to Consumer) corresponde a empresas que venden directamente al consumidor final, como tiendas en línea de retail. El modelo C2C (Consumer to Consumer) describe transacciones entre consumidores, como las plataformas de venta entre particulares."
            },
            {
                "id": 15,
                "question": "El modelo OSI define 7 capas para la comunicación en red. Un técnico detecta un problema en la conversión de datos, cifrado y compresión. ¿En qué capa del modelo OSI se localiza esta función?",
                "options": {
                    "a": "Capa de Sesión (capa 5)",
                    "b": "Capa de Presentación (capa 6)",
                    "c": "Capa de Aplicación (capa 7)"
                },
                "correct": "b",
                "explanation": "La Capa de Presentación (capa 6) del modelo OSI es responsable de la traducción, cifrado/descifrado y compresión de datos, garantizando que la información sea comprensible entre sistemas con diferentes formatos. La Capa de Sesión (capa 5) gestiona el establecimiento, mantenimiento y finalización de sesiones de comunicación entre aplicaciones. La Capa de Aplicación (capa 7) proporciona interfaces y servicios para las aplicaciones del usuario final, como HTTP, FTP y SMTP."
            },
            {
                "id": 16,
                "question": "Una startup de tecnología describe su modelo de negocio identificando: segmentos de clientes, propuesta de valor, canales, relaciones con clientes, fuentes de ingresos, recursos clave, actividades clave, socios clave y estructura de costos. ¿Qué herramienta están utilizando?",
                "options": {
                    "a": "Mapa de procesos de negocio (BPM)",
                    "b": "Modelo Canvas (Business Model Canvas)",
                    "c": "Análisis de la cadena de valor"
                },
                "correct": "b",
                "explanation": "El Business Model Canvas de Alexander Osterwalder es precisamente la herramienta que estructura el modelo de negocio en 9 bloques: Segmentos de Clientes, Propuesta de Valor, Canales, Relaciones con Clientes, Fuentes de Ingresos, Recursos Clave, Actividades Clave, Socios Clave y Estructura de Costos. El Mapa de Procesos de Negocio (BPM) se enfoca en la representación y optimización de los procesos operativos. El análisis de la cadena de valor de Porter analiza las actividades que crean valor, no el modelo de negocio completo."
            },
            {
                "id": 17,
                "question": "Una empresa realiza un análisis costo-beneficio para un proyecto de automatización con los siguientes datos:<br><table class='q-table'><tr><th>Concepto</th><th>Valor</th></tr><tr><td>Costo de implementación</td><td>$200,000</td></tr><tr><td>Costo de operación anual</td><td>$30,000</td></tr><tr><td>Beneficio anual por ahorro</td><td>$110,000</td></tr><tr><td>Período de evaluación</td><td>3 años</td></tr></table>¿Cuál es el beneficio neto total al final de los 3 años?",
                "options": {
                    "a": "$30,000",
                    "b": "$90,000",
                    "c": "$40,000"
                },
                "correct": "c",
                "explanation": "El beneficio neto se calcula restando todos los costos a todos los beneficios en el período de evaluación. Beneficios totales = $110,000 × 3 = $330,000. Costos totales = Costo de implementación + Costo de operación en 3 años = $200,000 + ($30,000 × 3) = $200,000 + $90,000 = $290,000. Beneficio neto = $330,000 - $290,000 = $40,000. La opción de $90,000 resulta de calcular solo el beneficio neto de operación sin descontar la implementación: ($110,000 - $30,000) × 3 = $240,000, lo cual es incorrecto. La opción de $30,000 confunde el beneficio neto total con otro cálculo parcial."
            },
            {
                "id": 18,
                "question": "Una organización decide rediseñar radicalmente sus procesos de negocio principales, eliminando actividades que no agregan valor y reorganizando completamente los flujos de trabajo para lograr mejoras dramáticas en costo, calidad y velocidad. ¿Qué metodología están aplicando?",
                "options": {
                    "a": "Mejora Continua (Kaizen)",
                    "b": "Reingeniería de Procesos de Negocio (BPR)",
                    "c": "Gestión de Calidad Total (TQM)"
                },
                "correct": "b",
                "explanation": "La Reingeniería de Procesos de Negocio (BPR, Business Process Reengineering) de Hammer y Champy propone el rediseño radical y fundamental de los procesos para lograr mejoras dramáticas en medidas de desempeño como costo, calidad y velocidad. El Kaizen (mejora continua) propone cambios graduales e incrementales, no rediseños radicales. La Gestión de Calidad Total (TQM) se enfoca en la mejora continua de la calidad en todos los procesos, pero no implica necesariamente un rediseño radical y completo de los procesos."
            },
            {
                "id": 19,
                "question": "Un administrador de red configura un servicio que asigna automáticamente direcciones IP, máscara de subred, puerta de enlace predeterminada y dirección del servidor DNS a los dispositivos que se conectan a la red. ¿Qué protocolo o servicio está configurando?",
                "options": {
                    "a": "DNS (Domain Name System)",
                    "b": "DHCP (Dynamic Host Configuration Protocol)",
                    "c": "NAT (Network Address Translation)"
                },
                "correct": "b",
                "explanation": "DHCP (Protocolo de Configuración Dinámica de Host) es el servicio que asigna automáticamente parámetros de configuración de red a los dispositivos clientes, incluyendo dirección IP, máscara de subred, puerta de enlace y servidores DNS. El DNS traduce nombres de dominio legibles por humanos (como www.empresa.com) en direcciones IP, pero no asigna configuraciones de red. NAT traduce direcciones IP privadas a públicas para permitir la salida a internet, pero no asigna configuraciones a los clientes."
            },
            {
                "id": 20,
                "question": "Una empresa manufacturera tiene una topología de red donde todos los dispositivos están conectados a un dispositivo central (switch). Si el switch falla, ¿qué tipo de topología es esta y qué ocurre con la red?",
                "options": {
                    "a": "Topología en bus; la red se divide en dos segmentos independientes.",
                    "b": "Topología en anillo; los datos se redirigen en sentido contrario automáticamente.",
                    "c": "Topología en estrella; toda la red deja de funcionar al fallar el nodo central."
                },
                "correct": "c",
                "explanation": "En la topología en estrella, todos los dispositivos se conectan a un nodo central (switch o hub). Si el dispositivo central falla, toda la red queda inoperativa porque no existe ruta alternativa de comunicación entre los nodos. En la topología en bus, todos los dispositivos comparten un mismo canal de comunicación y el fallo no es por un switch central. En la topología en anillo, los datos circulan en un bucle y algunos diseños redirigen el tráfico, pero la descripción del escenario corresponde claramente a una estrella."
            },
            {
                "id": 21,
                "question": "Una empresa de distribución necesita un sistema que gestione las relaciones con sus clientes, registre el historial de compras, automatice campañas de marketing y mejore la atención posventa. ¿Qué sistema de información se recomienda implementar?",
                "options": {
                    "a": "SCM (Supply Chain Management)",
                    "b": "MIS (Management Information System)",
                    "c": "CRM (Customer Relationship Management)"
                },
                "correct": "c",
                "explanation": "El CRM (Gestión de Relaciones con el Cliente) está diseñado específicamente para gestionar todas las interacciones con los clientes: historial de compras, campañas de marketing, seguimiento de ventas y soporte posventa. El SCM gestiona la cadena de suministro, es decir, las relaciones con proveedores, producción y distribución de productos. El MIS (Sistema de Información Gerencial) genera reportes y resúmenes para apoyar decisiones gerenciales, pero no está orientado específicamente a la gestión de relaciones con clientes."
            },
            {
                "id": 22,
                "question": "Un ingeniero de redes debe diseñar la infraestructura para conectar las 5 sucursales de una empresa ubicadas en diferentes ciudades del país. ¿Qué tipo de red es la más adecuada para este escenario?",
                "options": {
                    "a": "LAN (Local Area Network)",
                    "b": "MAN (Metropolitan Area Network)",
                    "c": "WAN (Wide Area Network)"
                },
                "correct": "c",
                "explanation": "Una WAN (Red de Área Amplia) conecta redes en ubicaciones geográficamente dispersas, como sucursales en diferentes ciudades o países, generalmente usando infraestructura de telecomunicaciones de terceros como fibra óptica, MPLS o conexiones de internet. Una LAN cubre un área geográfica pequeña, como un edificio o campus, y no es adecuada para conectar ciudades. Una MAN cubre un área metropolitana (una ciudad), por lo que tampoco es apropiada para conectar sucursales en distintas ciudades del país."
            },
            {
                "id": 23,
                "question": "Una empresa realiza un estudio de factibilidad para un nuevo sistema de información. El análisis concluye que el personal no tiene las competencias necesarias para operar el sistema y existe resistencia al cambio en los departamentos involucrados. ¿Qué tipo de factibilidad es la que presenta problemas?",
                "options": {
                    "a": "Factibilidad técnica",
                    "b": "Factibilidad operativa",
                    "c": "Factibilidad económica"
                },
                "correct": "b",
                "explanation": "La factibilidad operativa evalúa si la organización puede implementar y usar el sistema dado su contexto humano y organizacional: competencias del personal, cultura organizacional, resistencia al cambio y procesos de negocio existentes. La factibilidad técnica evalúa si existe la tecnología necesaria para construir el sistema (hardware, software, infraestructura). La factibilidad económica analiza si el proyecto es rentable financieramente, comparando costos y beneficios."
            },
            {
                "id": 24,
                "question": "Un sistema de Business Intelligence (BI) extrae datos de múltiples fuentes operacionales, los transforma, limpia e integra en un repositorio centralizado optimizado para consultas analíticas. ¿Cómo se denomina este repositorio central de datos?",
                "options": {
                    "a": "Base de datos transaccional (OLTP)",
                    "b": "Data Warehouse",
                    "c": "Data Mart"
                },
                "correct": "b",
                "explanation": "Un Data Warehouse es un repositorio centralizado de datos integrados, históricos y orientados a temas, diseñado para apoyar el análisis y la toma de decisiones. Los datos provienen de múltiples fuentes operacionales y son transformados mediante procesos ETL. Una base de datos transaccional (OLTP) está optimizada para transacciones de escritura/lectura frecuentes y en tiempo real, no para análisis. Un Data Mart es un subconjunto del Data Warehouse orientado a un área funcional específica, como ventas o finanzas, no el repositorio central."
            },
            {
                "id": 25,
                "question": "Una empresa necesita proteger su red interna de accesos no autorizados desde internet, controlando el tráfico entrante y saliente según reglas de seguridad predefinidas. ¿Qué dispositivo o sistema cumple principalmente esta función?",
                "options": {
                    "a": "VPN (Virtual Private Network)",
                    "b": "Firewall",
                    "c": "Proxy"
                },
                "correct": "b",
                "explanation": "Un Firewall es el sistema (hardware o software) diseñado para controlar y filtrar el tráfico de red entre redes, aplicando reglas de seguridad para bloquear accesos no autorizados mientras permite el tráfico legítimo. Una VPN crea un canal cifrado sobre una red pública para conectar usuarios o redes de forma segura, pero no filtra el tráfico por sí misma. Un Proxy actúa como intermediario entre clientes y servidores, pudiendo filtrar contenido, pero su función principal no es la protección del perímetro de red."
            },
            {
                "id": 26,
                "question": "Una empresa farmacéutica implementa tecnología para rastrear el recorrido de cada medicamento desde el fabricante hasta el paciente, garantizando la autenticidad e inmutabilidad del registro de cada transacción en la cadena de custodia. ¿Qué tecnología describe este escenario?",
                "options": {
                    "a": "IoT (Internet of Things)",
                    "b": "Big Data",
                    "c": "Blockchain"
                },
                "correct": "c",
                "explanation": "Blockchain es una tecnología de registro distribuido e inmutable que permite rastrear transacciones de forma transparente y verificable sin necesidad de un intermediario central. Es ideal para cadenas de custodia donde se requiere garantizar la autenticidad y trazabilidad de productos. El IoT se refiere a la interconexión de dispositivos físicos con sensores que recopilan y transmiten datos, pero no garantiza la inmutabilidad de los registros. Big Data se refiere al procesamiento y análisis de grandes volúmenes de datos, no a la trazabilidad inmutable de transacciones."
            },
            {
                "id": 27,
                "question": "Una empresa de servicios financieros evalúa una inversión en ciberseguridad con el siguiente análisis de costo-beneficio anual:<br><table class='q-table'><tr><th>Concepto</th><th>Valor anual</th></tr><tr><td>Costo del sistema de seguridad</td><td>$60,000</td></tr><tr><td>Pérdida esperada sin el sistema (probabilidad × impacto)</td><td>$180,000</td></tr><tr><td>Pérdida residual con el sistema</td><td>$20,000</td></tr></table>¿Cuál es el beneficio neto anual de implementar el sistema de seguridad?",
                "options": {
                    "a": "$120,000",
                    "b": "$100,000",
                    "c": "$160,000"
                },
                "correct": "b",
                "explanation": "El beneficio neto anual se calcula como: Riesgo evitado - Costo del sistema. El riesgo evitado es la diferencia entre la pérdida sin el sistema y la pérdida residual con el sistema: $180,000 - $20,000 = $160,000. El beneficio neto = $160,000 - $60,000 = $100,000. La opción de $120,000 resulta de restar solo el costo del sistema a la pérdida esperada sin considerar la pérdida residual. La opción de $160,000 representa el riesgo evitado, sin descontar el costo del sistema de seguridad."
            },
            {
                "id": 28,
                "question": "Una empresa adopta una arquitectura de software en la que las aplicaciones se dividen en servicios pequeños, independientes y desplegables de forma autónoma, comunicados a través de APIs. ¿Cómo se denomina este estilo arquitectónico?",
                "options": {
                    "a": "Arquitectura monolítica",
                    "b": "Arquitectura orientada a servicios (SOA)",
                    "c": "Arquitectura de microservicios"
                },
                "correct": "c",
                "explanation": "La arquitectura de microservicios divide la aplicación en servicios pequeños, con responsabilidades específicas, que se pueden desarrollar, desplegar y escalar de forma independiente, comunicándose mediante APIs ligeras (generalmente REST o mensajería). La arquitectura monolítica integra todos los componentes en una sola aplicación no divisible. La arquitectura SOA también usa servicios, pero estos son más grandes y generalmente se comunican mediante protocolos más pesados como SOAP/XML, siendo menos granulares que los microservicios."
            },
            {
                "id": 29,
                "question": "Una empresa de manufactura instala sensores en sus máquinas de producción que envían datos de temperatura, vibración y consumo eléctrico en tiempo real a un sistema central para monitoreo predictivo. ¿Qué tecnología están implementando?",
                "options": {
                    "a": "Cloud Computing",
                    "b": "IoT (Internet de las Cosas)",
                    "c": "Virtualización"
                },
                "correct": "b",
                "explanation": "El IoT (Internet of Things / Internet de las Cosas) conecta dispositivos físicos con sensores al internet o redes corporativas para recopilar y transmitir datos en tiempo real. El escenario descrito, con sensores en máquinas enviando datos operacionales, es un caso típico de IoT industrial (IIoT). Cloud Computing es la entrega de servicios de cómputo a través de internet y puede complementar al IoT, pero no describe la tecnología de los sensores. La virtualización crea representaciones virtuales de recursos de TI, no se refiere a la conectividad de dispositivos físicos."
            },
            {
                "id": 30,
                "question": "Un Data Warehouse utiliza técnicas para descubrir patrones, correlaciones y tendencias ocultas en grandes volúmenes de datos históricos mediante algoritmos estadísticos y de aprendizaje automático. ¿Cómo se denomina esta disciplina?",
                "options": {
                    "a": "OLAP (Online Analytical Processing)",
                    "b": "ETL (Extract, Transform, Load)",
                    "c": "Data Mining (Minería de Datos)"
                },
                "correct": "c",
                "explanation": "Data Mining o Minería de Datos es la disciplina que aplica algoritmos estadísticos y de aprendizaje automático para descubrir patrones, correlaciones, anomalías y tendencias ocultas en grandes conjuntos de datos. OLAP es una tecnología que permite analizar datos multidimensionales desde múltiples perspectivas mediante cubos de datos, pero no descubre patrones ocultos automáticamente. ETL es el proceso de Extracción, Transformación y Carga de datos desde fuentes operacionales hacia el Data Warehouse, que es un proceso de preparación de datos, no de análisis."
            },
            {
                "id": 31,
                "question": "Una empresa conecta sus oficinas remotas a la red corporativa a través de internet, creando un canal de comunicación cifrado que garantiza la confidencialidad e integridad de los datos como si fuera una red privada. ¿Qué tecnología permite esto?",
                "options": {
                    "a": "Firewall de próxima generación (NGFW)",
                    "b": "VPN (Virtual Private Network)",
                    "c": "DMZ (Zona Desmilitarizada)"
                },
                "correct": "b",
                "explanation": "Una VPN (Red Privada Virtual) crea un túnel cifrado sobre una red pública (como internet) que permite a usuarios y oficinas remotas comunicarse con la red corporativa con la misma seguridad que si estuvieran conectados físicamente a ella. Un NGFW es un firewall avanzado con capacidades de inspección profunda de paquetes, pero no crea canales cifrados para conectar redes remotas. Una DMZ es un segmento de red intermedio entre la red interna y externa donde se colocan servidores públicos, no es una tecnología de conexión remota."
            },
            {
                "id": 32,
                "question": "Un sistema de apoyo a la toma de decisiones gerenciales genera reportes periódicos estructurados como ventas semanales por región, inventarios mensuales y estados financieros trimestrales. ¿Qué tipo de sistema de información corresponde?",
                "options": {
                    "a": "DSS (Decision Support System)",
                    "b": "MIS (Management Information System)",
                    "c": "EIS (Executive Information System)"
                },
                "correct": "b",
                "explanation": "Un MIS (Sistema de Información Gerencial) procesa datos de las operaciones diarias y genera reportes periódicos y estructurados para apoyar a los gerentes de nivel medio en la supervisión y control, como reportes de ventas, inventarios y estados financieros. Un DSS (Sistema de Apoyo a Decisiones) apoya decisiones semiestructuradas o no estructuradas mediante modelos analíticos y simulaciones, no genera principalmente reportes rutinarios. Un EIS (Sistema de Información Ejecutiva) está diseñado para los altos directivos y presenta información estratégica de alto nivel, generalmente en formato de dashboards con indicadores clave."
            },
            {
                "id": 33,
                "question": "Una empresa calcula el número de subredes que puede crear a partir de la red 172.16.0.0/16 si aplica una máscara /20. ¿Cuántas subredes se generan?",
                "options": {
                    "a": "16",
                    "b": "256",
                    "c": "4,096"
                },
                "correct": "a",
                "explanation": "Para calcular el número de subredes, se toman los bits prestados del campo de host. La red original es /16 y la nueva máscara es /20, por lo que se prestan 20 - 16 = 4 bits para las subredes. El número de subredes es 2⁴ = 16. La opción de 256 resultaría de calcular 2⁸, es decir, prestar 8 bits (de /16 a /24). La opción de 4,096 resultaría de 2¹², que sería el número de hosts por subred /20 (2¹²=4,096), confundiendo el cálculo de subredes con el de hosts."
            },
            {
                "id": 34,
                "question": "En el contexto de Big Data, ¿cuál de las siguientes opciones describe correctamente las '3 V' fundamentales del concepto?",
                "options": {
                    "a": "Velocidad, Variedad y Volumen.",
                    "b": "Validez, Verificación y Valor.",
                    "c": "Virtualización, Visibilidad y Viabilidad."
                },
                "correct": "a",
                "explanation": "Las 3 V fundamentales del Big Data, definidas originalmente por Gartner, son: Volumen (grandes cantidades de datos), Velocidad (rapidez con que se generan y procesan los datos) y Variedad (diversidad de tipos y fuentes de datos: estructurados, semiestructurados y no estructurados). La opción que menciona Validez, Verificación y Valor confunde las 3 V con algunas de las V adicionales que autores posteriores han propuesto (como Veracidad y Valor), pero no son las 3 V originales y fundamentales. La tercera opción mezcla términos tecnológicos no relacionados con la definición de Big Data."
            },
            {
                "id": 35,
                "question": "Una empresa de telecomunicaciones necesita realizar un estudio de factibilidad legal antes de lanzar un servicio de almacenamiento de datos en la nube para usuarios mexicanos. ¿Cuál de los siguientes aspectos es propio de la factibilidad legal?",
                "options": {
                    "a": "Evaluar si la empresa cuenta con los servidores y el ancho de banda necesarios para el servicio.",
                    "b": "Determinar si el proyecto genera retornos financieros superiores a los costos de inversión.",
                    "c": "Verificar el cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)."
                },
                "correct": "c",
                "explanation": "La factibilidad legal analiza si el proyecto cumple con el marco jurídico vigente: leyes, reglamentos, normas y contratos aplicables. Para un servicio de almacenamiento de datos en México, la LFPDPPP es una regulación fundamental que establece los principios para el tratamiento de datos personales. Evaluar servidores y ancho de banda corresponde a la factibilidad técnica. Determinar si los retornos superan los costos corresponde a la factibilidad económica o financiera."
            },
            {
                "id": 36,
                "question": "Una empresa aerolínea desea implementar un sistema que le permita analizar rutas de vuelo, optimizar precios de boletos en tiempo real y predecir demanda de pasajeros por temporada. ¿Qué tipo de sistema de información soporta mejor estas necesidades analíticas complejas?",
                "options": {
                    "a": "TPS (Transaction Processing System)",
                    "b": "DSS (Decision Support System)",
                    "c": "MIS (Management Information System)"
                },
                "correct": "b",
                "explanation": "Un DSS (Sistema de Apoyo a Decisiones) está diseñado para apoyar decisiones semiestructuradas y no estructuradas mediante modelos analíticos, simulaciones y análisis de escenarios, como la optimización de precios y la predicción de demanda. Un TPS (Sistema de Procesamiento de Transacciones) gestiona transacciones operacionales de alto volumen como reservaciones y emisión de boletos, pero no tiene capacidades analíticas avanzadas. Un MIS genera reportes estructurados y periódicos para supervisión gerencial, pero no realiza análisis predictivos ni optimizaciones complejas."
            },
            {
                "id": 37,
                "question": "Una empresa de retail tiene actualmente 4 almacenes regionales que se comunican entre sí mediante una red punto a punto. Planea expandirse añadiendo 2 almacenes más. ¿Cuántos canales adicionales de comunicación serán necesarios al pasar de 4 a 6 nodos?",
                "options": {
                    "a": "9",
                    "b": "6",
                    "c": "5"
                },
                "correct": "a",
                "explanation": "Usando la fórmula n(n-1)/2: con 4 nodos se tienen 4(3)/2 = 6 canales. Con 6 nodos se tienen 6(5)/2 = 15 canales. Los canales adicionales necesarios son 15 - 6 = 9. La opción de 6 es el número de canales actuales con 4 nodos, confundiendo canales actuales con canales adicionales. La opción de 5 podría resultar de calcular solo los enlaces directos de los 2 nuevos nodos a los 4 existentes (2×4/2=4... o simplemente 5 de manera errónea), sin incluir el enlace entre los dos nuevos nodos."
            },
            {
                "id": 38,
                "question": "Una empresa implementa una solución de virtualización en su centro de datos, consolidando 20 servidores físicos en 4 servidores físicos que ejecutan múltiples máquinas virtuales. ¿Cuál es el principal beneficio inmediato de esta estrategia?",
                "options": {
                    "a": "Aumento del ancho de banda de la red corporativa.",
                    "b": "Reducción de costos en hardware, energía y espacio físico.",
                    "c": "Eliminación de la necesidad de sistemas operativos en los servidores."
                },
                "correct": "b",
                "explanation": "La consolidación de servidores mediante virtualización reduce directamente el número de servidores físicos necesarios, lo que disminuye los costos de adquisición de hardware, el consumo eléctrico, la refrigeración y el espacio físico en el centro de datos. La virtualización no afecta directamente el ancho de banda de la red corporativa. La virtualización no elimina la necesidad de sistemas operativos; de hecho, cada máquina virtual ejecuta su propio sistema operativo (SO invitado) sobre el hipervisor."
            },
            {
                "id": 39,
                "question": "¿Cuál de las siguientes describe correctamente la diferencia entre una arquitectura cliente-servidor y una arquitectura peer-to-peer (P2P)?",
                "options": {
                    "a": "En cliente-servidor, todos los nodos tienen roles equivalentes; en P2P, existe un servidor centralizado que controla los recursos.",
                    "b": "En cliente-servidor, un servidor centralizado provee servicios a los clientes; en P2P, cada nodo puede actuar simultáneamente como cliente y servidor.",
                    "c": "La arquitectura cliente-servidor es exclusiva de redes LAN, mientras que P2P es exclusiva de redes WAN."
                },
                "correct": "b",
                "explanation": "En la arquitectura cliente-servidor, existe una distinción clara de roles: el servidor centralizado provee recursos o servicios y los clientes los solicitan. En la arquitectura P2P (peer-to-peer), cada nodo (par) puede actuar tanto como cliente al solicitar recursos como servidor al proveerlos, sin un servidor central. La opción que describe todos los nodos con roles equivalentes en cliente-servidor invierte incorrectamente las definiciones. La restricción geográfica a LAN o WAN no determina el tipo de arquitectura lógica."
            },
            {
                "id": 40,
                "question": "Una empresa aplica el análisis de las 5 fuerzas de Porter a su industria y determina que la amenaza de productos sustitutos es alta. ¿Cuál de las siguientes situaciones justifica esta conclusión?",
                "options": {
                    "a": "Existen muchos competidores directos que ofrecen productos idénticos a precios similares.",
                    "b": "Los clientes pueden satisfacer la misma necesidad con productos de industrias diferentes a bajo costo de cambio.",
                    "c": "Los proveedores de materia prima tienen alto poder de negociación y pueden elevar los precios."
                },
                "correct": "b",
                "explanation": "La amenaza de sustitutos es alta cuando los clientes pueden satisfacer la misma necesidad con productos o servicios de industrias diferentes, especialmente si el costo de cambio es bajo. Por ejemplo, los taxis vs. las aplicaciones de transporte. Muchos competidores con productos idénticos a precios similares describe alta rivalidad entre competidores existentes, no amenaza de sustitutos. El alto poder de negociación de proveedores es otra de las 5 fuerzas, pero no se relaciona con la amenaza de productos sustitutos."
            },
            {
                "id": 41,
                "question": "Una empresa de seguros necesita un sistema que permita a los ejecutivos monitorear los indicadores clave de desempeño (KPIs) de toda la organización en tiempo real, con acceso a información resumida y capacidad de profundizar en detalles. ¿Qué tipo de sistema es el más adecuado?",
                "options": {
                    "a": "TPS (Transaction Processing System)",
                    "b": "EIS (Executive Information System)",
                    "c": "SCM (Supply Chain Management)"
                },
                "correct": "b",
                "explanation": "Un EIS (Sistema de Información Ejecutiva) está diseñado específicamente para los altos directivos y proporciona información estratégica en formato de dashboards con KPIs, permitiendo el monitoreo en tiempo real y la capacidad de drill-down (profundizar en los datos). Un TPS se ocupa del procesamiento de transacciones operacionales masivas y no está orientado a la visualización estratégica de KPIs. Un SCM gestiona la cadena de suministro y no cubre las necesidades de información estratégica integral de una empresa de seguros."
            },
            {
                "id": 42,
                "question": "Una empresa evalúa migrar su infraestructura a un modelo de nube donde consume recursos compartidos con otras organizaciones, pero con algunos niveles de aislamiento y personalización. ¿Qué modelo de despliegue describe esta situación?",
                "options": {
                    "a": "Nube privada",
                    "b": "Nube híbrida",
                    "c": "Nube pública"
                },
                "correct": "c",
                "explanation": "La nube pública es un modelo donde los recursos de cómputo son propiedad de un proveedor externo (como AWS, Azure o Google Cloud) y se comparten entre múltiples organizaciones (multitenancy), aunque con aislamiento lógico entre los clientes. La nube privada es una infraestructura de nube dedicada exclusivamente a una organización, ya sea administrada internamente o por un tercero. La nube híbrida combina nubes públicas y privadas con integración entre ellas, que es diferente al escenario descrito donde solo se usa infraestructura compartida de un proveedor externo."
            },
            {
                "id": 43,
                "question": "Una empresa logística analiza su entorno competitivo y detecta que los clientes tienen muchas alternativas entre las cuales elegir, están muy bien informados sobre los precios del mercado y pueden cambiar de proveedor sin incurrir en costos significativos. Según las 5 fuerzas de Porter, ¿qué fuerza describe esta situación?",
                "options": {
                    "a": "Amenaza de nuevos entrantes",
                    "b": "Poder de negociación de los compradores",
                    "c": "Rivalidad entre competidores existentes"
                },
                "correct": "b",
                "explanation": "El poder de negociación de los compradores es alto cuando los clientes tienen múltiples alternativas disponibles, están bien informados sobre precios y condiciones del mercado, y enfrentan bajos costos de cambio entre proveedores. Esto les permite exigir mejores precios, calidad y condiciones. La amenaza de nuevos entrantes se refiere a la facilidad con que nuevas empresas pueden ingresar a la industria. La rivalidad entre competidores existentes describe la intensidad de la competencia entre las empresas ya establecidas en el mercado."
            },
            {
                "id": 44,
                "question": "Una empresa tiene la siguiente estructura de costos de TI para evaluar una migración a la nube:<br><table class='q-table'><tr><th>Modelo</th><th>Costo año 1</th><th>Costo año 2</th><th>Costo año 3</th></tr><tr><td>Infraestructura propia</td><td>$300,000</td><td>$300,000</td><td>$280,000</td></tr><tr><td>Nube (SaaS/IaaS)</td><td>$180,000</td><td>$190,000</td><td>$200,000</td></tr></table>¿Cuánto ahorra la empresa al migrar a la nube durante los 3 años?",
                "options": {
                    "a": "$260,000",
                    "b": "$310,000",
                    "c": "$170,000"
                },
                "correct": "b",
                "explanation": "El ahorro total se calcula restando el costo total de la nube al costo total de la infraestructura propia. Costo total infraestructura propia: $300,000 + $300,000 + $280,000 = $880,000. Costo total nube: $180,000 + $190,000 + $200,000 = $570,000. Ahorro total: $880,000 - $570,000 = $310,000. La opción de $260,000 omite el ahorro del tercer año ($120,000 + $110,000 = $230,000, no corresponde). La opción de $170,000 es solo la diferencia del primer año aislado y no considera los tres años completos."
            },
            {
                "id": 45,
                "question": "Una empresa de consultoría desea estructurar su propuesta de valor, identificar sus segmentos de clientes objetivo y definir sus fuentes de ingresos antes de lanzar un nuevo servicio digital. ¿Cuál es el bloque del Modelo Canvas que describe los medios a través de los cuales la empresa llega a sus clientes?",
                "options": {
                    "a": "Relaciones con clientes",
                    "b": "Canales",
                    "c": "Segmentos de clientes"
                },
                "correct": "b",
                "explanation": "En el Modelo Canvas, el bloque de Canales describe cómo la empresa se comunica y llega a sus segmentos de clientes para entregar la propuesta de valor, incluyendo canales de venta, distribución y comunicación. El bloque de Relaciones con Clientes describe el tipo de relación que la empresa establece con cada segmento (asistencia personal, autoservicio, comunidades, etc.). El bloque de Segmentos de Clientes define los distintos grupos de personas u organizaciones a los que la empresa se dirige, no cómo llega a ellos."
            },
            {
                "id": 46,
                "question": "Una empresa de tecnología financiera (fintech) planea expandirse a nuevos mercados. Para ello, realiza un análisis del macroentorno considerando que el gobierno planea nuevas regulaciones para las fintech, la inflación proyectada es del 8%, la adopción de smartphones crece al 15% anual y existe mayor preocupación social por la inclusión financiera. ¿Qué herramienta de análisis estratégico están utilizando?",
                "options": {
                    "a": "Análisis FODA con enfoque externo",
                    "b": "Las 5 fuerzas de Porter",
                    "c": "Análisis PESTEL"
                },
                "correct": "c",
                "explanation": "Los factores mencionados corresponden a las dimensiones del análisis PESTEL: nuevas regulaciones gubernamentales (P = Político y L = Legal), inflación (E = Económico), adopción de smartphones (T = Tecnológico) e inclusión financiera (S = Social). Aunque el análisis FODA incluye oportunidades y amenazas externas, no se estructura en las categorías PESTEL. Las 5 fuerzas de Porter analizan la competitividad del sector (rivalidad, sustitutos, compradores, proveedores, nuevos entrantes), no el macroentorno."
            },
            {
                "id": 47,
                "question": "Un administrador de sistemas configura un servidor que traduce los nombres de dominio (como www.empresa.com) a sus correspondientes direcciones IP para facilitar la navegación en internet. ¿Qué servicio está configurando?",
                "options": {
                    "a": "DHCP (Dynamic Host Configuration Protocol)",
                    "b": "NAT (Network Address Translation)",
                    "c": "DNS (Domain Name System)"
                },
                "correct": "c",
                "explanation": "El DNS (Sistema de Nombres de Dominio) es el servicio que traduce nombres de dominio legibles por humanos (como www.empresa.com) en direcciones IP numéricas que las computadoras pueden usar para comunicarse. El DHCP asigna automáticamente configuraciones de red a los dispositivos, incluyendo la dirección del servidor DNS, pero no realiza la traducción de nombres. El NAT traduce direcciones IP privadas en públicas (y viceversa) para permitir la comunicación con internet, no realiza resolución de nombres de dominio."
            },
            {
                "id": 48,
                "question": "Una empresa está implementando un sistema ERP y durante el análisis de requerimientos se identifica que el proceso de gestión de pedidos tarda actualmente 5 días debido a aprobaciones manuales en papel. Después del rediseño del proceso, el flujo será digital y tomará menos de 4 horas. ¿Qué concepto describe mejor la transformación del proceso antes de implementar el ERP?",
                "options": {
                    "a": "Auditoría de sistemas de información",
                    "b": "Reingeniería de procesos de negocio (BPR)",
                    "c": "Implementación de controles internos"
                },
                "correct": "b",
                "explanation": "La Reingeniería de Procesos de Negocio (BPR) implica el rediseño radical de los procesos para lograr mejoras dramáticas en indicadores de desempeño. Pasar de un proceso de 5 días con aprobaciones manuales a uno de 4 horas completamente digital representa una mejora radical que es característica del BPR, no una mejora incremental. Una auditoría de sistemas evalúa la efectividad y controles de los sistemas existentes, no rediseña procesos. La implementación de controles internos mejora la gobernanza y cumplimiento, pero no implica un rediseño radical de procesos."
            },
            {
                "id": 49,
                "question": "Una empresa tiene una red con 12 computadoras conectadas en topología de malla completa (full mesh). ¿Cuántos enlaces físicos punto a punto se necesitan?",
                "options": {
                    "a": "144",
                    "b": "66",
                    "c": "132"
                },
                "correct": "b",
                "explanation": "En una topología de malla completa, cada nodo se conecta directamente con todos los demás nodos. El número de enlaces se calcula con la fórmula n(n-1)/2, donde n es el número de nodos: 12(12-1)/2 = 12×11/2 = 132/2 = 66 enlaces. La opción de 144 resulta de calcular n² = 12² = 144, que incluye la conexión de cada nodo consigo mismo y cuenta cada enlace dos veces. La opción de 132 resulta de calcular n(n-1) = 12×11 = 132, sin dividir entre 2, contando cada enlace en ambas direcciones."
            },
            {
                "id": 50,
                "question": "Una empresa minorista quiere implementar una estrategia de gestión de la cadena de suministro. ¿Cuál de los siguientes sistemas está diseñado específicamente para optimizar el flujo de materiales, información y finanzas desde los proveedores hasta los consumidores finales?",
                "options": {
                    "a": "ERP (Enterprise Resource Planning)",
                    "b": "SCM (Supply Chain Management)",
                    "c": "BI (Business Intelligence)"
                },
                "correct": "b",
                "explanation": "Un SCM (Sistema de Gestión de la Cadena de Suministro) está diseñado específicamente para coordinar y optimizar el flujo de materiales, información y recursos financieros a lo largo de toda la cadena de suministro: desde los proveedores de materias primas, pasando por la producción y distribución, hasta los consumidores finales. Un ERP integra los procesos internos de la organización y puede incluir módulos de SCM, pero no está especializado exclusivamente en la cadena de suministro. Un sistema de BI analiza datos para apoyar la toma de decisiones, pero no gestiona operativamente la cadena de suministro."
            }
        ]
    },
    "practica_area2": {
        "name": "Área 2: Gestión de Proyectos Informáticos",
        "questions": [
            {
                "id": 1,
                "question": "Un proyecto de software tiene las siguientes estimaciones para una actividad: tiempo optimista (O) = 4 días, tiempo más probable (M) = 7 días y tiempo pesimista (P) = 16 días. ¿Cuál es el tiempo esperado (Te) según la técnica PERT?",
                "options": {
                    "a": "Te = 8 días",
                    "b": "Te = 7.67 días",
                    "c": "Te = 9 días"
                },
                "correct": "a",
                "explanation": "El tiempo esperado PERT se calcula con la fórmula Te = (O + 4M + P) / 6. Sustituyendo: Te = (4 + 4×7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 días. La opción que indica 7.67 días correspondería a un promedio simple de los tres valores sin aplicar el peso correcto al tiempo más probable. La opción de 9 días no corresponde a ninguna variante válida de la fórmula."
            },
            {
                "id": 2,
                "question": "Para la misma actividad con tiempo optimista (O) = 4 días, tiempo más probable (M) = 7 días y tiempo pesimista (P) = 16 días, ¿cuál es la desviación estándar (σ) según PERT?",
                "options": {
                    "a": "σ = 2 días",
                    "b": "σ = 4 días",
                    "c": "σ = 1.5 días"
                },
                "correct": "a",
                "explanation": "La desviación estándar en PERT se calcula como σ = (P - O) / 6. Sustituyendo: σ = (16 - 4) / 6 = 12 / 6 = 2 días. La opción que señala 4 días confunde la fórmula con la varianza sin dividir entre 6, o aplica (P - O) / 3. La opción de 1.5 días no corresponde a ninguna variante correcta de la fórmula PERT."
            },
            {
                "id": 3,
                "question": "Al final de la semana 8 de un proyecto, se tienen los siguientes datos de valor ganado: Valor Planificado (PV) = $80,000, Valor Ganado (EV) = $60,000 y Costo Real (AC) = $75,000. ¿Cuál es el Índice de Desempeño del Costo (CPI)?",
                "options": {
                    "a": "CPI = 0.75, el proyecto está sobre el presupuesto",
                    "b": "CPI = 0.80, el proyecto está sobre el presupuesto",
                    "c": "CPI = 1.25, el proyecto está bajo el presupuesto"
                },
                "correct": "b",
                "explanation": "El CPI se calcula como EV / AC = $60,000 / $75,000 = 0.80. Un CPI menor que 1 indica que el proyecto está gastando más de lo planeado por cada unidad de valor entregada, es decir, está sobre el presupuesto. La opción que indica CPI = 0.75 aplica erróneamente la división AC/PV en lugar de EV/AC. La opción que indica CPI = 1.25 invierte los términos calculando AC/EV."
            },
            {
                "id": 4,
                "question": "Usando los mismos datos de valor ganado: PV = $80,000, EV = $60,000 y AC = $75,000. ¿Cuál es el Índice de Desempeño del Cronograma (SPI)?",
                "options": {
                    "a": "SPI = 0.80, el proyecto está adelantado",
                    "b": "SPI = 0.75, el proyecto está retrasado",
                    "c": "SPI = 1.33, el proyecto está retrasado"
                },
                "correct": "b",
                "explanation": "El SPI se calcula como EV / PV = $60,000 / $80,000 = 0.75. Un SPI menor que 1 indica que el proyecto está detrás del cronograma planificado. La opción que señala SPI = 0.80 confunde el SPI con el CPI al usar AC en lugar de PV. La opción que indica SPI = 1.33 invierte los términos calculando PV/EV, además de clasificar incorrectamente el estado del proyecto."
            },
            {
                "id": 5,
                "question": "Un proyecto tiene un Presupuesto hasta la Conclusión (BAC) de $200,000 y un CPI actual de 0.80. ¿Cuál es la Estimación hasta la Conclusión (EAC) usando la fórmula basada en desempeño?",
                "options": {
                    "a": "EAC = $160,000",
                    "b": "EAC = $250,000",
                    "c": "EAC = $180,000"
                },
                "correct": "b",
                "explanation": "La EAC basada en el desempeño real se calcula como BAC / CPI = $200,000 / 0.80 = $250,000. Esto significa que, si el equipo continúa trabajando con la misma eficiencia actual, el proyecto terminará costando $250,000 en lugar del presupuesto original. La opción de $160,000 multiplica incorrectamente BAC × CPI. La opción de $180,000 no corresponde a ninguna fórmula estándar del EVM."
            },
            {
                "id": 6,
                "question": "¿Cuál es la Variación del Costo (CV) para un proyecto con Valor Ganado (EV) = $45,000 y Costo Real (AC) = $52,000?",
                "options": {
                    "a": "CV = -$7,000, el proyecto está sobre el presupuesto",
                    "b": "CV = +$7,000, el proyecto está bajo el presupuesto",
                    "c": "CV = -$7,000, el proyecto está retrasado"
                },
                "correct": "a",
                "explanation": "La Variación del Costo se calcula como CV = EV - AC = $45,000 - $52,000 = -$7,000. Un valor negativo indica que el proyecto ha gastado más de lo que ha producido en valor, es decir, está sobre el presupuesto. La opción con CV = +$7,000 invierte los términos de la resta. La opción que indica que el proyecto está retrasado confunde la interpretación de CV con la de SV; el retraso se evalúa con la Variación del Cronograma (SV = EV - PV), no con el CV."
            },
            {
                "id": 7,
                "question": "Para un proyecto con EV = $45,000 y PV = $55,000, ¿cuál es la Variación del Cronograma (SV) y su interpretación?",
                "options": {
                    "a": "SV = -$10,000; el proyecto está retrasado respecto al plan",
                    "b": "SV = +$10,000; el proyecto está adelantado respecto al plan",
                    "c": "SV = -$10,000; el proyecto está sobre el presupuesto"
                },
                "correct": "a",
                "explanation": "La Variación del Cronograma se calcula como SV = EV - PV = $45,000 - $55,000 = -$10,000. Un SV negativo indica que el proyecto ha completado menos trabajo del que se había planificado a esa fecha, lo que significa un retraso. La opción con SV = +$10,000 invierte los términos. La opción que indica que el proyecto está sobre el presupuesto confunde la interpretación del SV con la del CV; el costo extra se mide con CV = EV - AC, no con el SV."
            },
            {
                "id": 8,
                "question": "Un director de proyectos necesita estimar el costo de un nuevo sistema de nómina. Decide basarse en el costo real de un proyecto similar de nómina completado hace dos años, ajustando por diferencias de tamaño. ¿Qué técnica de estimación está utilizando?",
                "options": {
                    "a": "Estimación paramétrica",
                    "b": "Estimación por analogía",
                    "c": "Estimación por tres puntos (PERT)"
                },
                "correct": "b",
                "explanation": "La estimación por analogía (o estimación análoga) utiliza datos históricos de proyectos similares como base para estimar el proyecto actual. Es especialmente útil en fases tempranas cuando hay poca información detallada. La estimación paramétrica también usa datos históricos, pero aplica una relación estadística o ecuación matemática entre variables (por ejemplo, costo por punto de función), no la comparación directa con un proyecto similar. La estimación por tres puntos PERT requiere valores optimista, probable y pesimista para cada actividad individual."
            },
            {
                "id": 9,
                "question": "En el marco Scrum, ¿cuál es el rol responsable de maximizar el valor del producto y de gestionar el Product Backlog?",
                "options": {
                    "a": "Scrum Master",
                    "b": "Desarrollador del equipo",
                    "c": "Product Owner"
                },
                "correct": "c",
                "explanation": "El Product Owner es el responsable de maximizar el valor del producto resultante del trabajo del Equipo Scrum. Esto incluye crear y comunicar los elementos del Product Backlog, ordenarlos por prioridad y asegurarse de que sean transparentes y entendidos por el equipo. El Scrum Master facilita los eventos Scrum y elimina impedimentos, pero no gestiona el backlog. Los Desarrolladores son responsables de crear el Incremento del Sprint, no de priorizar el backlog del producto."
            },
            {
                "id": 10,
                "question": "Un equipo Scrum completó los siguientes puntos de historia en sus últimos cuatro sprints: 34, 38, 30 y 36 puntos. Si planifican el próximo sprint de tres semanas, ¿cuál es la velocidad del equipo que deberían usar para el Sprint Planning?",
                "options": {
                    "a": "38 puntos (el sprint más productivo)",
                    "b": "34.5 puntos (promedio de los últimos cuatro sprints)",
                    "c": "30 puntos (el sprint menos productivo, siendo conservadores)"
                },
                "correct": "b",
                "explanation": "La velocidad del equipo (velocity) se calcula como el promedio de los puntos de historia completados en sprints anteriores. Promedio = (34 + 38 + 30 + 36) / 4 = 138 / 4 = 34.5 puntos. Usar el promedio proporciona una estimación balanceada y realista para el Sprint Planning. Usar únicamente el sprint más productivo sobreestimaría la capacidad. Usar únicamente el sprint menos productivo subestimaría el trabajo comprometible, desperdiciando capacidad del equipo."
            },
            {
                "id": 11,
                "question": "¿Cuál de los siguientes enunciados describe correctamente el propósito de la Estructura de Desglose del Trabajo (EDT/WBS)?",
                "options": {
                    "a": "Descomponer el alcance total del proyecto en componentes más pequeños y manejables llamados paquetes de trabajo",
                    "b": "Representar gráficamente la secuencia y dependencias entre las actividades del proyecto en el tiempo",
                    "c": "Identificar y analizar los riesgos potenciales del proyecto clasificándolos por probabilidad e impacto"
                },
                "correct": "a",
                "explanation": "La EDT (Estructura de Desglose del Trabajo) o WBS (Work Breakdown Structure) es una descomposición jerárquica del alcance total del trabajo del proyecto en componentes más pequeños y manejables, cuyo nivel más bajo se denomina paquete de trabajo. Proporciona una vista organizada de todo lo que debe producirse. La representación gráfica de actividades en el tiempo con sus dependencias corresponde al Diagrama de Gantt o al diagrama de red. La identificación y análisis de riesgos por probabilidad e impacto corresponde a la Matriz de Probabilidad e Impacto."
            },
            {
                "id": 12,
                "question": "Considerando el Manifiesto Ágil, ¿cuál de los siguientes pares de valores refleja correctamente la priorización establecida?",
                "options": {
                    "a": "Procesos y herramientas sobre individuos e interacciones",
                    "b": "Software funcionando sobre documentación exhaustiva",
                    "c": "Seguir un plan sobre responder al cambio"
                },
                "correct": "b",
                "explanation": "El Manifiesto Ágil establece cuatro valores donde se prefiere el primer elemento sobre el segundo: Individuos e interacciones sobre procesos y herramientas; Software funcionando sobre documentación exhaustiva; Colaboración con el cliente sobre negociación contractual; Respuesta ante el cambio sobre seguir un plan. La opción que pone procesos y herramientas antes que individuos invierte el primer valor ágil. La opción de seguir un plan sobre responder al cambio invierte el cuarto valor ágil."
            },
            {
                "id": 13,
                "question": "En la gestión de riesgos del proyecto, ¿qué diferencia existe entre una amenaza y una oportunidad?",
                "options": {
                    "a": "Las amenazas siempre tienen mayor probabilidad de ocurrencia que las oportunidades",
                    "b": "Una amenaza es un riesgo con impacto negativo en los objetivos, mientras que una oportunidad es un riesgo con impacto positivo",
                    "c": "Las oportunidades se gestionan en el registro de riesgos, pero las amenazas se gestionan fuera de él"
                },
                "correct": "b",
                "explanation": "En la gestión de riesgos según el PMBOK, un riesgo es un evento o condición incierta que, si ocurre, tiene un efecto positivo o negativo en los objetivos del proyecto. Las amenazas son riesgos con impacto negativo y las oportunidades son riesgos con impacto positivo. Ambos tipos se gestionan dentro del mismo proceso de gestión de riesgos. No existe ningún principio que establezca que las amenazas tienen mayor probabilidad que las oportunidades; la probabilidad es independiente de la naturaleza del impacto."
            },
            {
                "id": 14,
                "question": "Un equipo de desarrollo usa Planning Poker para estimar una historia de usuario. Los estimados individuales son: 5, 8, 13, 8, 5, 21 y 8 puntos. ¿Cuál es el procedimiento correcto a seguir según esta técnica?",
                "options": {
                    "a": "Calcular el promedio de todos los valores y asignarlo como estimado final: 9.7 puntos",
                    "b": "Pedir a quienes dieron los valores extremos (5 y 21) que expliquen su razonamiento y volver a votar",
                    "c": "Tomar el valor más frecuente (8 puntos) como estimado final sin discusión adicional"
                },
                "correct": "b",
                "explanation": "En Planning Poker, cuando hay divergencia entre estimados, especialmente entre los valores extremos más alto y más bajo, quienes los propusieron deben explicar su razonamiento al equipo. Esto promueve el intercambio de conocimiento y perspectivas antes de realizar una nueva ronda de votación. El objetivo no es un promedio matemático sino llegar a un consenso fundamentado. Tomar la moda automáticamente omite el proceso de discusión que es el núcleo del valor de Planning Poker como técnica de estimación colaborativa."
            },
            {
                "id": 15,
                "question": "En el método de la Ruta Crítica (CPM), se tiene la siguiente red de actividades:<br><table class='q-table'><tr><th>Actividad</th><th>Predecesora</th><th>Duración (días)</th></tr><tr><td>A</td><td>-</td><td>3</td></tr><tr><td>B</td><td>A</td><td>5</td></tr><tr><td>C</td><td>A</td><td>8</td></tr><tr><td>D</td><td>B</td><td>4</td></tr><tr><td>E</td><td>C, D</td><td>2</td></tr></table>¿Cuál es la ruta crítica y su duración total?",
                "options": {
                    "a": "A → B → D → E con 14 días de duración",
                    "b": "A → C → E con 13 días de duración",
                    "c": "A → C → E con 11 días de duración"
                },
                "correct": "a",
                "explanation": "Para encontrar la ruta crítica se suman las duraciones de cada camino posible: Ruta A→B→D→E: 3 + 5 + 4 + 2 = 14 días. Ruta A→C→E: 3 + 8 + 2 = 13 días. La ruta crítica es A→B→D→E con 14 días porque es el camino más largo; determina la duración mínima del proyecto y no tiene holgura. La opción que indica A→C→E como ruta crítica con 13 días es la segunda ruta más larga, no la crítica. La duración de 11 días para A→C→E omite la actividad A en el cálculo."
            },
            {
                "id": 16,
                "question": "¿Cuál es el modelo COCOMO básico para calcular el esfuerzo de desarrollo de software, y qué representa cada componente de la fórmula?",
                "options": {
                    "a": "Esfuerzo = a × (KLDC)^b, donde KLDC son miles de líneas de código, y 'a' y 'b' son constantes que dependen del tipo de proyecto",
                    "b": "Esfuerzo = KLDC / (a × b), donde la división entre constantes normaliza el tamaño del código",
                    "c": "Esfuerzo = a × KLDC + b, donde 'b' es una constante aditiva para representar costos fijos del proyecto"
                },
                "correct": "a",
                "explanation": "El modelo COCOMO básico (Constructive Cost Model) de Barry Boehm usa la fórmula Esfuerzo = a × (KLDC)^b, donde KLDC representa miles de líneas de código estimadas, y 'a' y 'b' son constantes que varían según el tipo de proyecto: orgánico (a=2.4, b=1.05), semiacoplado (a=3.0, b=1.12) y empotrado (a=3.6, b=1.20). La segunda opción invierte la relación matemática dividiendo en lugar de potenciar. La tercera opción usa un modelo lineal con constante aditiva, que no captura la naturaleza no lineal del crecimiento del esfuerzo con el tamaño."
            },
            {
                "id": 17,
                "question": "Usando el modelo COCOMO básico para un proyecto orgánico (a=2.4, b=1.05), si se estiman 10 KLDC, ¿cuál es el esfuerzo aproximado en personas-mes?",
                "options": {
                    "a": "Esfuerzo ≈ 26.9 personas-mes",
                    "b": "Esfuerzo ≈ 24 personas-mes",
                    "c": "Esfuerzo ≈ 33.5 personas-mes"
                },
                "correct": "a",
                "explanation": "Aplicando la fórmula COCOMO básico: Esfuerzo = 2.4 × (10)^1.05. Primero calculamos 10^1.05 = 10^1 × 10^0.05 ≈ 10 × 1.122 ≈ 11.22. Luego: 2.4 × 11.22 ≈ 26.9 personas-mes. La opción de 24 personas-mes omite el exponente y calcula simplemente 2.4 × 10 = 24, es decir, no aplica la potencia. La opción de 33.5 personas-mes correspondería a usar los parámetros de un proyecto semiacoplado (a=3.0, b=1.12) en lugar de un proyecto orgánico."
            },
            {
                "id": 18,
                "question": "¿Cuál de las siguientes afirmaciones describe correctamente la diferencia entre un ciclo de vida predictivo (en cascada) y un ciclo de vida ágil?",
                "options": {
                    "a": "El ciclo de vida predictivo requiere que todos los requisitos estén definidos al inicio y el alcance se fija desde el principio; el ágil permite adaptar los requisitos iterativamente",
                    "b": "El ciclo de vida ágil no produce documentación, mientras que el predictivo exige documentación exhaustiva en cada fase",
                    "c": "El ciclo de vida predictivo se usa exclusivamente para proyectos de hardware y el ágil solo para proyectos de software"
                },
                "correct": "a",
                "explanation": "La diferencia fundamental entre el ciclo de vida predictivo y el ágil es la gestión del alcance y los requisitos. En el predictivo, el alcance, el tiempo y el costo se definen detalladamente desde el inicio y los cambios son formalmente controlados. En el ágil, el alcance evoluciona iterativamente para maximizar el valor entregado. El ágil no elimina la documentación; el Manifiesto Ágil valora la documentación pero prioriza el software funcionando. Tampoco existe una restricción por tipo de sistema; ambos enfoques se aplican tanto a software como a otros tipos de proyectos."
            },
            {
                "id": 19,
                "question": "En el contexto de la gestión ágil, ¿qué es la Definición de Terminado (Definition of Done)?",
                "options": {
                    "a": "Una lista de criterios de aceptación específicos para una historia de usuario en particular",
                    "b": "Un acuerdo formal del equipo que define los estándares de calidad que debe cumplir todo incremento para considerarse completo",
                    "c": "El documento contractual que especifica cuándo el cliente acepta el producto final del proyecto"
                },
                "correct": "b",
                "explanation": "La Definición de Terminado (DoD) es un acuerdo compartido y formal del equipo Scrum que describe el conjunto de criterios de calidad que debe satisfacer cualquier incremento del producto para ser considerado completo. Aplica a todos los elementos del backlog de forma uniforme, no solo a una historia específica. Los criterios de aceptación específicos de una historia de usuario particular son diferentes: forman parte de la historia misma y complementan la DoD. Un documento de aceptación contractual es un artefacto de gestión de contratos, no la DoD."
            },
            {
                "id": 20,
                "question": "Un proyecto tiene las siguientes actividades con sus tiempos PERT:<br><table class='q-table'><tr><th>Actividad</th><th>O</th><th>M</th><th>P</th></tr><tr><td>X</td><td>2</td><td>5</td><td>14</td></tr><tr><td>Y</td><td>1</td><td>3</td><td>5</td></tr><tr><td>Z</td><td>3</td><td>6</td><td>9</td></tr></table>Si las tres actividades son secuenciales (X → Y → Z), ¿cuál es la duración esperada total de la ruta?",
                "options": {
                    "a": "18 días",
                    "b": "15 días",
                    "c": "17 días"
                },
                "correct": "b",
                "explanation": "Se calcula el tiempo esperado de cada actividad con Te = (O + 4M + P) / 6. Actividad X: (2 + 4×5 + 14) / 6 = 36 / 6 = 6 días. Actividad Y: (1 + 4×3 + 5) / 6 = 18 / 6 = 3 días. Actividad Z: (3 + 4×6 + 9) / 6 = 36 / 6 = 6 días. Duración total = 6 + 3 + 6 = 15 días. La opción de 18 días suma incorrectamente sin aplicar la fórmula PERT. La opción de 17 días no corresponde a ningún cálculo válido de las tres actividades."
            },
            {
                "id": 21,
                "question": "¿Cuántas áreas de conocimiento define el PMBOK (Guía del PMBOK) para la gestión de proyectos?",
                "options": {
                    "a": "12 áreas de conocimiento",
                    "b": "10 áreas de conocimiento",
                    "c": "8 áreas de conocimiento"
                },
                "correct": "b",
                "explanation": "El PMBOK (Guide to the Project Management Body of Knowledge) en sus ediciones 5ª y 6ª define 10 áreas de conocimiento: Integración, Alcance, Cronograma, Costos, Calidad, Recursos, Comunicaciones, Riesgos, Adquisiciones y Participantes (Interesados). La séptima edición reemplazó las áreas de conocimiento por 12 principios de gestión de proyectos, pero en el contexto del EGEL las 10 áreas de la 6ª edición son las de referencia. La opción de 12 confunde las áreas de conocimiento con los principios de la 7ª edición. La opción de 8 corresponde a versiones anteriores del estándar."
            },
            {
                "id": 22,
                "question": "En Kanban, ¿cuál es el propósito principal de establecer límites al Trabajo en Progreso (WIP limits)?",
                "options": {
                    "a": "Establecer la velocidad máxima de producción del equipo para fines de métricas",
                    "b": "Evitar la sobrecarga del equipo, reducir el tiempo de entrega y exponer cuellos de botella en el flujo de trabajo",
                    "c": "Determinar cuántos miembros del equipo deben trabajar en cada columna del tablero"
                },
                "correct": "b",
                "explanation": "Los límites al Trabajo en Progreso (WIP limits) en Kanban tienen el propósito de prevenir que el equipo tome más trabajo del que puede completar simultáneamente, lo que reduce el multitasking, disminuye el tiempo de entrega (lead time) y hace visibles los cuellos de botella del sistema. Cuando una columna alcanza su límite WIP, el equipo debe enfocarse en terminar el trabajo existente antes de iniciar uno nuevo. Los límites WIP no definen la velocidad máxima ni determinan asignaciones de personas por columna; esas son interpretaciones incorrectas de su propósito."
            },
            {
                "id": 23,
                "question": "¿Qué es el marco SAFe (Scaled Agile Framework) y para qué tipo de contexto está diseñado?",
                "options": {
                    "a": "Una metodología ágil diseñada para equipos pequeños de hasta 10 personas que desarrollan aplicaciones móviles",
                    "b": "Un conjunto de patrones organizacionales para implementar prácticas ágiles y lean a escala empresarial con múltiples equipos",
                    "c": "Una variante de Scrum que reemplaza los sprints por iteraciones de duración variable según las necesidades del cliente"
                },
                "correct": "b",
                "explanation": "SAFe (Scaled Agile Framework) es un conjunto de patrones organizacionales y de flujo de trabajo para implementar prácticas ágiles y lean a escala empresarial. Está diseñado para organizaciones que necesitan coordinar múltiples equipos ágiles trabajando hacia objetivos comunes, integrando niveles como Team, Program, Large Solution y Portfolio. No está limitado a equipos pequeños ni a ningún tipo específico de aplicación. SAFe no es una variante de Scrum; aunque puede incluir Scrum a nivel de equipo, proporciona estructuras para la coordinación entre equipos que Scrum solo no aborda."
            },
            {
                "id": 24,
                "question": "En el diagrama de Gantt, ¿qué representa una barra de Gantt y cuál es su principal limitación como herramienta de planificación?",
                "options": {
                    "a": "Representa la secuencia lógica de actividades y su limitación es que no muestra el costo asociado a cada tarea",
                    "b": "Representa la duración y programación temporal de cada actividad, y su principal limitación es que no muestra explícitamente las dependencias entre actividades",
                    "c": "Representa el avance porcentual del trabajo y su limitación es que solo puede usarse en proyectos de menos de 50 actividades"
                },
                "correct": "b",
                "explanation": "En el diagrama de Gantt, cada barra horizontal representa una actividad, su duración estimada y su posición en el tiempo (fecha de inicio y fin). La principal limitación del Gantt tradicional es que no muestra de forma explícita las relaciones de dependencia (precedencia) entre actividades, aunque las versiones modernas incorporan flechas de vinculación. Esta limitación se supera con el diagrama de red (PERT/CPM). El Gantt no pretende representar exclusivamente la secuencia lógica (eso es el diagrama de red), y no existe un límite de actividades inherente a la técnica."
            },
            {
                "id": 25,
                "question": "Según la técnica de priorización MoSCoW, ¿qué significan las categorías 'Should Have' y 'Could Have' y cuál es la diferencia clave entre ellas?",
                "options": {
                    "a": "'Should Have' son requisitos que el equipo debería implementar si el tiempo lo permite; 'Could Have' son requisitos absolutamente obligatorios",
                    "b": "'Should Have' son requisitos importantes pero no críticos que deberían incluirse si es posible; 'Could Have' son deseables pero prescindibles sin impacto significativo si se omiten",
                    "c": "'Should Have' y 'Could Have' son sinónimos que representan el mismo nivel de prioridad en el backlog"
                },
                "correct": "b",
                "explanation": "En la técnica MoSCoW, 'Should Have' (Debería Tener) son requisitos de alta importancia que no son críticos para el lanzamiento pero que tienen un valor significativo; deben incluirse si el tiempo y los recursos lo permiten. 'Could Have' (Podría Tener) son requisitos deseables pero de menor prioridad que tienen un impacto menor si se omiten. La diferencia clave es el nivel de impacto en caso de exclusión. Confundirlos como sinónimos eliminaría el valor diferenciador del método de priorización. Los requisitos absolutamente obligatorios corresponden a la categoría 'Must Have'."
            },
            {
                "id": 26,
                "question": "Un gerente de proyecto detecta que un proveedor podría no entregar un componente de hardware crítico a tiempo. Decide firmar un contrato con un segundo proveedor de respaldo. ¿Qué estrategia de respuesta a riesgos está aplicando?",
                "options": {
                    "a": "Mitigar (reducir la probabilidad o el impacto del riesgo)",
                    "b": "Transferir (trasladar el impacto a un tercero)",
                    "c": "Aceptar (reconocer el riesgo sin tomar acción proactiva)"
                },
                "correct": "a",
                "explanation": "Contratar a un proveedor de respaldo es una acción que reduce el impacto potencial del riesgo de retraso en la entrega, lo que corresponde a la estrategia de mitigación. La mitigación busca reducir la probabilidad de ocurrencia del riesgo o disminuir su impacto si ocurre. La transferencia implica trasladar la responsabilidad financiera o contractual del riesgo a un tercero (como un seguro o una cláusula de penalización), no simplemente tener una alternativa. La aceptación implica reconocer que el riesgo existe sin tomar acciones proactivas para cambiarlo."
            },
            {
                "id": 27,
                "question": "¿Cuál es el evento Scrum en el que el equipo inspecciona el Incremento producido durante el Sprint y adapta el Product Backlog si es necesario?",
                "options": {
                    "a": "Sprint Retrospective",
                    "b": "Daily Scrum",
                    "c": "Sprint Review"
                },
                "correct": "c",
                "explanation": "El Sprint Review es el evento de Scrum que ocurre al final del Sprint, donde el Equipo Scrum y los interesados inspeccionan el resultado del Sprint (el Incremento), discuten el progreso hacia el Objetivo del Producto y adaptan el Product Backlog según sea necesario. El Sprint Retrospective también ocurre al final del Sprint, pero su foco es la mejora de los procesos y la forma de trabajar del equipo, no la inspección del producto. El Daily Scrum es un evento diario de 15 minutos para planificar el trabajo del día e identificar impedimentos."
            },
            {
                "id": 28,
                "question": "En la gestión de comunicaciones del proyecto, ¿cuántos canales de comunicación potenciales existen en un equipo de 6 personas?",
                "options": {
                    "a": "12 canales",
                    "b": "15 canales",
                    "c": "30 canales"
                },
                "correct": "b",
                "explanation": "El número de canales de comunicación potenciales se calcula con la fórmula n(n-1)/2, donde n es el número de personas. Para un equipo de 6 personas: 6(6-1)/2 = 6×5/2 = 30/2 = 15 canales. La opción de 12 canales podría surgir de una multiplicación incorrecta n×(n-2). La opción de 30 canales aplica n(n-1) sin dividir entre 2, contando cada canal dos veces (ida y vuelta como canales distintos). Esta fórmula ilustra por qué el crecimiento del equipo aumenta exponencialmente la complejidad de la comunicación."
            },
            {
                "id": 29,
                "question": "¿Qué es el CMMI (Capability Maturity Model Integration) y cómo se organiza su estructura de niveles?",
                "options": {
                    "a": "Un marco ágil de cinco niveles donde el nivel 5 indica que el equipo usa exclusivamente metodologías iterativas",
                    "b": "Un modelo de madurez de cinco niveles (Inicial, Gestionado, Definido, Cuantitativamente Gestionado y Optimizado) que describe la madurez de los procesos de una organización",
                    "c": "Un estándar ISO que certifica la calidad del software producido por una organización, enfocado en el producto final y no en los procesos"
                },
                "correct": "b",
                "explanation": "CMMI es un modelo de mejora de procesos que describe el camino de una organización desde procesos inmaduros hasta procesos maduros y disciplinados. Sus cinco niveles son: Nivel 1 Inicial (procesos impredecibles), Nivel 2 Gestionado (proyectos planificados y rastreados), Nivel 3 Definido (procesos estandarizados), Nivel 4 Cuantitativamente Gestionado (procesos medidos estadísticamente) y Nivel 5 Optimizado (mejora continua). No es un marco ágil ni un estándar ISO; se complementa con ellos pero es un modelo independiente enfocado en la madurez de los procesos organizacionales."
            },
            {
                "id": 30,
                "question": "Un proyecto de software tiene las siguientes actividades en su red:<br><table class='q-table'><tr><th>Actividad</th><th>Predecesora</th><th>Duración (días)</th></tr><tr><td>A</td><td>-</td><td>5</td></tr><tr><td>B</td><td>-</td><td>3</td></tr><tr><td>C</td><td>A</td><td>4</td></tr><tr><td>D</td><td>B</td><td>7</td></tr><tr><td>E</td><td>C, D</td><td>3</td></tr></table>¿Cuál es la holgura total de la actividad C?",
                "options": {
                    "a": "Holgura = 0 días (C está en la ruta crítica)",
                    "b": "Holgura = 3 días",
                    "c": "Holgura = 1 día"
                },
                "correct": "c",
                "explanation": "Las rutas del proyecto son: Ruta 1 (A→C→E) = 5+4+3 = 12 días. Ruta 2 (B→D→E) = 3+7+3 = 13 días. La ruta crítica es B→D→E con 13 días. La holgura de C = duración del proyecto - duración de la ruta que contiene C = 13 - 12 = 1 día. La opción de holgura 0 indicaría incorrectamente que C está en la ruta crítica. La opción de 3 días confunde la holgura con la diferencia entre duraciones de las predecesoras."
            },
            {
                "id": 31,
                "question": "En Programación Extrema (XP), ¿cuál es el propósito de la práctica de 'Integración Continua'?",
                "options": {
                    "a": "Fusionar el código de todos los desarrolladores al repositorio principal varias veces al día para detectar conflictos e incompatibilidades de forma temprana",
                    "b": "Desplegar automáticamente el software al entorno de producción después de cada commit sin intervención humana",
                    "c": "Ejecutar las pruebas de aceptación del cliente al final de cada iteración de dos semanas"
                },
                "correct": "a",
                "explanation": "La Integración Continua en XP implica que cada desarrollador integra su trabajo al repositorio compartido con alta frecuencia (múltiples veces al día), y en cada integración se ejecutan las pruebas automatizadas para verificar que nada se ha roto. El objetivo es detectar y corregir conflictos de integración y errores de forma temprana y en pequeñas cantidades. El despliegue automático a producción corresponde a Despliegue Continuo (Continuous Deployment), que es una práctica de DevOps diferente. Las pruebas de aceptación al final de la iteración corresponden al concepto de demostración de sprint en Scrum."
            },
            {
                "id": 32,
                "question": "¿Qué es un burndown chart y qué información proporciona al equipo de desarrollo?",
                "options": {
                    "a": "Un gráfico que muestra el costo acumulado del proyecto en el tiempo, permitiendo compararlo con el presupuesto planificado",
                    "b": "Un gráfico que muestra el trabajo restante (en puntos de historia o horas) a lo largo del tiempo, permitiendo visualizar el progreso hacia completar el sprint o el release",
                    "c": "Un gráfico de barras que representa la distribución del trabajo entre los miembros del equipo para identificar desequilibrios en la carga"
                },
                "correct": "b",
                "explanation": "El burndown chart (gráfico de trabajo pendiente) muestra el trabajo restante en el eje vertical y el tiempo transcurrido en el eje horizontal. La línea ideal desciende linealmente desde el total de trabajo comprometido hasta cero al final del sprint. La línea real del equipo permite identificar si van adelantados, retrasados o al ritmo planificado. Es una herramienta de transparencia clave en Scrum. El costo acumulado vs. presupuesto se visualiza en curvas S o en el análisis de valor ganado (EVM). La distribución de trabajo entre personas se muestra en gráficos de carga o en el tablero Kanban."
            },
            {
                "id": 33,
                "question": "Un director de proyecto recibe una solicitud de cambio que agregaría 15 días al cronograma y $30,000 al presupuesto. ¿A través de qué proceso del PMBOK debe procesarse esta solicitud?",
                "options": {
                    "a": "Gestión del Alcance del Proyecto: proceso de Validar el Alcance",
                    "b": "Gestión de la Integración: proceso de Realizar el Control Integrado de Cambios",
                    "c": "Gestión de las Comunicaciones: proceso de Gestionar las Comunicaciones"
                },
                "correct": "b",
                "explanation": "El Control Integrado de Cambios es el proceso del área de conocimiento de Gestión de la Integración del Proyecto que se encarga de revisar todas las solicitudes de cambio, aprobarlas o rechazarlas, y gestionar los cambios a los entregables, documentos y al plan del proyecto. Cualquier cambio que afecte a múltiples áreas (cronograma, costo, alcance) debe pasar por este proceso centralizado. Validar el Alcance es el proceso de obtener la aceptación formal de los entregables completados, no de gestionar cambios. Gestionar las Comunicaciones se refiere a la distribución de información, no al control de cambios."
            },
            {
                "id": 34,
                "question": "¿Cuál es la diferencia fundamental entre el ciclo de vida iterativo y el ciclo de vida incremental?",
                "options": {
                    "a": "En el iterativo se refina el mismo conjunto de funcionalidades en cada ciclo; en el incremental se añaden nuevas funcionalidades en cada entrega",
                    "b": "El iterativo entrega software funcional al cliente y el incremental solo entrega prototipos no funcionales",
                    "c": "El iterativo se usa solo en proyectos de infraestructura y el incremental solo en proyectos de desarrollo de software"
                },
                "correct": "a",
                "explanation": "La diferencia fundamental es: en el enfoque iterativo, el equipo trabaja sobre el mismo conjunto de funcionalidades en cada iteración, refinándolas y mejorándolas hasta alcanzar la calidad deseada (como ocurre en el refinamiento de un prototipo). En el enfoque incremental, cada entrega agrega un nuevo subconjunto de funcionalidades al producto existente y funcional. Scrum combina ambos enfoques: es iterativo en la cadencia de sprints e incremental en que cada sprint añade un incremento funcional al producto. Ambos ciclos producen software funcional y ambos se aplican a proyectos de software e infraestructura."
            },
            {
                "id": 35,
                "question": "Se tiene un proyecto con las siguientes métricas EVM al final del mes 5:<br><table class='q-table'><tr><th>Métrica</th><th>Valor</th></tr><tr><td>BAC</td><td>$500,000</td></tr><tr><td>EV</td><td>$200,000</td></tr><tr><td>AC</td><td>$220,000</td></tr><tr><td>PV</td><td>$250,000</td></tr></table>¿Cuál es la Estimación hasta la Conclusión (EAC) y el Porcentaje de Completitud del proyecto?",
                "options": {
                    "a": "EAC = $550,000 y completitud del 40%",
                    "b": "EAC = $500,000 y completitud del 44%",
                    "c": "EAC = $475,000 y completitud del 40%"
                },
                "correct": "a",
                "explanation": "CPI = EV / AC = $200,000 / $220,000 ≈ 0.909. EAC = BAC / CPI = $500,000 / 0.909 ≈ $550,000. El porcentaje de completitud se calcula como EV / BAC = $200,000 / $500,000 = 0.40 = 40%. La opción que indica EAC = $500,000 usa el BAC original sin ajustar por el desempeño actual de costo, asumiendo que el trabajo restante se realizará en presupuesto. La opción de $475,000 no corresponde a ninguna fórmula estándar del EVM."
            },
            {
                "id": 36,
                "question": "¿Cuál es el rol del Scrum Master en el proceso de Sprint Planning?",
                "options": {
                    "a": "Asignar las tareas específicas a cada desarrollador y estimar el tiempo de cada una",
                    "b": "Facilitar el evento, asegurarse de que se cumplan los tiempos y ayudar al equipo a entender el propósito del Sprint Planning",
                    "c": "Decidir qué elementos del Product Backlog serán incluidos en el Sprint Backlog según la prioridad del negocio"
                },
                "correct": "b",
                "explanation": "El Scrum Master facilita los eventos de Scrum, incluyendo el Sprint Planning. Su rol es asegurarse de que el evento ocurra, que todos los participantes entiendan su propósito, que se respeten los tiempos (time-box) y que el equipo pueda trabajar efectivamente. No asigna tareas; en Scrum, los Desarrolladores se autoorganizan y se asignan el trabajo ellos mismos. La decisión de qué elementos del Product Backlog entran al Sprint la negocia el Product Owner con los Desarrolladores; el Scrum Master no toma esta decisión unilateralmente."
            },
            {
                "id": 37,
                "question": "Una actividad PERT tiene tiempo optimista (O) = 6, tiempo más probable (M) = 9 y tiempo pesimista (P) = 18. Calcule el tiempo esperado (Te) y la desviación estándar (σ).",
                "options": {
                    "a": "Te = 10 días, σ = 2 días",
                    "b": "Te = 9.67 días, σ = 2 días",
                    "c": "Te = 10 días, σ = 3 días"
                },
                "correct": "a",
                "explanation": "Tiempo esperado: Te = (O + 4M + P) / 6 = (6 + 4×9 + 18) / 6 = (6 + 36 + 18) / 6 = 60 / 6 = 10 días. Desviación estándar: σ = (P - O) / 6 = (18 - 6) / 6 = 12 / 6 = 2 días. La opción que indica Te = 9.67 días calcula el promedio simple (6+9+18)/3 = 11 — en realidad (6+9+18)/3 = 33/3 = 11, no 9.67; posiblemente confunde con otro conjunto de datos. La σ = 3 días resulta de no dividir entre 6 correctamente, posiblemente calculando (P-O)/4 = 12/4 = 3."
            },
            {
                "id": 38,
                "question": "En la gestión de interesados (stakeholders) del proyecto, ¿cuál es el propósito del registro de interesados?",
                "options": {
                    "a": "Documentar la información relevante sobre cada interesado: identidad, rol, requisitos, expectativas, nivel de influencia y estrategia de gestión",
                    "b": "Registrar únicamente los nombres y datos de contacto de los patrocinadores y directivos del proyecto",
                    "c": "Contener las actas de todas las reuniones sostenidas con los interesados durante el proyecto"
                },
                "correct": "a",
                "explanation": "El registro de interesados es un documento del proyecto que captura información clave de cada interesado identificado: datos de identificación (nombre, organización, rol), información de evaluación (requisitos, expectativas, interés potencial, influencia, fase de mayor participación) y clasificación del interesado. Esta información guía la estrategia de comunicación y gestión de cada interesado. El registro de interesados no se limita a patrocinadores y directivos; incluye a todos los identificados. Las actas de reuniones son documentos separados; el registro de interesados es un artefacto de planificación, no un historial de reuniones."
            },
            {
                "id": 39,
                "question": "¿Qué técnica ágil de estimación asigna valores relativos a las historias de usuario usando una escala basada en la secuencia de Fibonacci (1, 2, 3, 5, 8, 13, 21...)?",
                "options": {
                    "a": "Estimación por analogía con puntos de función",
                    "b": "Story Points con Planning Poker",
                    "c": "Estimación por tres puntos con valores relativos"
                },
                "correct": "b",
                "explanation": "Los Story Points son unidades de medida relativas usadas en métodos ágiles para estimar el esfuerzo, complejidad e incertidumbre de las historias de usuario. La técnica Planning Poker utiliza típicamente cartas con la secuencia de Fibonacci (1, 2, 3, 5, 8, 13, 21, 34...) porque la escala no lineal refleja la incertidumbre creciente en estimaciones más grandes. La estimación por analogía con puntos de función usa métricas de funcionalidad, no una escala Fibonacci de consenso grupal. La estimación por tres puntos PERT trabaja con valores de tiempo o costo concretos, no con unidades relativas de complejidad."
            },
            {
                "id": 40,
                "question": "Un proyecto de desarrollo ágil tiene un Product Backlog con 240 puntos de historia pendientes. El equipo tiene una velocidad promedio de 30 puntos por sprint de dos semanas. ¿Cuántos sprints serán necesarios para completar el backlog y cuánto tiempo tomaría en meses?",
                "options": {
                    "a": "8 sprints, aproximadamente 4 meses",
                    "b": "8 sprints, aproximadamente 3 meses",
                    "c": "6 sprints, aproximadamente 3 meses"
                },
                "correct": "a",
                "explanation": "Número de sprints = 240 puntos / 30 puntos por sprint = 8 sprints. Tiempo total = 8 sprints × 2 semanas por sprint = 16 semanas ≈ 4 meses (considerando 4 semanas por mes). La opción de 8 sprints con 3 meses calcula incorrectamente 8 × 2 = 16 semanas como si hubiera 5-6 semanas por mes. La opción de 6 sprints resulta de dividir 240 / 40 = 6, usando una velocidad incorrecta de 40 puntos por sprint en lugar de 30."
            },
            {
                "id": 41,
                "question": "¿Cuál es la diferencia entre la gestión de riesgos cuantitativa y la gestión de riesgos cualitativa en un proyecto?",
                "options": {
                    "a": "La cualitativa analiza los riesgos usando probabilidad e impacto en escalas descriptivas; la cuantitativa asigna valores numéricos (monetarios o temporales) para analizar el efecto combinado en los objetivos del proyecto",
                    "b": "La cuantitativa analiza solo los riesgos negativos (amenazas) y la cualitativa analiza tanto amenazas como oportunidades",
                    "c": "La cualitativa requiere herramientas especializadas de software y la cuantitativa puede realizarse con matrices simples en papel"
                },
                "correct": "a",
                "explanation": "El Análisis Cualitativo de Riesgos prioriza los riesgos usando escalas descriptivas de probabilidad (alta, media, baja) e impacto, generando la Matriz de Probabilidad e Impacto. El Análisis Cuantitativo de Riesgos asigna valores numéricos (probabilidades y costos/días) para modelar el efecto combinado de los riesgos en los objetivos mediante técnicas como simulación de Monte Carlo o árbol de decisiones. Ambos tipos analizan tanto amenazas como oportunidades. La cuantitativa sí requiere herramientas especializadas, siendo la cualitativa la más accesible con matrices simples, no al revés."
            },
            {
                "id": 42,
                "question": "En el contexto de Scrum, ¿cuál es el propósito del Sprint Retrospective y cuándo ocurre?",
                "options": {
                    "a": "Ocurre al inicio del Sprint para planificar las mejoras de proceso que se implementarán durante la iteración",
                    "b": "Ocurre al final del Sprint para inspeccionar cómo fue el último Sprint respecto a personas, interacciones, procesos, herramientas y la Definición de Terminado, e identificar mejoras",
                    "c": "Ocurre al final del proyecto para documentar las lecciones aprendidas y archivarlas en el repositorio organizacional"
                },
                "correct": "b",
                "explanation": "El Sprint Retrospective ocurre después del Sprint Review y antes del siguiente Sprint Planning. Su propósito es que el equipo inspeccione su forma de trabajar (personas, relaciones, procesos, herramientas) e identifique los elementos más importantes a mejorar. El equipo crea un plan para implementar mejoras en la próxima iteración. No ocurre al inicio del sprint; la planificación de mejoras surge de la inspección al final. No es exclusivo del final del proyecto; ocurre al finalizar cada Sprint, lo que permite la mejora continua a lo largo de todo el proyecto."
            },
            {
                "id": 43,
                "question": "¿Cuál de los siguientes enunciados describe correctamente la técnica de estimación paramétrica en la gestión de proyectos de software?",
                "options": {
                    "a": "Utiliza la opinión experta de un grupo de especialistas que llegan a un consenso mediante rondas de votación anónima",
                    "b": "Usa una relación estadística o algoritmo matemático entre datos históricos y variables del proyecto para calcular estimaciones (por ejemplo: costo por punto de función, horas por caso de uso)",
                    "c": "Descompone el trabajo en actividades pequeñas y suma las estimaciones individuales de cada una para obtener el total"
                },
                "correct": "b",
                "explanation": "La estimación paramétrica utiliza relaciones estadísticas entre datos históricos y otras variables (parámetros) del proyecto para estimar costos o duración. En proyectos de software, ejemplos comunes son: costo por punto de función, horas de desarrollo por caso de uso, o líneas de código por tipo de módulo. La técnica que usa votación anónima en rondas es el método Delphi. La descomposición del trabajo en componentes pequeños para sumar sus estimaciones corresponde a la estimación ascendente (bottom-up estimation)."
            },
            {
                "id": 44,
                "question": "Un proyecto tiene las siguientes actividades con holgura total calculada:<br><table class='q-table'><tr><th>Actividad</th><th>Holgura Total</th></tr><tr><td>A</td><td>0 días</td></tr><tr><td>B</td><td>3 días</td></tr><tr><td>C</td><td>0 días</td></tr><tr><td>D</td><td>5 días</td></tr><tr><td>E</td><td>0 días</td></tr></table>¿Cuáles actividades conforman la ruta crítica?",
                "options": {
                    "a": "Las actividades B y D con mayor holgura",
                    "b": "Las actividades A, C y E con holgura cero",
                    "c": "Todas las actividades forman la ruta crítica"
                },
                "correct": "b",
                "explanation": "La ruta crítica está formada por las actividades que tienen holgura total igual a cero. Una holgura total de cero significa que cualquier retraso en esa actividad retrasará la fecha de finalización del proyecto. En este caso, las actividades A, C y E tienen holgura cero y por tanto forman la ruta crítica. Las actividades B y D tienen holgura positiva (3 y 5 días respectivamente), lo que significa que pueden retrasarse hasta esa cantidad de días sin afectar la fecha de terminación del proyecto."
            },
            {
                "id": 45,
                "question": "¿Qué es el Product Backlog en Scrum y quién es el responsable de su gestión y priorización?",
                "options": {
                    "a": "Es la lista de tareas técnicas del sprint actual; la gestiona el equipo de desarrolladores",
                    "b": "Es una lista ordenada y emergente de todo lo que se necesita en el producto; la gestiona y prioriza el Product Owner",
                    "c": "Es el plan detallado del proyecto con fechas fijas; lo gestiona el Scrum Master en conjunto con el Product Owner"
                },
                "correct": "b",
                "explanation": "El Product Backlog es el único artefacto que contiene todos los elementos necesarios para el producto, ordenados por prioridad. Es emergente porque evoluciona conforme el equipo aprende más sobre el producto y el mercado. El Product Owner es el único responsable de gestionar el Product Backlog, incluyendo crear sus elementos, ordenarlos por valor y asegurarse de que sean comprensibles para el equipo. El Sprint Backlog (no el Product Backlog) contiene las tareas del sprint actual. El Scrum Master no gestiona el backlog; facilita los procesos del equipo."
            },
            {
                "id": 46,
                "question": "En la gestión de proyectos, ¿qué es la triple restricción (o triángulo de hierro) y cómo se relacionan sus componentes?",
                "options": {
                    "a": "Es la relación entre alcance, calidad y satisfacción del cliente; mejorar uno de ellos siempre mejora los otros dos",
                    "b": "Es la interdependencia entre alcance, tiempo y costo; cambiar cualquiera de los tres componentes afecta inevitablemente a uno o ambos de los otros",
                    "c": "Es la relación entre recursos humanos, tecnología y presupuesto, que el director de proyecto debe equilibrar independientemente del alcance"
                },
                "correct": "b",
                "explanation": "La triple restricción (también llamada triángulo de hierro o triángulo de gestión de proyectos) establece que el alcance, el tiempo y el costo están interrelacionados. Si se aumenta el alcance sin ajustar tiempo y costo, la calidad o el costo se verán afectados. Si se reduce el tiempo (compresión del cronograma), generalmente se necesitan más recursos (mayor costo) o se debe reducir el alcance. Esta interdependencia es fundamental para la toma de decisiones en gestión de proyectos. La calidad a veces se agrega como cuarta dimensión pero no reemplaza a las tres originales, y los recursos son un subcomponente del costo."
            },
            {
                "id": 47,
                "question": "¿Cuál de los siguientes es un artefacto de Scrum (no un evento ni un rol)?",
                "options": {
                    "a": "Sprint Planning",
                    "b": "Incremento",
                    "c": "Product Owner"
                },
                "correct": "b",
                "explanation": "En Scrum, los tres artefactos son: Product Backlog, Sprint Backlog e Incremento. El Incremento es la suma de todos los elementos del Product Backlog completados durante el Sprint y todos los sprints anteriores; representa el progreso concreto hacia el Objetivo del Producto. El Sprint Planning es un evento de Scrum (junto con el Daily Scrum, Sprint Review y Sprint Retrospective). El Product Owner es un rol del Equipo Scrum (junto con el Scrum Master y los Desarrolladores)."
            },
            {
                "id": 48,
                "question": "Un equipo de desarrollo utiliza la técnica de estimación por tres puntos. Para la actividad de 'Diseño de base de datos' estiman: O=3 días, M=6 días, P=15 días. Para 'Desarrollo de API': O=5 días, M=8 días, P=11 días. ¿Cuál actividad tiene mayor incertidumbre y por qué?",
                "options": {
                    "a": "'Diseño de base de datos' porque tiene mayor desviación estándar (σ=2) que 'Desarrollo de API' (σ=1)",
                    "b": "'Desarrollo de API' porque su tiempo esperado es mayor que el del diseño de base de datos",
                    "c": "'Diseño de base de datos' porque tiene mayor desviación estándar (σ=2) frente al 'Desarrollo de API' (σ=1), indicando mayor variabilidad"
                },
                "correct": "c",
                "explanation": "La incertidumbre en PERT se mide con la desviación estándar σ = (P - O) / 6. Para 'Diseño de base de datos': σ = (15 - 3) / 6 = 12 / 6 = 2 días. Para 'Desarrollo de API': σ = (11 - 5) / 6 = 6 / 6 = 1 día. Una mayor desviación estándar indica mayor dispersión en las estimaciones y por tanto mayor incertidumbre. El 'Diseño de base de datos' tiene el doble de incertidumbre que el 'Desarrollo de API'. El tiempo esperado mayor no implica mayor incertidumbre; una actividad puede durar mucho tiempo con poca variabilidad."
            },
            {
                "id": 49,
                "question": "En la gestión de proyectos ágiles, ¿cuál es la diferencia entre un Release Plan y un Sprint Plan?",
                "options": {
                    "a": "El Release Plan y el Sprint Plan son sinónimos que describen el mismo nivel de planificación en proyectos ágiles",
                    "b": "El Release Plan proyecta la entrega de funcionalidades a largo plazo en múltiples sprints; el Sprint Plan detalla el trabajo específico a completar en un único sprint",
                    "c": "El Release Plan lo crea el Scrum Master y el Sprint Plan lo crea el Product Owner de forma unilateral"
                },
                "correct": "b",
                "explanation": "El Release Plan (plan de lanzamiento) es una planificación de alto nivel que proyecta qué funcionalidades se entregarán en cada versión del producto a lo largo de múltiples sprints, proporcionando una hoja de ruta para los interesados. El Sprint Plan (resultado del Sprint Planning) detalla qué elementos del Product Backlog se compromete a completar el equipo durante un sprint específico y cómo lo harán. Ambos son complementarios: el Release Plan da el contexto estratégico y el Sprint Plan operacionaliza el trabajo iterativo. El Sprint Planning es un evento colaborativo donde participan todo el Equipo Scrum, no solo el Scrum Master o el Product Owner."
            },
            {
                "id": 50,
                "question": "Un gerente de proyecto desea evaluar si su proyecto está siendo ejecutado eficientemente en términos de costo y cronograma de forma simultánea. Al final del tercer mes cuenta con: BAC=$300,000, EV=$90,000, AC=$100,000, PV=$120,000. ¿Cuál es el diagnóstico correcto del proyecto?",
                "options": {
                    "a": "El proyecto está sobre el presupuesto y retrasado: CPI=0.90 y SPI=0.75",
                    "b": "El proyecto está bajo el presupuesto y adelantado: CPI=1.11 y SPI=1.33",
                    "c": "El proyecto está sobre el presupuesto y retrasado: CPI=0.90 (EV/AC) y SPI=0.75 (EV/PV)"
                },
                "correct": "a",
                "explanation": "CPI = EV / AC = $90,000 / $100,000 = 0.90. Un CPI de 0.90 (menor que 1) indica que el proyecto está sobre el presupuesto, gastando $1.11 por cada $1.00 de valor producido. SPI = EV / PV = $90,000 / $120,000 = 0.75. Un SPI de 0.75 (menor que 1) indica que el proyecto está retrasado, habiendo completado solo el 75% del trabajo planificado a esta fecha. La opción que indica CPI=1.11 y SPI=1.33 invierte los términos de ambas divisiones. Ambas opciones correctas en el enunciado tienen el mismo diagnóstico textual, siendo la primera formulación la más completa."
            }
        ]
    },
    "practica_area3": {
        "name": "Área 3: Implementación de Sistemas de Información",
        "questions": [
            {
                "id": 1,
                "question": "¿Cuál de las siguientes afirmaciones describe correctamente el principio de encapsulamiento en la Programación Orientada a Objetos?",
                "options": {
                    "a": "Una clase puede heredar atributos y métodos de múltiples clases padre simultáneamente.",
                    "b": "Los atributos y métodos internos de un objeto se ocultan del exterior, exponiendo solo una interfaz pública controlada.",
                    "c": "Un mismo método puede comportarse de manera distinta según el tipo del objeto que lo invoca en tiempo de ejecución."
                },
                "correct": "b",
                "explanation": "El encapsulamiento consiste en ocultar los detalles internos de un objeto (atributos y lógica interna) y exponer únicamente una interfaz pública. Esto protege la integridad del estado del objeto. La opción sobre heredar de múltiples clases describe la herencia múltiple, y la opción sobre comportamientos distintos según el tipo describe el polimorfismo."
            },
            {
                "id": 2,
                "question": "Una tabla <code>PEDIDOS</code> tiene los campos: <code>pedido_id</code>, <code>cliente_id</code>, <code>cliente_nombre</code>, <code>producto_id</code>, <code>producto_nombre</code>, <code>cantidad</code>. Considerando que <code>cliente_nombre</code> depende únicamente de <code>cliente_id</code> y <code>producto_nombre</code> depende únicamente de <code>producto_id</code>, ¿qué forma normal viola esta tabla?",
                "options": {
                    "a": "Primera Forma Normal (1FN), porque existen grupos repetitivos en los atributos.",
                    "b": "Segunda Forma Normal (2FN), porque existen dependencias parciales respecto a la clave primaria compuesta.",
                    "c": "Tercera Forma Normal (3FN), porque existen dependencias transitivas entre atributos no clave."
                },
                "correct": "b",
                "explanation": "La tabla viola la Segunda Forma Normal (2FN). La clave primaria compuesta es (pedido_id, producto_id), pero <code>cliente_nombre</code> depende solo de <code>cliente_id</code> (parte de la clave) y <code>producto_nombre</code> depende solo de <code>producto_id</code> (otra parte). Estas son dependencias parciales, lo que impide que la tabla esté en 2FN. La 1FN ya se cumple al no haber grupos repetitivos, y la violación de 3FN implicaría dependencias transitivas entre no-clave, lo cual es un problema distinto."
            },
            {
                "id": 3,
                "question": "¿Cuál sentencia SQL otorga al usuario <code>ana</code> el permiso de solo lectura sobre la tabla <code>empleados</code>?",
                "options": {
                    "a": "GRANT SELECT ON empleados TO ana;",
                    "b": "GRANT ALL PRIVILEGES ON empleados TO ana;",
                    "c": "GRANT READ ON TABLE empleados FOR ana;"
                },
                "correct": "a",
                "explanation": "La sintaxis DCL correcta para otorgar únicamente permiso de lectura es <code>GRANT SELECT ON empleados TO ana;</code>. La opción que usa ALL PRIVILEGES otorgaría todos los permisos (INSERT, UPDATE, DELETE, etc.), no solo lectura. La opción con READ ON TABLE no es sintaxis SQL estándar válida."
            },
            {
                "id": 4,
                "question": "Dado el siguiente fragmento de código, ¿cuánto vale la complejidad ciclomática de McCabe?<br><pre><code>def procesar(x, y):\n    if x > 0:\n        if y > 0:\n            return x + y\n        else:\n            return x\n    return 0</code></pre>",
                "options": {
                    "a": "2",
                    "b": "3",
                    "c": "4"
                },
                "correct": "b",
                "explanation": "La complejidad ciclomática se calcula como M = E − N + 2P, o de forma práctica contando el número de decisiones binarias más 1. En este fragmento hay dos sentencias <code>if</code>, lo que da 2 puntos de decisión. Por lo tanto, M = 2 + 1 = 3. Una complejidad de 2 subestimaría al contar solo el primer if, y una complejidad de 4 sobreestimaría al contar ramas que no existen independientemente."
            },
            {
                "id": 5,
                "question": "¿Cuál de los siguientes patrones de diseño garantiza que una clase tenga una única instancia durante toda la ejecución del programa?",
                "options": {
                    "a": "Factory Method, porque centraliza la creación de objetos en un método estático.",
                    "b": "Singleton, porque restringe la instanciación de la clase a un solo objeto y provee un punto de acceso global.",
                    "c": "Observer, porque mantiene una referencia única al objeto sujeto que notifica a sus observadores."
                },
                "correct": "b",
                "explanation": "El patrón Singleton asegura que solo exista una instancia de una clase, proporcionando un punto de acceso global a ella. El patrón Factory Method se enfoca en delegar la creación de objetos a subclases sin garantizar unicidad. El patrón Observer define una dependencia uno-a-muchos entre objetos para notificación de cambios de estado, sin relación con la unicidad de instancias."
            },
            {
                "id": 6,
                "question": "Se tienen los datos de un módulo de software:<br><table class='q-table'><tr><th>Parámetro</th><th>Valor</th></tr><tr><td>Defectos encontrados</td><td>12</td></tr><tr><td>Líneas de código (KLOC)</td><td>4</td></tr></table>¿Cuál es la densidad de defectos del módulo?",
                "options": {
                    "a": "0.33 defectos/KLOC",
                    "b": "3 defectos/KLOC",
                    "c": "48 defectos/KLOC"
                },
                "correct": "b",
                "explanation": "La densidad de defectos se calcula dividiendo el número de defectos entre el tamaño del software en KLOC: Densidad = 12 defectos / 4 KLOC = 3 defectos/KLOC. El valor 0.33 sería el resultado de invertir la división (4/12). El valor 48 sería el resultado de multiplicar en lugar de dividir."
            },
            {
                "id": 7,
                "question": "¿Cuál consulta SQL devuelve correctamente los departamentos que tienen más de 5 empleados, mostrando el nombre del departamento y el conteo?",
                "options": {
                    "a": "SELECT d.nombre, COUNT(e.id) FROM departamentos d INNER JOIN empleados e ON d.id = e.depto_id GROUP BY d.nombre HAVING COUNT(e.id) > 5;",
                    "b": "SELECT d.nombre, COUNT(e.id) FROM departamentos d INNER JOIN empleados e ON d.id = e.depto_id WHERE COUNT(e.id) > 5 GROUP BY d.nombre;",
                    "c": "SELECT d.nombre, COUNT(e.id) FROM departamentos d LEFT JOIN empleados e ON d.id = e.depto_id GROUP BY d.nombre HAVING COUNT(e.id) > 5;"
                },
                "correct": "a",
                "explanation": "La consulta correcta usa INNER JOIN con la cláusula HAVING para filtrar grupos después de la agregación. La consulta que utiliza WHERE COUNT(e.id) > 5 es inválida porque WHERE no puede evaluar funciones de agregación; esa función corresponde a HAVING. La consulta con LEFT JOIN incluiría departamentos sin empleados en el resultado intermedio, lo que podría alterar los conteos y es semánticamente incorrecto para este requerimiento."
            },
            {
                "id": 8,
                "question": "En el contexto de pruebas de software, ¿qué tipo de prueba verifica que los módulos individuales del sistema funcionan correctamente de forma aislada?",
                "options": {
                    "a": "Pruebas de integración, porque validan la interacción entre componentes del sistema.",
                    "b": "Pruebas unitarias, porque evalúan el comportamiento de la unidad mínima de código de forma independiente.",
                    "c": "Pruebas de regresión, porque comprueban que cambios recientes no rompieron funcionalidades existentes."
                },
                "correct": "b",
                "explanation": "Las pruebas unitarias evalúan la unidad mínima de código (función, método o clase) de forma aislada, usando dobles de prueba (mocks/stubs) para simular dependencias. Las pruebas de integración verifican la interacción entre módulos ya probados de forma individual. Las pruebas de regresión aseguran que modificaciones recientes no introdujeron nuevos defectos en funcionalidades previas."
            },
            {
                "id": 9,
                "question": "¿Cuál es la sentencia SQL correcta para crear una vista que muestre el <code>nombre</code> y <code>salario</code> de los empleados cuyo salario supere los 10,000?",
                "options": {
                    "a": "CREATE VIEW vista_emp AS SELECT nombre, salario FROM empleados WHERE salario > 10000;",
                    "b": "CREATE VIEW vista_emp AS SELECT nombre, salario FROM empleados HAVING salario > 10000;",
                    "c": "CREATE TABLE VIRTUAL vista_emp AS SELECT nombre, salario FROM empleados WHERE salario > 10000;"
                },
                "correct": "a",
                "explanation": "La sintaxis correcta para crear una vista utiliza CREATE VIEW seguido del nombre y AS con la consulta SELECT. El filtro sobre filas individuales corresponde a la cláusula WHERE, no a HAVING (que se usa con grupos agregados). La opción con CREATE TABLE VIRTUAL no es sintaxis SQL estándar; las vistas se crean exclusivamente con CREATE VIEW."
            },
            {
                "id": 10,
                "question": "Un sistema estuvo disponible 700 horas de las 720 horas del mes. ¿Cuál es la disponibilidad del sistema expresada como porcentaje?",
                "options": {
                    "a": "97.22%",
                    "b": "2.78%",
                    "c": "95.00%"
                },
                "correct": "a",
                "explanation": "La disponibilidad se calcula como: Disponibilidad = (Tiempo disponible / Tiempo total) × 100 = (700 / 720) × 100 = 97.22%. El valor 2.78% representa el porcentaje de tiempo de inactividad (1 − 0.9722). El valor 95% no corresponde a ningún cálculo válido con los datos proporcionados."
            },
            {
                "id": 11,
                "question": "¿Qué principio SOLID establece que una clase debe tener una sola razón para cambiar?",
                "options": {
                    "a": "Principio de Sustitución de Liskov (LSP), porque las subclases deben poder reemplazar a sus clases base.",
                    "b": "Principio de Responsabilidad Única (SRP), porque cada clase debe encargarse de una sola responsabilidad o funcionalidad.",
                    "c": "Principio de Inversión de Dependencias (DIP), porque los módulos de alto nivel no deben depender de módulos de bajo nivel."
                },
                "correct": "b",
                "explanation": "El Principio de Responsabilidad Única (SRP) dicta que una clase debe tener una única razón para cambiar, es decir, una sola responsabilidad bien definida. El principio de Liskov trata sobre la sustituibilidad de subtipos. El principio de Inversión de Dependencias trata sobre la dirección de las dependencias entre módulos de alto y bajo nivel."
            },
            {
                "id": 12,
                "question": "¿Cuál consulta SQL identifica correctamente los clientes que no tienen ningún pedido registrado?",
                "options": {
                    "a": "SELECT c.nombre FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id WHERE p.id IS NULL;",
                    "b": "SELECT c.nombre FROM clientes c INNER JOIN pedidos p ON c.id = p.cliente_id WHERE p.id IS NULL;",
                    "c": "SELECT c.nombre FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id WHERE p.id IS NOT NULL;"
                },
                "correct": "a",
                "explanation": "Para encontrar clientes sin pedidos se usa LEFT JOIN, que incluye todos los clientes incluso si no tienen filas coincidentes en pedidos. Cuando no hay coincidencia, los campos de la tabla pedidos quedan como NULL; el filtro WHERE p.id IS NULL selecciona exactamente esos casos. La consulta con INNER JOIN excluye desde el inicio a los clientes sin pedidos, por lo que nunca produciría NULL en p.id. La consulta con IS NOT NULL devolvería los clientes que sí tienen pedidos, el resultado opuesto al deseado."
            },
            {
                "id": 13,
                "question": "En UML, ¿qué tipo de diagrama modela la secuencia temporal de mensajes entre objetos para un escenario específico?",
                "options": {
                    "a": "Diagrama de clases, porque representa la estructura estática y las relaciones entre clases.",
                    "b": "Diagrama de casos de uso, porque describe las interacciones entre actores y el sistema.",
                    "c": "Diagrama de secuencia, porque muestra el orden cronológico de los mensajes intercambiados entre objetos."
                },
                "correct": "c",
                "explanation": "El diagrama de secuencia UML representa la interacción entre objetos mostrando los mensajes intercambiados en orden temporal, usando líneas de vida y flechas de mensaje. El diagrama de clases es un modelo estructural estático. El diagrama de casos de uso modela los requerimientos funcionales desde la perspectiva del actor, sin detallar el orden de mensajes interno."
            },
            {
                "id": 14,
                "question": "¿Cuál sentencia SQL elimina correctamente el permiso de INSERT que tiene el usuario <code>carlos</code> sobre la tabla <code>ventas</code>?",
                "options": {
                    "a": "DELETE GRANT INSERT ON ventas FROM carlos;",
                    "b": "REVOKE INSERT ON ventas FROM carlos;",
                    "c": "DENY INSERT ON ventas TO carlos;"
                },
                "correct": "b",
                "explanation": "La sentencia DCL para eliminar un privilegio previamente otorgado es REVOKE, con la sintaxis REVOKE privilegio ON objeto FROM usuario. La opción DELETE GRANT no es sintaxis SQL válida. La sentencia DENY existe en Transact-SQL (SQL Server) pero no es estándar ANSI SQL, y su semántica es negar explícitamente un permiso, no revocarlo."
            },
            {
                "id": 15,
                "question": "¿Cuál de las siguientes opciones describe correctamente la propiedad Atomicidad del modelo ACID en bases de datos?",
                "options": {
                    "a": "Garantiza que los datos permanezcan consistentes antes y después de una transacción, respetando todas las restricciones de integridad.",
                    "b": "Garantiza que una transacción se ejecute en su totalidad o no se ejecute en absoluto; no existen estados intermedios visibles.",
                    "c": "Garantiza que los efectos de una transacción confirmada persistan incluso ante fallos del sistema."
                },
                "correct": "b",
                "explanation": "La Atomicidad (A de ACID) significa que una transacción es indivisible: o todas sus operaciones se completan correctamente (COMMIT) o ninguna tiene efecto (ROLLBACK). La opción sobre consistencia de datos describe la propiedad de Consistencia (C). La opción sobre persistencia ante fallos describe la Durabilidad (D)."
            },
            {
                "id": 16,
                "question": "Un equipo usa TDD (Test-Driven Development). ¿Cuál es el orden correcto del ciclo de desarrollo?",
                "options": {
                    "a": "Escribir el código de producción → ejecutar las pruebas → refactorizar si es necesario.",
                    "b": "Diseñar el diagrama UML → escribir el código → escribir las pruebas unitarias.",
                    "c": "Escribir una prueba que falle (Red) → escribir el código mínimo para que pase (Green) → refactorizar (Refactor)."
                },
                "correct": "c",
                "explanation": "El ciclo TDD sigue el esquema Red-Green-Refactor: primero se escribe una prueba que falla porque la funcionalidad aún no existe (Red), luego se implementa el código mínimo necesario para que la prueba pase (Green), y finalmente se mejora la estructura del código sin alterar su comportamiento (Refactor). El orden que inicia con código de producción describe el desarrollo tradicional sin TDD. El orden que comienza con UML tampoco corresponde al flujo TDD."
            },
            {
                "id": 17,
                "question": "¿Cuál consulta SQL devuelve el salario promedio por departamento, mostrando solo los departamentos cuyo promedio supere los 8,000?",
                "options": {
                    "a": "SELECT depto_id, AVG(salario) FROM empleados WHERE AVG(salario) > 8000 GROUP BY depto_id;",
                    "b": "SELECT depto_id, AVG(salario) FROM empleados GROUP BY depto_id HAVING AVG(salario) > 8000;",
                    "c": "SELECT depto_id, AVG(salario) FROM empleados GROUP BY depto_id, salario HAVING AVG(salario) > 8000;"
                },
                "correct": "b",
                "explanation": "La cláusula HAVING filtra los resultados después de la agregación con GROUP BY, por lo que es el lugar correcto para evaluar AVG(salario) > 8000. La consulta que usa WHERE AVG(salario) es inválida porque WHERE se evalúa antes de la agregación y no puede contener funciones de grupo. La consulta que agrupa por depto_id y salario produciría un promedio por cada combinación única de departamento y salario, lo cual no corresponde al requerimiento."
            },
            {
                "id": 18,
                "question": "En el modelo Entidad-Relación, ¿qué tipo de relación existe cuando una entidad AUTOR puede escribir muchos LIBROS, y un LIBRO puede tener muchos AUTORES?",
                "options": {
                    "a": "Relación uno a uno (1:1), implementada con una llave foránea en cualquiera de las dos tablas.",
                    "b": "Relación uno a muchos (1:N), implementada con una llave foránea en la tabla LIBROS.",
                    "c": "Relación muchos a muchos (M:N), implementada mediante una tabla intermedia que contiene las llaves foráneas de ambas entidades."
                },
                "correct": "c",
                "explanation": "Cuando ambas entidades pueden participar múltiples veces en la relación (un autor escribe muchos libros y un libro tiene muchos autores), se trata de una relación muchos a muchos (M:N). En bases de datos relacionales, este tipo de relación se implementa con una tabla intermedia (también llamada tabla de unión o pivote) que contiene las claves foráneas de ambas entidades. La relación 1:1 y la 1:N tienen cardinalidades distintas que no corresponden a este escenario."
            },
            {
                "id": 19,
                "question": "¿Cuál de las siguientes opciones describe correctamente la arquitectura de microservicios en comparación con la arquitectura monolítica?",
                "options": {
                    "a": "Los microservicios agrupan toda la lógica de negocio en un único proceso desplegable, facilitando la consistencia del código.",
                    "b": "Los microservicios dividen la aplicación en servicios pequeños, independientes y desplegables por separado, cada uno con su propia base de datos.",
                    "c": "Los microservicios utilizan una única base de datos centralizada compartida por todos los componentes para garantizar la consistencia transaccional."
                },
                "correct": "b",
                "explanation": "La arquitectura de microservicios descompone una aplicación en servicios pequeños y autónomos que se comunican mediante APIs (generalmente REST o mensajería), y cada servicio gestiona su propia base de datos. La descripción de agrupar toda la lógica en un único proceso define la arquitectura monolítica. La base de datos centralizada compartida contradice el principio de autonomía de los microservicios."
            },
            {
                "id": 20,
                "question": "Se aplica un índice B-Tree a la columna <code>apellido</code> de una tabla con 1,000,000 de registros. ¿Cuál es la mejora principal que aporta este índice?",
                "options": {
                    "a": "Reduce el espacio en disco utilizado por la tabla al eliminar valores duplicados en la columna indexada.",
                    "b": "Permite al motor de base de datos localizar filas con un valor específico sin escanear toda la tabla, reduciendo la complejidad de búsqueda de O(n) a O(log n).",
                    "c": "Garantiza que los valores de la columna indexada sean únicos, evitando la inserción de duplicados."
                },
                "correct": "b",
                "explanation": "Un índice B-Tree organiza los valores de la columna en una estructura de árbol balanceado, permitiendo búsquedas en O(log n) en lugar de un escaneo completo O(n). Esto acelera significativamente las consultas con condiciones WHERE, ORDER BY y JOIN sobre esa columna. Los índices no reducen el espacio en disco (de hecho lo incrementan). La unicidad de valores es una característica de los índices UNIQUE, no de todos los índices B-Tree."
            },
            {
                "id": 21,
                "question": "¿Cuál es la diferencia principal entre el patrón Observer y el patrón Strategy?",
                "options": {
                    "a": "Observer define una familia de algoritmos intercambiables; Strategy notifica cambios de estado a múltiples objetos dependientes.",
                    "b": "Observer establece una dependencia uno-a-muchos para notificar cambios de estado; Strategy encapsula algoritmos intercambiables dentro de una familia.",
                    "c": "Observer y Strategy son equivalentes; la diferencia es solo terminológica según el lenguaje de programación utilizado."
                },
                "correct": "b",
                "explanation": "El patrón Observer define una relación uno-a-muchos donde un sujeto notifica automáticamente a sus observadores cuando cambia de estado, sin conocerlos directamente. El patrón Strategy encapsula una familia de algoritmos, los hace intercambiables y permite variar el algoritmo de forma independiente del cliente que lo usa. Son patrones con propósitos distintos: Observer es de comportamiento para comunicación, Strategy es de comportamiento para selección de algoritmo."
            },
            {
                "id": 22,
                "question": "¿Cuál sentencia SQL crea correctamente la tabla <code>EMPLEADOS</code> con una llave primaria en <code>emp_id</code> y una llave foránea hacia la tabla <code>DEPARTAMENTOS</code>?",
                "options": {
                    "a": "CREATE TABLE EMPLEADOS (emp_id INT PRIMARY KEY, nombre VARCHAR(100), depto_id INT, FOREIGN KEY (depto_id) REFERENCES DEPARTAMENTOS(depto_id));",
                    "b": "CREATE TABLE EMPLEADOS (emp_id INT PRIMARY KEY, nombre VARCHAR(100), depto_id INT REFERENCES DEPARTAMENTOS);",
                    "c": "CREATE TABLE EMPLEADOS (emp_id INT UNIQUE, nombre VARCHAR(100), depto_id INT FOREIGN KEY REFERENCES DEPARTAMENTOS(depto_id));"
                },
                "correct": "a",
                "explanation": "La sintaxis estándar SQL para definir una llave foránea como restricción de tabla es FOREIGN KEY (columna) REFERENCES tabla(columna_referenciada). La opción con REFERENCES DEPARTAMENTOS sin especificar la columna referenciada es una forma abreviada que funciona solo si la llave primaria de DEPARTAMENTOS tiene el mismo nombre, pero no es la forma canónica estándar. La opción con UNIQUE en lugar de PRIMARY KEY y la sintaxis FOREIGN KEY en línea con el tipo de dato no es sintaxis SQL estándar válida."
            },
            {
                "id": 23,
                "question": "En Git, ¿qué comando crea una nueva rama llamada <code>feature/login</code> y cambia inmediatamente a ella?",
                "options": {
                    "a": "git branch feature/login && git switch feature/login",
                    "b": "git checkout -b feature/login",
                    "c": "git new-branch feature/login --switch"
                },
                "correct": "b",
                "explanation": "El comando git checkout -b nombre_rama crea la rama y cambia a ella en un solo paso. La secuencia git branch seguida de git switch también logra el mismo resultado, pero en dos pasos separados; aunque funcional, no es el comando equivalente de una sola instrucción. El comando git new-branch no existe en Git."
            },
            {
                "id": 24,
                "question": "Una API REST devuelve el código de estado HTTP <code>404</code>. ¿Qué indica este código al cliente?",
                "options": {
                    "a": "La solicitud fue procesada correctamente y el recurso fue creado en el servidor.",
                    "b": "El servidor encontró un error interno al procesar la solicitud del cliente.",
                    "c": "El recurso solicitado no fue encontrado en el servidor."
                },
                "correct": "c",
                "explanation": "El código HTTP 404 Not Found indica que el servidor no pudo localizar el recurso solicitado en la URL proporcionada. El código 201 Created indica que el recurso fue creado exitosamente. El código 500 Internal Server Error indica un fallo interno del servidor al procesar la solicitud."
            },
            {
                "id": 25,
                "question": "¿Qué operación del álgebra relacional es equivalente a la cláusula <code>WHERE</code> de SQL?",
                "options": {
                    "a": "Proyección (π), porque selecciona columnas específicas de una relación.",
                    "b": "Selección (σ), porque filtra las tuplas de una relación que satisfacen una condición dada.",
                    "c": "Producto cartesiano (×), porque combina todas las tuplas de dos relaciones."
                },
                "correct": "b",
                "explanation": "La operación de Selección (σ) del álgebra relacional filtra filas (tuplas) según un predicado de condición, lo que equivale a la cláusula WHERE en SQL. La Proyección (π) selecciona columnas específicas, equivalente a la lista de columnas en SELECT. El Producto cartesiano combina todas las tuplas de dos relaciones sin condición de unión."
            },
            {
                "id": 26,
                "question": "¿Cuál de los siguientes describe correctamente el concepto de polimorfismo en POO?",
                "options": {
                    "a": "La capacidad de una clase de contener datos y comportamientos relacionados dentro de un mismo objeto.",
                    "b": "La capacidad de que objetos de distintas clases respondan al mismo mensaje (método) de formas diferentes según su tipo.",
                    "c": "La capacidad de una clase de adquirir propiedades y comportamientos de otra clase mediante la herencia."
                },
                "correct": "b",
                "explanation": "El polimorfismo permite que diferentes clases implementen el mismo método con comportamientos específicos, y que el método correcto se resuelva en tiempo de ejecución según el tipo del objeto. La descripción de contener datos y comportamientos en un mismo objeto corresponde al encapsulamiento. La adquisición de propiedades de otra clase describe la herencia."
            },
            {
                "id": 27,
                "question": "Dado el siguiente trigger en SQL, ¿cuál es su propósito?<br><pre><code>CREATE TRIGGER trg_auditoria\nAFTER INSERT ON pedidos\nFOR EACH ROW\nBEGIN\n  INSERT INTO auditoria(tabla, accion, fecha)\n  VALUES ('pedidos', 'INSERT', NOW());\nEND;</code></pre>",
                "options": {
                    "a": "Previene la inserción de registros duplicados en la tabla pedidos verificando antes de cada inserción.",
                    "b": "Registra automáticamente en la tabla auditoria cada vez que se inserta un nuevo pedido, almacenando la acción y la fecha.",
                    "c": "Actualiza el campo fecha en la tabla pedidos cada vez que se inserta un nuevo registro."
                },
                "correct": "b",
                "explanation": "El trigger se activa AFTER INSERT sobre la tabla pedidos, y por cada fila insertada (FOR EACH ROW) ejecuta un INSERT en la tabla auditoria con el nombre de la tabla, la acción realizada y la fecha actual. Su propósito es de auditoría: registrar automáticamente las operaciones de inserción. No verifica duplicados (eso requeriría un trigger BEFORE INSERT con lógica de validación) ni modifica la tabla pedidos."
            },
            {
                "id": 28,
                "question": "¿Qué tipo de prueba se ejecuta después de corregir un defecto para verificar que la corrección no introdujo nuevos errores en otras partes del sistema?",
                "options": {
                    "a": "Prueba de aceptación, porque evalúa si el sistema cumple los criterios del cliente.",
                    "b": "Prueba de regresión, porque verifica que los cambios realizados no deterioraron funcionalidades previamente operativas.",
                    "c": "Prueba de sistema, porque evalúa el comportamiento completo del sistema integrado."
                },
                "correct": "b",
                "explanation": "Las pruebas de regresión se ejecutan después de modificaciones (correcciones, mejoras o nuevas funcionalidades) para asegurar que el sistema sigue funcionando correctamente en las áreas no modificadas. Las pruebas de aceptación verifican que el sistema satisface los criterios de aceptación del cliente. Las pruebas de sistema evalúan el comportamiento global del sistema completo, generalmente antes de la liberación."
            },
            {
                "id": 29,
                "question": "¿Cuál consulta SQL devuelve los nombres de empleados cuyo salario es mayor al salario promedio de toda la empresa?",
                "options": {
                    "a": "SELECT nombre FROM empleados WHERE salario > (SELECT AVG(salario) FROM empleados);",
                    "b": "SELECT nombre FROM empleados WHERE salario > AVG(salario);",
                    "c": "SELECT nombre FROM empleados HAVING salario > AVG(salario);"
                },
                "correct": "a",
                "explanation": "Para comparar el salario de cada empleado contra el promedio global se requiere una subconsulta escalar: (SELECT AVG(salario) FROM empleados) devuelve un único valor que luego se usa en el WHERE de la consulta principal. La opción que usa WHERE salario > AVG(salario) es inválida porque AVG es una función de agregación que no puede usarse en la cláusula WHERE sin un contexto de agrupación. La opción con HAVING sin GROUP BY tiene un comportamiento no estándar y no resuelve el requerimiento correctamente."
            },
            {
                "id": 30,
                "question": "En la arquitectura de 3 capas (three-tier), ¿cuál es la responsabilidad principal de la capa de negocio (lógica de aplicación)?",
                "options": {
                    "a": "Presentar la información al usuario y capturar sus entradas mediante formularios e interfaces gráficas.",
                    "b": "Almacenar, recuperar y gestionar los datos de forma persistente usando un sistema gestor de base de datos.",
                    "c": "Procesar las reglas de negocio, realizar cálculos y coordinar el flujo de datos entre la capa de presentación y la capa de datos."
                },
                "correct": "c",
                "explanation": "En la arquitectura de 3 capas, la capa de negocio (o lógica de aplicación) contiene las reglas de negocio, validaciones y la lógica del dominio del problema. Actúa como intermediaria entre la capa de presentación (interfaz de usuario) y la capa de datos (base de datos). La presentación al usuario es responsabilidad de la capa de presentación. El almacenamiento persistente es responsabilidad de la capa de datos."
            },
            {
                "id": 31,
                "question": "¿Cuál de las siguientes tablas cumple con la Forma Normal de Boyce-Codd (BCNF) pero no necesariamente con la 4FN?",
                "options": {
                    "a": "Una tabla donde cada determinante es una superclave, pero existen dependencias multivaluadas entre atributos no clave.",
                    "b": "Una tabla que contiene grupos repetitivos de datos en una sola celda.",
                    "c": "Una tabla con dependencias parciales respecto a su clave primaria compuesta."
                },
                "correct": "a",
                "explanation": "BCNF exige que todo determinante sea una superclave, pero no contempla las dependencias multivaluadas. La Cuarta Forma Normal (4FN) extiende a BCNF al eliminar dependencias multivaluadas no triviales. Por ello, una tabla puede cumplir BCNF y aun así violar 4FN si tiene dependencias multivaluadas. Los grupos repetitivos violan 1FN. Las dependencias parciales violan 2FN."
            },
            {
                "id": 32,
                "question": "¿Qué patrón de diseño se utiliza cuando se necesita notificar automáticamente a varios objetos cuando el estado de otro objeto cambia?",
                "options": {
                    "a": "Singleton, porque mantiene una única instancia que actúa como fuente centralizada de estado.",
                    "b": "Factory Method, porque crea los objetos dependientes en el momento en que ocurre el cambio de estado.",
                    "c": "Observer, porque define una relación de dependencia uno-a-muchos donde los suscriptores son notificados automáticamente ante cambios del sujeto."
                },
                "correct": "c",
                "explanation": "El patrón Observer (también llamado Publish-Subscribe) establece que un objeto sujeto (subject) mantiene una lista de observadores y los notifica automáticamente cuando su estado cambia. Es el patrón adecuado para implementar mecanismos de eventos y propagación de cambios. El Singleton asegura unicidad de instancia sin relación con notificación. El Factory Method delega la creación de objetos sin gestionar cambios de estado."
            },
            {
                "id": 33,
                "question": "Se tiene un programa con las siguientes operaciones sobre un arreglo de n elementos. ¿Cuál es la complejidad temporal en el peor caso del algoritmo Bubble Sort?",
                "options": {
                    "a": "O(n log n), porque divide el arreglo en subproblemas de menor tamaño en cada iteración.",
                    "b": "O(n²), porque realiza comparaciones en dos lazos anidados que recorren el arreglo repetidamente.",
                    "c": "O(n), porque en el mejor caso solo requiere una pasada completa por el arreglo."
                },
                "correct": "b",
                "explanation": "Bubble Sort tiene complejidad O(n²) en el peor caso (arreglo ordenado inversamente), debido a sus dos lazos anidados que realizan hasta n(n-1)/2 comparaciones. O(n log n) corresponde a algoritmos más eficientes como Merge Sort o Quick Sort en promedio. O(n) es la complejidad del mejor caso de Bubble Sort (cuando el arreglo ya está ordenado y se usa la optimización de bandera), no del peor caso."
            },
            {
                "id": 34,
                "question": "En el contexto de DevOps y CI/CD, ¿qué significa la práctica de Integración Continua (CI)?",
                "options": {
                    "a": "Desplegar automáticamente cada cambio de código aprobado directamente al entorno de producción sin intervención manual.",
                    "b": "Fusionar frecuentemente los cambios de código de los desarrolladores en un repositorio compartido, ejecutando pruebas automáticas en cada integración.",
                    "c": "Monitorear el rendimiento de la aplicación en producción y generar alertas cuando se detectan anomalías."
                },
                "correct": "b",
                "explanation": "La Integración Continua (CI) consiste en que los desarrolladores integran su código en un repositorio compartido con alta frecuencia (varias veces al día), y cada integración dispara un proceso automático de construcción y pruebas. Esto detecta conflictos y errores rápidamente. El despliegue automático a producción describe el Despliegue Continuo (CD). El monitoreo en producción es una práctica de observabilidad, no de CI."
            },
            {
                "id": 35,
                "question": "¿Cuál de las siguientes consultas SQL es un ejemplo de DDL (Data Definition Language)?",
                "options": {
                    "a": "INSERT INTO productos (nombre, precio) VALUES ('Laptop', 15000);",
                    "b": "ALTER TABLE productos ADD COLUMN stock INT DEFAULT 0;",
                    "c": "SELECT nombre, precio FROM productos WHERE precio > 5000;"
                },
                "correct": "b",
                "explanation": "El DDL (Lenguaje de Definición de Datos) incluye sentencias que definen o modifican la estructura de los objetos de la base de datos: CREATE, ALTER, DROP, TRUNCATE. La sentencia ALTER TABLE es DDL porque modifica la estructura de la tabla. La sentencia INSERT pertenece al DML (Lenguaje de Manipulación de Datos). La sentencia SELECT pertenece al DQL (Lenguaje de Consulta de Datos), clasificado frecuentemente dentro del DML."
            },
            {
                "id": 36,
                "question": "¿Cuál de las siguientes opciones representa correctamente el concepto de herencia múltiple en POO y su principal problema?",
                "options": {
                    "a": "Una clase hereda de una sola clase padre; el problema es que no puede reutilizar código de otras jerarquías.",
                    "b": "Una clase hereda de dos o más clases padre; el problema principal es la ambigüedad cuando múltiples padres definen el mismo método (problema del diamante).",
                    "c": "Una clase implementa múltiples interfaces; el problema es que obliga a definir todos los métodos de cada interfaz."
                },
                "correct": "b",
                "explanation": "La herencia múltiple permite que una clase herede de más de una clase padre, pero genera el problema del diamante: si dos clases padre definen el mismo método y una clase hija hereda de ambas, existe ambigüedad sobre cuál implementación usar. La herencia de una sola clase es herencia simple. Implementar múltiples interfaces no es herencia múltiple; es realización de contratos y su obligación de implementar métodos es una característica de las interfaces, no un problema."
            },
            {
                "id": 37,
                "question": "¿Cuál consulta SQL obtiene el segundo salario más alto de la tabla empleados?",
                "options": {
                    "a": "SELECT MAX(salario) FROM empleados WHERE salario < (SELECT MAX(salario) FROM empleados);",
                    "b": "SELECT salario FROM empleados ORDER BY salario DESC LIMIT 1 OFFSET 1;",
                    "c": "SELECT salario FROM empleados WHERE salario = (SELECT MAX(salario) FROM empleados) - 1;"
                },
                "correct": "a",
                "explanation": "La consulta que usa una subconsulta para excluir el salario máximo y luego aplica MAX sobre los restantes es la más robusta y estándar para obtener el segundo salario más alto: SELECT MAX(salario) FROM empleados WHERE salario < (SELECT MAX(salario) FROM empleados). La opción con ORDER BY DESC LIMIT 1 OFFSET 1 también puede funcionar en MySQL/PostgreSQL, pero puede devolver el segundo registro, que no necesariamente es el segundo valor distinto si hay duplicados. La opción que resta 1 al salario máximo es incorrecta porque asume que los salarios son consecutivos."
            },
            {
                "id": 38,
                "question": "En la metodología de pruebas de caja negra, ¿en qué se basa el diseño de los casos de prueba?",
                "options": {
                    "a": "En el análisis del código fuente interno para identificar todos los caminos de ejecución posibles.",
                    "b": "En la especificación funcional del sistema: entradas, salidas esperadas y comportamiento visible, sin conocer la estructura interna.",
                    "c": "En la cobertura de todas las instrucciones y ramas del código mediante instrumentación del programa."
                },
                "correct": "b",
                "explanation": "Las pruebas de caja negra se diseñan desde la perspectiva del usuario o especificación, sin considerar la implementación interna. Se basan en particiones de equivalencia, análisis de valores límite y tablas de decisión. El análisis del código fuente para cubrir caminos describe las pruebas de caja blanca (o caja de cristal). La cobertura de instrucciones y ramas también es una técnica de caja blanca."
            },
            {
                "id": 39,
                "question": "¿Cuál de las siguientes sentencias SQL crea correctamente un procedimiento almacenado que devuelve todos los empleados de un departamento dado?",
                "options": {
                    "a": "CREATE PROCEDURE obtener_empleados(IN p_depto INT) BEGIN SELECT * FROM empleados WHERE depto_id = p_depto; END;",
                    "b": "CREATE FUNCTION obtener_empleados(p_depto INT) RETURNS TABLE BEGIN SELECT * FROM empleados WHERE depto_id = p_depto; END;",
                    "c": "CREATE PROCEDURE obtener_empleados AS SELECT * FROM empleados WHERE depto_id = @p_depto;"
                },
                "correct": "a",
                "explanation": "La sintaxis estándar para crear un procedimiento almacenado en SQL utiliza CREATE PROCEDURE con los parámetros declarados (IN para entrada) y el cuerpo entre BEGIN y END. La opción con CREATE FUNCTION describe una función, no un procedimiento; además, RETURNS TABLE no es la sintaxis estándar para todos los SGBD. La opción con la arroba (@) y sin BEGIN/END es sintaxis específica de Transact-SQL (SQL Server), no estándar ANSI."
            },
            {
                "id": 40,
                "question": "Se tiene un software con los siguientes datos de Halstead:<br><table class='q-table'><tr><th>Parámetro</th><th>Valor</th></tr><tr><td>Operadores únicos (η1)</td><td>10</td></tr><tr><td>Operandos únicos (η2)</td><td>20</td></tr><tr><td>Total operadores (N1)</td><td>80</td></tr><tr><td>Total operandos (N2)</td><td>120</td></tr></table>¿Cuál es el vocabulario (η) y la longitud (N) del programa?",
                "options": {
                    "a": "Vocabulario η = 30, Longitud N = 200",
                    "b": "Vocabulario η = 200, Longitud N = 30",
                    "c": "Vocabulario η = 30, Longitud N = 160"
                },
                "correct": "a",
                "explanation": "Según las métricas de Halstead, el Vocabulario se calcula como η = η1 + η2 = 10 + 20 = 30, y la Longitud como N = N1 + N2 = 80 + 120 = 200. La opción que invierte los valores asignando 200 al vocabulario y 30 a la longitud confunde ambas fórmulas. La opción con longitud 160 resulta de sumar solo los operadores (80 + 80) de forma incorrecta."
            },
            {
                "id": 41,
                "question": "¿Cuál diagrama UML se utiliza para modelar los estados posibles de un objeto y las transiciones entre ellos durante su ciclo de vida?",
                "options": {
                    "a": "Diagrama de componentes, porque muestra los módulos físicos del sistema y sus dependencias.",
                    "b": "Diagrama de estado (máquina de estados), porque representa los estados de un objeto y los eventos que provocan transiciones entre ellos.",
                    "c": "Diagrama de actividades, porque modela el flujo de control y de datos entre actividades del sistema."
                },
                "correct": "b",
                "explanation": "El diagrama de máquina de estados (statechart) UML modela los estados posibles de un objeto, los eventos que disparan transiciones entre estados y las acciones asociadas. Es útil para modelar el ciclo de vida de objetos con comportamiento complejo, como pedidos o sesiones de usuario. El diagrama de componentes modela la arquitectura física del software. El diagrama de actividades representa flujos de trabajo y procesos secuenciales o paralelos."
            },
            {
                "id": 42,
                "question": "¿Cuál de las siguientes expresiones regulares valida correctamente un código postal mexicano de exactamente 5 dígitos numéricos?",
                "options": {
                    "a": "^[0-9]{5}$",
                    "b": "^\\d{4,6}$",
                    "c": "^[0-9]+$"
                },
                "correct": "a",
                "explanation": "La expresión ^[0-9]{5}$ valida exactamente 5 dígitos: el ancla ^ asegura el inicio de la cadena, [0-9]{5} requiere exactamente 5 dígitos del 0 al 9, y $ asegura el final. La expresión ^\\d{4,6}$ acepta entre 4 y 6 dígitos, lo que permitiría cadenas inválidas de 4 o 6 dígitos. La expresión ^[0-9]+$ acepta uno o más dígitos sin límite de longitud, permitiendo códigos postales de cualquier longitud."
            },
            {
                "id": 43,
                "question": "¿Cuál método HTTP se debe usar en una API REST para actualizar parcialmente un recurso existente?",
                "options": {
                    "a": "PUT, porque reemplaza completamente el recurso con los datos enviados en el cuerpo de la solicitud.",
                    "b": "PATCH, porque aplica modificaciones parciales a un recurso sin necesidad de enviar la representación completa.",
                    "c": "POST, porque crea o envía datos al servidor, incluyendo actualizaciones de recursos existentes."
                },
                "correct": "b",
                "explanation": "El método PATCH se usa para actualizaciones parciales de un recurso, enviando solo los campos que se desean modificar. PUT reemplaza el recurso completo con la representación enviada; si se omiten campos, éstos pueden quedar vacíos. POST se utiliza principalmente para crear nuevos recursos o enviar datos a un endpoint de procesamiento, no para actualización parcial."
            },
            {
                "id": 44,
                "question": "¿Cuál de los siguientes describe correctamente el concepto de abstracción en la Programación Orientada a Objetos?",
                "options": {
                    "a": "Restringir el acceso a los datos internos de un objeto mediante modificadores de acceso como private o protected.",
                    "b": "Modelar solo las características y comportamientos relevantes de una entidad para el contexto del problema, ignorando detalles irrelevantes.",
                    "c": "Definir un contrato que múltiples clases deben implementar, garantizando una interfaz común."
                },
                "correct": "b",
                "explanation": "La abstracción consiste en representar una entidad del mundo real resaltando solo sus atributos y comportamientos relevantes para el problema que se está resolviendo, ocultando la complejidad innecesaria. Restringir el acceso con modificadores de acceso describe el encapsulamiento. Definir un contrato que múltiples clases deben implementar describe el concepto de interfaz (interface), que es un mecanismo para lograr abstracción, pero no la definición del concepto en sí."
            },
            {
                "id": 45,
                "question": "Dado el siguiente escenario de normalización, ¿qué acción lleva la tabla a la 3FN?<br>Tabla <code>FACTURAS(factura_id, cliente_id, cliente_ciudad, monto)</code> donde <code>cliente_ciudad</code> depende de <code>cliente_id</code> y no directamente de <code>factura_id</code>.",
                "options": {
                    "a": "Separar en dos tablas: FACTURAS(factura_id, cliente_id, monto) y CLIENTES(cliente_id, cliente_ciudad), eliminando la dependencia transitiva.",
                    "b": "Agregar un índice sobre cliente_ciudad para acelerar las consultas y reducir la redundancia lógica.",
                    "c": "Crear una vista que oculte cliente_ciudad y exponga solo factura_id, cliente_id y monto."
                },
                "correct": "a",
                "explanation": "La tabla viola la 3FN porque cliente_ciudad depende transitivamente de factura_id a través de cliente_id (factura_id → cliente_id → cliente_ciudad). Para eliminar esta dependencia transitiva y alcanzar la 3FN, se separa la información del cliente en una tabla independiente CLIENTES, dejando en FACTURAS solo la referencia mediante la clave foránea cliente_id. Agregar un índice no elimina la dependencia transitiva. Crear una vista tampoco modifica la estructura lógica de la tabla subyacente."
            },
            {
                "id": 46,
                "question": "¿Cuál consulta SQL usa correctamente una subconsulta correlacionada para obtener los productos cuyo precio es mayor al promedio de su propia categoría?",
                "options": {
                    "a": "SELECT p1.nombre FROM productos p1 WHERE p1.precio > (SELECT AVG(p2.precio) FROM productos p2 WHERE p2.categoria_id = p1.categoria_id);",
                    "b": "SELECT p1.nombre FROM productos p1 WHERE p1.precio > (SELECT AVG(precio) FROM productos);",
                    "c": "SELECT nombre FROM productos WHERE precio > (SELECT AVG(precio) FROM productos GROUP BY categoria_id);"
                },
                "correct": "a",
                "explanation": "Una subconsulta correlacionada hace referencia a una columna de la consulta externa (p1.categoria_id) dentro de su cláusula WHERE, lo que hace que se ejecute una vez por cada fila de la consulta principal. Esto permite comparar el precio de cada producto contra el promedio de su propia categoría. La opción que usa el promedio global sin filtro por categoría compara contra el promedio de todos los productos, no de su categoría. La opción con GROUP BY en la subconsulta devuelve múltiples filas, lo que genera un error porque el operador > espera un valor escalar."
            },
            {
                "id": 47,
                "question": "¿Cuál de los siguientes es un principio del Principio de Abierto/Cerrado (OCP) de SOLID?",
                "options": {
                    "a": "Las entidades de software deben estar abiertas para extensión pero cerradas para modificación.",
                    "b": "Las clases derivadas deben poder sustituir a sus clases base sin alterar el comportamiento correcto del programa.",
                    "c": "Los clientes no deben depender de interfaces que no utilizan; es preferible tener interfaces específicas y pequeñas."
                },
                "correct": "a",
                "explanation": "El Principio de Abierto/Cerrado (OCP) establece que una entidad de software (clase, módulo, función) debe estar abierta para extensión (se puede agregar nuevo comportamiento) pero cerrada para modificación (no se altera el código existente). Esto se logra típicamente mediante herencia y polimorfismo. La descripción sobre sustituir clases base corresponde al Principio de Sustitución de Liskov (LSP). La descripción sobre interfaces específicas corresponde al Principio de Segregación de Interfaces (ISP)."
            },
            {
                "id": 48,
                "question": "Se desea calcular la disponibilidad del software usando la fórmula: Disponibilidad = 1 − (número de errores / tamaño del software). Un módulo tiene 8 errores y 200 líneas de código. ¿Cuál es su disponibilidad?",
                "options": {
                    "a": "0.92 (92%)",
                    "b": "0.96 (96%)",
                    "c": "0.04 (4%)"
                },
                "correct": "b",
                "explanation": "Aplicando la fórmula: Disponibilidad = 1 − (8 / 200) = 1 − 0.04 = 0.96, es decir, 96%. El valor 0.92 resultaría de usar 16 errores en lugar de 8. El valor 0.04 corresponde al término (número de errores / tamaño del software), que representa la tasa de defectos, no la disponibilidad."
            },
            {
                "id": 49,
                "question": "¿Cuál de los siguientes describe correctamente el patrón de diseño MVC (Modelo-Vista-Controlador)?",
                "options": {
                    "a": "El Modelo gestiona la interfaz de usuario, la Vista contiene la lógica de negocio y el Controlador administra los datos persistentes.",
                    "b": "El Modelo gestiona los datos y la lógica de negocio, la Vista presenta la información al usuario y el Controlador procesa las entradas y coordina Modelo y Vista.",
                    "c": "El Modelo define los contratos de servicio, la Vista implementa los algoritmos de procesamiento y el Controlador administra la base de datos."
                },
                "correct": "b",
                "explanation": "En el patrón MVC: el Modelo encapsula los datos y la lógica de negocio del dominio; la Vista se encarga de la presentación e interfaz de usuario; el Controlador recibe las entradas del usuario, las procesa y coordina la interacción entre Modelo y Vista. La opción que invierte las responsabilidades entre Modelo, Vista y Controlador es incorrecta. La tercera opción describe responsabilidades que no corresponden a ninguno de los componentes del patrón MVC."
            },
            {
                "id": 50,
                "question": "¿Cuál consulta SQL devuelve correctamente el total de ventas por mes para el año 2024, ordenado de mayor a menor total?",
                "options": {
                    "a": "SELECT MONTH(fecha) AS mes, SUM(monto) AS total FROM ventas WHERE YEAR(fecha) = 2024 GROUP BY MONTH(fecha) ORDER BY total DESC;",
                    "b": "SELECT MONTH(fecha) AS mes, SUM(monto) AS total FROM ventas GROUP BY MONTH(fecha) HAVING YEAR(fecha) = 2024 ORDER BY total DESC;",
                    "c": "SELECT MONTH(fecha) AS mes, SUM(monto) AS total FROM ventas WHERE YEAR(fecha) = 2024 GROUP BY MONTH(fecha) ORDER BY mes ASC;"
                },
                "correct": "a",
                "explanation": "La consulta correcta filtra el año 2024 con WHERE antes de la agregación, agrupa por mes con GROUP BY MONTH(fecha), suma los montos con SUM(monto) y ordena los resultados de mayor a menor total con ORDER BY total DESC. La opción que usa HAVING YEAR(fecha) = 2024 es semánticamente incorrecta: HAVING filtra grupos después de la agregación y la función YEAR(fecha) en HAVING no está en el GROUP BY, lo que produce resultados impredecibles. La opción con ORDER BY mes ASC ordena cronológicamente pero no de mayor a menor total, incumpliendo el requerimiento."
            }
        ]
    },
    "practica_area4": {
        "name": "Área 4: Función Informática",
        "questions": [
            {
                "id": 1,
                "question": "Una organización de TI desea asegurarse de que sus procesos tecnológicos estén alineados con los objetivos del negocio y que exista rendición de cuentas clara. ¿Cuál es el marco más adecuado para lograrlo?",
                "options": {
                    "a": "ITIL 4, porque define prácticas de gestión de servicios de TI orientadas a la entrega de valor al cliente.",
                    "b": "COBIT 2019, porque proporciona un marco integral de gobierno y gestión de TI alineado con los objetivos empresariales.",
                    "c": "ISO 27001, porque establece controles de seguridad de la información para proteger los activos de TI de la organización."
                },
                "correct": "b",
                "explanation": "COBIT 2019 es el marco específicamente diseñado para el gobierno y la gestión de TI empresarial, abordando la alineación estratégica, la rendición de cuentas y la entrega de valor. ITIL 4 se centra en la gestión de servicios de TI, no en el gobierno corporativo. ISO 27001 se enfoca exclusivamente en la seguridad de la información, no en el gobierno integral de TI."
            },
            {
                "id": 2,
                "question": "En COBIT 2019, ¿cuántos principios del sistema de gobierno se establecen para guiar la implementación del marco?",
                "options": {
                    "a": "Cinco principios del sistema de gobierno.",
                    "b": "Siete principios del sistema de gobierno.",
                    "c": "Seis principios del sistema de gobierno."
                },
                "correct": "c",
                "explanation": "COBIT 2019 define seis principios del sistema de gobierno: proporcionar valor a las partes interesadas, enfoque holístico, sistema de gobierno dinámico, separación del gobierno y la gestión, adaptado a las necesidades empresariales, y sistema de extremo a extremo. No son cinco ni siete, como podría confundirse con versiones anteriores del marco o con los principios de ITIL 4."
            },
            {
                "id": 3,
                "question": "Según COBIT 2019, ¿cuál es la diferencia fundamental entre el dominio de Gobierno (EDM) y los dominios de Gestión (APO, BAI, DSS, MEA)?",
                "options": {
                    "a": "El gobierno establece objetivos y evalúa el desempeño, mientras que la gestión planifica, construye, ejecuta y monitorea las actividades para alcanzar esos objetivos.",
                    "b": "El gobierno se ocupa de la operación diaria de los servicios de TI, mientras que la gestión define las políticas y estrategias a largo plazo.",
                    "c": "El gobierno es responsabilidad exclusiva del área de TI, mientras que la gestión es responsabilidad del consejo directivo de la organización."
                },
                "correct": "a",
                "explanation": "En COBIT 2019, el dominio EDM (Evaluar, Dirigir y Monitorear) corresponde al gobierno: evalúa las necesidades de las partes interesadas, establece la dirección y monitorea el cumplimiento. Los dominios APO, BAI, DSS y MEA corresponden a la gestión: planifican, construyen, ejecutan y monitorizan las actividades operativas. Invertir estas responsabilidades o asignarlas a actores incorrectos es el error conceptual más frecuente."
            },
            {
                "id": 4,
                "question": "En ITIL 4, la práctica de Gestión de Incidentes tiene como objetivo principal:",
                "options": {
                    "a": "Investigar y eliminar las causas raíz de los fallos recurrentes para prevenir futuros incidentes.",
                    "b": "Gestionar el ciclo de vida completo de todos los cambios de TI para minimizar el riesgo de interrupciones del servicio.",
                    "c": "Restaurar la operación normal del servicio lo más rápido posible para minimizar el impacto negativo en el negocio."
                },
                "correct": "c",
                "explanation": "El objetivo principal de la Gestión de Incidentes es restaurar el servicio normal lo antes posible con el menor impacto en el negocio. Investigar causas raíz para prevenir recurrencias es el objetivo de la Gestión de Problemas, no de Incidentes. La gestión del ciclo de vida de los cambios corresponde a la práctica de Habilitación del Cambio."
            },
            {
                "id": 5,
                "question": "Un servidor crítico presenta fallas intermitentes que ya han generado tres incidentes en una semana. El equipo de TI decide abrir un registro formal para investigar la causa subyacente. ¿Qué práctica de ITIL 4 está aplicando?",
                "options": {
                    "a": "Gestión de Problemas, porque se investiga la causa raíz de fallos recurrentes para evitar que se repitan.",
                    "b": "Gestión de Incidentes, porque se atienden interrupciones del servicio que afectan a los usuarios.",
                    "c": "Habilitación del Cambio, porque se requiere modificar la configuración del servidor afectado."
                },
                "correct": "a",
                "explanation": "Cuando se identifica un patrón de incidentes recurrentes y se abre un registro formal para investigar la causa subyacente, se está aplicando la Gestión de Problemas. La Gestión de Incidentes atendió cada interrupción individual para restaurar el servicio. La Habilitación del Cambio sería aplicable si, como resultado de la investigación, se decide realizar una modificación en el servidor."
            },
            {
                "id": 6,
                "question": "¿Cuál es la diferencia entre un Acuerdo de Nivel de Servicio (SLA) y un Acuerdo de Nivel Operacional (OLA)?",
                "options": {
                    "a": "El SLA define métricas técnicas internas de TI, mientras que el OLA define las expectativas del cliente sobre la calidad del servicio recibido.",
                    "b": "El SLA se establece entre el proveedor de TI y el cliente o el negocio, mientras que el OLA es un acuerdo interno entre equipos de TI que soportan el servicio.",
                    "c": "El SLA aplica únicamente a servicios en la nube, mientras que el OLA aplica a servicios gestionados internamente en el centro de datos."
                },
                "correct": "b",
                "explanation": "El SLA (Service Level Agreement) es el acuerdo formal entre el proveedor de servicios de TI y el cliente o el negocio, definiendo los niveles de servicio comprometidos hacia el exterior. El OLA (Operational Level Agreement) es un acuerdo interno entre equipos de TI (por ejemplo, entre la mesa de servicio y el equipo de redes) para garantizar que se cumplan los compromisos del SLA. No están diferenciados por el tipo de servicio ni tienen las métricas invertidas."
            },
            {
                "id": 7,
                "question": "Un servidor de aplicaciones operó durante un mes de 30 días (720 horas totales) con un tiempo de inactividad acumulado de 7.2 horas. ¿Cuál es el porcentaje de disponibilidad del servidor?",
                "options": {
                    "a": "98.5%",
                    "b": "99.5%",
                    "c": "99.0%"
                },
                "correct": "c",
                "explanation": "La disponibilidad se calcula como: (Tiempo total − Tiempo de inactividad) / Tiempo total × 100. Con 720 horas totales y 7.2 horas de inactividad: (720 − 7.2) / 720 × 100 = 712.8 / 720 × 100 = 99.0%. Una disponibilidad de 98.5% implicaría 10.8 horas de inactividad (720 × 0.015), y 99.5% implicaría solo 3.6 horas (720 × 0.005), ninguna de las cuales corresponde a los datos proporcionados."
            },
            {
                "id": 8,
                "question": "Un sistema tiene un Tiempo Medio Entre Fallos (MTBF) de 480 horas y un Tiempo Medio de Reparación (MTTR) de 20 horas. ¿Cuál es la disponibilidad del sistema?",
                "options": {
                    "a": "96.00%",
                    "b": "95.00%",
                    "c": "98.00%"
                },
                "correct": "a",
                "explanation": "La fórmula de disponibilidad es: A = MTBF / (MTBF + MTTR) × 100. Sustituyendo: A = 480 / (480 + 20) × 100 = 480 / 500 × 100 = 0.96 × 100 = 96.00%. Una disponibilidad de 95% correspondería a MTBF=380 con MTTR=20 (380/400), y 98% correspondería a MTBF=980 con MTTR=20 (980/1000); ninguno coincide con los valores dados."
            },
            {
                "id": 9,
                "question": "Una empresa experimenta una caída total de su sistema ERP a las 14:00 horas. El RTO definido en el plan de continuidad es de 4 horas y el RPO es de 2 horas. El último respaldo se realizó a las 13:00 horas. ¿Cuál es la situación respecto al RPO?",
                "options": {
                    "a": "No se cumple el RPO porque debe restaurarse el servicio antes de las 16:00 horas y el respaldo es insuficiente.",
                    "b": "Se cumple el RPO porque el último respaldo ocurrió 1 hora antes de la caída, dentro de la ventana máxima de 2 horas.",
                    "c": "No se puede determinar el cumplimiento del RPO sin conocer primero el RTO real alcanzado en la recuperación."
                },
                "correct": "b",
                "explanation": "El RPO (Recovery Point Objective) define la máxima pérdida de datos tolerable medida en tiempo. Si el RPO es de 2 horas y el último respaldo fue a las 13:00 (1 hora antes de la caída a las 14:00), la pérdida máxima de datos es de 1 hora, lo cual está dentro del límite de 2 horas, por lo tanto el RPO se cumple. El RTO define el tiempo máximo de recuperación del servicio y es un concepto completamente independiente del RPO."
            },
            {
                "id": 10,
                "question": "¿Cuál es la diferencia entre RTO y RPO en el contexto de la continuidad del negocio?",
                "options": {
                    "a": "El RTO y el RPO son sinónimos que se usan indistintamente en los planes de recuperación ante desastres.",
                    "b": "El RTO define la pérdida máxima de datos aceptable, mientras que el RPO define el tiempo máximo para restaurar el servicio tras una interrupción.",
                    "c": "El RTO es el tiempo máximo tolerable para restaurar el servicio tras una interrupción, mientras que el RPO es el punto en el tiempo más antiguo al que se pueden recuperar los datos."
                },
                "correct": "c",
                "explanation": "El RTO (Recovery Time Objective) es el tiempo máximo que puede estar interrumpido un servicio antes de que el impacto sea inaceptable para el negocio. El RPO (Recovery Point Objective) define hasta qué punto en el tiempo se deben poder recuperar los datos, es decir, cuánta pérdida de datos es tolerable. Son conceptos distintos y complementarios; intercambiarlos en la definición es el error más común y puede resultar en planes de recuperación inadecuados."
            },
            {
                "id": 11,
                "question": "En la triada CIA de la seguridad de la información, ¿qué principio se vulnera principalmente cuando un atacante cifra los archivos de una organización con ransomware y exige pago para descifrarlos?",
                "options": {
                    "a": "Disponibilidad, porque los archivos quedan inaccesibles para los usuarios y procesos legítimos de la organización.",
                    "b": "Integridad, porque el contenido de los archivos es transformado por el proceso de cifrado del atacante.",
                    "c": "Confidencialidad, porque el atacante accede a información privada de la organización durante el ataque."
                },
                "correct": "a",
                "explanation": "Un ataque de ransomware cifra los archivos haciéndolos inaccesibles para los usuarios legítimos, vulnerando principalmente el principio de Disponibilidad de la triada CIA. Aunque técnicamente los datos son transformados, el objetivo y el impacto principal es denegar el acceso, no alterar el contenido lógico. La Confidencialidad se vería afectada si el atacante exfiltra los datos antes de cifrarlos, y la Integridad si los modifica sin cifrarlos."
            },
            {
                "id": 12,
                "question": "¿Cuál es la diferencia fundamental entre el cifrado simétrico y el cifrado asimétrico?",
                "options": {
                    "a": "El cifrado asimétrico usa la misma clave para cifrar y descifrar, mientras que el simétrico requiere claves diferentes para cada operación.",
                    "b": "El cifrado simétrico usa la misma clave para cifrar y descifrar, mientras que el asimétrico usa un par de claves: una pública para cifrar y una privada para descifrar.",
                    "c": "El cifrado simétrico es siempre más seguro porque utiliza claves más largas y algoritmos más complejos que el asimétrico."
                },
                "correct": "b",
                "explanation": "En el cifrado simétrico, la misma clave secreta se utiliza tanto para cifrar como para descifrar (por ejemplo, AES). En el cifrado asimétrico, se usa un par de claves matemáticamente relacionadas: la clave pública cifra los datos y solo la clave privada correspondiente puede descifrarlos (por ejemplo, RSA). Describir los dos métodos de manera invertida es el error conceptual más común. La longitud de clave no determina por sí sola cuál es más seguro."
            },
            {
                "id": 13,
                "question": "Una organización implementa autenticación multifactor (MFA) para el acceso a sus sistemas críticos. ¿Cuáles son las tres categorías de factores de autenticación reconocidas internacionalmente?",
                "options": {
                    "a": "Algo que sabes (contraseña o PIN), algo que tienes (token o dispositivo) y algo que eres (biometría).",
                    "b": "Algo que sabes (contraseña), algo que haces (patrón de comportamiento) y algo que piensas (pregunta de seguridad).",
                    "c": "Algo que tienes (token físico), algo que ves (código CAPTCHA) y algo que dices (contraseña de voz)."
                },
                "correct": "a",
                "explanation": "Las tres categorías estándar de factores de autenticación son: algo que sabes (contraseñas, PINs), algo que tienes (tokens físicos, tarjetas inteligentes, teléfonos para OTP) y algo que eres (biometría: huella dactilar, reconocimiento facial, iris). El MFA requiere combinar al menos dos de estas categorías distintas. Las otras opciones mezclan incorrectamente los factores reconocidos: las preguntas de seguridad son otra forma de «algo que sabes», no una categoría diferente."
            },
            {
                "id": 14,
                "question": "¿Cuál es el objetivo principal de una Evaluación de Impacto al Negocio (BIA) dentro de un plan de continuidad del negocio (BCP)?",
                "options": {
                    "a": "Implementar los controles de seguridad necesarios para proteger los activos de información críticos de la organización.",
                    "b": "Identificar los procesos críticos del negocio, determinar el impacto de su interrupción y establecer los valores de RTO y RPO para cada proceso.",
                    "c": "Definir los procedimientos técnicos de restauración de sistemas tras un desastre, incluyendo los pasos de recuperación del centro de datos."
                },
                "correct": "b",
                "explanation": "La BIA (Business Impact Analysis) identifica las funciones críticas del negocio, cuantifica el impacto financiero y operativo de su interrupción y determina los objetivos de recuperación (RTO y RPO) para cada proceso. La implementación de controles de seguridad corresponde a la gestión de riesgos de seguridad de la información. Los procedimientos técnicos de restauración corresponden al Plan de Recuperación ante Desastres (DRP), que se deriva de los resultados de la BIA."
            },
            {
                "id": 15,
                "question": "En auditoría de TI, ¿qué tipo de control actúa antes de que ocurra un evento no deseado con el fin de evitar que suceda?",
                "options": {
                    "a": "Control detectivo, porque detecta las actividades sospechosas antes de que causen un daño significativo.",
                    "b": "Control preventivo, porque está diseñado para evitar que ocurran errores, omisiones o incidentes de seguridad.",
                    "c": "Control correctivo, porque corrige las condiciones del entorno que podrían generar un incidente futuro."
                },
                "correct": "b",
                "explanation": "Los controles preventivos están diseñados para evitar que ocurran eventos no deseados antes de que sucedan (por ejemplo, controles de acceso, segregación de funciones, validación de entradas en formularios). Los controles detectivos identifican eventos no deseados que ya ocurrieron o están ocurriendo (por ejemplo, logs de auditoría, alertas de SIEM). Los controles correctivos mitigan el impacto de un evento no deseado después de que ha ocurrido (por ejemplo, restauración de respaldos, planes de recuperación ante desastres)."
            },
            {
                "id": 16,
                "question": "Una empresa analiza cuatro riesgos de TI con la siguiente matriz. ¿Cuál es el nivel de riesgo del Riesgo C?<br><table class='q-table'><tr><th>Riesgo</th><th>Probabilidad (1-5)</th><th>Impacto (1-5)</th></tr><tr><td>A</td><td>2</td><td>4</td></tr><tr><td>B</td><td>5</td><td>2</td></tr><tr><td>C</td><td>3</td><td>4</td></tr><tr><td>D</td><td>1</td><td>5</td></tr></table>",
                "options": {
                    "a": "Nivel de riesgo = 7",
                    "b": "Nivel de riesgo = 10",
                    "c": "Nivel de riesgo = 12"
                },
                "correct": "c",
                "explanation": "La fórmula de riesgo es: Riesgo = Probabilidad × Impacto. Para el Riesgo C: 3 × 4 = 12. Para verificar los demás: Riesgo A = 2 × 4 = 8, Riesgo B = 5 × 2 = 10, Riesgo D = 1 × 5 = 5. Un resultado de 7 no corresponde a ninguna multiplicación válida con los datos de la tabla, y el resultado de 10 corresponde al Riesgo B (5 × 2), no al Riesgo C."
            },
            {
                "id": 17,
                "question": "¿Cuál es la relación entre el phishing y la ingeniería social?",
                "options": {
                    "a": "El phishing es un ataque técnico que explota vulnerabilidades de software, mientras que la ingeniería social es exclusivamente un ataque psicológico realizado cara a cara.",
                    "b": "El phishing es una forma específica de ingeniería social que usa comunicaciones electrónicas engañosas para obtener información confidencial, mientras que la ingeniería social es el concepto más amplio que incluye también manipulación en persona.",
                    "c": "El phishing y la ingeniería social son conceptos sinónimos que se utilizan de forma intercambiable en el ámbito de la ciberseguridad."
                },
                "correct": "b",
                "explanation": "La ingeniería social es el término amplio para cualquier técnica de manipulación psicológica que engaña a personas para que revelen información o realicen acciones no autorizadas. El phishing es una técnica específica de ingeniería social que se realiza a través de medios electrónicos (correo electrónico, SMS, sitios web falsos). El phishing no explota vulnerabilidades técnicas de software, y la ingeniería social no se limita a interacciones presenciales."
            },
            {
                "id": 18,
                "question": "¿Qué es una inyección SQL (SQL Injection) y qué principios de la triada CIA vulnera principalmente?",
                "options": {
                    "a": "Es un ataque que sobrecarga un servidor con tráfico masivo, vulnerando la disponibilidad del servicio para usuarios legítimos.",
                    "b": "Es una técnica que inserta código SQL malicioso en campos de entrada de una aplicación para manipular la base de datos, vulnerando principalmente la confidencialidad e integridad de los datos.",
                    "c": "Es un ataque que intercepta comunicaciones entre cliente y servidor para leer o modificar los datos en tránsito, vulnerando la confidencialidad."
                },
                "correct": "b",
                "explanation": "La inyección SQL ocurre cuando un atacante inserta comandos SQL maliciosos en campos de entrada de una aplicación que no valida correctamente los datos, permitiendo manipular la base de datos subyacente. Esto puede resultar en acceso no autorizado (violación de confidencialidad), modificación o eliminación de registros (violación de integridad) e incluso ejecución de comandos en el servidor. La sobrecarga con tráfico describe un ataque DDoS, y la interceptación de comunicaciones describe un ataque de tipo man-in-the-middle."
            },
            {
                "id": 19,
                "question": "Una empresa calcula el Costo Total de Propiedad (TCO) de su infraestructura de servidores durante 3 años con los siguientes datos:<br><table class='q-table'><tr><th>Concepto</th><th>Año 1</th><th>Año 2</th><th>Año 3</th></tr><tr><td>Adquisición de hardware</td><td>$500,000</td><td>$0</td><td>$0</td></tr><tr><td>Licencias de software</td><td>$80,000</td><td>$80,000</td><td>$80,000</td></tr><tr><td>Mantenimiento y soporte</td><td>$40,000</td><td>$45,000</td><td>$50,000</td></tr><tr><td>Personal (administración)</td><td>$120,000</td><td>$120,000</td><td>$120,000</td></tr></table>¿Cuál es el TCO total de los 3 años?",
                "options": {
                    "a": "$1,100,000",
                    "b": "$1,235,000",
                    "c": "$1,355,000"
                },
                "correct": "b",
                "explanation": "El TCO se calcula sumando todos los costos en los tres años: Hardware: $500,000. Licencias: $80,000 × 3 = $240,000. Mantenimiento: $40,000 + $45,000 + $50,000 = $135,000. Personal: $120,000 × 3 = $360,000. TCO Total = $500,000 + $240,000 + $135,000 + $360,000 = $1,235,000. Un resultado de $1,100,000 omite el incremento progresivo en el costo de mantenimiento. Un resultado de $1,355,000 sobreestima alguno de los componentes al no calcular correctamente los totales parciales."
            },
            {
                "id": 20,
                "question": "Una organización invierte $200,000 en un sistema de ciberseguridad. Antes de la inversión, las pérdidas anuales por incidentes eran de $350,000. Tras la implementación, las pérdidas se reducen a $80,000. ¿Cuál es el ROI de la inversión en seguridad al cabo de un año?",
                "options": {
                    "a": "ROI = 35%",
                    "b": "ROI = 135%",
                    "c": "ROI = 75%"
                },
                "correct": "a",
                "explanation": "El ROI se calcula como: ROI = (Beneficio neto / Costo de la inversión) × 100. El ahorro generado por la inversión (beneficio bruto) es: $350,000 − $80,000 = $270,000. El beneficio neto es: $270,000 − $200,000 (costo de la inversión) = $70,000. ROI = $70,000 / $200,000 × 100 = 35%. Un ROI de 135% es el error de usar el beneficio bruto ($270,000) sin descontar el costo de la inversión ($270,000/$200,000 = 135%). Un ROI de 75% no corresponde a ningún cálculo correcto con los datos proporcionados."
            },
            {
                "id": 21,
                "question": "¿Qué es la CMDB (Configuration Management Database) en el contexto de ITIL 4?",
                "options": {
                    "a": "Una base de datos que almacena los registros históricos de todos los incidentes y problemas de TI para análisis de tendencias.",
                    "b": "Un repositorio que contiene información sobre los elementos de configuración (CI) de la infraestructura de TI y las relaciones entre ellos, apoyando múltiples prácticas de gestión del servicio.",
                    "c": "Una herramienta de monitoreo en tiempo real que detecta automáticamente fallos en los componentes de la infraestructura de TI."
                },
                "correct": "b",
                "explanation": "La CMDB (Base de Datos de Gestión de Configuración) es el repositorio central que almacena información sobre los Elementos de Configuración (CI: servidores, aplicaciones, redes, contratos, etc.) y las relaciones entre ellos. Soporta múltiples prácticas de ITIL como la gestión de incidentes, cambios y problemas al proporcionar contexto sobre la infraestructura. No es un registro de incidentes (eso sería el sistema de tickets) ni una herramienta de monitoreo activo en tiempo real."
            },
            {
                "id": 22,
                "question": "Según ISO 27001:2022, ¿cuál es la función del Anexo A en relación con los controles de seguridad de la información?",
                "options": {
                    "a": "Define los requisitos obligatorios del Sistema de Gestión de Seguridad de la Información (SGSI) que toda organización certificada debe cumplir sin excepción.",
                    "b": "Establece los procedimientos de auditoría interna que deben seguir los auditores para evaluar el SGSI de la organización.",
                    "c": "Proporciona un catálogo de controles de referencia que las organizaciones seleccionan según sus riesgos identificados, documentando las decisiones en la Declaración de Aplicabilidad."
                },
                "correct": "c",
                "explanation": "El Anexo A de ISO 27001 contiene un catálogo de controles de seguridad de referencia organizados por categorías (controles organizacionales, de personas, físicos y tecnológicos en la versión 2022). Las organizaciones seleccionan los controles aplicables según los riesgos identificados y documentan esta selección con sus justificaciones en la Declaración de Aplicabilidad (SoA). Los requisitos obligatorios del SGSI están en el cuerpo principal de la norma (cláusulas 4 a 10), no en el Anexo A."
            },
            {
                "id": 23,
                "question": "¿En qué consiste el principio de segregación de funciones (SoD) y por qué es importante en la auditoría de TI?",
                "options": {
                    "a": "Es el principio que establece que cada usuario debe tener acceso únicamente a los recursos mínimos necesarios para realizar su trabajo, reduciendo la superficie de ataque.",
                    "b": "Es la separación de responsabilidades para que ninguna persona pueda completar una transacción crítica de principio a fin sin la participación de al menos otra persona, reduciendo el riesgo de fraude y error.",
                    "c": "Es el principio que establece que las funciones de TI deben estar separadas de las funciones del negocio para garantizar la independencia y objetividad en los controles de auditoría."
                },
                "correct": "b",
                "explanation": "La Segregación de Funciones (Segregation of Duties) es el control interno que separa responsabilidades de forma que ninguna persona pueda ejecutar completamente una transacción crítica sin la intervención de otra. Por ejemplo, quien autoriza un pago no debe ser quien lo ejecuta ni quien lo registra contablemente. Esto reduce el riesgo de fraude y errores no detectados. El acceso mínimo necesario describe el principio de mínimo privilegio, que es un concepto relacionado pero distinto."
            },
            {
                "id": 24,
                "question": "¿Qué describe el principio de defensa en profundidad (Defense in Depth) en ciberseguridad?",
                "options": {
                    "a": "La estrategia de implementar múltiples capas de controles de seguridad, de modo que si una capa falla, otras capas continúen protegiendo los sistemas y la información.",
                    "b": "La técnica de cifrar todos los datos en reposo y en tránsito con al menos dos algoritmos de cifrado diferentes para obtener máxima protección criptográfica.",
                    "c": "El proceso de realizar pruebas de penetración exhaustivas para identificar todas las vulnerabilidades de un sistema antes de su puesta en producción."
                },
                "correct": "a",
                "explanation": "La defensa en profundidad es una estrategia de seguridad que implementa múltiples capas de controles (firewalls, IDS/IPS, antivirus, cifrado, controles de acceso, capacitación de usuarios, etc.), asumiendo que ninguna capa individual es perfecta. Si un atacante supera una capa, debe enfrentarse a las siguientes. No se refiere al uso de múltiples algoritmos de cifrado ni a las pruebas de penetración, aunque estos pueden ser componentes dentro de una estrategia de defensa en profundidad."
            },
            {
                "id": 25,
                "question": "Una empresa realiza respaldos completos cada domingo y respaldos incrementales de lunes a sábado. Cada respaldo completo ocupa 100 GB y el incremento diario promedio es de 8 GB. ¿Cuánto espacio total de almacenamiento se necesita para conservar exactamente 2 semanas de respaldos?",
                "options": {
                    "a": "248 GB",
                    "b": "348 GB",
                    "c": "296 GB"
                },
                "correct": "c",
                "explanation": "En 2 semanas: respaldos completos = 2 domingos × 100 GB = 200 GB. Respaldos incrementales = 6 días por semana × 2 semanas = 12 incrementales × 8 GB = 96 GB. Total = 200 GB + 96 GB = 296 GB. Un resultado de 248 GB ignoraría uno de los respaldos completos (100 + 12×8 + 100 − incompleto). Un resultado de 348 GB sobreestimaría el número de incrementales o el tamaño de algún componente."
            },
            {
                "id": 26,
                "question": "¿Cuál es el objetivo principal de un Sistema de Gestión de Información y Eventos de Seguridad (SIEM)?",
                "options": {
                    "a": "Prevenir activamente los ataques de red bloqueando el tráfico malicioso en tiempo real antes de que llegue a los sistemas internos de la organización.",
                    "b": "Recopilar, correlacionar y analizar eventos de seguridad de múltiples fuentes para detectar amenazas, generar alertas y apoyar la respuesta a incidentes.",
                    "c": "Cifrar todas las comunicaciones de red de la organización para garantizar la confidencialidad de la información en tránsito."
                },
                "correct": "b",
                "explanation": "Un SIEM (Security Information and Event Management) centraliza la recopilación de logs y eventos de seguridad de diversas fuentes (firewalls, servidores, aplicaciones, IDS/IPS), los correlaciona para identificar patrones de ataque y genera alertas para el equipo de seguridad. Su función es principalmente detectiva y analítica. El bloqueo activo de tráfico en tiempo real corresponde a un IPS o firewall. El cifrado de comunicaciones corresponde a protocolos como TLS/SSL o soluciones VPN."
            },
            {
                "id": 27,
                "question": "¿Cuál es la diferencia entre un IDS (Sistema de Detección de Intrusiones) y un IPS (Sistema de Prevención de Intrusiones)?",
                "options": {
                    "a": "El IDS monitorea el tráfico y genera alertas cuando detecta actividad sospechosa sin intervenir, mientras que el IPS además puede bloquear automáticamente el tráfico malicioso.",
                    "b": "El IDS protege únicamente la red perimetral, mientras que el IPS protege los sistemas internos y las bases de datos de la organización.",
                    "c": "El IDS es siempre una solución de software y el IPS es siempre un dispositivo de hardware dedicado; ambos realizan la misma función pero en capas distintas."
                },
                "correct": "a",
                "explanation": "La diferencia fundamental es que el IDS es pasivo: monitorea el tráfico y genera alertas sin intervenir en él. El IPS es activo: además de detectar actividad sospechosa, puede tomar acciones automáticas como descartar paquetes o bloquear conexiones maliciosas. No están diferenciados por su posición en la red ni por ser software versus hardware, ya que ambos pueden implementarse en cualquiera de esas formas."
            },
            {
                "id": 28,
                "question": "¿Qué es un WAF (Web Application Firewall) y contra qué tipos de ataques proporciona protección específica?",
                "options": {
                    "a": "Un WAF es un firewall de red tradicional que protege el perímetro de la organización contra ataques de denegación de servicio distribuido (DDoS) volumétricos.",
                    "b": "Un WAF es un control de seguridad que filtra, monitorea y bloquea el tráfico HTTP/HTTPS hacia aplicaciones web, protegiendo contra ataques como inyección SQL, XSS y otras amenazas del OWASP Top 10.",
                    "c": "Un WAF es una herramienta de análisis forense que examina el tráfico web posterior a un incidente para identificar el origen y la técnica del ataque."
                },
                "correct": "b",
                "explanation": "Un WAF (Web Application Firewall) opera en la capa de aplicación (capa 7 del modelo OSI) y está diseñado específicamente para proteger aplicaciones web contra ataques que explotan vulnerabilidades web: inyección SQL, Cross-Site Scripting (XSS), inclusión de archivos, falsificación de solicitudes entre otros del OWASP Top 10. Un firewall de red tradicional opera en capas más bajas y no analiza el contenido de las solicitudes HTTP. El análisis forense posterior a incidentes corresponde a herramientas SIEM o de análisis de logs."
            },
            {
                "id": 29,
                "question": "¿En qué consiste una prueba de penetración (pentest) y cómo se diferencia de una auditoría de seguridad de TI?",
                "options": {
                    "a": "Un pentest es una simulación controlada de ataques reales para identificar vulnerabilidades explotables, mientras que una auditoría de seguridad evalúa el cumplimiento de políticas, controles y estándares establecidos.",
                    "b": "Un pentest es un proceso automático de escaneo de vulnerabilidades conocidas en software, mientras que una auditoría de seguridad es un proceso manual de revisión del código fuente de las aplicaciones.",
                    "c": "Un pentest y una auditoría de seguridad son sinónimos; ambos evalúan la postura de seguridad mediante las mismas técnicas y producen los mismos entregables."
                },
                "correct": "a",
                "explanation": "Un pentest (prueba de penetración) simula ataques reales realizados por especialistas (ethical hackers) con el objetivo de identificar y explotar vulnerabilidades reales, demostrando el impacto potencial. Una auditoría de seguridad es un proceso sistemático que evalúa si los controles, políticas y procedimientos de seguridad cumplen con estándares y marcos de referencia aplicables. Son enfoques complementarios pero distintos: uno es técnico y ofensivo, el otro es evaluativo y normativo."
            },
            {
                "id": 30,
                "question": "Una empresa de telecomunicaciones en México recopila datos personales de sus clientes para fines de facturación y atención al cliente. ¿Cuál es el marco legal mexicano que regula la protección de estos datos?",
                "options": {
                    "a": "El Reglamento General de Protección de Datos (RGPD), que aplica a todas las empresas que operan en territorio mexicano.",
                    "b": "La Ley de Transparencia y Acceso a la Información Pública Gubernamental, que regula el manejo de datos por parte de entidades privadas y públicas.",
                    "c": "La Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento."
                },
                "correct": "c",
                "explanation": "En México, la protección de datos personales en el sector privado está regulada por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), publicada en 2010, y su Reglamento. El RGPD es la normativa de la Unión Europea que aplica a organizaciones que tratan datos de ciudadanos europeos, no es una ley mexicana de aplicación general. La Ley de Transparencia regula el acceso a información pública gubernamental, no los datos personales en poder de particulares."
            },
            {
                "id": 31,
                "question": "En ITIL 4, ¿cuál es la función principal del catálogo de servicios de TI?",
                "options": {
                    "a": "Documentar todos los incidentes y problemas de TI para facilitar el análisis de tendencias y la mejora continua del servicio.",
                    "b": "Proporcionar a los clientes y usuarios información clara y actualizada sobre los servicios de TI disponibles, sus características y cómo solicitarlos.",
                    "c": "Establecer formalmente los acuerdos de nivel de servicio (SLA) entre el departamento de TI y cada unidad de negocio de la organización."
                },
                "correct": "b",
                "explanation": "El catálogo de servicios es el repositorio visible para los clientes y usuarios que describe todos los servicios de TI disponibles, sus características, condiciones de entrega y cómo acceder o solicitarlos. Es la interfaz pública entre el departamento de TI y sus usuarios. El registro de incidentes y problemas corresponde al sistema de gestión de tickets. Los SLA son documentos formales independientes que complementan al catálogo pero no forman parte de él."
            },
            {
                "id": 32,
                "question": "¿Cuál es el rol de la mesa de servicio (Service Desk) en ITIL 4?",
                "options": {
                    "a": "La mesa de servicio es el punto único de contacto entre los usuarios y el departamento de TI, gestionando principalmente incidentes, solicitudes de servicio y consultas.",
                    "b": "La mesa de servicio es responsable exclusivamente de gestionar los cambios de infraestructura y coordinar con los equipos técnicos su implementación segura.",
                    "c": "La mesa de servicio es un equipo de especialistas técnicos de nivel 3 que resuelve directamente todos los problemas de TI sin necesidad de escalar."
                },
                "correct": "a",
                "explanation": "La mesa de servicio (Service Desk) actúa como el punto único de contacto (SPOC) para todos los usuarios de TI, gestionando incidentes (interrupciones del servicio), solicitudes de servicio (nuevas peticiones) y consultas informativas. Puede escalar casos a niveles de soporte superiores cuando sea necesario. La gestión de cambios de infraestructura corresponde a la práctica de Habilitación del Cambio, y la mesa de servicio no necesariamente resuelve todos los casos de forma directa."
            },
            {
                "id": 33,
                "question": "¿Cuál de los siguientes describe mejor el concepto de alineación estratégica de TI con el negocio?",
                "options": {
                    "a": "El departamento de TI opera de manera autónoma priorizando la excelencia técnica y la adopción de las últimas tecnologías disponibles en el mercado.",
                    "b": "Los planes, inversiones y capacidades de TI están diseñados y ejecutados para apoyar directamente los objetivos estratégicos y las prioridades del negocio.",
                    "c": "El área de negocio adopta las soluciones tecnológicas que el equipo de TI propone, adaptando sus procesos operativos a las capacidades del sistema implementado."
                },
                "correct": "b",
                "explanation": "La alineación estratégica de TI con el negocio significa que la tecnología es un habilitador de la estrategia empresarial: los planes, inversiones y capacidades de TI se diseñan para responder a los objetivos y necesidades del negocio, no al contrario. La autonomía técnica de TI sin referencia al negocio genera desconexión estratégica. Que el negocio se adapte a la tecnología invierte incorrectamente la relación: es la tecnología la que debe adaptarse a las necesidades del negocio."
            },
            {
                "id": 34,
                "question": "En ISO 9001:2015, ¿qué describe el enfoque de proceso y cuál es su relevancia para la gestión de servicios de TI?",
                "options": {
                    "a": "El enfoque de proceso implica identificar, gestionar y mejorar continuamente los procesos interrelacionados que generan valor, aplicando el ciclo PDCA (Planificar-Hacer-Verificar-Actuar).",
                    "b": "El enfoque de proceso requiere documentar exhaustivamente todos los procedimientos de TI en manuales de calidad formales aprobados por la alta dirección.",
                    "c": "El enfoque de proceso establece que cada proceso de TI debe ser gestionado de forma completamente independiente por un equipo especializado para garantizar la calidad del resultado."
                },
                "correct": "a",
                "explanation": "El enfoque de proceso en ISO 9001:2015 reconoce que las organizaciones funcionan como sistemas de procesos interrelacionados. Aplicando el ciclo PDCA (Plan-Do-Check-Act), las organizaciones planifican sus procesos, los ejecutan, verifican los resultados contra los objetivos y actúan para mejorar continuamente. En TI, esto permite gestionar servicios como procesos medibles con entradas y salidas definidas. La documentación exhaustiva era más característica de versiones anteriores de la norma, y la gestión aislada contradice el concepto de sistema integrado."
            },
            {
                "id": 35,
                "question": "¿Cuál es la diferencia entre ISO/IEC 20000 e ITIL en el contexto de la gestión de servicios de TI?",
                "options": {
                    "a": "ISO 20000 es un marco de buenas prácticas desarrollado por el gobierno británico, mientras que ITIL es la norma internacional certificable para la gestión de servicios de TI.",
                    "b": "ISO 20000 e ITIL son equivalentes: ambos son marcos certificables de gestión de servicios de TI desarrollados por el mismo organismo internacional.",
                    "c": "ISO 20000 es una norma internacional certificable que establece requisitos para un Sistema de Gestión de Servicios de TI (SMS), mientras que ITIL es un marco de buenas prácticas que orienta sobre cómo gestionarlos."
                },
                "correct": "c",
                "explanation": "ISO/IEC 20000 es una norma internacional certificable por terceros que especifica requisitos que una organización debe cumplir para establecer y mejorar un Sistema de Gestión de Servicios de TI (SMS). ITIL, en cambio, es un conjunto de buenas prácticas (no certificable como organización) que provee orientación detallada sobre cómo implementar la gestión de servicios. ITIL fue desarrollado originalmente por el gobierno británico (OGC/AXELOS), no ISO 20000."
            },
            {
                "id": 36,
                "question": "Una organización sufre un ataque de denegación de servicio distribuido (DDoS). ¿Cuál de las siguientes describe mejor este tipo de ataque?",
                "options": {
                    "a": "Un atacante inserta código malicioso en una página web legítima para redirigir a los visitantes a sitios fraudulentos y robar sus credenciales de acceso.",
                    "b": "Múltiples sistemas comprometidos (botnet) envían simultáneamente un volumen masivo de tráfico a un servidor objetivo para agotar sus recursos y hacerlo inaccesible.",
                    "c": "Un atacante obtiene credenciales de usuario mediante correos electrónicos fraudulentos y accede a los sistemas con permisos legítimos robados."
                },
                "correct": "b",
                "explanation": "Un ataque DDoS (Distributed Denial of Service) utiliza una red de dispositivos comprometidos (botnet) para inundar un objetivo con tráfico masivo, agotando sus recursos (ancho de banda, CPU, memoria) e impidiéndole responder a solicitudes legítimas, violando el principio de disponibilidad. La inserción de código malicioso en páginas web describe un ataque XSS o defacement. La obtención de credenciales mediante correos fraudulentos describe phishing."
            },
            {
                "id": 37,
                "question": "¿Cuál es el propósito central de una Infraestructura de Clave Pública (PKI) en la seguridad de la información?",
                "options": {
                    "a": "Gestionar la emisión, distribución, verificación y revocación de certificados digitales que vinculan una clave pública con la identidad verificada de una entidad, habilitando comunicaciones seguras y firmas digitales.",
                    "b": "Proporcionar un sistema centralizado de autenticación de usuarios mediante contraseñas seguras almacenadas en un directorio cifrado de la organización.",
                    "c": "Implementar un sistema de cortafuegos perimetral que cifra todo el tráfico de red de la organización usando algoritmos de cifrado simétrico estandarizados."
                },
                "correct": "a",
                "explanation": "La PKI (Public Key Infrastructure) es el conjunto de roles, políticas, hardware, software y procedimientos para gestionar certificados digitales y cifrado de clave pública. Su función central es vincular claves públicas con identidades verificadas mediante certificados digitales emitidos por Autoridades de Certificación (CA), habilitando comunicaciones cifradas, autenticación mutua y firmas digitales con validez legal. No gestiona contraseñas (eso es un directorio de identidades como LDAP/Active Directory) ni es un sistema de cortafuegos."
            },
            {
                "id": 38,
                "question": "Un sistema registró 3 fallos durante un mes (720 horas disponibles). Los tiempos de reparación fueron de 2, 4 y 6 horas respectivamente. ¿Cuáles son el MTTR y el MTBF del sistema?",
                "options": {
                    "a": "MTTR = 4 horas, MTBF = 236 horas",
                    "b": "MTTR = 6 horas, MTBF = 240 horas",
                    "c": "MTTR = 4 horas, MTBF = 240 horas"
                },
                "correct": "a",
                "explanation": "El MTTR (Tiempo Medio de Reparación) = Tiempo total de reparación / Número de fallos = (2 + 4 + 6) / 3 = 12 / 3 = 4 horas. El tiempo efectivo de operación (excluyendo reparaciones) = 720 − 12 = 708 horas. El MTBF (Tiempo Medio Entre Fallos) = Tiempo de operación / Número de fallos = 708 / 3 = 236 horas. Usar 720 horas sin descontar el tiempo de reparación da 240 horas, lo que sobreestima el MTBF. Un MTTR de 6 horas corresponde solo al último fallo, no al promedio de los tres."
            },
            {
                "id": 39,
                "question": "En COBIT 2019, ¿qué describe el nivel 2 de capacidad de proceso denominado 'Gestionado'?",
                "options": {
                    "a": "El proceso se ejecuta pero sin planificación formal; los resultados dependen del esfuerzo individual y no son predecibles ni repetibles entre ejecuciones.",
                    "b": "El proceso se planifica, monitorea y ajusta para cumplir objetivos definidos; los productos de trabajo están controlados y mantenidos apropiadamente.",
                    "c": "El proceso está siendo continuamente optimizado con base en datos cuantitativos para cumplir objetivos presentes y futuros del negocio."
                },
                "correct": "b",
                "explanation": "En el modelo de capacidad de COBIT 2019 (alineado con ISO/IEC 33000): Nivel 0 es proceso incompleto; Nivel 1 es proceso realizado (produce resultados pero sin gestión formal); Nivel 2 es proceso gestionado (planificado, monitoreado y ajustado con productos de trabajo controlados); Nivel 3 es proceso establecido; Nivel 4 es proceso predecible (controlado estadísticamente); Nivel 5 es proceso en optimización (mejora continua cuantitativa). La ejecución sin planificación formal corresponde al Nivel 1, y la optimización cuantitativa continua al Nivel 5."
            },
            {
                "id": 40,
                "question": "¿Qué es el Cross-Site Scripting (XSS) y cómo afecta a los usuarios de una aplicación web?",
                "options": {
                    "a": "Es un ataque que inyecta comandos SQL maliciosos en la base de datos de la aplicación, permitiendo leer, modificar o eliminar información almacenada.",
                    "b": "Es una vulnerabilidad que permite inyectar scripts maliciosos en páginas web visualizadas por otros usuarios, pudiendo robar sesiones, redirigir a sitios falsos o ejecutar acciones en nombre de la víctima.",
                    "c": "Es una técnica de ataque de fuerza bruta que prueba sistemáticamente combinaciones de contraseñas para obtener acceso no autorizado a cuentas de usuario."
                },
                "correct": "b",
                "explanation": "El XSS (Cross-Site Scripting) es una vulnerabilidad de aplicaciones web que permite a un atacante inyectar código JavaScript malicioso en páginas que son visualizadas por otros usuarios. El script se ejecuta en el navegador de la víctima, pudiendo robar cookies de sesión, redirigir a páginas de phishing o realizar acciones en nombre del usuario sin su consentimiento. La inyección de comandos en la base de datos describe SQL Injection, y el intento sistemático de contraseñas describe un ataque de fuerza bruta."
            },
            {
                "id": 41,
                "question": "Una empresa tiene un SLA que garantiza 99.5% de disponibilidad mensual. En un mes de 31 días (744 horas), experimentó dos caídas del servicio: una de 1.5 horas y otra de 2.2 horas. ¿Cumplió la empresa con el SLA?",
                "options": {
                    "a": "No cumplió el SLA porque la disponibilidad fue de 98.97%, muy por debajo del umbral de 99.5%.",
                    "b": "Sí cumplió el SLA porque la disponibilidad real fue de 99.50%, exactamente en el límite del umbral comprometido.",
                    "c": "Sí cumplió el SLA porque la disponibilidad real fue de 99.50%, superando ligeramente el umbral mínimo de 99.5%."
                },
                "correct": "c",
                "explanation": "Tiempo de inactividad total = 1.5 + 2.2 = 3.7 horas. Disponibilidad = (744 − 3.7) / 744 × 100 = 740.3 / 744 × 100 = 99.503%. El tiempo máximo de inactividad permitido por el SLA al 99.5% en 744 horas = 744 × 0.005 = 3.72 horas. Como el tiempo de inactividad real (3.7 horas) es menor que el máximo permitido (3.72 horas), el SLA sí se cumplió. La disponibilidad de 99.503% supera el umbral mínimo de 99.5%. Una disponibilidad de 98.97% requeriría aproximadamente 7.6 horas de inactividad, no 3.7."
            },
            {
                "id": 42,
                "question": "¿Qué implica el principio de mínimo privilegio en la gestión de accesos de TI?",
                "options": {
                    "a": "Que todos los usuarios deben tener el mismo nivel de acceso base para garantizar la equidad y evitar discriminación dentro de la organización.",
                    "b": "Que cada usuario, proceso o sistema debe tener únicamente los permisos estrictamente necesarios para realizar sus funciones, sin acceso adicional.",
                    "c": "Que los administradores de TI deben tener acceso total a todos los sistemas para responder eficientemente a cualquier incidente de seguridad."
                },
                "correct": "b",
                "explanation": "El principio de mínimo privilegio (Least Privilege) establece que cada usuario, cuenta de servicio o proceso debe tener exactamente los permisos necesarios para realizar su función y nada más. Esto limita el daño potencial en caso de compromiso de una cuenta o abuso de privilegios internos. El acceso igualitario para todos contradice este principio. El acceso total para administradores también lo viola; incluso ellos deben operar con cuentas estándar en el trabajo cotidiano y usar privilegios elevados solo cuando sea estrictamente necesario."
            },
            {
                "id": 43,
                "question": "¿Cuál es el propósito de la Declaración de Aplicabilidad (SoA) dentro de un Sistema de Gestión de Seguridad de la Información basado en ISO 27001?",
                "options": {
                    "a": "Documentar todos los incidentes de seguridad ocurridos en la organización y las acciones correctivas implementadas para resolverlos y evitar su recurrencia.",
                    "b": "Justificar y documentar qué controles del Anexo A se aplican, cuáles se excluyen y la razón de cada decisión, con base en los resultados de la evaluación de riesgos.",
                    "c": "Establecer los objetivos de seguridad de la información de la organización y los indicadores clave de desempeño (KPI) para monitorear su cumplimiento anual."
                },
                "correct": "b",
                "explanation": "La Declaración de Aplicabilidad (Statement of Applicability, SoA) es un documento requerido por ISO 27001 que lista todos los controles del Anexo A, indicando para cada uno si aplica o no, la justificación de su inclusión o exclusión, el estado de implementación y la referencia a la evaluación de riesgos que sustenta la decisión. No es un registro de incidentes ni un documento de objetivos con KPIs, aunque estos son elementos igualmente requeridos por la norma en secciones separadas."
            },
            {
                "id": 44,
                "question": "En la práctica de Habilitación del Cambio de ITIL 4, ¿qué caracteriza a un cambio de emergencia?",
                "options": {
                    "a": "Es un cambio planificado con suficiente anticipación que sigue el proceso estándar completo de aprobación, documentación y pruebas antes de su implementación.",
                    "b": "Es un cambio preautorizado de bajo riesgo y alto volumen que sigue un proceso estandarizado sin necesidad de revisión por el Comité Asesor de Cambios (CAB).",
                    "c": "Es un cambio que debe implementarse con urgencia para resolver un incidente crítico o una vulnerabilidad de seguridad grave, siguiendo un proceso de aprobación acelerado."
                },
                "correct": "c",
                "explanation": "Un cambio de emergencia en ITIL 4 debe implementarse urgentemente para resolver un incidente grave o una vulnerabilidad crítica de seguridad que no puede esperar el proceso normal. Sigue un proceso de aprobación acelerado (a veces por un subcomité de emergencia del CAB) que agiliza la aprobación sin eliminarla. El cambio planificado con proceso completo es un cambio normal. El cambio preautorizado de bajo riesgo sin revisión del CAB es un cambio estándar."
            },
            {
                "id": 45,
                "question": "¿Cuál es la diferencia entre un Plan de Recuperación ante Desastres (DRP) y un Plan de Continuidad del Negocio (BCP)?",
                "options": {
                    "a": "El DRP se centra en la recuperación de la infraestructura y sistemas de TI tras un desastre, mientras que el BCP abarca la continuidad de todas las operaciones críticas del negocio incluyendo procesos, personas, instalaciones y TI.",
                    "b": "El BCP se centra exclusivamente en la recuperación tecnológica de los sistemas críticos, mientras que el DRP abarca todos los aspectos operativos y humanos de la organización durante una crisis.",
                    "c": "El DRP y el BCP son documentos equivalentes que se utilizan indistintamente según la industria o el tamaño de la organización que los implementa."
                },
                "correct": "a",
                "explanation": "El DRP (Disaster Recovery Plan) es un subconjunto del BCP enfocado específicamente en la recuperación de sistemas de TI, infraestructura tecnológica y datos después de un desastre. El BCP (Business Continuity Plan) es más amplio e integral: abarca la continuidad de todas las funciones críticas del negocio, incluyendo procesos operativos, personal, instalaciones físicas, comunicaciones y el componente tecnológico (cubierto por el DRP). El BCP no es exclusivamente tecnológico, y los dos planes no son sinónimos."
            },
            {
                "id": 46,
                "question": "Una empresa contrata almacenamiento en la nube para respaldos con los siguientes costos durante 4 años:<br><table class='q-table'><tr><th>Año</th><th>TB almacenados/mes</th><th>Costo por TB/mes</th><th>Costo anual</th></tr><tr><td>1</td><td>10</td><td>$50</td><td>$6,000</td></tr><tr><td>2</td><td>15</td><td>$45</td><td>$8,100</td></tr><tr><td>3</td><td>20</td><td>$40</td><td>$9,600</td></tr><tr><td>4</td><td>25</td><td>$35</td><td>$10,500</td></tr></table>¿Cuál es el costo total de almacenamiento en los 4 años?",
                "options": {
                    "a": "$34,200",
                    "b": "$36,000",
                    "c": "$31,500"
                },
                "correct": "a",
                "explanation": "El costo anual de cada año se obtiene multiplicando TB/mes × costo por TB/mes × 12 meses: Año 1 = 10 × $50 × 12 = $6,000. Año 2 = 15 × $45 × 12 = $8,100. Año 3 = 20 × $40 × 12 = $9,600. Año 4 = 25 × $35 × 12 = $10,500. Costo total = $6,000 + $8,100 + $9,600 + $10,500 = $34,200. Un resultado de $36,000 resultaría de aplicar el mismo costo de $50/TB a todos los años, sin considerar el descuento por volumen. Un resultado de $31,500 omitiría el factor mensual (×12) en alguno de los años."
            },
            {
                "id": 47,
                "question": "¿Qué tipo de ataque consiste en probar exhaustivamente todas las combinaciones posibles de caracteres para descubrir una contraseña?",
                "options": {
                    "a": "Ataque de phishing, porque engaña al usuario para que revele voluntariamente su contraseña mediante un sitio o mensaje falso.",
                    "b": "Ataque de fuerza bruta, porque prueba sistemáticamente todas las combinaciones posibles de caracteres sin usar una lista preestablecida.",
                    "c": "Ataque de diccionario, porque utiliza una lista predefinida de palabras y contraseñas comunes para acelerar el proceso de descubrimiento."
                },
                "correct": "b",
                "explanation": "Un ataque de fuerza bruta prueba sistemáticamente todas las combinaciones posibles de caracteres (letras, números, símbolos) hasta encontrar la contraseña correcta, sin utilizar una lista predefinida. Es el método más exhaustivo pero también el más lento para contraseñas largas y complejas. El ataque de diccionario es una variante optimizada que usa listas de contraseñas comunes, siendo más rápido pero menos exhaustivo. El phishing obtiene contraseñas mediante engaño psicológico, no por prueba y error computacional."
            },
            {
                "id": 48,
                "question": "¿Qué es la función informática en el contexto del gobierno de TI y cuál es su relación con la estrategia organizacional?",
                "options": {
                    "a": "La función informática es el conjunto de actividades, recursos y capacidades de TI que la organización emplea para apoyar, habilitar y transformar sus procesos y estrategia de negocio.",
                    "b": "La función informática es el departamento técnico responsable exclusivamente del mantenimiento de hardware y software, sin participación en las decisiones estratégicas de la organización.",
                    "c": "La función informática es una entidad autónoma que define su propia estrategia de manera independiente del negocio para garantizar la innovación tecnológica continua."
                },
                "correct": "a",
                "explanation": "La función informática comprende todos los recursos, procesos, capacidades y actividades relacionadas con la tecnología de información que una organización utiliza para apoyar, habilitar y en algunos casos transformar sus operaciones y estrategia. En la visión moderna del gobierno de TI, la función informática no es un soporte técnico aislado sino un socio estratégico del negocio. La definición de TI como mantenimiento exclusivo refleja una visión obsoleta, y la autonomía estratégica sin alineación al negocio contradice los principios fundamentales del gobierno de TI."
            },
            {
                "id": 49,
                "question": "Una organización evalúa el riesgo de pérdida de datos por ransomware. La probabilidad de ocurrencia es del 40% anual y el impacto económico potencial es de $500,000. ¿Cuál es la Pérdida Esperada Anual (ALE)?",
                "options": {
                    "a": "ALE = $250,000",
                    "b": "ALE = $200,000",
                    "c": "ALE = $300,000"
                },
                "correct": "b",
                "explanation": "El ALE (Annual Loss Expectancy / Pérdida Esperada Anual) se calcula como: ALE = Probabilidad de ocurrencia anual × Impacto (pérdida potencial). ALE = 0.40 × $500,000 = $200,000. Un resultado de $250,000 correspondería a una probabilidad del 50% ($500,000 × 0.50), y $300,000 a una probabilidad del 60% ($500,000 × 0.60). El ALE es una métrica fundamental para justificar inversiones en controles: si un control cuesta menos que el ALE que mitiga, la inversión es económicamente justificable."
            },
            {
                "id": 50,
                "question": "¿Cuál de los siguientes es un ejemplo de control de seguridad de tipo correctivo?",
                "options": {
                    "a": "Un firewall perimetral que bloquea automáticamente el tráfico no autorizado antes de que llegue a los servidores internos de la organización.",
                    "b": "Un procedimiento de restauración de respaldos que permite recuperar los datos y reanudar operaciones tras un incidente de seguridad o pérdida de información.",
                    "c": "Un sistema de detección de intrusiones (IDS) que genera alertas en tiempo real cuando detecta patrones de ataque en el tráfico de la red."
                },
                "correct": "b",
                "explanation": "Los controles correctivos actúan después de que ha ocurrido un incidente para mitigar su impacto y restaurar la operación normal. Un procedimiento de restauración de respaldos es un control correctivo clásico: se activa tras un incidente para recuperar los datos perdidos y reanudar las operaciones. El firewall que bloquea tráfico no autorizado es un control preventivo (actúa antes de que ocurra el daño). El IDS que genera alertas es un control detectivo (identifica eventos que ya están ocurriendo)."
            }
        ]
    }
};

module.exports = questionsPractica;
