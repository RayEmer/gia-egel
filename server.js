const express = require('express');
const path = require('path');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const questions = require('./data/questions');
const questionsTransversal = require('./data/questionsTransversal');
const questionsReales = require('./data/questionsReales');
const questionsInternet = require('./data/questionsInternet');
const questionsCeneval = require('./data/questionsCeneval');
const questionsPractica = require('./data/questionsPractica');

// Módulos temáticos
const modules = {
  redes: require('./data/modules/redes'),
  metodologias: require('./data/modules/metodologias'),
  calidad: require('./data/modules/calidad'),
  empresarial: require('./data/modules/empresarial'),
  basesdatos: require('./data/modules/basesdatos'),
  seguridad: require('./data/modules/seguridad'),
  proyectos: require('./data/modules/proyectos'),
  programacion: require('./data/modules/programacion'),
};

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Shuffle array helper
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Shuffle options for a question
function shuffleQuestion(q) {
  const allKeys = ['a', 'b', 'c', 'd'];
  const optionKeys = allKeys.filter(k => q.options[k] !== undefined);
  const entries = optionKeys.map(k => ({ key: k, text: q.options[k], isCorrect: k === q.correct }));
  const shuffled = shuffle(entries);
  const newOptions = {};
  let newCorrect = '';
  shuffled.forEach((entry, i) => {
    const newKey = optionKeys[i];
    newOptions[newKey] = entry.text;
    if (entry.isCorrect) newCorrect = newKey;
  });
  return {
    id: q.id,
    question: q.question,
    options: newOptions,
    correct: newCorrect,
    explanation: q.explanation
  };
}

// Get questions for exam (all áreas, shuffled options)
app.get('/api/exam', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questions)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get questions for a specific área
app.get('/api/exam/:area', (req, res) => {
  const area = req.params.area;
  if (!questions[area]) {
    return res.status(404).json({ error: 'Área no encontrada' });
  }
  const shuffledQuestions = shuffle(questions[area].questions).map(shuffleQuestion);
  res.json({
    name: questions[area].name,
    questions: shuffledQuestions
  });
});

// Get transversal exam questions
app.get('/api/exam-transversal', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questionsTransversal)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get real exam questions
app.get('/api/exam-reales', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questionsReales)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get internet exam questions
app.get('/api/exam-internet', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questionsInternet)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get PRACTICA CENEVAL questions
app.get('/api/exam-practica', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questionsPractica)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get CENEVAL official practice questions
app.get('/api/exam-ceneval', (req, res) => {
  const exam = {};
  for (const [areaKey, areaData] of Object.entries(questionsCeneval)) {
    const shuffledQuestions = shuffle(areaData.questions).map(shuffleQuestion);
    exam[areaKey] = {
      name: areaData.name,
      questions: shuffledQuestions
    };
  }
  res.json(exam);
});

// Get available modules list
app.get('/api/modules', (req, res) => {
  const list = {};
  for (const [key, mod] of Object.entries(modules)) {
    list[key] = { name: mod.name, total: mod.questions.length };
  }
  res.json(list);
});

// Get questions for a specific module
app.get('/api/modules/:moduleKey', (req, res) => {
  const mod = modules[req.params.moduleKey];
  if (!mod) {
    return res.status(404).json({ error: 'Módulo no encontrado' });
  }
  const shuffledQuestions = shuffle(mod.questions).map(shuffleQuestion);
  res.json({ name: mod.name, questions: shuffledQuestions });
});

