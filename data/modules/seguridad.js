const modulo = {
  name: "Seguridad Informática",
  questions: [
    {
      id: 1,
      question: "¿Cuáles son los tres pilares de la tríada CIA en seguridad informática?",
      options: {
        a: "Confidencialidad, Integridad y Disponibilidad",
        b: "Cifrado, Identificación y Autenticación",
        c: "Control, Inspección y Auditoría",
        d: "Certificación, Integridad y Autorización"
      },
      correct: "a",
      explanation: "La tríada CIA (por sus siglas en inglés: Confidentiality, Integrity, Availability) es el modelo fundamental de seguridad informática. Confidencialidad garantiza que la información solo sea accesible para entidades autorizadas; Integridad asegura que los datos no sean alterados de forma no autorizada; y Disponibilidad garantiza que los recursos estén accesibles cuando se necesiten."
    },
    {
      id: 2,
      question: "Un atacante inserta código SQL malicioso en un campo de formulario web con el fin de manipular la base de datos del servidor. ¿Qué tipo de ataque es este?",
      options: {
        a: "Cross-Site Scripting (XSS)",
        b: "Inyección SQL (SQL Injection)",
        c: "Cross-Site Request Forgery (CSRF)",
        d: "Desbordamiento de búfer (Buffer Overflow)"
      },
      correct: "b",
      explanation: "La inyección SQL ocurre cuando un atacante introduce instrucciones SQL maliciosas en campos de entrada de una aplicación web para manipular la base de datos subyacente. Puede permitir leer, modificar o eliminar datos, así como ejecutar operaciones administrativas en la base de datos."
    },
    {
      id: 3,
      question: "¿Qué caracteriza a un ataque de Cross-Site Scripting (XSS)?",
      options: {
        a: "El atacante intercepta comunicaciones entre cliente y servidor",
        b: "El atacante inyecta scripts maliciosos en páginas web vistas por otros usuarios",
        c: "El atacante satura el servidor con solicitudes masivas",
        d: "El atacante falsifica solicitudes HTTP usando la sesión de la víctima"
      },
      correct: "b",
      explanation: "En un ataque XSS, el atacante inyecta scripts del lado del cliente (generalmente JavaScript) en páginas web visitadas por otros usuarios. Estos scripts se ejecutan en el navegador de la víctima y pueden robar cookies de sesión, redirigir a páginas falsas o realizar acciones en nombre del usuario sin su consentimiento."
    },
    {
      id: 4,
      question: "En un ataque CSRF (Cross-Site Request Forgery), ¿cuál es el principal mecanismo de engaño?",
      options: {
        a: "Se intercepta el tráfico de red para modificar datos en tránsito",
        b: "Se engaña al navegador autenticado de la víctima para que envíe solicitudes no autorizadas a un sitio de confianza",
        c: "Se inyecta código malicioso en la base de datos del servidor",
        d: "Se suplanta la dirección IP del servidor legítimo"
      },
      correct: "b",
      explanation: "Un ataque CSRF explota la confianza que un sitio web tiene en el navegador del usuario autenticado. El atacante crea una solicitud maliciosa que se ejecuta en el contexto de la sesión activa de la víctima, aprovechando las cookies de autenticación almacenadas en el navegador, sin que la víctima lo sepa."
    },
    {
      id: 5,
      question: "¿Qué tipo de ataque tiene como objetivo hacer que un servicio o recurso sea inaccesible para sus usuarios legítimos mediante la saturación de solicitudes?",
      options: {
        a: "Man-in-the-Middle (MitM)",
        b: "Phishing",
        c: "Denegación de Servicio Distribuida (DDoS)",
        d: "Ransomware"
      },
      correct: "c",
      explanation: "Un ataque DDoS (Distributed Denial of Service) utiliza múltiples sistemas comprometidos (botnet) para enviar un volumen masivo de solicitudes a un objetivo, agotando sus recursos (ancho de banda, CPU, memoria) y provocando que el servicio sea inaccesible para los usuarios legítimos."
    },
    {
      id: 6,
      question: "¿Qué es el phishing y cuál es su principal vector de ataque?",
      options: {
        a: "Ataque que explota vulnerabilidades en protocolos de red mediante paquetes malformados",
        b: "Técnica de ingeniería social que suplanta identidades legítimas para robar credenciales o información sensible",
        c: "Ataque que cifra los archivos del sistema y exige rescate",
        d: "Método para interceptar tráfico de red no cifrado"
      },
      correct: "b",
      explanation: "El phishing es una técnica de ingeniería social en la que el atacante se hace pasar por una entidad de confianza (banco, empresa, institución) mediante correos electrónicos, mensajes o sitios web falsos para engañar a la víctima y robar credenciales, datos financieros u otra información sensible."
    },
    {
      id: 7,
      question: "En un ataque Man-in-the-Middle (MitM), ¿qué acción realiza el atacante?",
      options: {
        a: "Satura el servidor con miles de solicitudes simultáneas",
        b: "Se interpone en la comunicación entre dos partes, pudiendo interceptar y modificar los mensajes sin que ninguna lo note",
        c: "Instala software malicioso que cifra los archivos del usuario",
        d: "Envía correos electrónicos fraudulentos imitando entidades legítimas"
      },
      correct: "b",
      explanation: "En un ataque Man-in-the-Middle, el atacante se posiciona entre dos partes que se comunican (por ejemplo, un usuario y un servidor web). Puede interceptar, leer y modificar el tráfico en ambas direcciones sin que ninguna de las partes lo detecte, comprometiendo la confidencialidad e integridad de la comunicación."
    },
    {
      id: 8,
      question: "Según el OWASP Top 10, ¿cuál es la vulnerabilidad que consiste en el uso de componentes de software con vulnerabilidades conocidas y sin parchear?",
      options: {
        a: "Control de acceso roto (Broken Access Control)",
        b: "Fallos criptográficos",
        c: "Componentes vulnerables y desactualizados",
        d: "Diseño inseguro"
      },
      correct: "c",
      explanation: "«Componentes vulnerables y desactualizados» es una categoría del OWASP Top 10 que hace referencia al uso de bibliotecas, frameworks o componentes de software con vulnerabilidades conocidas y sin parches aplicados. Esto puede exponer la aplicación a ataques que explotan dichas vulnerabilidades."
    },
    {
      id: 9,
      question: "¿Cuál de las siguientes opciones describe correctamente el «Control de acceso roto» (Broken Access Control) en el contexto del OWASP Top 10?",
      options: {
        a: "El sistema no valida correctamente las restricciones sobre lo que los usuarios autenticados pueden hacer",
        b: "El sistema almacena contraseñas en texto plano",
        c: "El sistema permite inyección de código en campos de entrada",
        d: "El sistema no cifra las comunicaciones de red"
      },
      correct: "a",
      explanation: "El Control de acceso roto ocurre cuando las restricciones sobre las acciones que los usuarios pueden realizar no se implementan correctamente. Esto permite que usuarios accedan a funcionalidades o datos sin la autorización adecuada, como acceder a cuentas de otros usuarios, ver archivos sensibles o ejecutar funciones de administrador."
    },
    {
      id: 10,
      question: "En criptografía, ¿cuál es la diferencia fundamental entre cifrado simétrico y cifrado asimétrico?",
      options: {
        a: "El cifrado simétrico usa dos claves distintas; el asimétrico usa una sola clave",
        b: "El cifrado simétrico usa la misma clave para cifrar y descifrar; el asimétrico usa un par de claves pública y privada",
        c: "El cifrado simétrico solo se aplica a texto; el asimétrico se aplica a archivos binarios",
        d: "El cifrado simétrico es más seguro; el asimétrico es más rápido"
      },
      correct: "b",
      explanation: "En el cifrado simétrico, la misma clave secreta se utiliza tanto para cifrar como para descifrar la información, lo que exige un canal seguro para compartir dicha clave. En el cifrado asimétrico, se utiliza un par de claves matemáticamente relacionadas: la clave pública (para cifrar) y la clave privada (para descifrar), eliminando la necesidad de compartir una clave secreta."
    },
    {
      id: 11,
      question: "¿Cuál es el tamaño de bloque y la longitud de clave soportada por el algoritmo de cifrado simétrico AES (Advanced Encryption Standard)?",
      options: {
        a: "Bloque de 64 bits; claves de 56, 112 o 168 bits",
        b: "Bloque de 128 bits; claves de 128, 192 o 256 bits",
        c: "Bloque de 128 bits; claves de 1024 o 2048 bits",
        d: "Bloque de 256 bits; claves de 256 o 512 bits"
      },
      correct: "b",
      explanation: "AES opera con bloques de datos de 128 bits y admite claves de 128, 192 o 256 bits. Fue seleccionado por el NIST en 2001 como estándar de cifrado y es actualmente el algoritmo de cifrado simétrico más utilizado en el mundo, empleado en protocolos como TLS, IPSec y WPA2."
    },
    {
      id: 12,
      question: "El algoritmo RSA es un ejemplo de criptografía asimétrica. ¿En qué problema matemático basa su seguridad?",
      options: {
        a: "La dificultad de calcular logaritmos discretos en campos finitos",
        b: "La dificultad de factorizar el producto de dos números primos grandes",
        c: "La irreversibilidad de las funciones hash criptográficas",
        d: "La complejidad del problema del viajante (Travelling Salesman Problem)"
      },
      correct: "b",
      explanation: "RSA (Rivest-Shamir-Adleman) basa su seguridad en la dificultad computacional de factorizar el producto de dos números primos muy grandes. Dado que no existe un algoritmo eficiente conocido para factorizar números enteros de gran tamaño en tiempo polinomial, romper RSA es computacionalmente inviable con los recursos actuales."
    },
    {
      id: 13,
      question: "¿Cuál de las siguientes afirmaciones sobre las funciones hash criptográficas es correcta?",
      options: {
        a: "Son funciones bidireccionales que permiten recuperar el mensaje original a partir del hash",
        b: "Producen una salida de longitud variable dependiendo del tamaño de la entrada",
        c: "Son funciones unidireccionales que producen una salida de longitud fija y no permiten recuperar la entrada original",
        d: "Requieren una clave secreta para calcular el valor hash"
      },
      correct: "c",
      explanation: "Las funciones hash criptográficas son funciones unidireccionales (one-way) que transforman una entrada de cualquier longitud en una salida de longitud fija (digest). Sus propiedades esenciales son: resistencia a la preimagen (no se puede obtener la entrada a partir del hash), resistencia a la segunda preimagen y resistencia a colisiones."
    },
    {
      id: 14,
      question: "¿Por qué MD5 ya no se considera seguro para aplicaciones criptográficas críticas?",
      options: {
        a: "Porque produce hash demasiado cortos de solo 32 bits",
        b: "Porque es demasiado lento para aplicaciones en tiempo real",
        c: "Porque se han encontrado colisiones de forma eficiente, comprometiendo su resistencia",
        d: "Porque requiere demasiados recursos computacionales para su cálculo"
      },
      correct: "c",
      explanation: "MD5 genera un hash de 128 bits y se demostró que es vulnerable a ataques de colisión: es posible encontrar dos entradas distintas que produzcan el mismo hash. En 2004, Xiaoyun Wang demostró cómo generar colisiones eficientemente. Por ello, MD5 no debe usarse para firmas digitales, certificados o almacenamiento de contraseñas."
    },
    {
      id: 15,
      question: "¿Qué es una Infraestructura de Clave Pública (PKI) y cuál es su función principal?",
      options: {
        a: "Un sistema de cortafuegos que protege la red perimetral de una organización",
        b: "Un conjunto de roles, políticas y procedimientos para gestionar certificados digitales y claves públicas",
        c: "Un protocolo de red para el cifrado de comunicaciones punto a punto",
        d: "Un sistema de detección de intrusiones basado en firmas"
      },
      correct: "b",
      explanation: "Una PKI (Public Key Infrastructure) es un conjunto de políticas, procedimientos, hardware, software y personas necesarias para crear, gestionar, distribuir, usar, almacenar y revocar certificados digitales. Su función principal es vincular de forma segura claves públicas con identidades de personas, organizaciones o dispositivos mediante Autoridades de Certificación (CA)."
    },
    {
      id: 16,
      question: "¿Cuál es la función de una Autoridad de Certificación (CA) en una PKI?",
      options: {
        a: "Gestionar las contraseñas de los usuarios en el directorio activo",
        b: "Emitir, firmar digitalmente y revocar certificados digitales, garantizando la autenticidad de las claves públicas",
        c: "Cifrar el tráfico de red entre los nodos de la organización",
        d: "Asignar direcciones IP de forma dinámica a los dispositivos de la red"
      },
      correct: "b",
      explanation: "Una Autoridad de Certificación (CA) es una entidad de confianza que emite certificados digitales, los firma con su propia clave privada y los revoca cuando es necesario. Al firmar un certificado, la CA garantiza que la clave pública contenida en él pertenece efectivamente a la entidad (persona, servidor u organización) indicada."
    },
    {
      id: 17,
      question: "¿Qué significa la Autenticación Multifactor (MFA) y por qué mejora la seguridad respecto a una contraseña simple?",
      options: {
        a: "Requiere que el usuario recuerde múltiples contraseñas distintas para acceder al sistema",
        b: "Combina dos o más factores de autenticación distintos (algo que sabes, tienes o eres), reduciendo el riesgo de acceso no autorizado si un factor es comprometido",
        c: "Exige que la contraseña tenga al menos 12 caracteres con símbolos especiales",
        d: "Autentica al usuario en múltiples sistemas simultáneamente con una sola credencial"
      },
      correct: "b",
      explanation: "La MFA combina dos o más categorías de factores: algo que sabes (contraseña, PIN), algo que tienes (token, teléfono, tarjeta inteligente) y algo que eres (biometría: huella, iris, reconocimiento facial). Aunque un factor sea comprometido (por ejemplo, se roba la contraseña), el atacante no puede acceder sin los demás factores."
    },
    {
      id: 18,
      question: "En el contexto de la autenticación, ¿qué es OAuth 2.0?",
      options: {
        a: "Un algoritmo de cifrado asimétrico para proteger contraseñas en bases de datos",
        b: "Un protocolo de autorización que permite a aplicaciones de terceros acceder a recursos en nombre del usuario sin compartir sus credenciales",
        c: "Un protocolo de autenticación biométrica basado en reconocimiento de voz",
        d: "Un estándar para el almacenamiento seguro de contraseñas mediante funciones hash"
      },
      correct: "b",
      explanation: "OAuth 2.0 es un protocolo de autorización (no autenticación) que permite a una aplicación de terceros obtener acceso limitado a recursos de un servicio web en nombre del propietario del recurso, sin necesidad de compartir las credenciales. Por ejemplo, «Iniciar sesión con Google» en una aplicación de terceros utiliza OAuth 2.0."
    },
    {
      id: 19,
      question: "¿Qué modelo de control de acceso asigna permisos basándose en el rol que desempeña el usuario dentro de la organización?",
      options: {
        a: "Control de Acceso Discrecional (DAC)",
        b: "Control de Acceso Obligatorio (MAC)",
        c: "Control de Acceso Basado en Roles (RBAC)",
        d: "Control de Acceso Basado en Atributos (ABAC)"
      },
      correct: "c",
      explanation: "El Control de Acceso Basado en Roles (RBAC) asigna permisos a roles y luego asigna usuarios a esos roles. Un usuario hereda los permisos del rol que le fue asignado. Este modelo simplifica la administración de accesos en organizaciones grandes, ya que los permisos se gestionan a nivel de rol, no de usuario individual."
    },
    {
      id: 20,
      question: "En el Control de Acceso Obligatorio (MAC), ¿quién determina las políticas de acceso a los recursos?",
      options: {
        a: "El propietario del recurso puede otorgar o revocar acceso a discreción",
        b: "El sistema y los administradores de seguridad establecen las políticas mediante etiquetas de clasificación",
        c: "El usuario final decide qué aplicaciones pueden acceder a sus archivos",
        d: "Los permisos se asignan automáticamente según el departamento del usuario"
      },
      correct: "b",
      explanation: "En MAC, las políticas de acceso son establecidas por el sistema o la administración central mediante etiquetas de clasificación (como «Secreto», «Confidencial», «Público»). Los usuarios no pueden modificar los controles de acceso a su discreción. Este modelo se usa en entornos gubernamentales y militares donde la clasificación de información es crítica."
    },
    {
      id: 21,
      question: "¿Cuál es la función principal de un cortafuegos (firewall) en la seguridad de redes?",
      options: {
        a: "Cifrar todo el tráfico de red de la organización",
        b: "Detectar y eliminar malware de los equipos de la red",
        c: "Monitorear y controlar el tráfico de red entrante y saliente según reglas de seguridad predefinidas",
        d: "Gestionar las credenciales de acceso de los usuarios a los sistemas"
      },
      correct: "c",
      explanation: "Un firewall es un dispositivo (hardware o software) que monitorea y controla el tráfico de red según un conjunto de reglas de seguridad. Puede filtrar paquetes por dirección IP, puerto, protocolo o estado de la conexión, actuando como barrera entre redes de confianza distintas (por ejemplo, la red interna e Internet)."
    },
    {
      id: 22,
      question: "¿Qué es una DMZ (Zona Desmilitarizada) en arquitectura de redes?",
      options: {
        a: "Una red completamente aislada sin conexión a Internet",
        b: "Una subred perimetral que aloja servicios públicos, separando la red interna de Internet mediante dos firewalls",
        c: "Un protocolo de cifrado para comunicaciones inalámbricas",
        d: "Un sistema de detección de intrusiones basado en comportamiento"
      },
      correct: "b",
      explanation: "Una DMZ es una subred físicamente o lógicamente separada que aloja servicios que deben ser accesibles desde Internet (servidores web, de correo, DNS) pero que no deben tener acceso directo a la red interna. Se ubica entre dos firewalls: uno entre Internet y la DMZ, y otro entre la DMZ y la red interna, minimizando el impacto de una posible intrusión."
    },
    {
      id: 23,
      question: "¿Cuál es la diferencia principal entre un IDS (Sistema de Detección de Intrusiones) y un IPS (Sistema de Prevención de Intrusiones)?",
      options: {
        a: "Un IDS cifra el tráfico; un IPS lo filtra por puertos",
        b: "Un IDS solo detecta y alerta sobre actividad sospechosa; un IPS detecta y además puede bloquear o prevenir la intrusión activamente",
        c: "Un IDS es hardware; un IPS es software",
        d: "Un IDS protege la red interna; un IPS protege solo los servidores web"
      },
      correct: "b",
      explanation: "Un IDS (Intrusion Detection System) monitorea el tráfico de red o la actividad del sistema en busca de patrones sospechosos y genera alertas, pero no toma acción preventiva. Un IPS (Intrusion Prevention System) hace lo mismo pero, además, puede bloquear activamente el tráfico malicioso, rechazar paquetes o cerrar conexiones sospechosas en tiempo real."
    },
    {
      id: 24,
      question: "¿Cuál de los siguientes protocolos de tunelización se utiliza comúnmente en VPNs y opera en la capa 3 del modelo OSI, ofreciendo autenticación y cifrado?",
      options: {
        a: "PPP (Point-to-Point Protocol)",
        b: "IPSec (Internet Protocol Security)",
        c: "FTP (File Transfer Protocol)",
        d: "SNMP (Simple Network Management Protocol)"
      },
      correct: "b",
      explanation: "IPSec es un conjunto de protocolos que opera en la capa de red (capa 3) del modelo OSI. Proporciona autenticación, integridad y cifrado del tráfico IP. Es ampliamente usado en VPNs site-to-site y de acceso remoto. Incluye dos modos: transporte (cifra solo el payload) y túnel (cifra todo el paquete IP)."
    },
    {
      id: 25,
      question: "¿Qué tipo de malware se replica a sí mismo sin necesidad de un programa huésped y se propaga de forma autónoma por las redes?",
      options: {
        a: "Virus",
        b: "Troyano (Trojan)",
        c: "Gusano (Worm)",
        d: "Spyware"
      },
      correct: "c",
      explanation: "A diferencia de un virus (que necesita un archivo huésped para propagarse), un gusano (worm) es un programa autónomo que se replica y se propaga por redes sin necesidad de intervención del usuario ni de un archivo huésped. Puede consumir grandes cantidades de ancho de banda y recursos del sistema. Ejemplo famoso: el gusano Conficker."
    },
    {
      id: 26,
      question: "¿Cuál es la característica principal del ransomware y cuál es su objetivo final?",
      options: {
        a: "Robar credenciales bancarias para vaciar cuentas del usuario",
        b: "Cifrar los archivos o bloquear el sistema de la víctima y exigir un rescate económico para restaurar el acceso",
        c: "Registrar todas las pulsaciones del teclado del usuario para enviarlas al atacante",
        d: "Convertir el equipo infectado en parte de una botnet para ataques DDoS"
      },
      correct: "b",
      explanation: "El ransomware es un tipo de malware que cifra los archivos del sistema de la víctima (o bloquea el acceso al sistema) y exige un pago (generalmente en criptomonedas) para proporcionar la clave de descifrado. Ejemplos notorios incluyen WannaCry y NotPetya. La mejor defensa es mantener copias de seguridad actualizadas y aisladas."
    },
    {
      id: 27,
      question: "Un troyano (Trojan Horse) se distingue de otros tipos de malware porque:",
      options: {
        a: "Se propaga de forma autónoma por la red sin intervención del usuario",
        b: "Se camufla dentro de software aparentemente legítimo para engañar al usuario y ejecutar acciones maliciosas ocultas",
        c: "Cifra los archivos del sistema y exige un rescate",
        d: "Explota vulnerabilidades del sistema operativo para escalar privilegios"
      },
      correct: "b",
      explanation: "Un troyano es un programa malicioso que se disfraza de software legítimo o útil para engañar al usuario y que lo instale voluntariamente. Una vez ejecutado, realiza acciones maliciosas ocultas como abrir puertas traseras, robar información o descargar malware adicional. No se replica a sí mismo, a diferencia de los virus y gusanos."
    },
    {
      id: 28,
      question: "¿Qué es el spyware y cuál es su principal propósito?",
      options: {
        a: "Software que muestra publicidad no deseada en el navegador del usuario",
        b: "Software malicioso que recopila información del usuario sin su consentimiento y la envía a terceros",
        c: "Software que bloquea el acceso al sistema hasta recibir un pago",
        d: "Software que satura los recursos del sistema para degradar su rendimiento"
      },
      correct: "b",
      explanation: "El spyware es un tipo de malware diseñado para recopilar información del usuario o del sistema de forma encubierta, sin su conocimiento ni consentimiento. Puede capturar pulsaciones de teclado (keylogging), historial de navegación, capturas de pantalla, credenciales y otros datos sensibles, enviándolos al atacante."
    },
    {
      id: 29,
      question: "¿Cuál es la diferencia entre un Plan de Recuperación ante Desastres (DRP) y un Plan de Continuidad de Negocio (BCP)?",
      options: {
        a: "El DRP cubre únicamente desastres naturales; el BCP cubre ciberataques",
        b: "El DRP se enfoca en restaurar los sistemas de TI tras un desastre; el BCP abarca la continuidad de todas las operaciones del negocio durante y después de la interrupción",
        c: "El DRP es para pequeñas empresas; el BCP es para corporaciones multinacionales",
        d: "El DRP se implementa antes de un desastre; el BCP se implementa durante el desastre"
      },
      correct: "b",
      explanation: "El DRP (Disaster Recovery Plan) se centra específicamente en restaurar la infraestructura tecnológica y los sistemas de información tras una interrupción. El BCP (Business Continuity Plan) es más amplio: abarca todas las funciones críticas del negocio para asegurar que la organización pueda seguir operando durante y después de cualquier tipo de interrupción, incluyendo aspectos de RR.HH., logística y comunicaciones."
    },
    {
      id: 30,
      question: "En gestión de continuidad de negocio, ¿qué mide el RTO (Recovery Time Objective)?",
      options: {
        a: "La cantidad máxima de datos que se pueden perder medida en tiempo (punto de recuperación)",
        b: "El tiempo máximo tolerable que un sistema puede estar inactivo antes de que el impacto sea inaceptable para el negocio",
        c: "El costo total de recuperación ante un desastre",
        d: "El porcentaje de disponibilidad garantizado en el acuerdo de nivel de servicio"
      },
      correct: "b",
      explanation: "El RTO (Recovery Time Objective) define el tiempo máximo aceptable que un sistema, aplicación o proceso puede estar fuera de servicio después de un desastre o interrupción. Si el RTO es de 4 horas, los sistemas deben estar restaurados y operativos en menos de ese tiempo. El RPO (Recovery Point Objective) complementa el RTO midiendo la pérdida máxima de datos aceptable."
    },
    {
      id: 31,
      question: "¿Cuál es la diferencia entre una copia de seguridad completa (full backup), una diferencial y una incremental?",
      options: {
        a: "La completa copia todos los datos; la diferencial copia solo los cambios desde la última copia completa; la incremental copia solo los cambios desde la última copia (de cualquier tipo)",
        b: "La completa copia solo los archivos del sistema; la diferencial copia datos de usuario; la incremental copia configuraciones",
        c: "La completa se realiza mensualmente; la diferencial semanalmente; la incremental diariamente",
        d: "La completa ocupa más espacio pero es más lenta; la diferencial es más rápida pero ocupa igual espacio; la incremental borra datos anteriores"
      },
      correct: "a",
      explanation: "Una copia completa (full) incluye todos los datos seleccionados. La diferencial incluye todos los cambios realizados desde la última copia completa (crece con el tiempo). La incremental incluye solo los cambios desde la última copia de cualquier tipo (completa o incremental). La restauración más rápida es con full+diferencial (2 sets); la más lenta pero más eficiente en espacio es full+incrementales."
    },
    {
      id: 32,
      question: "¿Qué establece la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) en México?",
      options: {
        a: "Regula exclusivamente el uso de datos en instituciones gubernamentales y dependencias federales",
        b: "Establece las bases para la protección de datos personales en posesión de entidades privadas, regulando su tratamiento para garantizar la privacidad de los individuos",
        c: "Define los estándares técnicos de cifrado para el almacenamiento de datos personales en México",
        d: "Regula únicamente la recopilación de datos biométricos por empresas del sector financiero"
      },
      correct: "b",
      explanation: "La LFPDPPP (publicada en 2010) es la ley mexicana que regula el tratamiento de datos personales en posesión de particulares (empresas y personas físicas con actividad comercial). Establece los principios de licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad y responsabilidad, así como los derechos ARCO de los titulares."
    },
    {
      id: 33,
      question: "¿Qué son los derechos ARCO en el marco de la protección de datos personales en México?",
      options: {
        a: "Acceso, Restricción, Cancelación y Oposición",
        b: "Acceso, Rectificación, Cancelación y Oposición",
        c: "Autenticidad, Registro, Confidencialidad y Obligación",
        d: "Archivo, Revisión, Corrección y Omisión"
      },
      correct: "b",
      explanation: "Los derechos ARCO son: Acceso (conocer qué datos personales se tienen sobre uno), Rectificación (corregir datos inexactos o incompletos), Cancelación (solicitar la supresión de los datos cuando ya no sean necesarios) y Oposición (oponerse al tratamiento de los datos para determinadas finalidades). Están consagrados en la LFPDPPP y su reglamento."
    },
    {
      id: 34,
      question: "¿Cuál es el objetivo principal de la norma ISO/IEC 27001?",
      options: {
        a: "Establecer estándares técnicos para el desarrollo seguro de software",
        b: "Proporcionar un marco para establecer, implementar, mantener y mejorar continuamente un Sistema de Gestión de Seguridad de la Información (SGSI)",
        c: "Regular la privacidad de datos personales en instituciones públicas de la Unión Europea",
        d: "Definir los requisitos técnicos para la implementación de firewalls corporativos"
      },
      correct: "b",
      explanation: "ISO/IEC 27001 es el estándar internacional que especifica los requisitos para establecer, implementar, mantener y mejorar continuamente un SGSI (Sistema de Gestión de Seguridad de la Información). Se basa en un enfoque de gestión de riesgos y el ciclo PDCA (Plan-Do-Check-Act). La certificación demuestra que la organización gestiona la seguridad de la información de forma sistemática."
    },
    {
      id: 35,
      question: "En el contexto de ISO 27001, ¿qué es un SGSI (Sistema de Gestión de Seguridad de la Información)?",
      options: {
        a: "Un software antivirus de nivel empresarial certificado por la norma",
        b: "Un conjunto de políticas, procesos, procedimientos y controles para gestionar sistemáticamente los riesgos de seguridad de la información de una organización",
        c: "Un protocolo de red para el intercambio seguro de información entre organizaciones certificadas",
        d: "Una base de datos centralizada de vulnerabilidades y parches de seguridad"
      },
      correct: "b",
      explanation: "Un SGSI es un sistema de gestión que aplica el ciclo de mejora continua (PDCA) a la seguridad de la información. Abarca políticas, procedimientos, controles técnicos y organizativos para identificar, analizar y gestionar los riesgos de seguridad. ISO 27001 define los requisitos mínimos que debe cumplir un SGSI para ser certificable."
    },
    {
      id: 36,
      question: "¿Qué es la ingeniería social en el contexto de la ciberseguridad?",
      options: {
        a: "El uso de algoritmos de inteligencia artificial para detectar intrusiones en la red",
        b: "Técnicas de manipulación psicológica para engañar a las personas y que revelen información confidencial o realicen acciones que comprometan la seguridad",
        c: "El diseño de sistemas de seguridad adaptados a las necesidades sociales de una organización",
        d: "La implementación de controles de seguridad en redes sociales corporativas"
      },
      correct: "b",
      explanation: "La ingeniería social explota la psicología humana en lugar de vulnerabilidades técnicas. Técnicas comunes incluyen phishing, pretexting (crear un escenario falso), baiting (usar señuelos físicos como memorias USB), vishing (phishing por teléfono) y tailgating (acceso físico no autorizado). El eslabón más débil en la seguridad suele ser el factor humano."
    },
    {
      id: 37,
      question: "¿Qué es el pretexting como técnica de ingeniería social?",
      options: {
        a: "El envío masivo de correos electrónicos fraudulentos a usuarios de una organización",
        b: "La creación de un escenario o identidad ficticia para ganarse la confianza de la víctima y obtener información sensible",
        c: "El uso de dispositivos físicos para interceptar comunicaciones inalámbricas",
        d: "La instalación de keyloggers en equipos de trabajo sin autorización"
      },
      correct: "b",
      explanation: "El pretexting consiste en que el atacante crea una historia o identidad falsa (se hace pasar por un técnico de TI, auditor, proveedor, etc.) para establecer confianza con la víctima y extraer información confidencial. Es una técnica que requiere preparación e investigación previa sobre el objetivo y aprovecha la tendencia humana a ser servicial."
    },
    {
      id: 38,
      question: "¿Qué es una prueba de penetración (pentest) y cuál es su propósito en la seguridad informática?",
      options: {
        a: "Una auditoría de los permisos de acceso de los usuarios al sistema de archivos",
        b: "Un ataque simulado y autorizado contra un sistema para identificar vulnerabilidades explotables antes de que lo hagan atacantes maliciosos",
        c: "Una revisión del código fuente de las aplicaciones en busca de errores de programación",
        d: "Un proceso de cifrado de datos sensibles antes de transmitirlos por la red"
      },
      correct: "b",
      explanation: "Un pentest es una evaluación de seguridad en la que profesionales (ethical hackers) simulan ataques reales contra sistemas, redes o aplicaciones con autorización explícita, para identificar y explotar vulnerabilidades. El objetivo es descubrir debilidades antes que los atacantes y proporcionar un informe con hallazgos y recomendaciones para remediarlos."
    },
    {
      id: 39,
      question: "¿Cuál es la diferencia entre un pentest de «caja blanca» (white box), «caja negra» (black box) y «caja gris» (grey box)?",
      options: {
        a: "Caja blanca es sobre redes; caja negra es sobre aplicaciones; caja gris es sobre bases de datos",
        b: "Caja blanca: el tester tiene información completa del sistema; caja negra: ningún conocimiento previo; caja gris: conocimiento parcial",
        c: "Caja blanca es para entornos de producción; caja negra para desarrollo; caja gris para pruebas",
        d: "Caja blanca usa herramientas automatizadas; caja negra es manual; caja gris combina ambas"
      },
      correct: "b",
      explanation: "En un pentest de caja blanca, el tester recibe información completa sobre el sistema (arquitectura, código fuente, credenciales). En caja negra, el tester actúa como un atacante externo sin información previa, simulando un ataque real desde cero. La caja gris combina ambos enfoques: el tester recibe información parcial, como tendría un usuario legítimo o un empleado interno."
    },
    {
      id: 40,
      question: "¿Cuál es el propósito del protocolo SSL/TLS en las comunicaciones web?",
      options: {
        a: "Gestionar la asignación de nombres de dominio a direcciones IP de forma segura",
        b: "Proporcionar cifrado, autenticación e integridad en las comunicaciones entre cliente y servidor",
        c: "Comprimir el tráfico web para mejorar el rendimiento de las conexiones",
        d: "Filtrar contenido malicioso en las solicitudes HTTP entrantes"
      },
      correct: "b",
      explanation: "SSL (Secure Sockets Layer) y su sucesor TLS (Transport Layer Security) son protocolos criptográficos que proporcionan comunicaciones seguras en redes. Garantizan confidencialidad (mediante cifrado), autenticación (mediante certificados digitales) e integridad (mediante MAC). Son la base del protocolo HTTPS, esencial para el comercio electrónico y la privacidad en la web."
    },
    {
      id: 41,
      question: "¿Qué es el principio de «mínimo privilegio» (Principle of Least Privilege) en seguridad informática?",
      options: {
        a: "Los usuarios deben tener la contraseña más corta posible para facilitar el acceso",
        b: "Cada usuario, proceso o sistema debe tener únicamente los permisos mínimos necesarios para realizar sus funciones legítimas",
        c: "Los privilegios de administrador deben compartirse entre el menor número posible de usuarios",
        d: "Los sistemas deben solicitar confirmación antes de otorgar cualquier tipo de acceso"
      },
      correct: "b",
      explanation: "El principio de mínimo privilegio establece que cada entidad (usuario, proceso, aplicación) debe operar con solo los derechos de acceso estrictamente necesarios para cumplir su función legítima. Minimiza el daño potencial en caso de compromiso, error o mal uso, ya que limita el alcance de lo que un atacante puede hacer con una cuenta comprometida."
    },
    {
      id: 42,
      question: "¿Qué es el «salting» en el contexto del almacenamiento de contraseñas?",
      options: {
        a: "El proceso de cifrar contraseñas con el algoritmo AES-256 antes de almacenarlas",
        b: "La adición de un valor aleatorio único a cada contraseña antes de aplicar la función hash, para evitar ataques de diccionario y tablas arco iris",
        c: "La práctica de solicitar al usuario que cambie su contraseña periódicamente",
        d: "La técnica de almacenar contraseñas en múltiples servidores de forma redundante"
      },
      correct: "b",
      explanation: "El salting consiste en añadir un valor aleatorio único (salt) a la contraseña antes de calcular su hash. Esto garantiza que dos usuarios con la misma contraseña tengan hashes distintos en la base de datos, inutilizando las tablas arco iris (rainbow tables) y haciendo que los ataques de diccionario precomputados sean ineficaces. El salt se almacena junto al hash."
    },
    {
      id: 43,
      question: "¿Qué tipo de VPN se establece entre dos redes completas (por ejemplo, dos oficinas de una empresa) a través de Internet?",
      options: {
        a: "VPN de acceso remoto (Remote Access VPN)",
        b: "VPN site-to-site",
        c: "VPN SSL/TLS de cliente",
        d: "VPN de split tunneling"
      },
      correct: "b",
      explanation: "Una VPN site-to-site (también llamada VPN de red a red) conecta permanentemente dos redes locales completas a través de Internet, como si fueran una sola red privada. Generalmente se implementa entre routers o firewalls de las ubicaciones y usa protocolos como IPSec. A diferencia de la VPN de acceso remoto, no requiere cliente en cada equipo de usuario."
    },
    {
      id: 44,
      question: "En el contexto del análisis de riesgos de seguridad, ¿cómo se calcula el riesgo?",
      options: {
        a: "Riesgo = Amenaza + Vulnerabilidad",
        b: "Riesgo = Amenaza × Vulnerabilidad × Impacto",
        c: "Riesgo = Probabilidad de amenaza × Impacto potencial",
        d: "Riesgo = Activo × Impacto - Controles"
      },
      correct: "c",
      explanation: "En la mayoría de los marcos de gestión de riesgos (incluido ISO 27005), el riesgo se calcula como la combinación de la probabilidad de que una amenaza explote una vulnerabilidad y el impacto que tendría dicho evento sobre los activos de información. Fórmula simplificada: Riesgo = Probabilidad × Impacto. Los controles reducen la probabilidad o el impacto."
    },
    {
      id: 45,
      question: "¿Qué es un certificado digital X.509 y qué información contiene?",
      options: {
        a: "Un archivo cifrado que contiene únicamente la clave privada del titular",
        b: "Un documento electrónico firmado por una CA que vincula una clave pública con la identidad de su titular",
        c: "Un protocolo para la transmisión segura de contraseñas entre servidores",
        d: "Un registro de auditoría de los accesos realizados a un sistema"
      },
      correct: "b",
      explanation: "Un certificado digital X.509 es un documento electrónico emitido y firmado digitalmente por una Autoridad de Certificación que vincula una clave pública con la identidad de su titular. Contiene: nombre del titular, clave pública, emisor (CA), número de serie, período de validez, uso de la clave y firma digital de la CA. Es el estándar usado en HTTPS, S/MIME y otros protocolos."
    },
    {
      id: 46,
      question: "¿Cuál es la función del protocolo HTTPS y en qué se diferencia de HTTP?",
      options: {
        a: "HTTPS es más rápido que HTTP porque comprime los datos transmitidos",
        b: "HTTPS añade una capa de seguridad TLS/SSL sobre HTTP, cifrando la comunicación y verificando la autenticidad del servidor",
        c: "HTTPS reemplaza las cookies de sesión por tokens JWT para mayor seguridad",
        d: "HTTPS utiliza el puerto 8080 en lugar del puerto 80 para evitar ataques de denegación de servicio"
      },
      correct: "b",
      explanation: "HTTPS (HTTP Secure) es HTTP sobre TLS/SSL. La diferencia fundamental es que HTTPS cifra toda la comunicación entre el navegador y el servidor, protegiendo la confidencialidad e integridad de los datos transmitidos y autentica al servidor mediante su certificado digital. HTTP transmite datos en texto plano, por lo que es vulnerable a ataques de interceptación."
    },
    {
      id: 47,
      question: "¿Qué es un ataque de fuerza bruta en el contexto de la autenticación?",
      options: {
        a: "Un ataque físico en el que el atacante intenta acceder al servidor de forma directa",
        b: "El uso sistemático de todas las combinaciones posibles de credenciales hasta encontrar las correctas",
        c: "Un ataque que aprovecha errores en la lógica del sistema de autenticación",
        d: "Una técnica para interceptar tokens de sesión en tránsito"
      },
      correct: "b",
      explanation: "Un ataque de fuerza bruta consiste en probar sistemáticamente todas las combinaciones posibles de contraseñas o claves hasta encontrar la correcta. Para contraseñas cortas o débiles, puede ser muy efectivo. Las contramedidas incluyen políticas de bloqueo de cuenta tras N intentos fallidos, CAPTCHA, autenticación multifactor y el uso de contraseñas largas y complejas."
    },
    {
      id: 48,
      question: "¿Qué es el «ethical hacking» y en qué se diferencia del hacking malicioso?",
      options: {
        a: "El ethical hacking es idéntico al hacking malicioso pero se realiza con herramientas distintas",
        b: "El ethical hacking consiste en aplicar técnicas de hacking con autorización explícita del propietario del sistema, con el objetivo de mejorar su seguridad",
        c: "El ethical hacking se realiza exclusivamente en entornos de laboratorio sin conexión a sistemas reales",
        d: "El ethical hacking solo implica el análisis de código fuente sin interacción con los sistemas"
      },
      correct: "b",
      explanation: "El ethical hacking (hacking ético) implica aplicar las mismas técnicas y herramientas que un atacante malicioso, pero con autorización legal explícita del propietario del sistema y con el objetivo de identificar vulnerabilidades para mejorar la seguridad. El marco ético incluye: scope definido, autorización por escrito, confidencialidad de resultados y reporte responsable de hallazgos."
    },
    {
      id: 49,
      question: "¿Cuál es el propósito del protocolo de Lista de Revocación de Certificados (CRL) o del OCSP en una PKI?",
      options: {
        a: "Renovar automáticamente los certificados digitales próximos a vencer",
        b: "Verificar en tiempo real si un certificado digital ha sido revocado antes de su fecha de expiración",
        c: "Distribuir la clave pública de la CA a todos los clientes de la red",
        d: "Cifrar los certificados digitales durante su transmisión"
      },
      correct: "b",
      explanation: "Una CRL (Certificate Revocation List) es una lista publicada por la CA con los números de serie de los certificados que han sido revocados antes de su expiración (por compromiso de la clave, cambio de datos del titular, etc.). OCSP (Online Certificate Status Protocol) permite consultar en tiempo real el estado de un certificado individual, siendo más eficiente que descargar toda la CRL."
    },
    {
      id: 50,
      question: "¿Cuáles son las fases principales de un test de penetración según metodologías estándar como PTES o OWASP Testing Guide?",
      options: {
        a: "Instalación, configuración, ejecución y documentación",
        b: "Reconocimiento, escaneo, explotación, post-explotación y elaboración del informe",
        c: "Análisis de requisitos, diseño, implementación y prueba",
        d: "Identificación de activos, clasificación, control y monitoreo"
      },
      correct: "b",
      explanation: "Un pentest sigue fases bien definidas: (1) Reconocimiento: recopilación de información del objetivo (pasiva y activa); (2) Escaneo: identificación de puertos, servicios y vulnerabilidades; (3) Explotación: intento de explotar vulnerabilidades encontradas; (4) Post-explotación: escalada de privilegios, movimiento lateral, persistencia; (5) Elaboración del informe: documentación de hallazgos, evidencias y recomendaciones de remediación."
    }
  ]
};

module.exports = modulo;
