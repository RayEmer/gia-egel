const modulo = {
  name: "Modelo OSI, TCP/IP y Redes",
  questions: [
    {
      id: 1,
      question: "¿Cuántas capas tiene el modelo OSI y cuál es el orden correcto de abajo hacia arriba?",
      options: {
        a: "5 capas: Física, Enlace, Red, Transporte, Aplicación",
        b: "7 capas: Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación",
        c: "4 capas: Acceso a red, Internet, Transporte, Aplicación",
        d: "7 capas: Aplicación, Presentación, Sesión, Transporte, Red, Enlace de datos, Física"
      },
      correct: "b",
      explanation: "El modelo OSI consta de 7 capas. De abajo hacia arriba son: Física (1), Enlace de datos (2), Red (3), Transporte (4), Sesión (5), Presentación (6) y Aplicación (7). Este modelo fue desarrollado por la ISO como referencia estándar para la comunicación en redes."
    },
    {
      id: 2,
      question: "¿Cuál es la función principal de la capa Física del modelo OSI?",
      options: {
        a: "Establecer sesiones lógicas entre aplicaciones",
        b: "Transmitir bits crudos a través del medio de comunicación físico",
        c: "Proporcionar direccionamiento lógico mediante direcciones IP",
        d: "Garantizar la entrega confiable de segmentos entre hosts"
      },
      correct: "b",
      explanation: "La capa Física (capa 1) se encarga de la transmisión de bits crudos (0s y 1s) a través del medio físico. Define características eléctricas, mecánicas y funcionales del hardware, como voltajes, velocidades de transmisión, conectores y tipos de cables."
    },
    {
      id: 3,
      question: "¿Qué dispositivo opera principalmente en la capa de Enlace de datos del modelo OSI?",
      options: {
        a: "Router",
        b: "Hub",
        c: "Switch",
        d: "Gateway"
      },
      correct: "c",
      explanation: "El switch opera en la capa 2 (Enlace de datos) del modelo OSI. Utiliza direcciones MAC para tomar decisiones de reenvío de tramas dentro de una red local. A diferencia del hub, el switch envía datos solo al puerto de destino correcto, mejorando la eficiencia de la red."
    },
    {
      id: 4,
      question: "¿En qué capa del modelo OSI opera el protocolo IP?",
      options: {
        a: "Capa 2 - Enlace de datos",
        b: "Capa 3 - Red",
        c: "Capa 4 - Transporte",
        d: "Capa 5 - Sesión"
      },
      correct: "b",
      explanation: "El protocolo IP (Internet Protocol) opera en la capa 3 (Red) del modelo OSI. Esta capa es responsable del enrutamiento de paquetes entre redes diferentes, utilizando direcciones IP lógicas para identificar origen y destino a través de múltiples redes interconectadas."
    },
    {
      id: 5,
      question: "¿Cuál es la unidad de datos de protocolo (PDU) en la capa de Transporte del modelo OSI?",
      options: {
        a: "Bit",
        b: "Trama",
        c: "Paquete",
        d: "Segmento"
      },
      correct: "d",
      explanation: "En la capa de Transporte (capa 4), la PDU se denomina segmento. Cada capa del modelo OSI tiene su propia PDU: capa 1 usa bits, capa 2 usa tramas, capa 3 usa paquetes, capa 4 usa segmentos, y las capas 5, 6 y 7 usan datos o mensajes."
    },
    {
      id: 6,
      question: "¿Cuál de las siguientes opciones describe correctamente la función de la capa de Sesión del modelo OSI?",
      options: {
        a: "Cifrado y compresión de datos para su transmisión segura",
        b: "Establecer, mantener y finalizar sesiones de comunicación entre aplicaciones",
        c: "Enrutamiento de paquetes entre diferentes redes",
        d: "Control de flujo y corrección de errores en la transmisión"
      },
      correct: "b",
      explanation: "La capa de Sesión (capa 5) es responsable de establecer, gestionar y cerrar sesiones de comunicación entre aplicaciones. También gestiona la sincronización y la recuperación de diálogos. Ejemplos de protocolos en esta capa incluyen NetBIOS y RPC."
    },
    {
      id: 7,
      question: "¿Qué función cumple la capa de Presentación en el modelo OSI?",
      options: {
        a: "Enrutar datos hacia la red de destino correcta",
        b: "Traducir, cifrar y comprimir datos para la capa de Aplicación",
        c: "Controlar el acceso al medio de transmisión compartido",
        d: "Asignar direcciones IP a los dispositivos de la red"
      },
      correct: "b",
      explanation: "La capa de Presentación (capa 6) se encarga de la representación de los datos: realiza traducción de formatos (por ejemplo, ASCII a EBCDIC), cifrado/descifrado y compresión/descompresión. Garantiza que los datos enviados por la capa de Aplicación sean legibles por el sistema receptor."
    },
    {
      id: 8,
      question: "¿Cuántas capas tiene el modelo TCP/IP y cómo se corresponden con las capas del modelo OSI?",
      options: {
        a: "3 capas: Red, Transporte, Aplicación",
        b: "5 capas: Física, Enlace, Red, Transporte, Aplicación",
        c: "4 capas: Acceso a red, Internet, Transporte, Aplicación",
        d: "4 capas: Enlace, Red, Sesión, Aplicación"
      },
      correct: "c",
      explanation: "El modelo TCP/IP tiene 4 capas: Acceso a red (equivale a las capas Física y Enlace de datos del OSI), Internet (equivale a la capa Red del OSI), Transporte (equivale a la capa Transporte del OSI) y Aplicación (equivale a las capas Sesión, Presentación y Aplicación del OSI)."
    },
    {
      id: 9,
      question: "¿Cuál es la principal diferencia entre el modelo OSI y el modelo TCP/IP?",
      options: {
        a: "El modelo OSI es un modelo práctico implementado en Internet, mientras que TCP/IP es solo teórico",
        b: "El modelo OSI tiene 7 capas y es un modelo de referencia teórico, mientras que TCP/IP tiene 4 capas y es el modelo implementado en Internet",
        c: "El modelo TCP/IP soporta más protocolos que el modelo OSI",
        d: "El modelo OSI fue creado después del TCP/IP para reemplazarlo"
      },
      correct: "b",
      explanation: "El modelo OSI es un modelo de referencia conceptual de 7 capas desarrollado por ISO para estandarizar la comunicación en redes. El modelo TCP/IP es el modelo práctico con 4 capas que sustenta el funcionamiento real de Internet. TCP/IP fue desarrollado antes que OSI y es el estándar de facto en redes modernas."
    },
    {
      id: 10,
      question: "¿Qué protocolo de la capa de Aplicación se utiliza para la transferencia segura de páginas web?",
      options: {
        a: "HTTP",
        b: "FTP",
        c: "HTTPS",
        d: "SMTP"
      },
      correct: "c",
      explanation: "HTTPS (HyperText Transfer Protocol Secure) es la versión segura de HTTP. Utiliza cifrado TLS/SSL para proteger la comunicación entre el navegador y el servidor web. Opera en el puerto 443, a diferencia de HTTP que utiliza el puerto 80. Es esencial para transacciones bancarias, compras en línea y manejo de datos sensibles."
    },
    {
      id: 11,
      question: "¿Cuál es la función del protocolo DNS en una red TCP/IP?",
      options: {
        a: "Asignar direcciones IP dinámicas a los dispositivos de la red",
        b: "Traducir nombres de dominio legibles por humanos a direcciones IP",
        c: "Transferir archivos de forma segura entre servidores",
        d: "Enrutar paquetes entre diferentes redes autónomas"
      },
      correct: "b",
      explanation: "DNS (Domain Name System) es el sistema que traduce nombres de dominio legibles por humanos (como www.ejemplo.com) a direcciones IP numéricas que las computadoras utilizan para comunicarse. Opera principalmente en el puerto 53 y utiliza tanto UDP como TCP. Es considerado la «guía telefónica» de Internet."
    },
    {
      id: 12,
      question: "¿Qué protocolo se utiliza para asignar automáticamente direcciones IP a los dispositivos en una red?",
      options: {
        a: "ARP",
        b: "ICMP",
        c: "DHCP",
        d: "FTP"
      },
      correct: "c",
      explanation: "DHCP (Dynamic Host Configuration Protocol) asigna automáticamente direcciones IP y otros parámetros de configuración de red (máscara de subred, puerta de enlace, DNS) a los dispositivos que se conectan a la red. Opera en los puertos 67 (servidor) y 68 (cliente) utilizando UDP. Simplifica enormemente la administración de redes."
    },
    {
      id: 13,
      question: "¿Cuál es la función del protocolo ARP en una red IP?",
      options: {
        a: "Resolver nombres de dominio a direcciones IP",
        b: "Resolver direcciones IP a direcciones MAC dentro de una red local",
        c: "Detectar y reportar errores en la transmisión de paquetes IP",
        d: "Establecer conexiones seguras entre hosts remotos"
      },
      correct: "b",
      explanation: "ARP (Address Resolution Protocol) opera en la frontera entre las capas 2 y 3. Cuando un dispositivo necesita enviar datos a una IP en la misma red local, usa ARP para descubrir la dirección MAC correspondiente. Envía una solicitud de difusión y el dispositivo con esa IP responde con su dirección MAC."
    },
    {
      id: 14,
      question: "¿Qué protocolo utiliza el comando «ping» para verificar la conectividad entre dos hosts?",
      options: {
        a: "TCP",
        b: "UDP",
        c: "ICMP",
        d: "ARP"
      },
      correct: "c",
      explanation: "El comando ping utiliza ICMP (Internet Control Message Protocol) para verificar la conectividad. Específicamente, envía mensajes «Echo Request» (tipo 8) y espera mensajes «Echo Reply» (tipo 0) del host destino. ICMP también se usa para reportar errores como «destino inalcanzable» o «tiempo excedido»."
    },
    {
      id: 15,
      question: "¿Cuál es el puerto estándar utilizado por el protocolo SMTP para el envío de correo electrónico?",
      options: {
        a: "110",
        b: "143",
        c: "25",
        d: "80"
      },
      correct: "c",
      explanation: "SMTP (Simple Mail Transfer Protocol) utiliza el puerto 25 para la transmisión de correo electrónico entre servidores. Para envío desde clientes de correo hacia servidores, también se usan los puertos 587 (con autenticación STARTTLS) y 465 (SMTPS con SSL). SMTP solo maneja el envío; para recepción se usan POP3 (puerto 110) o IMAP (puerto 143)."
    },
    {
      id: 16,
      question: "¿Cuántos bits tiene una dirección IPv4 y cómo se representa?",
      options: {
        a: "32 bits, representada en notación decimal punteada con cuatro octetos",
        b: "64 bits, representada en notación hexadecimal",
        c: "128 bits, representada en ocho grupos de cuatro dígitos hexadecimales",
        d: "48 bits, representada en seis pares de dígitos hexadecimales"
      },
      correct: "a",
      explanation: "Una dirección IPv4 tiene 32 bits, dividida en cuatro octetos (grupos de 8 bits) separados por puntos, representados en decimal. Por ejemplo: 192.168.1.100. Esto permite aproximadamente 4.3 mil millones de direcciones únicas, cantidad que resultó insuficiente para las necesidades actuales de Internet, impulsando la adopción de IPv6."
    },
    {
      id: 17,
      question: "¿Cuántos bits tiene una dirección IPv6 y cuál es su principal ventaja sobre IPv4?",
      options: {
        a: "64 bits; permite mayor velocidad de transmisión",
        b: "128 bits; proporciona un espacio de direccionamiento vastamente mayor",
        c: "256 bits; ofrece mayor seguridad integrada",
        d: "128 bits; es completamente compatible con todos los dispositivos IPv4"
      },
      correct: "b",
      explanation: "IPv6 utiliza direcciones de 128 bits, representadas en ocho grupos de cuatro dígitos hexadecimales separados por dos puntos (ej. 2001:0db8:85a3:0000:0000:8a2e:0370:7334). Esto permite aproximadamente 3.4 × 10³⁸ direcciones únicas, resolviendo el agotamiento de direcciones IPv4. Además, incluye mejoras en enrutamiento, seguridad (IPSec nativo) y configuración automática."
    },
    {
      id: 18,
      question: "En notación CIDR, ¿qué indica el prefijo /24 en la dirección 192.168.1.0/24?",
      options: {
        a: "Que los últimos 24 bits son la parte de red",
        b: "Que los primeros 24 bits son la parte de red, dejando 8 bits para hosts",
        c: "Que la subred puede contener hasta 24 hosts",
        d: "Que la máscara de subred es 255.255.0.0"
      },
      correct: "b",
      explanation: "En notación CIDR (Classless Inter-Domain Routing), el número después de la barra indica cuántos bits de los 32 totales corresponden a la parte de red. Con /24, los primeros 24 bits son la red y los últimos 8 bits identifican hosts. La máscara correspondiente es 255.255.255.0, y la subred puede albergar hasta 254 hosts (2⁸ - 2, restando dirección de red y broadcast)."
    },
    {
      id: 19,
      question: "¿Cuántos hosts utilizables ofrece una subred con máscara /26?",
      options: {
        a: "64 hosts",
        b: "62 hosts",
        c: "30 hosts",
        d: "126 hosts"
      },
      correct: "b",
      explanation: "Con una máscara /26, los últimos 6 bits son para hosts: 2⁶ = 64 direcciones totales. Sin embargo, se deben restar 2 direcciones: la dirección de red (todos los bits de host en 0) y la dirección de broadcast (todos los bits de host en 1). Por lo tanto, los hosts utilizables son 64 - 2 = 62 hosts."
    },
    {
      id: 20,
      question: "¿Cuál de las siguientes es una dirección IP privada según el RFC 1918?",
      options: {
        a: "200.35.10.5",
        b: "172.32.0.1",
        c: "10.0.0.1",
        d: "192.169.1.1"
      },
      correct: "c",
      explanation: "Según el RFC 1918, los rangos de direcciones privadas son: 10.0.0.0/8 (10.0.0.0 a 10.255.255.255), 172.16.0.0/12 (172.16.0.0 a 172.31.255.255) y 192.168.0.0/16 (192.168.0.0 a 192.168.255.255). La dirección 10.0.0.1 pertenece al primer rango privado. Las IPs privadas no son enrutables en Internet y requieren NAT para acceder a él."
    },
    {
      id: 21,
      question: "¿Cuál es la característica principal de la topología de red en estrella?",
      options: {
        a: "Todos los dispositivos están conectados en un bucle cerrado",
        b: "Todos los dispositivos se conectan a un nodo central como un switch o hub",
        c: "Todos los dispositivos comparten un único cable de bus",
        d: "Cada dispositivo está conectado directamente a todos los demás"
      },
      correct: "b",
      explanation: "En la topología en estrella, todos los dispositivos se conectan a un nodo central (switch o hub). Sus ventajas incluyen fácil detección de fallos, fácil adición de nuevos dispositivos y que el fallo de un nodo no afecta al resto. Su principal desventaja es que si el nodo central falla, toda la red deja de funcionar. Es la topología más común en redes LAN modernas."
    },
    {
      id: 22,
      question: "¿Qué desventaja tiene la topología de bus en comparación con otras topologías?",
      options: {
        a: "Es más costosa que la topología en malla",
        b: "Un fallo en el cable principal afecta a toda la red",
        c: "Requiere un nodo central que representa un punto único de falla",
        d: "No permite la transmisión de datos a alta velocidad"
      },
      correct: "b",
      explanation: "En la topología de bus, todos los dispositivos comparten un único cable central. Si este cable principal se daña o interrumpe en cualquier punto, toda la red deja de funcionar. Además, las colisiones de datos son frecuentes al compartir el medio. Aunque es simple y económica, ha sido prácticamente reemplazada por la topología en estrella en redes modernas."
    },
    {
      id: 23,
      question: "¿Cuál es la principal ventaja de la topología en malla (mesh) completa?",
      options: {
        a: "Es la topología más económica de implementar",
        b: "Requiere menos cableado que cualquier otra topología",
        c: "Ofrece alta redundancia ya que cada nodo está conectado directamente con todos los demás",
        d: "Es la más sencilla de administrar y mantener"
      },
      correct: "c",
      explanation: "En la topología de malla completa, cada dispositivo tiene una conexión directa con todos los demás nodos. Esto proporciona máxima redundancia: si una conexión falla, los datos pueden encontrar rutas alternativas. Es muy tolerante a fallos. Su desventaja es el alto costo de implementación, ya que requiere n(n-1)/2 conexiones para n dispositivos. Se usa en infraestructuras críticas."
    },
    {
      id: 24,
      question: "¿Cuál es la diferencia principal entre un hub y un switch en una red LAN?",
      options: {
        a: "El hub opera en la capa 3 mientras que el switch opera en la capa 2",
        b: "El hub envía datos a todos los puertos simultáneamente, mientras que el switch los envía solo al puerto de destino correcto",
        c: "El switch conecta redes diferentes mientras que el hub conecta dispositivos en la misma red",
        d: "El hub utiliza direcciones IP mientras que el switch utiliza direcciones MAC"
      },
      correct: "b",
      explanation: "Un hub opera en la capa 1 (Física) y cuando recibe datos en un puerto, los retransmite a todos los demás puertos sin distinción, creando una red de colisiones. Un switch opera en la capa 2 (Enlace de datos), aprende las direcciones MAC de los dispositivos conectados y envía los datos únicamente al puerto donde se encuentra el destino, reduciendo colisiones y mejorando el rendimiento."
    },
    {
      id: 25,
      question: "¿Cuál es la función principal de un router en una red?",
      options: {
        a: "Amplificar la señal eléctrica en redes de bus",
        b: "Conectar múltiples dispositivos dentro de la misma red local usando direcciones MAC",
        c: "Interconectar redes diferentes y determinar la mejor ruta para los paquetes usando direcciones IP",
        d: "Filtrar tráfico basándose en reglas de seguridad definidas por el administrador"
      },
      correct: "c",
      explanation: "Un router opera en la capa 3 (Red) del modelo OSI y su función principal es interconectar redes distintas, determinando la ruta óptima para el envío de paquetes IP entre ellas. Mantiene tablas de enrutamiento con información sobre redes alcanzables y utiliza protocolos de enrutamiento (OSPF, BGP, RIP) para actualizar dicha información dinámicamente."
    },
    {
      id: 26,
      question: "¿Qué es un firewall en el contexto de la seguridad de redes?",
      options: {
        a: "Un dispositivo que amplifica señales inalámbricas en grandes edificios",
        b: "Un sistema que monitorea y controla el tráfico de red entrante y saliente según reglas de seguridad predefinidas",
        c: "Un protocolo para el cifrado de datos en tránsito entre dos redes",
        d: "Un servidor que almacena copias de páginas web para acelerar el acceso"
      },
      correct: "b",
      explanation: "Un firewall es un sistema de seguridad (hardware, software o ambos) que monitorea y controla el tráfico de red basándose en reglas de seguridad predefinidas. Puede filtrar paquetes por dirección IP, puerto, protocolo o estado de conexión. Actúa como barrera entre una red confiable (interna) y redes no confiables (Internet), protegiendo contra accesos no autorizados."
    },
    {
      id: 27,
      question: "¿Cuál es la diferencia entre una LAN, una MAN y una WAN?",
      options: {
        a: "Se diferencian únicamente por la velocidad de transmisión que soportan",
        b: "LAN cubre un área local (edificio), MAN cubre una ciudad o área metropolitana y WAN cubre grandes distancias geográficas",
        c: "LAN usa cables de cobre, MAN usa fibra óptica y WAN usa tecnología inalámbrica",
        d: "Solo se diferencian en el protocolo de red que utilizan"
      },
      correct: "b",
      explanation: "Las redes se clasifican por su cobertura geográfica: LAN (Local Area Network) cubre un área pequeña como una oficina o edificio; MAN (Metropolitan Area Network) abarca una ciudad o área metropolitana, típicamente interconectando múltiples LANs; WAN (Wide Area Network) cubre grandes distancias geográficas, incluyendo países o continentes. Internet es el ejemplo más grande de WAN."
    },
    {
      id: 28,
      question: "¿Qué estándar IEEE define las redes Wi-Fi y cuál de sus versiones ofrece mayor velocidad teórica?",
      options: {
        a: "IEEE 802.3; la versión 802.3ac ofrece la mayor velocidad",
        b: "IEEE 802.11; la versión 802.11ax (Wi-Fi 6) ofrece velocidades teóricas de hasta 9.6 Gbps",
        c: "IEEE 802.15; la versión 802.15.4 ofrece la mayor velocidad",
        d: "IEEE 802.11; la versión 802.11b con velocidad teórica de 54 Mbps es la más rápida"
      },
      correct: "b",
      explanation: "El estándar IEEE 802.11 define las redes Wi-Fi. Sus versiones principales son: 802.11b (11 Mbps, 2.4 GHz), 802.11g (54 Mbps, 2.4 GHz), 802.11n/Wi-Fi 4 (600 Mbps, 2.4/5 GHz), 802.11ac/Wi-Fi 5 (3.5 Gbps, 5 GHz) y 802.11ax/Wi-Fi 6 (9.6 Gbps, 2.4/5/6 GHz). Wi-Fi 6 (802.11ax) es actualmente el estándar más avanzado en implementación masiva."
    },
    {
      id: 29,
      question: "¿Qué es una VPN y cuál es su principal utilidad en redes corporativas?",
      options: {
        a: "Una red virtual que duplica el tráfico para mayor disponibilidad",
        b: "Un protocolo para asignar direcciones IP de manera dinámica",
        c: "Una tecnología que crea un túnel cifrado sobre una red pública para conectar redes privadas de forma segura",
        d: "Un sistema de detección de intrusos que analiza el tráfico de red en tiempo real"
      },
      correct: "c",
      explanation: "Una VPN (Virtual Private Network) crea un túnel cifrado a través de una red pública (como Internet), permitiendo que los datos se transmitan de forma segura como si estuvieran en una red privada. En entornos corporativos, permite a empleados remotos acceder de forma segura a los recursos internos de la empresa. Utiliza protocolos como IPSec, SSL/TLS, OpenVPN o WireGuard."
    },
    {
      id: 30,
      question: "¿Cuál es la función del protocolo SSL/TLS en la seguridad de redes?",
      options: {
        a: "Asignar dinámicamente direcciones IP a clientes de la red",
        b: "Proporcionar cifrado, autenticación e integridad de datos en las comunicaciones de red",
        c: "Enrutar paquetes de forma eficiente entre diferentes sistemas autónomos",
        d: "Detectar y prevenir ataques de denegación de servicio distribuido"
      },
      correct: "b",
      explanation: "SSL (Secure Sockets Layer) y su sucesor TLS (Transport Layer Security) son protocolos criptográficos que proporcionan comunicaciones seguras en redes. Ofrecen: cifrado (protección de confidencialidad), autenticación mediante certificados digitales e integridad de datos (garantía de que los datos no fueron alterados). Son la base de HTTPS y se usan en correo, mensajería y otras aplicaciones que requieren seguridad."
    },
    {
      id: 31,
      question: "¿Cuál es la principal diferencia entre la fibra óptica monomodo y la fibra óptica multimodo?",
      options: {
        a: "La fibra monomodo es más económica y la multimodo se usa para largas distancias",
        b: "La fibra monomodo usa un núcleo más delgado y permite transmisión a mayores distancias; la multimodo tiene núcleo más grueso y se usa en distancias cortas",
        c: "La fibra monomodo usa luz infrarroja mientras que la multimodo usa luz visible",
        d: "No hay diferencia real; ambas tienen las mismas características de rendimiento"
      },
      correct: "b",
      explanation: "La fibra monomodo tiene un núcleo de ~8-10 micrómetros y permite transmisión de un solo rayo de luz, eliminando la dispersión modal. Puede cubrir distancias de hasta 100 km. La fibra multimodo tiene un núcleo de 50-62.5 micrómetros, permite múltiples rayos de luz pero sufre mayor dispersión. Se usa en distancias cortas (hasta ~2 km) como edificios o campus universitarios."
    },
    {
      id: 32,
      question: "¿Qué tipo de cable de par trenzado se usa comúnmente en redes Gigabit Ethernet y cuál es su categoría mínima recomendada?",
      options: {
        a: "Cable coaxial delgado (Thinnet); sin categoría específica",
        b: "Par trenzado sin blindaje (UTP); categoría mínima Cat5e",
        c: "Par trenzado blindado (STP); categoría mínima Cat3",
        d: "Fibra óptica multimodo; sin categoría de par trenzado"
      },
      correct: "b",
      explanation: "Para Gigabit Ethernet (1000BASE-T), el estándar requiere como mínimo cable UTP (Unshielded Twisted Pair) categoría Cat5e, aunque Cat6 es más común actualmente por su mejor rendimiento y margen de ruido. Cat6 soporta 10 Gigabit Ethernet en distancias cortas. Las categorías más altas (Cat6a, Cat7, Cat8) ofrecen mayores frecuencias y velocidades para entornos exigentes."
    },
    {
      id: 33,
      question: "¿En qué se diferencia la arquitectura cliente-servidor de la arquitectura peer-to-peer (P2P)?",
      options: {
        a: "En cliente-servidor todos los nodos tienen el mismo rol; en P2P existe una jerarquía clara",
        b: "En cliente-servidor existen roles diferenciados (servidor provee recursos, cliente los consume); en P2P todos los nodos pueden actuar como cliente y servidor simultáneamente",
        c: "La arquitectura P2P siempre requiere un servidor central para coordinar las comunicaciones",
        d: "La arquitectura cliente-servidor solo funciona en redes locales, mientras que P2P funciona en Internet"
      },
      correct: "b",
      explanation: "En la arquitectura cliente-servidor, existe una clara separación de roles: los servidores proveen recursos o servicios (archivos, bases de datos, páginas web) y los clientes los consumen. En la arquitectura P2P (peer-to-peer), todos los nodos son iguales y pueden actuar simultáneamente como clientes y servidores. Ejemplos P2P incluyen BitTorrent y algunas aplicaciones de mensajería descentralizada."
    },
    {
      id: 34,
      question: "¿Cuál de las siguientes afirmaciones sobre el protocolo TCP es correcta?",
      options: {
        a: "TCP es un protocolo no orientado a la conexión que prioriza la velocidad sobre la fiabilidad",
        b: "TCP establece una conexión mediante un proceso de tres vías (three-way handshake) y garantiza la entrega ordenada y confiable de datos",
        c: "TCP no numera los segmentos, por lo que no puede garantizar el orden de entrega",
        d: "TCP opera en la capa de Red del modelo OSI junto con el protocolo IP"
      },
      correct: "b",
      explanation: "TCP (Transmission Control Protocol) es un protocolo orientado a la conexión de la capa de Transporte. Establece conexiones mediante un proceso de tres vías: SYN → SYN-ACK → ACK. Garantiza entrega confiable, ordenada y sin duplicados mediante numeración de secuencia, acuses de recibo (ACK) y retransmisión de segmentos perdidos. Se usa donde la confiabilidad es prioritaria (HTTP, FTP, correo)."
    },
    {
      id: 35,
      question: "¿Cuándo es preferible usar UDP sobre TCP en el diseño de aplicaciones de red?",
      options: {
        a: "Cuando se necesita garantizar la entrega de todos los datos sin pérdidas",
        b: "Cuando la velocidad y baja latencia son más importantes que la confiabilidad, como en streaming de video o videojuegos en línea",
        c: "Cuando se transmiten transacciones financieras críticas",
        d: "Cuando la aplicación requiere establecer sesiones seguras cifradas"
      },
      correct: "b",
      explanation: "UDP (User Datagram Protocol) es un protocolo sin conexión, más rápido que TCP pero sin garantías de entrega ni orden. Se prefiere en aplicaciones donde la velocidad y baja latencia son críticas y donde la pérdida de algunos datos es aceptable, como streaming de audio/video (donde un fotograma perdido es menos grave que el retraso), videojuegos en línea, VoIP y consultas DNS."
    },
    {
      id: 36,
      question: "¿Qué es el subnetting y cuál es su principal propósito en el diseño de redes?",
      options: {
        a: "Es un protocolo para cifrar las comunicaciones dentro de una subred",
        b: "Es la técnica de dividir una red IP grande en subredes más pequeñas para mejorar la organización, seguridad y eficiencia del uso de direcciones",
        c: "Es el proceso de combinar múltiples redes pequeñas en una sola red más grande",
        d: "Es un estándar para la asignación automática de direcciones IPv6"
      },
      correct: "b",
      explanation: "El subnetting consiste en dividir un bloque de direcciones IP en subredes más pequeñas utilizando una máscara de subred. Sus beneficios incluyen: mejor organización lógica de la red, reducción del tráfico de broadcast, mayor seguridad al segmentar grupos de usuarios o dispositivos, uso eficiente del espacio de direccionamiento y facilitación de la administración de la red."
    },
    {
      id: 37,
      question: "¿Cuál es la función de un gateway (puerta de enlace) en una red?",
      options: {
        a: "Amplificar la señal de red entre dos segmentos del mismo tipo",
        b: "Conectar redes que utilizan diferentes protocolos o arquitecturas, traduciendo entre ellos",
        c: "Asignar direcciones MAC a los dispositivos de la red local",
        d: "Almacenar en caché las consultas DNS para acelerar la resolución de nombres"
      },
      correct: "b",
      explanation: "Un gateway (puerta de enlace) es un dispositivo que interconecta redes que utilizan diferentes protocolos o arquitecturas de comunicación, realizando las conversiones necesarias. Puede operar en cualquier capa del modelo OSI. En el uso cotidiano, el «default gateway» de una red local es el router que conecta esa red con Internet, aunque técnicamente un gateway puede ser mucho más complejo."
    },
    {
      id: 38,
      question: "¿Qué protocolo de capa de aplicación utiliza el puerto 21 y para qué se usa?",
      options: {
        a: "SSH; para acceso remoto seguro a sistemas",
        b: "FTP; para la transferencia de archivos entre sistemas en una red",
        c: "Telnet; para acceso remoto no cifrado a sistemas",
        d: "SNMP; para la gestión y monitoreo de dispositivos de red"
      },
      correct: "b",
      explanation: "FTP (File Transfer Protocol) utiliza el puerto 21 para el canal de control (comandos) y el puerto 20 para el canal de datos en modo activo. Se utiliza para transferir archivos entre un cliente y un servidor en una red TCP/IP. Sin embargo, FTP transmite datos en texto plano, incluyendo credenciales. Por ello, se recomienda SFTP (SSH File Transfer Protocol) o FTPS (FTP sobre SSL/TLS) para transferencias seguras."
    },
    {
      id: 39,
      question: "¿Qué es NAT (Network Address Translation) y por qué es importante en las redes actuales?",
      options: {
        a: "Es un protocolo de enrutamiento dinámico para redes de gran escala",
        b: "Es una técnica que permite a múltiples dispositivos con IPs privadas compartir una o pocas IPs públicas para acceder a Internet",
        c: "Es un mecanismo de cifrado para proteger las transmisiones en redes públicas",
        d: "Es un estándar para la asignación estática de direcciones IP en redes corporativas"
      },
      correct: "b",
      explanation: "NAT (Network Address Translation) permite que múltiples dispositivos con direcciones IP privadas (no enrutables en Internet) compartan una o pocas direcciones IP públicas. El router NAT traduce las IPs privadas a la IP pública al salir y mantiene una tabla de traducciones para reenviar las respuestas al dispositivo correcto. NAT fue crucial para aliviar el agotamiento de direcciones IPv4 y añade una capa de seguridad al ocultar la estructura interna de la red."
    },
    {
      id: 40,
      question: "¿Cuál de las siguientes describe correctamente la tecnología Bluetooth?",
      options: {
        a: "Estándar IEEE 802.11 para comunicaciones inalámbricas de área local de alta velocidad",
        b: "Protocolo de comunicación inalámbrica de corto alcance (IEEE 802.15.1) diseñado para conectar dispositivos personales en distancias de hasta 10-100 metros",
        c: "Tecnología de comunicación por infrarrojos para transmisión de datos en línea de vista",
        d: "Estándar para redes inalámbricas metropolitanas con cobertura de varios kilómetros"
      },
      correct: "b",
      explanation: "Bluetooth es un estándar de comunicación inalámbrica de corto alcance definido en IEEE 802.15.1. Opera en la banda de 2.4 GHz y está diseñado para conectar dispositivos personales (auriculares, teclados, ratones, teléfonos) en distancias típicas de 10 metros (Clase 2) o hasta 100 metros (Clase 1). Su consumo energético es bajo, ideal para dispositivos IoT y wearables."
    },
    {
      id: 41,
      question: "¿Qué tipo de firewall analiza el tráfico hasta la capa de aplicación, inspeccionando el contenido de los paquetes?",
      options: {
        a: "Firewall de filtrado de paquetes (packet filtering)",
        b: "Firewall de inspección de estado (stateful inspection)",
        c: "Firewall de capa de aplicación (application layer firewall o proxy firewall)",
        d: "Firewall de traducción de direcciones de red (NAT firewall)"
      },
      correct: "c",
      explanation: "Un firewall de capa de aplicación (también llamado proxy firewall o WAF - Web Application Firewall) opera hasta la capa 7 del modelo OSI. Puede inspeccionar el contenido completo de los paquetes, entendiendo protocolos específicos (HTTP, FTP, DNS). Detecta amenazas que los firewalls más simples no pueden identificar, como inyecciones SQL o ataques XSS. Es el tipo más seguro pero también el más exigente en recursos."
    },
    {
      id: 42,
      question: "¿Cuál es la diferencia entre el modo de transmisión símplex, semidúplex y dúplex completo?",
      options: {
        a: "Se diferencian únicamente por la velocidad máxima de transmisión que pueden alcanzar",
        b: "Símplex permite transmisión en un solo sentido; semidúplex en ambos sentidos pero no simultáneamente; dúplex completo en ambos sentidos simultáneamente",
        c: "Símplex usa cables de cobre, semidúplex usa fibra óptica y dúplex completo usa comunicación inalámbrica",
        d: "Solo se diferencian en el protocolo de enlace de datos que utilizan"
      },
      correct: "b",
      explanation: "Los modos de transmisión se distinguen por la dirección del flujo de datos: Símplex permite comunicación en un único sentido (ej. televisión broadcast, teclado a CPU). Semidúplex permite comunicación en ambas direcciones pero no simultáneamente (ej. radio CB, walkie-talkie, redes con hub). Dúplex completo permite comunicación simultánea en ambas direcciones (ej. telefonía, redes con switch modernas)."
    },
    {
      id: 43,
      question: "¿Qué protocolo se utiliza para la comunicación entre routers de diferentes sistemas autónomos en Internet?",
      options: {
        a: "OSPF (Open Shortest Path First)",
        b: "RIP (Routing Information Protocol)",
        c: "BGP (Border Gateway Protocol)",
        d: "EIGRP (Enhanced Interior Gateway Routing Protocol)"
      },
      correct: "c",
      explanation: "BGP (Border Gateway Protocol) es el protocolo de enrutamiento utilizado para intercambiar información de enrutamiento entre diferentes Sistemas Autónomos (AS) en Internet. Es el protocolo de enrutamiento exterior (EGP) que «une» Internet. Los ISPs y grandes organizaciones utilizan BGP para comunicarse entre sí. A diferencia de OSPF o RIP (protocolos interiores), BGP está diseñado para manejar la escala y complejidad de la tabla de enrutamiento global de Internet."
    },
    {
      id: 44,
      question: "¿Cuál es la dirección de broadcast en la red 192.168.10.0/28?",
      options: {
        a: "192.168.10.255",
        b: "192.168.10.15",
        c: "192.168.10.16",
        d: "192.168.10.31"
      },
      correct: "b",
      explanation: "Con una máscara /28, los últimos 4 bits son para hosts: 2⁴ = 16 direcciones. La red es 192.168.10.0 y la dirección de broadcast es la última del rango, con todos los bits de host en 1: 0000 + 1111 = 192.168.10.15. El rango de hosts utilizables sería de 192.168.10.1 a 192.168.10.14 (14 hosts). La siguiente subred comenzaría en 192.168.10.16."
    },
    {
      id: 45,
      question: "¿Qué es CIDR (Classless Inter-Domain Routing) y por qué reemplazó el esquema de clases de IP?",
      options: {
        a: "Es un protocolo de enrutamiento dinámico que reemplazó a RIP por su mayor eficiencia",
        b: "Es un método de asignación de bloques de direcciones IP de tamaño variable, sin depender de clases fijas, para usar el espacio de direccionamiento de forma más eficiente",
        c: "Es un estándar de seguridad para proteger las tablas de enrutamiento de ataques externos",
        d: "Es un mecanismo para traducir direcciones IPv4 a IPv6 durante el período de transición"
      },
      correct: "b",
      explanation: "CIDR (Classless Inter-Domain Routing) reemplazó el esquema de clases (A, B, C) porque este último desperdiciaba enormes cantidades de direcciones IP. Una empresa que necesitaba 300 hosts debía tomar una red Clase B (65,534 hosts), desperdiciando más de 65,000 direcciones. CIDR permite asignar bloques de cualquier tamaño usando notación prefijo/longitud (como /22), optimizando el uso del espacio de direcciones IPv4."
    },
    {
      id: 46,
      question: "¿Cuál de las siguientes capas del modelo OSI es responsable del control de flujo y la multiplexación de conexiones?",
      options: {
        a: "Capa 3 - Red",
        b: "Capa 2 - Enlace de datos",
        c: "Capa 4 - Transporte",
        d: "Capa 5 - Sesión"
      },
      correct: "c",
      explanation: "La capa de Transporte (capa 4) es responsable del control de flujo (evita que el emisor sature al receptor), control de errores extremo a extremo, y multiplexación (permite que múltiples aplicaciones usen la red simultáneamente mediante puertos). TCP implementa control de flujo mediante ventanas deslizantes. La multiplexación se logra combinando la dirección IP con el número de puerto para identificar conexiones únicas."
    },
    {
      id: 47,
      question: "¿Cuál es la función del protocolo OSPF en una red empresarial?",
      options: {
        a: "Asignar dinámicamente direcciones IP a los dispositivos de la red",
        b: "Proporcionar acceso seguro remoto mediante túneles cifrados",
        c: "Es un protocolo de enrutamiento interior que usa el algoritmo de Dijkstra para encontrar la ruta de menor coste en una red",
        d: "Traducir nombres de dominio a direcciones IP dentro de la red corporativa"
      },
      correct: "c",
      explanation: "OSPF (Open Shortest Path First) es un protocolo de enrutamiento de estado de enlace para redes internas (IGP). Utiliza el algoritmo de Dijkstra (Shortest Path First) para calcular la ruta de menor coste hacia cada destino. Cada router mantiene un mapa completo de la topología de la red (LSDB). Converge más rápido que RIP, escala mejor y no tiene el límite de 15 saltos de RIP. Es ampliamente usado en redes empresariales."
    },
    {
      id: 48,
      question: "¿Qué es el modelo de referencia OSI y quién lo desarrolló?",
      options: {
        a: "Es un modelo práctico desarrollado por ARPANET para la implementación de Internet",
        b: "Es un modelo conceptual de referencia de 7 capas desarrollado por la ISO para estandarizar la comunicación entre sistemas de diferentes fabricantes",
        c: "Es un modelo de seguridad desarrollado por el NIST para proteger infraestructuras críticas",
        d: "Es un modelo de 4 capas desarrollado por IETF para estandarizar los protocolos de Internet"
      },
      correct: "b",
      explanation: "El modelo OSI (Open Systems Interconnection) fue desarrollado por la ISO (International Organization for Standardization) en 1984. Su objetivo fue crear un modelo de referencia estándar para que sistemas de diferentes fabricantes pudieran comunicarse entre sí. Divide las funciones de red en 7 capas bien definidas, con responsabilidades específicas para cada una, facilitando el diseño modular de protocolos y productos de red."
    },
    {
      id: 49,
      question: "¿Cuál es la diferencia entre una WLAN y una LAN tradicional?",
      options: {
        a: "Una WLAN siempre tiene mayor velocidad que una LAN cableada",
        b: "Una WLAN utiliza ondas de radio para la transmisión de datos en lugar de cables físicos, ofreciendo movilidad a los dispositivos",
        c: "Una WLAN solo puede conectar hasta 10 dispositivos simultáneamente",
        d: "Una WLAN requiere necesariamente conexión a Internet, mientras que una LAN puede ser completamente local"
      },
      correct: "b",
      explanation: "Una WLAN (Wireless Local Area Network) es una red de área local que utiliza tecnología inalámbrica (típicamente Wi-Fi/IEEE 802.11) para transmitir datos mediante ondas de radio, en lugar de cables físicos. Su principal ventaja es la movilidad que ofrece a los dispositivos dentro del área de cobertura. Las LAN cableadas (generalmente Ethernet) ofrecen mayor velocidad, menor latencia, mayor seguridad y menos interferencias que las WLAN."
    },
    {
      id: 50,
      question: "¿Qué es una dirección MAC y en qué capa del modelo OSI opera?",
      options: {
        a: "Es una dirección lógica de 32 bits que opera en la capa de Red (capa 3)",
        b: "Es una dirección física de 48 bits grabada en la tarjeta de red que opera en la capa de Enlace de datos (capa 2)",
        c: "Es una dirección de 128 bits utilizada en redes IPv6 que opera en la capa de Transporte",
        d: "Es una dirección de dominio alfanumérica que opera en la capa de Aplicación (capa 7)"
      },
      correct: "b",
      explanation: "Una dirección MAC (Media Access Control) es un identificador único de 48 bits (6 bytes) asignado de fábrica a cada tarjeta de interfaz de red (NIC). Se representa en hexadecimal, por ejemplo: 00:1A:2B:3C:4D:5E. Opera en la capa 2 (Enlace de datos) del modelo OSI y se utiliza para la comunicación dentro de una red local. Los primeros 24 bits identifican al fabricante (OUI) y los últimos 24 bits son el identificador único del dispositivo."
    }
  ]
};

module.exports = modulo;