// Get basic concepts
app.get('/api/concepts', (req, res) => {
  const concepts = {
    area1: {
      name: "Necesidades Informáticas de una Organización",
      concepts: [
        { title: "Sistemas de Información", description: "Conjunto organizado de personas, hardware, software, datos y procedimientos que recopilan, procesan, almacenan y distribuyen información para apoyar la toma de decisiones." },
        { title: "Requerimientos Funcionales vs No Funcionales", description: "Funcionales: QUÉ hace el sistema (funciones). No funcionales: CÓMO lo hace (rendimiento, seguridad, usabilidad, disponibilidad)." },
        { title: "Tipos de Sistemas", description: "TPS (transacciones), MIS (información gerencial), DSS (soporte a decisiones), EIS (información ejecutiva), Expert Systems (sistemas expertos)." },
        { title: "Estudio de Factibilidad", description: "Evalúa viabilidad del proyecto en 4 dimensiones: Técnica (¿se puede construir?), Económica (¿es rentable?), Operativa (¿se usará?) y Legal (¿cumple normativas?)." },
        { title: "Análisis FODA", description: "Fortalezas y Debilidades (internas), Oportunidades y Amenazas (externas). Herramienta estratégica para diagnóstico organizacional." },
        { title: "Business Model Canvas", description: "Modelo de 9 bloques: Propuesta de valor, Segmentos de clientes, Canales, Relaciones, Fuentes de ingreso, Recursos clave, Actividades clave, Socios clave, Estructura de costos." },
        { title: "ERP (Enterprise Resource Planning)", description: "Sistema integrado que gestiona procesos de negocio: finanzas, RRHH, producción, ventas, inventarios. Ejemplos: SAP, Oracle, Microsoft Dynamics." },
        { title: "CRM (Customer Relationship Management)", description: "Sistema para gestionar relaciones con clientes. Tres tipos: Operacional (automatiza ventas/marketing), Analítico (analiza datos), Colaborativo (integra canales). Ejemplo: Salesforce." },
        { title: "SCM y SRM", description: "SCM (Supply Chain Management): gestión de la cadena de suministro desde proveedor hasta cliente final. SRM (Supplier Relationship Management): gestión de relaciones con proveedores." },
        { title: "Cloud Computing", description: "Modelos de servicio: IaaS (infraestructura), PaaS (plataforma), SaaS (software). Tipos de nube: pública, privada, híbrida, comunitaria." },
        { title: "Business Intelligence", description: "Herramientas para analizar datos: Data Warehouse (almacén central), ETL (Extraer-Transformar-Cargar), OLAP (análisis multidimensional), dashboards, minería de datos." },
        { title: "Big Data", description: "Las 5 V's: Volumen (cantidad), Velocidad (rapidez), Variedad (tipos de datos), Veracidad (calidad), Valor (utilidad). Herramientas: Hadoop, Spark." },
        { title: "E-Commerce", description: "Modelos: B2B (empresa a empresa), B2C (empresa a consumidor), C2C (consumidor a consumidor), B2G (empresa a gobierno). Incluye pagos electrónicos y logística." },
        { title: "Gobierno de TI", description: "COBIT: framework para gobernar TI. TOGAF: arquitectura empresarial. Alinean TI con objetivos del negocio. ROI, TCO y KPIs miden el valor de TI." },
        { title: "IoT (Internet de las Cosas)", description: "Dispositivos conectados que recopilan y transmiten datos. Aplicaciones: industria 4.0, ciudades inteligentes, salud, agricultura. Protocolos: MQTT, CoAP." },
        { title: "Transformación Digital", description: "Integrar tecnología digital en todas las áreas del negocio, cambiando cómo opera y entrega valor. Incluye IoT, IA, Big Data, RPA, automatización." },
        { title: "Pirámide de Anthony", description: "Tres niveles de decisión: Estratégico (alta dirección, largo plazo), Táctico (gerencia media, mediano plazo), Operativo (operaciones diarias, corto plazo)." }
      ]
    },
    area2: {
      name: "Gestión de Proyectos Informáticos",
      concepts: [
        { title: "PMBOK - Grupos de Procesos", description: "5 grupos: Inicio, Planificación, Ejecución, Monitoreo y Control, Cierre. 10 áreas de conocimiento: Alcance, Tiempo, Costo, Calidad, RRHH, Comunicaciones, Riesgos, Adquisiciones, Interesados, Integración." },
        { title: "Triple Restricción", description: "Alcance, Tiempo y Costo son interdependientes. Cambiar uno afecta a los demás. La calidad está en el centro del triángulo." },
        { title: "EDT/WBS", description: "Estructura de Desglose del Trabajo: descompone todo el trabajo en paquetes manejables. Base para cronograma y presupuesto. Se lee de arriba hacia abajo." },
        { title: "Ruta Crítica (CPM)", description: "Secuencia más larga de actividades dependientes. Determina la duración mínima del proyecto. Holgura = 0 en ruta crítica. Cualquier retraso aquí retrasa todo el proyecto." },
        { title: "Valor Ganado (EVM)", description: "PV (Valor Planificado), EV (Valor Ganado), AC (Costo Real). CPI = EV/AC (eficiencia de costo), SPI = EV/PV (eficiencia de cronograma). >1 es bueno, <1 es malo." },
        { title: "Estimación PERT", description: "Fórmula: (Optimista + 4×Más probable + Pesimista) / 6. Desviación estándar: (Pesimista - Optimista) / 6. Considera incertidumbre." },
        { title: "Diagrama de Gantt", description: "Gráfico de barras que muestra actividades en el tiempo. Visualiza dependencias, hitos y progreso. Herramienta clave de planificación y seguimiento." },
        { title: "Gestión de Riesgos", description: "5 pasos: Identificar, Analizar (cualitativo/cuantitativo), Planificar respuestas (evitar, mitigar, transferir, aceptar), Monitorear. Matriz de probabilidad × impacto." },
        { title: "Matriz RACI", description: "R: Responsible (ejecuta). A: Accountable (aprueba, solo uno). C: Consulted (opinión). I: Informed (notificado). Aclara roles en cada tarea del proyecto." },
        { title: "Scrum", description: "Roles: Product Owner (qué construir), Scrum Master (facilitar), Dev Team (construir). Artefactos: Product Backlog, Sprint Backlog, Incremento. Sprint: 1-4 semanas." },
        { title: "Ceremonias Scrum", description: "Sprint Planning (planificar sprint), Daily Scrum (15 min, sincronización), Sprint Review (demo al cliente), Sprint Retrospective (mejora del proceso)." },
        { title: "Kanban", description: "Tablero visual con columnas (To Do, In Progress, Done). Límite WIP (Work In Progress) para evitar sobrecargas. Flujo continuo, no tiene sprints ni roles fijos." },
        { title: "XP (Extreme Programming)", description: "Prácticas: Pair Programming, TDD (Test-Driven Development), Integración Continua, Refactoring, Releases cortos. Enfocado en calidad de código." },
        { title: "Manifiesto Ágil", description: "4 valores: Individuos > procesos, Software funcionando > documentación, Colaboración > contratos, Respuesta al cambio > seguir plan. 12 principios complementarios." },
        { title: "DevOps", description: "Unifica Desarrollo y Operaciones. CI/CD (Integración y Despliegue Continuos). Automatización de pruebas, infraestructura como código, monitoreo continuo." },
        { title: "Modelo Cascada vs Ágil", description: "Cascada: secuencial, documentación pesada, cambios costosos. Ágil: iterativo, entregas frecuentes, adaptable al cambio. Cascada para requisitos estables; Ágil para entornos dinámicos." },
        { title: "ITIL", description: "Mejores prácticas para gestión de servicios de TI. Procesos clave: Incidentes (restaurar rápido), Problemas (causa raíz), Cambios (controlar), SLA (acuerdos de nivel de servicio)." },
        { title: "Modelo Espiral", description: "Combina cascada e iterativo. 4 fases por ciclo: Planificación, Análisis de riesgos, Desarrollo, Evaluación. Ideal para proyectos grandes con alto riesgo." }
      ]
    },
    area3: {
      name: "Implementación de Sistemas de Información",
      concepts: [
        { title: "Modelo OSI - 7 Capas", description: "1-Física (bits), 2-Enlace (tramas, MAC), 3-Red (paquetes, IP), 4-Transporte (segmentos, TCP/UDP), 5-Sesión, 6-Presentación (cifrado), 7-Aplicación (HTTP, DNS, SMTP)." },
        { title: "TCP/IP vs OSI", description: "TCP/IP tiene 4 capas: Acceso a red, Internet (IP), Transporte (TCP/UDP), Aplicación. Es el modelo real de Internet. OSI es teórico con 7 capas." },
        { title: "Protocolos de Red Clave", description: "HTTP/HTTPS (web), FTP (archivos), SMTP/POP3/IMAP (correo), DNS (nombres a IP), DHCP (asignar IP automática), ARP (IP a MAC), ICMP (diagnóstico/ping)." },
        { title: "Direccionamiento IP", description: "IPv4: 32 bits, 4 octetos (192.168.1.1). IPv6: 128 bits, hexadecimal. Subnetting divide redes. CIDR: notación /24. Clases A, B, C para diferentes tamaños." },
        { title: "Dispositivos de Red", description: "Hub (capa 1, broadcast). Switch (capa 2, MAC). Router (capa 3, IP). Bridge (une segmentos). Gateway (traduce protocolos). Firewall (filtra tráfico)." },
        { title: "Topologías de Red", description: "Estrella (nodo central), Bus (cable compartido), Anillo (circular), Malla (todos conectados, alta redundancia), Árbol (jerárquica). Cada una con ventajas y desventajas." },
        { title: "Normalización de BD", description: "1FN: valores atómicos. 2FN: sin dependencias parciales. 3FN: sin dependencias transitivas. BCNF: todo determinante es clave candidata. Reduce redundancia." },
        { title: "SQL Completo", description: "DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. JOINs: INNER, LEFT, RIGHT, FULL, CROSS. Funciones: COUNT, SUM, AVG, MAX, MIN." },
        { title: "ACID", description: "Atomicidad (todo o nada), Consistencia (reglas), Aislamiento (concurrencia), Durabilidad (persistencia). Propiedades fundamentales de transacciones de base de datos." },
        { title: "NoSQL", description: "Bases de datos no relacionales. Tipos: Documentos (MongoDB), Clave-Valor (Redis), Columnas (Cassandra), Grafos (Neo4j). Escalabilidad horizontal, esquema flexible." },
        { title: "POO - Pilares", description: "Encapsulamiento (ocultar datos), Herencia (reutilizar código), Polimorfismo (múltiples formas), Abstracción (simplificar complejidad). Base de lenguajes como Java, C#, Python." },
        { title: "SOLID", description: "S: Responsabilidad Única. O: Abierto/Cerrado. L: Sustitución de Liskov. I: Segregación de Interfaces. D: Inversión de Dependencias. Principios de diseño orientado a objetos." },
        { title: "Patrones de Diseño", description: "Creacionales: Factory, Singleton, Builder. Estructurales: Adapter, Decorator, Facade. Comportamiento: Observer, Strategy, Command. MVC separa Modelo-Vista-Controlador." },
        { title: "Estructuras de Datos", description: "Lineales: Arrays, Listas enlazadas, Pilas (LIFO), Colas (FIFO). No lineales: Árboles (binario, AVL, B), Grafos, Tablas Hash. Cada una optimiza diferentes operaciones." },
        { title: "Complejidad Algorítmica (Big-O)", description: "O(1) constante, O(log n) logarítmica, O(n) lineal, O(n log n) casi lineal, O(n²) cuadrática. QuickSort: O(n log n) promedio. BubbleSort: O(n²)." },
        { title: "API REST", description: "Usa HTTP: GET (leer), POST (crear), PUT (actualizar completo), PATCH (parcial), DELETE (eliminar). Sin estado, recursos identificados por URI. Códigos: 200 OK, 404 Not Found, 500 Error." },
        { title: "UML - Diagramas Clave", description: "Casos de uso (actores y funcionalidades), Clases (atributos y métodos), Secuencia (interacción temporal), Actividad (flujo de trabajo), Estados (ciclo de vida de objetos)." },
        { title: "Arquitecturas de Software", description: "Monolítica: todo en uno, simple pero difícil de escalar. Microservicios: servicios independientes, escalables. SOA: servicios empresariales reutilizables con bus de servicios (ESB)." },
        { title: "Git y Control de Versiones", description: "Distribuido. Conceptos: branch (rama), commit (guardar cambios), merge (fusionar), pull request (revisión). Flujos: Git Flow, GitHub Flow. Facilita colaboración." },
        { title: "Tipos de Pruebas de Software", description: "Unitarias (componente), Integración (módulos juntos), Sistema (completo), Aceptación (usuario), Regresión (no romper), Carga (rendimiento), Caja negra (sin ver código), Caja blanca (viendo código)." },
        { title: "Docker y Contenedores", description: "Empaqueta app + dependencias en unidad portátil. Imagen → Contenedor. Dockerfile define la imagen. Kubernetes orquesta múltiples contenedores. Microservicios vs Monolito." }
      ]
    },
    area4: {
      name: "Función Informática",
      concepts: [
        { title: "Tríada CIA", description: "Confidencialidad (solo acceso autorizado), Integridad (datos correctos y no alterados), Disponibilidad (accesible cuando se necesite). Los tres pilares de la seguridad informática." },
        { title: "Criptografía", description: "Simétrica: misma clave para cifrar/descifrar (AES, DES). Asimétrica: par de claves pública/privada (RSA). Hashing: huella digital irreversible (SHA-256, MD5). Firmas digitales autentican." },
        { title: "OWASP Top 10", description: "Principales vulnerabilidades web: Inyección SQL, XSS, CSRF, Broken Authentication, Security Misconfiguration, Sensitive Data Exposure. Guía para desarrollo seguro." },
        { title: "Tipos de Ataques", description: "SQL Injection (manipular BD), XSS (inyectar scripts), DDoS (saturar servidor), Phishing (engaño por email), Man-in-the-Middle (interceptar comunicación), Ransomware (cifrar y extorsionar)." },
        { title: "Autenticación y Control de Acceso", description: "MFA: autenticación multifactor (algo que sabes + tienes + eres). RBAC: control basado en roles. Principio de menor privilegio. OAuth 2.0 para autorización entre apps." },
        { title: "Firewalls e IDS/IPS", description: "Firewall: filtra tráfico por reglas. IDS: detecta intrusiones (pasivo). IPS: previene intrusiones (activo). DMZ: zona desmilitarizada entre red interna y externa. WAF: protege apps web." },
        { title: "VPN (Red Privada Virtual)", description: "Crea túnel cifrado sobre internet público. Tipos: Site-to-Site (oficinas), Remote Access (empleados remotos). Protocolos: IPSec, OpenVPN, WireGuard. Protege datos en tránsito." },
        { title: "ISO 27001 y SGSI", description: "Estándar internacional para Sistema de Gestión de Seguridad de la Información. Ciclo PDCA: Planificar-Hacer-Verificar-Actuar. Análisis de riesgos, controles, auditorías." },
        { title: "COBIT", description: "Framework de gobierno de TI de ISACA. 5 principios clave. Alinea TI con el negocio. Cascada de metas: objetivos empresariales → metas de TI → metas habilitadoras." },
        { title: "ISO 9126 / ISO 25010", description: "Modelo de calidad de software. 6 características: Funcionalidad, Fiabilidad, Usabilidad, Eficiencia, Mantenibilidad, Portabilidad. ISO 25010 agrega Seguridad y Compatibilidad." },
        { title: "CMMI - Niveles de Madurez", description: "5 niveles: 1-Inicial (caótico), 2-Gestionado (por proyecto), 3-Definido (procesos estándar), 4-Cuantitativamente Gestionado (métricas), 5-Optimizado (mejora continua)." },
        { title: "ITIL", description: "Mejores prácticas para gestión de servicios de TI. Gestión de Incidentes (restaurar rápido), Problemas (causa raíz), Cambios (controlar), Configuración (CMDB), SLA." },
        { title: "DRP y BCP", description: "DRP: Plan de Recuperación ante Desastres (recuperar TI). BCP: Plan de Continuidad del Negocio (toda la organización). RTO: tiempo máximo de inactividad. RPO: datos máximos a perder." },
        { title: "Tipos de Backup", description: "Completo: copia todo (lento, más espacio). Diferencial: cambios desde último completo. Incremental: cambios desde cualquier último backup (más rápido, menos espacio)." },
        { title: "Tipos de Malware", description: "Virus (necesita host), Gusano (se replica solo por red), Troyano (se disfraza de legítimo), Ransomware (cifra y pide rescate), Spyware (espía actividad), Rootkit (oculta presencia)." },
        { title: "Ingeniería Social", description: "Manipulación psicológica para obtener información. Phishing (email), Vishing (teléfono), Smishing (SMS), Pretexting (pretexto falso), Baiting (cebo con USB/archivo)." },
        { title: "Marco Legal México", description: "LFPDPPP: Ley Federal de Protección de Datos Personales. Derechos ARCO: Acceso, Rectificación, Cancelación, Oposición. NMX-I-27001-NYCE: versión mexicana de ISO 27001." },
        { title: "Métricas de Software", description: "McCabe (complejidad ciclomática: caminos independientes). Halstead (operadores y operandos). Puntos de Función (funcionalidad desde perspectiva del usuario). MTTR/MTBF para fiabilidad." },
        { title: "Auditoría Informática", description: "Evalúa controles, seguridad y eficiencia de sistemas. Fases: Planificación, Ejecución, Informe. Tipos: Interna, Externa, De cumplimiento, Forense. Verifica que se sigan políticas y normas." }
      ]
    },
    redes: {
      name: "Módulo: Modelo OSI, TCP/IP y Redes",
      concepts: [
        { title: "Capa Física (Capa 1)", description: "Transmite bits en bruto por el medio físico. Medios: par trenzado (UTP/STP), fibra óptica (monomodo/multimodo), coaxial, inalámbrico. Estándares: RS-232, Ethernet físico. Define voltajes, frecuencias y conectores." },
        { title: "Capa de Enlace (Capa 2)", description: "Tramas (frames). Dirección MAC (48 bits, hexadecimal). Subcapas: LLC (control lógico) y MAC (acceso al medio). Protocolos: Ethernet (802.3), Wi-Fi (802.11). Detección de errores: CRC." },
        { title: "Capa de Red (Capa 3)", description: "Paquetes. Enrutamiento entre redes. IP (IPv4/IPv6). Protocolos de enrutamiento: RIP, OSPF, BGP. ICMP para diagnóstico (ping, traceroute). NAT traduce IPs privadas a públicas." },
        { title: "Capa de Transporte (Capa 4)", description: "Segmentos. TCP: orientado a conexión, confiable, three-way handshake (SYN, SYN-ACK, ACK). UDP: sin conexión, rápido, sin garantía. Puertos: HTTP(80), HTTPS(443), FTP(21), SSH(22), DNS(53)." },
        { title: "Capas Superiores (5, 6, 7)", description: "Sesión: establece, mantiene y termina conexiones. Presentación: cifrado, compresión, traducción de formatos (SSL/TLS aquí). Aplicación: interfaz con el usuario (HTTP, FTP, SMTP, DNS, DHCP)." },
        { title: "Subnetting (Subneteo)", description: "Dividir una red en subredes más pequeñas. Máscara de subred: determina porción de red vs host. /24 = 255.255.255.0 = 254 hosts. /25 = 128 hosts. Fórmula: 2^n - 2 hosts útiles (n = bits de host)." },
        { title: "VLSM y CIDR", description: "VLSM: subredes de tamaño variable, optimiza el uso de IPs. CIDR: notación /prefijo, reemplaza clases A/B/C. Supernetting: combinar redes pequeñas en una más grande. Permite enrutamiento eficiente." },
        { title: "Protocolos de Enrutamiento", description: "Estáticos: configurados manualmente. Dinámicos: RIP (distancia-vector, max 15 saltos), OSPF (estado de enlace, áreas), BGP (entre sistemas autónomos, Internet). Métrica determina mejor ruta." },
        { title: "VLANs", description: "Redes virtuales dentro de un switch. Separan dominios de broadcast lógicamente. Trunk (802.1Q): permite múltiples VLANs en un enlace. Inter-VLAN routing requiere router o switch capa 3." },
        { title: "Wireless (802.11)", description: "Estándares: 802.11a (5GHz), b (2.4GHz, 11Mbps), g (54Mbps), n (Wi-Fi 4), ac (Wi-Fi 5), ax (Wi-Fi 6). Seguridad: WEP (inseguro), WPA2 (AES), WPA3. Frecuencias: 2.4GHz vs 5GHz." },
        { title: "DNS (Sistema de Nombres de Dominio)", description: "Traduce nombres de dominio a IPs. Registros: A (IPv4), AAAA (IPv6), CNAME (alias), MX (correo), NS (servidor DNS), TXT (verificación). Jerarquía: raíz → TLD → dominio → subdominio." },
        { title: "DHCP", description: "Asigna IPs automáticamente. Proceso DORA: Discover (cliente busca), Offer (servidor ofrece), Request (cliente acepta), Acknowledge (servidor confirma). Configura: IP, máscara, gateway, DNS." },
        { title: "ARP y NDP", description: "ARP: resuelve IP a MAC en IPv4. ARP Request (broadcast) → ARP Reply (unicast). Tabla ARP cachea resultados. NDP: equivalente en IPv6, usa ICMPv6. ARP Spoofing: ataque que falsifica respuestas ARP." },
        { title: "NAT y PAT", description: "NAT: traduce IPs privadas a públicas. Estático (1:1), Dinámico (pool). PAT (Port Address Translation): múltiples IPs privadas comparten una IP pública usando puertos diferentes. Esencial para IPv4." },
        { title: "QoS (Calidad de Servicio)", description: "Prioriza tráfico en la red. Técnicas: clasificación, marcado (DSCP), cola de prioridad, traffic shaping. VoIP y video necesitan baja latencia y jitter. Ancho de banda garantizado para aplicaciones críticas." }
      ]
    },
    metodologias: {
      name: "Módulo: Metodologías de Desarrollo de Software",
      concepts: [
        { title: "Modelo en Cascada (Waterfall)", description: "Fases secuenciales: Requisitos → Diseño → Implementación → Verificación → Mantenimiento. No se regresa a fases anteriores. Ideal para proyectos con requisitos estables y bien definidos. Documentación exhaustiva." },
        { title: "Modelo en V", description: "Extensión de cascada. Cada fase de desarrollo tiene una fase de prueba correspondiente. Requisitos ↔ Aceptación, Diseño sistema ↔ Integración, Diseño detallado ↔ Unitarias. Verificación y validación integradas." },
        { title: "Modelo Espiral de Boehm", description: "4 cuadrantes por iteración: Planificación, Análisis de riesgos, Ingeniería, Evaluación del cliente. Combina cascada con prototipado. Enfocado en riesgos. Ideal para proyectos grandes, complejos y de alto riesgo." },
        { title: "Desarrollo Iterativo e Incremental", description: "Iterativo: refinar el sistema en ciclos. Incremental: agregar funcionalidad por partes. Cada iteración produce una versión funcional. Permite retroalimentación temprana. Base de metodologías ágiles." },
        { title: "RUP (Rational Unified Process)", description: "4 fases: Inicio (alcance), Elaboración (arquitectura), Construcción (desarrollo), Transición (despliegue). Iterativo, dirigido por casos de uso, centrado en arquitectura. Usa UML extensivamente." },
        { title: "Scrum en Profundidad", description: "Sprint: iteración de 1-4 semanas. Product Backlog: lista priorizada por PO. Sprint Backlog: compromiso del equipo. Definition of Done: criterio de completitud. Burndown chart: progreso visual del sprint." },
        { title: "Kanban en Profundidad", description: "Principios: visualizar flujo, limitar WIP, gestionar flujo, hacer políticas explícitas, mejorar colaborativamente. Métricas: Lead Time (solicitud a entrega), Cycle Time (inicio a fin), Throughput (entregas por periodo)." },
        { title: "XP (Extreme Programming)", description: "12 prácticas: Pair Programming, TDD, Integración Continua, Refactoring, Small Releases, Planning Game, Simple Design, Collective Code Ownership, Coding Standards, 40-hour week, On-site Customer, Metaphor." },
        { title: "Lean Software Development", description: "7 principios: Eliminar desperdicios, Amplificar aprendizaje, Decidir lo más tarde posible, Entregar lo más rápido posible, Empoderar al equipo, Construir integridad, Ver el todo. Derivado de Toyota Production System." },
        { title: "Crystal", description: "Familia de metodologías de Alistair Cockburn. Se adaptan por tamaño de equipo y criticidad. Crystal Clear (equipos pequeños), Crystal Orange (medianos). Prioriza comunicación, entregas frecuentes, y reflexión." },
        { title: "Feature-Driven Development (FDD)", description: "5 procesos: Desarrollar modelo general, Construir lista de features, Planificar por feature, Diseñar por feature, Construir por feature. Orientado a funcionalidades. Iteraciones cortas de 2 semanas." },
        { title: "TDD (Test-Driven Development)", description: "Ciclo Red-Green-Refactor: 1) Escribir test que falla (Red), 2) Escribir código mínimo que pasa (Green), 3) Refactorizar (Refactor). Asegura cobertura de pruebas. Diseño guiado por pruebas." },
        { title: "BDD (Behavior-Driven Development)", description: "Extiende TDD. Escenarios en lenguaje natural: Given-When-Then. Herramientas: Cucumber, SpecFlow. Colaboración entre negocio y desarrollo. Los escenarios sirven como documentación viva." },
        { title: "CI/CD (Integración y Despliegue Continuos)", description: "CI: integrar código frecuentemente, compilar y probar automáticamente. CD (Delivery): artefacto listo para producción. CD (Deployment): despliegue automático. Herramientas: Jenkins, GitHub Actions, GitLab CI." },
        { title: "Prototipado", description: "Crear versión preliminar del sistema. Desechable: explorar requisitos, luego se descarta. Evolutivo: se refina hasta ser producto final. Wireframes (baja fidelidad), Mockups (alta fidelidad), Prototipos funcionales." }
      ]
    },
    calidad: {
      name: "Módulo: Normas ISO, Calidad y Auditoría",
      concepts: [
        { title: "ISO 9001 - Gestión de Calidad", description: "Sistema de gestión de calidad basado en procesos. 7 principios: enfoque al cliente, liderazgo, participación, enfoque a procesos, mejora, decisiones basadas en evidencia, gestión de relaciones. Certificable." },
        { title: "ISO/IEC 25010 - Calidad de Producto", description: "8 características: Funcionalidad, Fiabilidad, Eficiencia, Usabilidad, Seguridad, Compatibilidad, Mantenibilidad, Portabilidad. Reemplaza ISO 9126. Modelo de calidad para evaluar software." },
        { title: "ISO/IEC 25040 - Evaluación de Calidad", description: "Proceso de evaluación: Establecer requisitos → Especificar evaluación → Diseñar evaluación → Ejecutar evaluación → Concluir evaluación. Define métricas y criterios para medir calidad de software." },
        { title: "ISO/IEC 12207 - Ciclo de Vida del Software", description: "Define procesos del ciclo de vida: Primarios (adquisición, suministro, desarrollo, operación, mantenimiento), De soporte (documentación, verificación, validación), Organizacionales (gestión, mejora, formación)." },
        { title: "ISO/IEC 27001 - Seguridad de la Información", description: "SGSI (Sistema de Gestión de Seguridad de la Información). Ciclo PDCA. Análisis de riesgos, declaración de aplicabilidad. Anexo A: 114 controles en 14 dominios. Certificación por auditores acreditados." },
        { title: "ISO/IEC 20000 - Gestión de Servicios de TI", description: "Estándar para gestión de servicios de TI alineado con ITIL. Certificable. Cubre: diseño, transición, entrega y mejora de servicios. Asegura que los servicios de TI cumplan requisitos del negocio." },
        { title: "CMMI - Modelo de Madurez", description: "5 niveles: Inicial, Gestionado, Definido, Cuantitativamente Gestionado, Optimizado. Áreas de proceso: Gestión de requisitos, Planificación, Aseguramiento de calidad, Gestión de configuración. Evaluación SCAMPI." },
        { title: "Six Sigma", description: "Metodología para reducir defectos a 3.4 por millón. DMAIC: Definir, Medir, Analizar, Mejorar, Controlar. Cinturones: White, Yellow, Green, Black, Master Black Belt. Herramientas estadísticas." },
        { title: "Verificación vs Validación", description: "Verificación: ¿estamos construyendo el producto correctamente? (cumple especificaciones). Validación: ¿estamos construyendo el producto correcto? (satisface necesidades del usuario). V&V son complementarias." },
        { title: "Métricas de Calidad de Software", description: "Densidad de defectos: defectos/KLOC. Cobertura de código: % código probado. Complejidad ciclomática: caminos independientes. Deuda técnica: costo de arreglar problemas acumulados. MTBF/MTTR para fiabilidad." },
        { title: "Auditoría de Sistemas de Información", description: "COBIT como framework de auditoría. Fases: Planificación (alcance, objetivos), Ejecución (recopilar evidencia, pruebas), Informe (hallazgos, recomendaciones). Controles: preventivos, detectivos, correctivos." },
        { title: "Pruebas de Aceptación (UAT)", description: "El usuario final valida que el sistema cumple sus requisitos. Criterios de aceptación predefinidos. Tipos: Alpha (en ambiente del desarrollador), Beta (en ambiente del usuario). Último paso antes de producción." },
        { title: "Gestión de Configuración", description: "Controla cambios en artefactos del software. Línea base: versión aprobada. Control de cambios: solicitud, evaluación, aprobación, implementación. Herramientas: Git, SVN. Auditoría de configuración verifica integridad." },
        { title: "Mejora Continua (Kaizen)", description: "Ciclo PDCA de Deming: Plan (planificar mejora), Do (implementar), Check (verificar resultados), Act (estandarizar o ajustar). Retrospectivas en Ágil. Lecciones aprendidas. Cultura de mejora constante." },
        { title: "SLA, OLA y UC", description: "SLA (Service Level Agreement): acuerdo con el cliente (ej: 99.9% disponibilidad). OLA (Operational Level Agreement): acuerdo interno entre equipos. UC (Underpinning Contract): con proveedores externos." }
      ]
    },
    empresarial: {
      name: "Módulo: Sistemas Empresariales (ERP, CRM, SCM)",
      concepts: [
        { title: "ERP - Módulos Principales", description: "Finanzas (contabilidad, tesorería), RRHH (nómina, reclutamiento), Producción (MRP, planificación), Ventas/Distribución, Compras, Inventarios, Mantenimiento. Integración total en base de datos central." },
        { title: "SAP", description: "ERP líder mundial. Módulos: FI (Finanzas), CO (Controlling), MM (Materiales), SD (Ventas), PP (Producción), HR (RRHH). SAP S/4HANA: versión en memoria (in-memory). Transacciones en tiempo real." },
        { title: "CRM - Tipos y Funciones", description: "Operacional: automatiza ventas, marketing y servicio. Analítico: analiza datos de clientes (segmentación, predicción). Colaborativo: integra canales (email, teléfono, redes sociales). Pipeline de ventas, lead scoring." },
        { title: "SCM - Cadena de Suministro", description: "Planificación de demanda → Abastecimiento → Producción → Distribución → Logística inversa. Just-in-Time: inventario mínimo. Bullwhip effect: amplificación de variabilidad. KPIs: fill rate, lead time, rotación." },
        { title: "Business Intelligence (BI)", description: "Data Warehouse: almacén centralizado, modelo dimensional (estrella, copo de nieve). ETL: Extraer de fuentes, Transformar (limpiar), Cargar al DW. OLAP: cubos multidimensionales. Herramientas: Power BI, Tableau." },
        { title: "Data Warehouse vs Data Lake", description: "DW: datos estructurados, esquema predefinido (schema-on-write), SQL. Data Lake: datos crudos (estructurados, semi, no estructurados), esquema al leer (schema-on-read). Data Lakehouse: combina ambos." },
        { title: "MRP y MRP II", description: "MRP (Material Requirements Planning): planifica materiales necesarios según demanda. Inputs: BOM (lista de materiales), inventario, plan maestro. MRP II: extiende a capacidad, finanzas y RRHH." },
        { title: "Proceso de Implementación de ERP", description: "Fases: Análisis (requisitos, procesos AS-IS), Diseño (procesos TO-BE), Configuración, Pruebas, Migración de datos, Capacitación, Go-Live, Soporte. Estrategias: Big Bang (todo a la vez), Phased (por módulos)." },
        { title: "BPM (Business Process Management)", description: "Ciclo: Modelar (AS-IS) → Analizar → Diseñar (TO-BE) → Implementar → Monitorear → Optimizar. Notación BPMN: eventos, actividades, gateways, flujos. Automatización de procesos de negocio." },
        { title: "E-Commerce y Marketplace", description: "B2B: transacciones entre empresas (EDI, portales). B2C: empresa a consumidor (tienda online). C2C: entre consumidores (eBay, MercadoLibre). Pasarelas de pago, carrito de compras, logística de última milla." },
        { title: "RPA (Robotic Process Automation)", description: "Bots que automatizan tareas repetitivas basadas en reglas. No requiere cambiar sistemas existentes. Casos: entrada de datos, conciliación, generación de reportes. Herramientas: UiPath, Automation Anywhere, Blue Prism." },
        { title: "KPIs y Balanced Scorecard", description: "KPI: indicador clave de rendimiento medible. BSC de Kaplan y Norton: 4 perspectivas: Financiera, Cliente, Procesos internos, Aprendizaje y crecimiento. Alinea métricas con estrategia organizacional." },
        { title: "TCO y ROI", description: "TCO (Total Cost of Ownership): costo total incluyendo adquisición, implementación, operación, mantenimiento. ROI (Return on Investment): (Beneficio - Costo) / Costo × 100. Payback period: tiempo para recuperar inversión." },
        { title: "Gobierno Corporativo de TI", description: "COBIT 2019: 40 objetivos de gobierno y gestión. Cascada de metas: stakeholder → empresa → TI. Val IT: gestión del valor de inversiones TI. Alineación estratégica TI-negocio." },
        { title: "Cloud ERP", description: "ERP en la nube: SaaS. Ventajas: menor inversión inicial, escalabilidad, actualizaciones automáticas. Desventajas: dependencia del proveedor, personalización limitada. Ejemplos: SAP S/4HANA Cloud, Oracle Cloud, NetSuite." }
      ]
    },
    basesdatos: {
      name: "Módulo: Bases de Datos y SQL",
      concepts: [
        { title: "Modelo Entidad-Relación (E-R)", description: "Entidades (rectángulos), Atributos (óvalos), Relaciones (rombos). Cardinalidad: 1:1, 1:N, M:N. Entidades fuertes vs débiles. Atributos: simples, compuestos, multivaluados, derivados. Clave primaria identifica únicamente." },
        { title: "Modelo Relacional", description: "Tablas (relaciones) con filas (tuplas) y columnas (atributos). Dominio: valores válidos. Claves: Primaria (PK), Foránea (FK), Candidata, Alternativa. Reglas de integridad: entidad (PK no nula), referencial (FK válida)." },
        { title: "Normalización Completa", description: "1FN: atómico, sin grupos repetitivos. 2FN: sin dependencias parciales (atributos dependen de toda la PK). 3FN: sin dependencias transitivas. BCNF: todo determinante es clave. 4FN: sin dependencias multivaluadas. 5FN: sin dependencias de join." },
        { title: "Desnormalización", description: "Agregar redundancia intencionalmente para mejorar rendimiento de consultas. Trade-off: velocidad de lectura vs integridad y espacio. Común en Data Warehouses y reporting. Técnicas: tablas resumen, campos calculados, duplicar datos." },
        { title: "SQL - DDL", description: "CREATE TABLE (crear tabla con columnas y tipos). ALTER TABLE (agregar, modificar, eliminar columnas). DROP TABLE (eliminar tabla). CREATE INDEX (índices para rendimiento). TRUNCATE (vaciar tabla sin log)." },
        { title: "SQL - DML", description: "SELECT (consultar), INSERT INTO (insertar), UPDATE SET (modificar), DELETE FROM (eliminar). WHERE filtra filas. ORDER BY ordena. GROUP BY agrupa. HAVING filtra grupos. DISTINCT elimina duplicados." },
        { title: "SQL - JOINs", description: "INNER JOIN: solo coincidencias en ambas tablas. LEFT JOIN: todo de la izquierda + coincidencias. RIGHT JOIN: todo de la derecha. FULL OUTER JOIN: todo de ambas. CROSS JOIN: producto cartesiano. Self JOIN: tabla consigo misma." },
        { title: "Subconsultas y Vistas", description: "Subconsulta: SELECT dentro de otro SELECT. IN, EXISTS, ANY, ALL. Correlacionada: referencia tabla externa. Vista (VIEW): tabla virtual basada en consulta. Vista materializada: almacena resultado físicamente." },
        { title: "Funciones de Agregación", description: "COUNT(*): contar filas. SUM(): sumar valores. AVG(): promedio. MAX()/MIN(): máximo/mínimo. GROUP BY agrupa filas. HAVING filtra después de agrupar. Funciones ventana: ROW_NUMBER(), RANK(), PARTITION BY." },
        { title: "Índices", description: "Estructura que acelera búsquedas. B-Tree: búsquedas por rango, más común. Hash: búsquedas por igualdad exacta. Clustered: ordena datos físicamente (uno por tabla). Non-clustered: punteros a datos. Trade-off: lectura rápida vs escritura lenta." },
        { title: "Transacciones y ACID", description: "BEGIN TRANSACTION, COMMIT, ROLLBACK. Atomicidad: todo o nada. Consistencia: reglas cumplidas. Aislamiento: transacciones no se interfieren. Durabilidad: cambios permanentes. Savepoints: puntos de restauración parcial." },
        { title: "Control de Concurrencia", description: "Problemas: lectura sucia, lectura no repetible, lectura fantasma. Niveles de aislamiento: Read Uncommitted, Read Committed, Repeatable Read, Serializable. Bloqueos (locks): compartidos (lectura), exclusivos (escritura). Deadlock." },
        { title: "Procedimientos Almacenados y Triggers", description: "Stored Procedure: código SQL precompilado en el servidor. Parámetros IN/OUT. Trigger: se ejecuta automáticamente ante INSERT, UPDATE o DELETE. BEFORE/AFTER. Funciones: retornan valor. Cursores: iterar filas." },
        { title: "NoSQL - Tipos de BD", description: "Documentos: JSON/BSON (MongoDB). Clave-Valor: caché rápido (Redis, DynamoDB). Columnar: analítica (Cassandra, HBase). Grafos: relaciones complejas (Neo4j). Teorema CAP: Consistencia, Disponibilidad, Tolerancia a particiones (elige 2)." },
        { title: "Álgebra Relacional", description: "Operaciones: Selección σ (filtrar filas), Proyección π (elegir columnas), Unión ∪, Intersección ∩, Diferencia −, Producto cartesiano ×, Join ⋈, División ÷. Base teórica de SQL." }
      ]
    },
    seguridad: {
      name: "Módulo: Seguridad Informática",
      concepts: [
        { title: "Tríada CIA en Profundidad", description: "Confidencialidad: cifrado, control de acceso, clasificación de datos. Integridad: hashing, firmas digitales, checksums. Disponibilidad: redundancia, backups, DRP, balanceo de carga. Cada control protege uno o más pilares." },
        { title: "Criptografía Simétrica", description: "Misma clave para cifrar y descifrar. Rápida. AES (128/192/256 bits): estándar actual. DES (56 bits): obsoleto. 3DES: triple DES. Modos: ECB (inseguro), CBC, CTR, GCM. Problema: distribución segura de la clave." },
        { title: "Criptografía Asimétrica", description: "Par de claves: pública (cifrar/verificar) y privada (descifrar/firmar). RSA: basado en factorización. ECC: curvas elípticas, más eficiente. Diffie-Hellman: intercambio de claves. PKI: infraestructura de clave pública." },
        { title: "Hashing", description: "Función unidireccional que genera resumen de tamaño fijo. MD5 (128 bits, inseguro). SHA-1 (160 bits, deprecado). SHA-256/SHA-3: seguros. Usos: verificar integridad, almacenar contraseñas (con salt). Colisión: dos entradas = mismo hash." },
        { title: "Certificados Digitales y PKI", description: "Certificado X.509: vincula identidad con clave pública. CA (Certificate Authority): emite certificados. Cadena de confianza: Root CA → Intermediate CA → End Entity. SSL/TLS usa certificados para HTTPS." },
        { title: "Firewalls - Tipos", description: "Packet filter: reglas por IP/puerto (capa 3-4). Stateful: rastrea estado de conexiones. Application proxy: intermediario (capa 7). NGFW: inspección profunda, IPS integrado. WAF: protege aplicaciones web específicamente." },
        { title: "IDS/IPS", description: "IDS (Intrusion Detection System): detecta y alerta (pasivo). IPS (Intrusion Prevention System): detecta y bloquea (activo). Métodos: firmas (patrones conocidos), anomalías (comportamiento inusual). NIDS (red) vs HIDS (host)." },
        { title: "Pentesting - Fases", description: "Reconocimiento (OSINT, escaneo), Escaneo (puertos, vulnerabilidades), Explotación (ganar acceso), Post-explotación (escalar privilegios, pivotar), Reporte (hallazgos y remediación). Metodologías: OWASP, PTES, OSSTMM." },
        { title: "Seguridad en Aplicaciones Web", description: "OWASP Top 10: Injection, Broken Auth, XSS, IDOR, Security Misconfiguration, SSRF. Defensas: validación de entrada, parametrized queries, CSP, CORS, sanitización de salida, HTTPS obligatorio." },
        { title: "Gestión de Identidades (IAM)", description: "Identificación (quién eres), Autenticación (comprobarlo), Autorización (qué puedes hacer). SSO (Single Sign-On). Federación: SAML, OAuth 2.0, OpenID Connect. MFA: factores de conocimiento, posesión, inherencia." },
        { title: "Seguridad en Redes", description: "Segmentación: VLANs, DMZ. VPN: túnel cifrado (IPSec, OpenVPN). 802.1X: autenticación de acceso a red. NAC: control de admisión. Honeypot: señuelo para atacantes. SIEM: correlaciona eventos de seguridad." },
        { title: "Análisis de Riesgos de Seguridad", description: "Activo: lo que protegemos. Amenaza: potencial de daño. Vulnerabilidad: debilidad explotable. Riesgo = Amenaza × Vulnerabilidad × Impacto. Tratamiento: evitar, mitigar, transferir, aceptar. ISO 27005, NIST SP 800-30." },
        { title: "Respuesta a Incidentes", description: "Fases NIST: Preparación → Detección y Análisis → Contención, Erradicación y Recuperación → Lecciones Aprendidas. CSIRT: equipo de respuesta. Preservar evidencia para forense. Notificación según regulaciones." },
        { title: "Seguridad en la Nube", description: "Modelo de responsabilidad compartida: IaaS (cliente gestiona más), PaaS, SaaS (proveedor gestiona más). CASB: broker de seguridad cloud. Cifrado en reposo y en tránsito. IAM cloud. Compliance: SOC 2, ISO 27017." },
        { title: "Leyes y Regulaciones", description: "LFPDPPP (México): protección de datos personales, derechos ARCO. GDPR (Europa): consentimiento, derecho al olvido. PCI-DSS: datos de tarjetas. HIPAA: datos de salud. SOX: controles financieros. Cumplimiento normativo es obligatorio." }
      ]
    },
    proyectos: {
      name: "Módulo: Gestión de Proyectos (PMBOK, ITIL)",
      concepts: [
        { title: "PMBOK - 10 Áreas de Conocimiento", description: "Integración, Alcance, Cronograma, Costos, Calidad, Recursos, Comunicaciones, Riesgos, Adquisiciones, Interesados. Cada área tiene procesos de entrada, herramientas/técnicas, y salidas." },
        { title: "Acta de Constitución del Proyecto", description: "Documento que autoriza formalmente el proyecto. Contenido: justificación, objetivos, alcance de alto nivel, supuestos, restricciones, presupuesto resumido, hitos, sponsor, director del proyecto asignado." },
        { title: "Gestión del Alcance", description: "Definir qué incluye y qué NO incluye el proyecto. EDT/WBS: descomponer en paquetes de trabajo. Diccionario de la EDT. Línea base del alcance. Scope creep: aumento no controlado del alcance. Validar alcance con el cliente." },
        { title: "Gestión del Cronograma", description: "Secuenciar actividades, estimar duraciones, desarrollar cronograma. CPM: ruta crítica (holgura = 0). PERT: estimación probabilística. Diagrama de red: AON (Activity on Node). Adelantos (leads) y retrasos (lags)." },
        { title: "Gestión de Costos", description: "Estimar costos, determinar presupuesto, controlar costos. Técnicas: análoga (proyectos similares), paramétrica (fórmulas), bottom-up (detallada). EVM: CPI, SPI, EAC (estimación al completar), ETC (estimación para terminar)." },
        { title: "Gestión de Riesgos en Detalle", description: "Registro de riesgos: identificación, análisis cualitativo (probabilidad × impacto), análisis cuantitativo (simulación Monte Carlo, árboles de decisión). Estrategias: evitar, mitigar, transferir, aceptar, explotar, mejorar, compartir." },
        { title: "Gestión de Interesados", description: "Identificar stakeholders, analizar expectativas e influencia. Matriz poder-interés: gestionar de cerca (alto-alto), mantener satisfecho (alto-bajo), mantener informado (bajo-alto), monitorear (bajo-bajo)." },
        { title: "Gestión de Adquisiciones", description: "Planificar, efectuar, controlar y cerrar adquisiciones. Tipos de contrato: Precio fijo (riesgo del vendedor), T&M (tiempo y materiales), Costo reembolsable (riesgo del comprador). SOW: declaración de trabajo." },
        { title: "ITIL 4 - Cadena de Valor", description: "6 actividades: Planificar, Mejorar, Comprometer, Diseñar y transicionar, Obtener/construir, Entregar y soportar. 4 dimensiones: Organizaciones y personas, Información y tecnología, Socios y proveedores, Flujos de valor y procesos." },
        { title: "ITIL - Gestión de Incidentes", description: "Restaurar servicio lo más rápido posible. Clasificación por urgencia e impacto → prioridad. Escalamiento: funcional (otro equipo) o jerárquico (gerencia). Registro, diagnóstico, resolución, cierre. Incidente mayor: proceso separado." },
        { title: "ITIL - Gestión de Problemas", description: "Encontrar causa raíz de incidentes recurrentes. Reactiva: después de incidentes. Proactiva: análisis de tendencias. Error conocido: problema con causa raíz identificada y workaround. KEDB: base de errores conocidos." },
        { title: "ITIL - Gestión de Cambios", description: "Controlar cambios para minimizar riesgos. Tipos: Estándar (preaprobado), Normal (requiere evaluación), Emergencia (urgente). CAB (Change Advisory Board): comité evaluador. RFC: solicitud de cambio." },
        { title: "ITIL - Gestión de Niveles de Servicio", description: "SLA: acuerdo con el cliente sobre métricas de servicio. Disponibilidad (%), tiempo de respuesta, tiempo de resolución. SLO: objetivo interno. SLI: indicador medible. Revisiones periódicas de cumplimiento." },
        { title: "PMO (Project Management Office)", description: "Oficina que estandariza la gestión de proyectos. Tipos: De soporte (plantillas, mejores prácticas), De control (cumplimiento de procesos), Directiva (gestiona directamente los proyectos). Gobernanza de portafolio." },
        { title: "Gestión del Valor Ganado (EVM) Completo", description: "BAC: presupuesto total. PV: valor planificado a fecha. EV: valor del trabajo completado. AC: costo real. CV = EV-AC. SV = EV-PV. CPI = EV/AC. SPI = EV/PV. EAC = BAC/CPI. TCPI: rendimiento requerido restante." }
      ]
    },
    programacion: {
      name: "Módulo: Programación y Estructuras de Datos",
      concepts: [
        { title: "Paradigmas de Programación", description: "Imperativo: instrucciones paso a paso (C). Orientado a objetos: clases y objetos (Java, C#). Funcional: funciones puras, sin estado (Haskell, Lisp). Lógico: hechos y reglas (Prolog). Multiparadigma: Python, JavaScript." },
        { title: "POO - Los 4 Pilares", description: "Encapsulamiento: ocultar datos internos, exponer interfaz (getters/setters). Herencia: reutilizar código de clase padre. Polimorfismo: mismo método, diferente comportamiento. Abstracción: mostrar solo lo esencial, ocultar complejidad." },
        { title: "Clases y Objetos", description: "Clase: plantilla que define atributos y métodos. Objeto: instancia de una clase. Constructor: inicializa el objeto. Destructor: libera recursos. Clase abstracta: no se instancia, se hereda. Interfaz: contrato de métodos." },
        { title: "SOLID en Detalle", description: "SRP: una clase, una responsabilidad. OCP: abierto a extensión, cerrado a modificación. LSP: subtipos sustituyen al tipo padre. ISP: interfaces pequeñas y específicas. DIP: depender de abstracciones, no de implementaciones concretas." },
        { title: "Arrays y Listas Enlazadas", description: "Array: acceso O(1) por índice, tamaño fijo, inserción O(n). Lista enlazada: nodos con punteros, inserción O(1) al inicio, acceso O(n). Simple, doble (punteros ida y vuelta), circular. Cada una optimiza diferentes operaciones." },
        { title: "Pilas y Colas", description: "Pila (Stack): LIFO (Last In, First Out). Operaciones: push, pop, peek. Usos: deshacer, llamadas a funciones, paréntesis balanceados. Cola (Queue): FIFO (First In, First Out). Operaciones: enqueue, dequeue. Cola de prioridad: ordena por prioridad." },
        { title: "Árboles", description: "Árbol binario: máximo 2 hijos. BST (Binary Search Tree): izquierda < raíz < derecha, búsqueda O(log n). AVL: BST autobalanceado. Árbol B: múltiples hijos, usado en BD e índices. Heap: max-heap o min-heap, para colas de prioridad." },
        { title: "Grafos", description: "Vértices (nodos) y aristas (conexiones). Dirigido vs No dirigido. Ponderado vs No ponderado. Representación: matriz de adyacencia, lista de adyacencia. Recorridos: BFS (anchura, cola), DFS (profundidad, pila)." },
        { title: "Tablas Hash", description: "Estructura clave-valor. Función hash: mapea clave a índice. Colisiones: encadenamiento (listas en cada posición), direccionamiento abierto (buscar siguiente posición). Acceso promedio O(1). Factor de carga: n/m." },
        { title: "Algoritmos de Ordenamiento", description: "Bubble Sort: O(n²), intercambios adyacentes. Selection Sort: O(n²), selecciona mínimo. Insertion Sort: O(n²), inserta en posición. Merge Sort: O(n log n), divide y conquista, estable. Quick Sort: O(n log n) promedio, pivote." },
        { title: "Algoritmos de Búsqueda", description: "Lineal: O(n), recorre todos. Binaria: O(log n), requiere datos ordenados, divide a la mitad. BFS: búsqueda en anchura en grafos. DFS: búsqueda en profundidad. Dijkstra: camino más corto en grafos ponderados." },
        { title: "Recursión", description: "Función que se llama a sí misma. Caso base: detiene la recursión. Caso recursivo: reduce el problema. Factorial: n! = n × (n-1)!. Fibonacci. Torre de Hanoi. Riesgo: stack overflow si no hay caso base. Recursión vs iteración." },
        { title: "Complejidad Algorítmica (Big-O)", description: "Mide crecimiento del tiempo/espacio según el input. O(1): constante. O(log n): logarítmico. O(n): lineal. O(n log n): casi lineal. O(n²): cuadrático. O(2^n): exponencial. Peor caso, caso promedio, mejor caso." },
        { title: "Patrones de Diseño Clave", description: "Singleton: una sola instancia. Factory: crear objetos sin especificar clase. Observer: notificar cambios a suscriptores. Strategy: intercambiar algoritmos. MVC: Model-View-Controller separa datos, lógica y presentación." },
        { title: "Manejo de Excepciones", description: "Try-catch-finally: capturar errores en tiempo de ejecución. Excepciones checked (verificadas en compilación) vs unchecked (runtime). Throw: lanzar excepción. Custom exceptions: excepciones personalizadas. Principio: fallar rápido y claro." }
      ]
    }
  };
  res.json(concepts);
});

// Get suggested content
app.get('/api/resources', (req, res) => {
  const resources = {
    area1: {
      name: "Necesidades Informáticas de una Organización",
      resources: [
        { title: "Fundamentos de Sistemas de Información - Laudon & Laudon", url: "https://www.pearson.com/en-us/subject-catalog/p/management-information-systems-managing-the-digital-firm/P200000003283", type: "Libro" },
        { title: "COBIT 2019 Framework - ISACA", url: "https://www.isaca.org/resources/cobit", type: "Framework" },
        { title: "TOGAF - The Open Group", url: "https://www.opengroup.org/togaf", type: "Framework" },
        { title: "Curso de Análisis de Requerimientos", url: "https://www.coursera.org/learn/client-needs-and-software-requirements", type: "Curso en línea" },
        { title: "Cloud Computing Fundamentals", url: "https://cloud.google.com/training", type: "Curso en línea" }
      ]
    },
    area2: {
      name: "Gestión de Proyectos Informáticos",
      resources: [
        { title: "Guía del PMBOK - PMI", url: "https://www.pmi.org/pmbok-guide-standards", type: "Guía" },
        { title: "Scrum Guide (Oficial)", url: "https://scrumguides.org/scrum-guide.html", type: "Guía" },
        { title: "Manifiesto Agil", url: "https://agilemanifesto.org/iso/es/manifesto.html", type: "Recurso" },
        { title: "Gestión de Valor Ganado (EVM)", url: "https://www.projectmanagement.com/wikis/368897/earned-value-management", type: "Tutorial" },
        { title: "Kanban University", url: "https://kanban.university/", type: "Curso en línea" }
      ]
    },
    area3: {
      name: "Implementación de Sistemas de Información",
      resources: [
        { title: "W3Schools - SQL Tutorial", url: "https://www.w3schools.com/sql/", type: "Tutorial" },
        { title: "Refactoring Guru - Patrones de Diseño", url: "https://refactoring.guru/es/design-patterns", type: "Tutorial" },
        { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", type: "Guía de Seguridad" },
        { title: "Docker - Documentación Oficial", url: "https://docs.docker.com/get-started/", type: "Documentación" },
        { title: "Git - Documentación Oficial", url: "https://git-scm.com/doc", type: "Documentación" }
      ]
    },
    area4: {
      name: "Función Informática",
      resources: [
        { title: "ITIL 4 Foundation - Axelos", url: "https://www.axelos.com/certifications/itil-service-management/itil-4-foundation", type: "Certificación" },
        { title: "ISO 27001 - Overview", url: "https://www.iso.org/isoiec-27001-information-security.html", type: "Norma" },
        { title: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework", type: "Framework" },
        { title: "Cybrary - Cursos de Ciberseguridad", url: "https://www.cybrary.it/", type: "Curso en línea" },
        { title: "LFPDPPP - Texto completo", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf", type: "Legislación" }
      ]
    }
  };
  res.json(resources);
});

// TTS - Text to Speech using Microsoft Edge neural voices
app.get('/api/tts', async (req, res) => {
  const text = req.query.text;
  if (!text) return res.status(400).send('No text provided');
  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata('es-MX-DaliaNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text);
    res.set('Content-Type', 'audio/mpeg');
    audioStream.pipe(res);
  } catch (e) {
    res.status(500).send('TTS error');
  }
});

app.listen(PORT, () => {
  console.log(`EGEL PLUS - Examen App corriendo en http://localhost:${PORT}`);
});
