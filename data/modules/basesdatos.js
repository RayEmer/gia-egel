const modulo = {
  name: "Bases de Datos y SQL",
  questions: [
    {
      id: 1,
      question: "En el modelo relacional, ¿cuál es la definición correcta de una tupla?",
      options: {
        a: "Un conjunto de atributos que identifican de manera única a una entidad",
        b: "Una fila o registro dentro de una tabla relacional",
        c: "Una columna que almacena un tipo de dato específico",
        d: "Un esquema que define la estructura de una base de datos"
      },
      correct: "b",
      explanation: "En el modelo relacional, una tupla es una fila o registro de una tabla. Cada tupla representa una instancia de la entidad descrita por la relación y contiene un valor para cada atributo definido en el esquema de la tabla."
    },
    {
      id: 2,
      question: "¿Cuál de las siguientes propiedades distingue a una clave primaria de una clave candidata?",
      options: {
        a: "La clave primaria puede contener valores nulos, mientras que la candidata no",
        b: "La clave candidata puede ser compuesta, pero la primaria siempre es simple",
        c: "La clave primaria es la clave candidata seleccionada por el diseñador para identificar tuplas de forma única",
        d: "La clave candidata referencia atributos de otras tablas"
      },
      correct: "c",
      explanation: "Todas las claves candidatas son superclaves mínimas que identifican de forma única cada tupla. El diseñador elige una de ellas como clave primaria. La clave primaria no admite valores nulos ni duplicados, y es la que se usa para establecer relaciones entre tablas."
    },
    {
      id: 3,
      question: "Una clave foránea en el modelo relacional cumple la función de:",
      options: {
        a: "Identificar de manera única cada fila en la tabla donde se define",
        b: "Establecer una restricción de integridad referencial entre dos tablas",
        c: "Garantizar que los valores de un atributo sean únicos en toda la base de datos",
        d: "Optimizar las consultas de búsqueda en la tabla donde se define"
      },
      correct: "b",
      explanation: "Una clave foránea es un atributo (o conjunto de atributos) en una tabla que referencia la clave primaria de otra tabla. Su propósito es mantener la integridad referencial, asegurando que los valores en la clave foránea correspondan a valores existentes en la tabla referenciada."
    },
    {
      id: 4,
      question: "Una relación se encuentra en Primera Forma Normal (1FN) si:",
      options: {
        a: "Todos sus atributos no clave dependen funcionalmente de toda la clave primaria",
        b: "No existen dependencias transitivas entre atributos no clave",
        c: "Todos sus atributos contienen valores atómicos y no existen grupos repetitivos",
        d: "Cada determinante es una clave candidata"
      },
      correct: "c",
      explanation: "La 1FN requiere que todos los atributos de una relación contengan valores atómicos (indivisibles) y que no existan grupos repetitivos o atributos multivaluados. Esto garantiza que cada celda de la tabla almacene un único valor."
    },
    {
      id: 5,
      question: "Una tabla está en Segunda Forma Normal (2FN) cuando:",
      options: {
        a: "Está en 1FN y todos los atributos no clave dependen funcionalmente de toda la clave primaria",
        b: "Está en 1FN y no existen dependencias transitivas",
        c: "Está en 3FN y cada determinante es una clave candidata",
        d: "Está en 1FN y no existen dependencias funcionales entre atributos no clave"
      },
      correct: "a",
      explanation: "La 2FN requiere que la tabla esté en 1FN y que todos los atributos no clave dependan de la totalidad de la clave primaria, eliminando las dependencias parciales. Esto es especialmente relevante cuando la clave primaria es compuesta."
    },
    {
      id: 6,
      question: "¿Cuál de las siguientes situaciones viola la Tercera Forma Normal (3FN)?",
      options: {
        a: "Un atributo no clave depende parcialmente de la clave primaria compuesta",
        b: "Existen grupos de atributos repetitivos en la tabla",
        c: "Un atributo no clave depende funcionalmente de otro atributo no clave (dependencia transitiva)",
        d: "La clave primaria contiene más de un atributo"
      },
      correct: "c",
      explanation: "La 3FN exige que la tabla esté en 2FN y que no existan dependencias transitivas, es decir, que ningún atributo no clave dependa de otro atributo no clave. Si A → B y B → C (donde B no es clave candidata), entonces existe una dependencia transitiva de C respecto a A."
    },
    {
      id: 7,
      question: "La Forma Normal de Boyce-Codd (BCNF) es más estricta que la 3FN porque exige que:",
      options: {
        a: "No existan dependencias multivaluadas en la tabla",
        b: "Para toda dependencia funcional X → Y, X debe ser una superclave",
        c: "Todos los atributos sean atómicos y no existan grupos repetitivos",
        d: "No existan dependencias de join en la tabla"
      },
      correct: "b",
      explanation: "La BCNF requiere que para cada dependencia funcional no trivial X → Y, X sea una superclave de la relación. Esto es más restrictivo que la 3FN, que permite que el lado derecho sea parte de una clave candidata. La BCNF elimina todas las anomalías de actualización debidas a dependencias funcionales."
    },
    {
      id: 8,
      question: "La desnormalización en el diseño de bases de datos se utiliza principalmente para:",
      options: {
        a: "Eliminar redundancias y anomalías de actualización",
        b: "Mejorar el rendimiento de las consultas a costa de introducir redundancia controlada",
        c: "Garantizar la integridad referencial entre tablas relacionadas",
        d: "Simplificar el modelo lógico para facilitar la comprensión del esquema"
      },
      correct: "b",
      explanation: "La desnormalización es una técnica que introduce redundancia controlada en el esquema para reducir la necesidad de realizar JOINs costosos en consultas frecuentes. Se usa principalmente en sistemas OLAP y data warehouses donde el rendimiento de lectura es prioritario sobre la eficiencia en escritura."
    },
    {
      id: 9,
      question: "En un diagrama Entidad-Relación (ER), una relación de cardinalidad «muchos a muchos» (M:N) entre dos entidades implica que:",
      options: {
        a: "Una instancia de la primera entidad se relaciona con exactamente una de la segunda",
        b: "Una instancia de la primera entidad puede relacionarse con varias de la segunda y viceversa",
        c: "Una instancia de la primera entidad puede relacionarse con varias de la segunda, pero no al revés",
        d: "Cada instancia de ambas entidades debe tener al menos una relación con la otra"
      },
      correct: "b",
      explanation: "En una relación M:N, una instancia de la entidad A puede estar asociada con múltiples instancias de la entidad B, y a su vez, una instancia de B puede estar asociada con múltiples instancias de A. Para implementar este tipo de relación en el modelo relacional, se requiere una tabla intermedia (tabla de asociación)."
    },
    {
      id: 10,
      question: "En un diagrama ER, ¿qué representa un atributo subrayado?",
      options: {
        a: "Un atributo multivaluado que puede tener varios valores para la misma entidad",
        b: "Un atributo derivado cuyo valor se calcula a partir de otros atributos",
        c: "El atributo clave (identificador único) de la entidad",
        d: "Un atributo compuesto formado por subatributos"
      },
      correct: "c",
      explanation: "En la notación de Chen para diagramas ER, el atributo clave (identificador único de la entidad) se representa subrayado. Este atributo permite distinguir de forma única cada instancia de la entidad, y corresponde a la clave primaria en el modelo relacional."
    },
    {
      id: 11,
      question: "¿Cuál es la diferencia entre una entidad débil y una entidad fuerte en el modelo ER?",
      options: {
        a: "Las entidades débiles tienen más atributos que las entidades fuertes",
        b: "Las entidades débiles no pueden existir sin una entidad fuerte propietaria y no poseen clave propia",
        c: "Las entidades débiles solo participan en relaciones de cardinalidad 1:1",
        d: "Las entidades débiles no pueden relacionarse con otras entidades débiles"
      },
      correct: "b",
      explanation: "Una entidad débil depende existencialmente de otra entidad (la entidad propietaria o fuerte) y no tiene suficientes atributos para formar una clave primaria propia. Se identifica mediante un discriminador (clave parcial) combinado con la clave de la entidad propietaria."
    },
    {
      id: 12,
      question: "La sentencia SQL para crear una tabla con una clave primaria compuesta es:",
      options: {
        a: "CREATE TABLE Inscripcion (id_alumno INT, id_curso INT, PRIMARY KEY (id_alumno, id_curso));",
        b: "CREATE TABLE Inscripcion (id_alumno INT PRIMARY KEY, id_curso INT PRIMARY KEY);",
        c: "CREATE TABLE Inscripcion (id_alumno INT, id_curso INT, UNIQUE KEY (id_alumno, id_curso));",
        d: "CREATE TABLE Inscripcion (id_alumno INT, id_curso INT, FOREIGN KEY (id_alumno, id_curso));"
      },
      correct: "a",
      explanation: "Para definir una clave primaria compuesta en SQL se usa la restricción PRIMARY KEY a nivel de tabla, listando los atributos que la conforman entre paréntesis. No es posible declarar PRIMARY KEY dos veces a nivel de columna, pues cada tabla solo puede tener una clave primaria."
    },
    {
      id: 13,
      question: "¿Cuál es el efecto de la restricción ON DELETE CASCADE en una clave foránea?",
      options: {
        a: "Impide la eliminación de una fila en la tabla referenciada si existen filas relacionadas",
        b: "Establece en NULL los valores de la clave foránea cuando se elimina la fila referenciada",
        c: "Elimina automáticamente las filas de la tabla dependiente cuando se elimina la fila referenciada",
        d: "Actualiza los valores de la clave foránea cuando se modifica la clave primaria referenciada"
      },
      correct: "c",
      explanation: "ON DELETE CASCADE es una acción referencial que indica al SGBD que, al eliminar una fila en la tabla padre (referenciada), debe eliminar automáticamente todas las filas de la tabla hija (dependiente) que referencian dicha fila. Esto mantiene la integridad referencial de forma automática."
    },
    {
      id: 14,
      question: "La instrucción ALTER TABLE en SQL se utiliza para:",
      options: {
        a: "Eliminar completamente una tabla y todos sus datos del esquema",
        b: "Modificar la estructura de una tabla existente, como agregar o eliminar columnas",
        c: "Actualizar los valores de las filas que cumplan una condición",
        d: "Crear una copia de la estructura de una tabla existente"
      },
      correct: "b",
      explanation: "ALTER TABLE es una instrucción DDL (Data Definition Language) que permite modificar la estructura de una tabla existente. Sus operaciones más comunes incluyen ADD COLUMN (agregar columna), DROP COLUMN (eliminar columna), MODIFY COLUMN (cambiar tipo de dato) y ADD/DROP CONSTRAINT (gestionar restricciones)."
    },
    {
      id: 15,
      question: "¿Cuál es la diferencia entre DROP TABLE y TRUNCATE TABLE en SQL?",
      options: {
        a: "DROP TABLE elimina solo los datos, mientras que TRUNCATE TABLE elimina la estructura completa",
        b: "DROP TABLE elimina la tabla completa (estructura y datos), mientras que TRUNCATE TABLE elimina todos los datos pero conserva la estructura",
        c: "Ambas instrucciones son equivalentes y producen el mismo resultado",
        d: "TRUNCATE TABLE puede usarse con una cláusula WHERE para eliminar filas selectivamente"
      },
      correct: "b",
      explanation: "DROP TABLE es una instrucción DDL que elimina completamente la tabla del esquema, incluyendo su definición, datos, índices y restricciones. TRUNCATE TABLE elimina todas las filas de la tabla pero conserva su estructura, restricciones e índices. Además, TRUNCATE es más eficiente que DELETE para vaciar tablas grandes."
    },
    {
      id: 16,
      question: "Dada la consulta: SELECT departamento, COUNT(*) FROM empleados GROUP BY departamento HAVING COUNT(*) > 5; ¿Qué resultado produce?",
      options: {
        a: "Lista todos los departamentos con el número total de empleados en la empresa",
        b: "Lista los departamentos que tienen más de 5 empleados, junto con su conteo",
        c: "Lista los primeros 5 empleados de cada departamento",
        d: "Filtra los empleados individuales que pertenecen a departamentos con más de 5 integrantes"
      },
      correct: "b",
      explanation: "La cláusula GROUP BY agrupa las filas por departamento, COUNT(*) cuenta las filas de cada grupo, y HAVING filtra los grupos resultantes, mostrando solo aquellos cuyo conteo sea mayor a 5. HAVING actúa sobre grupos (después de GROUP BY), a diferencia de WHERE que filtra filas individuales."
    },
    {
      id: 17,
      question: "¿Cuál es la diferencia fundamental entre WHERE y HAVING en SQL?",
      options: {
        a: "WHERE se usa con funciones de agregación, mientras que HAVING se usa con condiciones simples",
        b: "WHERE filtra filas antes de la agrupación, mientras que HAVING filtra grupos después de GROUP BY",
        c: "WHERE solo funciona con SELECT, mientras que HAVING funciona con INSERT y UPDATE también",
        d: "WHERE admite subconsultas, pero HAVING no"
      },
      correct: "b",
      explanation: "WHERE aplica su condición a las filas individuales antes de que se realice cualquier agrupación (GROUP BY). HAVING aplica su condición a los grupos resultantes después de la agrupación. Las funciones de agregación como COUNT(), SUM() y AVG() solo pueden usarse en HAVING, no en WHERE."
    },
    {
      id: 18,
      question: "¿Qué tipo de JOIN retorna todas las filas de ambas tablas, completando con NULL donde no hay coincidencia?",
      options: {
        a: "INNER JOIN",
        b: "LEFT JOIN",
        c: "RIGHT JOIN",
        d: "FULL OUTER JOIN"
      },
      correct: "d",
      explanation: "FULL OUTER JOIN (o FULL JOIN) retorna todas las filas de ambas tablas involucradas. Las filas que tienen coincidencia en ambas tablas se combinan normalmente. Las filas sin coincidencia en la tabla opuesta se incluyen igualmente, con valores NULL en las columnas de la tabla donde no hubo coincidencia."
    },
    {
      id: 19,
      question: "Dadas las tablas Clientes (id, nombre) y Pedidos (id, id_cliente, total), ¿cuál consulta muestra todos los clientes, incluyendo los que no tienen pedidos?",
      options: {
        a: "SELECT c.nombre, p.total FROM Clientes c INNER JOIN Pedidos p ON c.id = p.id_cliente;",
        b: "SELECT c.nombre, p.total FROM Clientes c LEFT JOIN Pedidos p ON c.id = p.id_cliente;",
        c: "SELECT c.nombre, p.total FROM Clientes c RIGHT JOIN Pedidos p ON c.id = p.id_cliente;",
        d: "SELECT c.nombre, p.total FROM Clientes c CROSS JOIN Pedidos p;"
      },
      correct: "b",
      explanation: "LEFT JOIN retorna todas las filas de la tabla izquierda (Clientes) y las filas coincidentes de la tabla derecha (Pedidos). Para los clientes sin pedidos, las columnas de la tabla Pedidos aparecerán como NULL. Esto garantiza que ningún cliente quede excluido del resultado."
    },
    {
      id: 20,
      question: "El CROSS JOIN entre dos tablas de 4 y 6 filas respectivamente produce:",
      options: {
        a: "10 filas (suma de ambas tablas)",
        b: "24 filas (producto cartesiano)",
        c: "6 filas (la tabla con más filas)",
        d: "Depende de la condición ON especificada"
      },
      correct: "b",
      explanation: "El CROSS JOIN genera el producto cartesiano de las dos tablas, combinando cada fila de la primera tabla con cada fila de la segunda. No requiere condición ON. El resultado tiene tantas filas como el producto del número de filas de ambas tablas: 4 × 6 = 24 filas."
    },
    {
      id: 21,
      question: "¿Cuál de las siguientes consultas SQL utiliza correctamente una subconsulta correlacionada?",
      options: {
        a: "SELECT nombre FROM empleados WHERE salario > (SELECT AVG(salario) FROM empleados);",
        b: "SELECT nombre FROM empleados e WHERE salario > (SELECT AVG(salario) FROM empleados WHERE departamento = e.departamento);",
        c: "SELECT nombre FROM empleados WHERE departamento IN (SELECT departamento FROM departamentos);",
        d: "SELECT nombre, (SELECT MAX(salario) FROM empleados) AS maximo FROM empleados;"
      },
      correct: "b",
      explanation: "Una subconsulta correlacionada referencia columnas de la consulta externa (e.departamento en este caso). Se ejecuta una vez por cada fila de la consulta principal. En la opción b, la subconsulta calcula el salario promedio del departamento de cada empleado específico, comparándolo con el salario de ese empleado."
    },
    {
      id: 22,
      question: "¿Cuál es la función de la cláusula DISTINCT en una consulta SELECT?",
      options: {
        a: "Ordena los resultados de mayor a menor",
        b: "Elimina filas duplicadas del conjunto de resultados",
        c: "Filtra las filas que cumplen una condición específica",
        d: "Agrupa filas con valores idénticos en una sola fila"
      },
      correct: "b",
      explanation: "DISTINCT en una consulta SELECT elimina las filas duplicadas del resultado, retornando solo valores únicos. Si se aplica sobre múltiples columnas, considera como duplicadas las filas que tienen la misma combinación de valores en todas las columnas seleccionadas."
    },
    {
      id: 23,
      question: "En SQL, la función AVG() utilizada en una consulta con GROUP BY:",
      options: {
        a: "Calcula el promedio de todos los valores de la columna en toda la tabla",
        b: "Calcula el promedio de los valores de la columna para cada grupo definido",
        c: "Retorna el valor medio (mediana) de la columna dentro de cada grupo",
        d: "Cuenta el número de valores no nulos dentro de cada grupo"
      },
      correct: "b",
      explanation: "Cuando AVG() se usa junto con GROUP BY, calcula el promedio de los valores de la columna especificada para cada grupo resultante. Por ejemplo, AVG(salario) con GROUP BY departamento calcula el salario promedio por departamento, no el promedio general de toda la tabla."
    },
    {
      id: 24,
      question: "¿Cuál es la propiedad ACID que garantiza que una transacción se ejecuta completamente o no se ejecuta en absoluto?",
      options: {
        a: "Consistencia",
        b: "Aislamiento",
        c: "Atomicidad",
        d: "Durabilidad"
      },
      correct: "c",
      explanation: "La Atomicidad (A de ACID) garantiza que una transacción es una unidad indivisible de trabajo: o todas sus operaciones se ejecutan exitosamente (COMMIT), o ninguna tiene efecto permanente (ROLLBACK). No puede quedar en un estado intermedio, lo que protege la integridad de los datos ante fallos."
    },
    {
      id: 25,
      question: "La propiedad de Durabilidad en las transacciones ACID significa que:",
      options: {
        a: "Los cambios de una transacción son visibles inmediatamente para otras transacciones",
        b: "Una transacción no puede interferir con los datos leídos por otra transacción concurrente",
        c: "Una vez que una transacción se confirma (COMMIT), sus cambios persisten incluso ante fallos del sistema",
        d: "La base de datos pasa de un estado consistente a otro estado consistente tras cada transacción"
      },
      correct: "c",
      explanation: "La Durabilidad garantiza que los efectos de una transacción confirmada (COMMIT) son permanentes y sobreviven a fallos del sistema, como cortes de energía o caídas del servidor. Los SGBD implementan esta propiedad mediante registros de transacciones (transaction logs) y mecanismos de recuperación."
    },
    {
      id: 26,
      question: "En el control de concurrencia, un «deadlock» (interbloqueo) ocurre cuando:",
      options: {
        a: "Una transacción tarda demasiado tiempo en completarse y el sistema la cancela",
        b: "Dos o más transacciones se bloquean mutuamente esperando recursos que la otra tiene bloqueados",
        c: "Una transacción lee datos modificados por otra transacción no confirmada",
        d: "El servidor de base de datos no tiene suficiente memoria para procesar una consulta"
      },
      correct: "b",
      explanation: "Un deadlock ocurre cuando dos o más transacciones se encuentran en una espera circular: la transacción T1 espera un recurso bloqueado por T2, mientras que T2 espera un recurso bloqueado por T1. Los SGBD detectan y resuelven deadlocks cancelando (rollback) una de las transacciones involucradas."
    },
    {
      id: 27,
      question: "¿Cuál es la diferencia entre COMMIT y ROLLBACK en el manejo de transacciones?",
      options: {
        a: "COMMIT guarda permanentemente los cambios; ROLLBACK deshace todos los cambios de la transacción",
        b: "COMMIT inicia una nueva transacción; ROLLBACK finaliza la transacción actual",
        c: "COMMIT es para operaciones de lectura; ROLLBACK es para operaciones de escritura",
        d: "Ambos tienen el mismo efecto pero ROLLBACK es más rápido"
      },
      correct: "a",
      explanation: "COMMIT confirma y hace permanentes todos los cambios realizados durante la transacción actual. ROLLBACK deshace todos los cambios realizados desde el inicio de la transacción (o desde el último SAVEPOINT), restaurando la base de datos al estado anterior al inicio de la transacción."
    },
    {
      id: 28,
      question: "Un procedimiento almacenado (stored procedure) en SQL ofrece las siguientes ventajas, EXCEPTO:",
      options: {
        a: "Reducción del tráfico de red al encapsular múltiples instrucciones SQL en el servidor",
        b: "Reutilización de código y centralización de la lógica de negocio en la base de datos",
        c: "Mejora del rendimiento gracias a la compilación y almacenamiento del plan de ejecución",
        d: "Modificación automática de la estructura de las tablas cuando cambian los requerimientos"
      },
      correct: "d",
      explanation: "Los procedimientos almacenados no modifican automáticamente la estructura de las tablas. Sus ventajas reales incluyen: reducción de tráfico de red (se envía una llamada en lugar de múltiples sentencias), reutilización de código, mejor seguridad (se otorgan permisos sobre el procedimiento, no sobre las tablas) y mejor rendimiento por tener el plan de ejecución precalculado."
    },
    {
      id: 29,
      question: "Un trigger (disparador) en SQL es un objeto de base de datos que:",
      options: {
        a: "Se ejecuta periódicamente según un horario programado",
        b: "Se ejecuta automáticamente en respuesta a eventos DML (INSERT, UPDATE, DELETE) en una tabla",
        c: "Optimiza automáticamente las consultas lentas detectadas por el motor de base de datos",
        d: "Genera copias de seguridad automáticas cuando se detectan cambios en los datos"
      },
      correct: "b",
      explanation: "Un trigger es un objeto de base de datos que se asocia a una tabla y se ejecuta automáticamente cuando ocurre un evento DML específico (INSERT, UPDATE o DELETE) sobre esa tabla. Puede ejecutarse BEFORE o AFTER del evento, y se usa para auditoría, validaciones complejas, mantenimiento de integridad o actualización de tablas relacionadas."
    },
    {
      id: 30,
      question: "¿Cuál es la principal ventaja de usar una vista (VIEW) en SQL?",
      options: {
        a: "Almacena físicamente los datos consultados para acelerar las búsquedas",
        b: "Proporciona una capa de abstracción sobre las tablas base, simplificando consultas complejas y controlando el acceso",
        c: "Permite modificar la estructura de las tablas base sin afectar las consultas existentes",
        d: "Incrementa el espacio de almacenamiento disponible al comprimir los datos automáticamente"
      },
      correct: "b",
      explanation: "Una vista es una consulta SQL almacenada que se comporta como una tabla virtual. Sus ventajas incluyen: abstracción de la complejidad (simplifica consultas complejas con JOINs), seguridad (restringe el acceso a columnas o filas específicas), independencia lógica de datos y reutilización de consultas frecuentes. No almacena datos físicamente (salvo las vistas materializadas)."
    },
    {
      id: 31,
      question: "¿Cuál de los siguientes tipos de índice es más adecuado para columnas con alta cardinalidad y consultas de igualdad?",
      options: {
        a: "Índice de mapa de bits (Bitmap Index)",
        b: "Índice de árbol B+ (B+ Tree Index)",
        c: "Índice de texto completo (Full-Text Index)",
        d: "Índice espacial (Spatial Index)"
      },
      correct: "b",
      explanation: "El índice de árbol B+ es la estructura de índice más común en SGBD relacionales y es eficiente para columnas con alta cardinalidad (muchos valores distintos), consultas de igualdad (=), rangos (<, >, BETWEEN) y ordenamiento. El índice Bitmap es mejor para baja cardinalidad, el Full-Text para búsqueda de texto libre y el Spatial para datos geográficos."
    },
    {
      id: 32,
      question: "El uso excesivo de índices en una tabla puede provocar:",
      options: {
        a: "Mejora en el rendimiento de todas las operaciones DML e incremento del espacio en disco",
        b: "Degradación del rendimiento en operaciones de INSERT, UPDATE y DELETE, e incremento del espacio en disco",
        c: "Bloqueo de las consultas SELECT mientras se actualizan los índices",
        d: "Inconsistencia en los datos almacenados en la tabla"
      },
      correct: "b",
      explanation: "Aunque los índices aceleran las consultas SELECT, cada índice adicional debe actualizarse en cada operación DML (INSERT, UPDATE, DELETE), lo que genera sobrecarga de escritura. Además, los índices ocupan espacio en disco adicional. El diseño de índices requiere un balance entre mejorar lecturas y no penalizar escrituras."
    },
    {
      id: 33,
      question: "En las bases de datos NoSQL, el modelo de base de datos orientado a documentos almacena los datos como:",
      options: {
        a: "Pares clave-valor simples en estructuras planas de memoria",
        b: "Documentos semiestructurados (generalmente JSON o BSON) con esquema flexible",
        c: "Grafos con nodos, aristas y propiedades para representar relaciones complejas",
        d: "Familias de columnas agrupadas en filas identificadas por una clave de fila"
      },
      correct: "b",
      explanation: "Las bases de datos orientadas a documentos (como MongoDB o CouchDB) almacenan datos como documentos semiestructurados, típicamente en formato JSON o BSON. Cada documento puede tener una estructura diferente (esquema flexible), lo que las hace adecuadas para datos heterogéneos y desarrollo ágil."
    },
    {
      id: 34,
      question: "¿Cuál es el modelo de consistencia que adoptan muchos sistemas NoSQL, en contraste con las propiedades ACID de los SGBD relacionales?",
      options: {
        a: "ACID distribuido con transacciones de dos fases",
        b: "BASE (Basically Available, Soft state, Eventually consistent)",
        c: "MVCC (Multi-Version Concurrency Control) estricto",
        d: "FIFO (First In, First Out) con aislamiento serializable"
      },
      correct: "b",
      explanation: "El modelo BASE (Básicamente Disponible, Estado Suave, Eventualmente Consistente) es adoptado por muchos sistemas NoSQL. A diferencia de ACID, BASE prioriza la disponibilidad y la tolerancia a particiones sobre la consistencia inmediata. La consistencia se alcanza eventualmente, lo que permite mayor escalabilidad horizontal."
    },
    {
      id: 35,
      question: "Una base de datos de tipo grafo (Graph Database) es especialmente adecuada para:",
      options: {
        a: "Almacenar grandes volúmenes de datos tabulares con esquema fijo",
        b: "Representar y consultar datos con relaciones complejas e interconectadas, como redes sociales",
        c: "Gestionar sesiones de usuario y cachés de aplicaciones web de alto tráfico",
        d: "Almacenar series temporales de métricas de rendimiento de sistemas"
      },
      correct: "b",
      explanation: "Las bases de datos de grafos (como Neo4j) modelan los datos como nodos (entidades) y aristas (relaciones), con propiedades en ambos. Son ideales para datos altamente interconectados como redes sociales, sistemas de recomendación, detección de fraudes o mapas de conocimiento, donde las relaciones entre datos son tan importantes como los datos mismos."
    },
    {
      id: 36,
      question: "La instrucción GRANT en SQL se utiliza para:",
      options: {
        a: "Revocar permisos previamente otorgados a un usuario sobre un objeto de la base de datos",
        b: "Crear un nuevo usuario en el sistema gestor de base de datos",
        c: "Otorgar privilegios específicos sobre objetos de la base de datos a usuarios o roles",
        d: "Cifrar datos sensibles almacenados en una tabla específica"
      },
      correct: "c",
      explanation: "GRANT es una instrucción DCL (Data Control Language) que permite al administrador otorgar privilegios (SELECT, INSERT, UPDATE, DELETE, EXECUTE, etc.) sobre objetos de la base de datos (tablas, vistas, procedimientos) a usuarios o roles específicos. La instrucción complementaria es REVOKE, que elimina dichos privilegios."
    },
    {
      id: 37,
      question: "¿Cuál es la ventaja de usar roles en la administración de seguridad de una base de datos?",
      options: {
        a: "Los roles cifran automáticamente los datos a los que tienen acceso",
        b: "Simplifican la administración de privilegios al agrupar permisos que se asignan colectivamente a usuarios",
        c: "Los roles crean automáticamente auditorías de todas las operaciones realizadas",
        d: "Permiten que múltiples usuarios compartan la misma contraseña de forma segura"
      },
      correct: "b",
      explanation: "Un rol es un conjunto nombrado de privilegios que puede asignarse a múltiples usuarios. En lugar de otorgar y revocar permisos individualmente a cada usuario, el administrador gestiona los permisos del rol y los usuarios heredan esos permisos automáticamente. Esto simplifica enormemente la administración de seguridad en entornos con muchos usuarios."
    },
    {
      id: 38,
      question: "En el contexto de data warehousing, ¿qué es un esquema en estrella (star schema)?",
      options: {
        a: "Un modelo normalizado en 3FN utilizado para bases de datos transaccionales de alto rendimiento",
        b: "Un diseño donde una tabla de hechos central se conecta directamente a múltiples tablas de dimensión desnormalizadas",
        c: "Un modelo de grafo que representa las relaciones entre entidades del negocio",
        d: "Un esquema de replicación donde múltiples nodos se sincronizan con un nodo central"
      },
      correct: "b",
      explanation: "El esquema en estrella es el diseño dimensional más común en data warehouses. Consiste en una tabla de hechos central que contiene métricas cuantitativas (ventas, cantidades, etc.) rodeada de tablas de dimensión desnormalizadas (tiempo, producto, cliente, ubicación) que proveen el contexto descriptivo. Su simplicidad facilita las consultas analíticas."
    },
    {
      id: 39,
      question: "¿Cuál es la diferencia entre un sistema OLTP y un sistema OLAP?",
      options: {
        a: "OLTP procesa consultas analíticas complejas; OLAP gestiona transacciones operacionales del día a día",
        b: "OLTP gestiona transacciones operacionales frecuentes y de corta duración; OLAP soporta análisis de grandes volúmenes de datos históricos",
        c: "OLTP se implementa en NoSQL; OLAP se implementa en bases de datos relacionales",
        d: "OLTP usa esquemas en estrella; OLAP usa esquemas en tercera forma normal"
      },
      correct: "b",
      explanation: "OLTP (Online Transaction Processing) está optimizado para transacciones frecuentes, de corta duración y alta concurrencia (operaciones bancarias, pedidos en línea). OLAP (Online Analytical Processing) está optimizado para consultas analíticas complejas sobre grandes volúmenes de datos históricos para soporte a la toma de decisiones. Tienen características de diseño muy diferentes."
    },
    {
      id: 40,
      question: "En administración de bases de datos, un respaldo «incremental» a diferencia de un respaldo «completo» (full backup) consiste en:",
      options: {
        a: "Respaldar todos los objetos de la base de datos incluyendo índices y procedimientos almacenados",
        b: "Respaldar únicamente los datos que han cambiado desde el último respaldo (completo o incremental)",
        c: "Respaldar la base de datos en múltiples archivos para distribuir el almacenamiento",
        d: "Comprimir el respaldo completo utilizando algoritmos de alta eficiencia"
      },
      correct: "b",
      explanation: "Un respaldo incremental captura solo los datos modificados desde el último respaldo de cualquier tipo (completo o incremental previo). Esto reduce el tiempo y espacio de respaldo, pero hace más compleja la recuperación (requiere el respaldo completo más todos los incrementales en orden). El respaldo diferencial, en cambio, guarda los cambios desde el último respaldo completo."
    },
    {
      id: 41,
      question: "La replicación de bases de datos en un esquema maestro-esclavo (master-slave) funciona de la siguiente manera:",
      options: {
        a: "Todos los nodos aceptan escrituras y sincronización bidireccional entre sí",
        b: "El nodo maestro acepta escrituras y las propaga a los esclavos; los esclavos solo atienden lecturas",
        c: "Los nodos esclavos generan datos sintéticos para pruebas basados en el esquema del maestro",
        d: "El nodo esclavo toma el control automáticamente cuando el maestro supera cierto umbral de carga"
      },
      correct: "b",
      explanation: "En la replicación maestro-esclavo, el nodo maestro es el único que acepta operaciones de escritura (INSERT, UPDATE, DELETE) y replica esos cambios a los nodos esclavos de forma síncrona o asíncrona. Los esclavos solo atienden lecturas, lo que distribuye la carga de lectura y proporciona alta disponibilidad."
    },
    {
      id: 42,
      question: "¿Qué instrucción SQL permite crear un índice sobre la columna «apellido» de la tabla «empleados»?",
      options: {
        a: "ADD INDEX idx_apellido ON empleados (apellido);",
        b: "CREATE INDEX idx_apellido ON empleados (apellido);",
        c: "BUILD INDEX idx_apellido FOR empleados.apellido;",
        d: "DEFINE INDEX idx_apellido AS empleados.apellido;"
      },
      correct: "b",
      explanation: "La sintaxis estándar para crear un índice en SQL es: CREATE INDEX nombre_indice ON nombre_tabla (columna). El nombre del índice es opcional pero recomendable para su gestión posterior. Para índices únicos se usa CREATE UNIQUE INDEX. Para eliminar un índice se usa DROP INDEX."
    },
    {
      id: 43,
      question: "En SQL, ¿qué función de ventana (window function) permite calcular un total acumulado?",
      options: {
        a: "SUM(columna) GROUP BY columna",
        b: "SUM(columna) OVER (ORDER BY columna)",
        c: "CUMSUM(columna) PARTITION BY columna",
        d: "RUNNING_TOTAL(columna) OVER ALL"
      },
      correct: "b",
      explanation: "Las funciones de ventana con la cláusula OVER permiten realizar cálculos sobre conjuntos de filas relacionadas sin colapsar el resultado como lo hace GROUP BY. SUM(monto) OVER (ORDER BY fecha) calcula el total acumulado de la columna «monto» ordenado por fecha, retornando una fila por cada fila original con el total acumulado hasta ese punto."
    },
    {
      id: 44,
      question: "La sentencia SQL correcta para insertar múltiples filas en una sola instrucción es:",
      options: {
        a: "INSERT INTO productos VALUES (1, 'Laptop'); INSERT INTO productos VALUES (2, 'Mouse');",
        b: "INSERT INTO productos (id, nombre) VALUES (1, 'Laptop'), (2, 'Mouse');",
        c: "INSERT MULTIPLE INTO productos (id, nombre) VALUES (1, 'Laptop'), (2, 'Mouse');",
        d: "BULK INSERT INTO productos FROM VALUES (1, 'Laptop'), (2, 'Mouse');"
      },
      correct: "b",
      explanation: "SQL permite insertar múltiples filas en una sola instrucción INSERT listando los conjuntos de valores separados por comas después de la cláusula VALUES. Esta técnica es más eficiente que ejecutar múltiples INSERT individuales, ya que reduce el número de viajes de red al servidor y el overhead de procesamiento."
    },
    {
      id: 45,
      question: "¿Cuál es el propósito de la cláusula EXPLAIN (o EXPLAIN PLAN) en SQL?",
      options: {
        a: "Agregar comentarios descriptivos al código SQL para documentación",
        b: "Mostrar el plan de ejecución que el optimizador de consultas seguirá para procesar una sentencia",
        c: "Traducir consultas SQL a un lenguaje de programación de alto nivel",
        d: "Validar la sintaxis de una consulta sin ejecutarla en la base de datos"
      },
      correct: "b",
      explanation: "EXPLAIN (o EXPLAIN PLAN en Oracle) muestra el plan de ejecución que el optimizador de consultas del SGBD generó para una sentencia SQL. Incluye información sobre los métodos de acceso a tablas (scan completo, uso de índice), tipos de JOINs, orden de las operaciones y estimaciones de costo. Es fundamental para diagnosticar y optimizar consultas lentas."
    },
    {
      id: 46,
      question: "En el teorema CAP para sistemas distribuidos, ¿qué representan las tres letras?",
      options: {
        a: "Concurrencia, Atomicidad y Persistencia",
        b: "Consistencia, Disponibilidad (Availability) y Tolerancia a Particiones (Partition Tolerance)",
        c: "Caché, Acceso y Persistencia",
        d: "Compresión, Almacenamiento (Archive) y Procesamiento"
      },
      correct: "b",
      explanation: "El teorema CAP (Brewer, 2000) establece que un sistema de datos distribuido solo puede garantizar simultáneamente dos de las tres propiedades: Consistencia (todos los nodos ven los mismos datos al mismo tiempo), Disponibilidad (toda solicitud recibe una respuesta) y Tolerancia a Particiones (el sistema funciona aunque fallen las comunicaciones entre nodos). Los sistemas NoSQL generalmente sacrifican consistencia inmediata por disponibilidad y tolerancia a particiones."
    },
    {
      id: 47,
      question: "¿Cuál de las siguientes bases de datos NoSQL es del tipo clave-valor (key-value store)?",
      options: {
        a: "MongoDB",
        b: "Cassandra",
        c: "Neo4j",
        d: "Redis"
      },
      correct: "d",
      explanation: "Redis es una base de datos NoSQL de tipo clave-valor en memoria (in-memory) ampliamente utilizada para caché, colas de mensajes y gestión de sesiones. MongoDB es orientada a documentos, Cassandra es de familia de columnas (column-family) y Neo4j es de grafos. Cada tipo de NoSQL está optimizado para casos de uso específicos."
    },
    {
      id: 48,
      question: "En SQL, la operación UNION entre dos consultas SELECT requiere que:",
      options: {
        a: "Ambas consultas tengan las mismas tablas en la cláusula FROM",
        b: "Ambas consultas retornen el mismo número de columnas con tipos de datos compatibles",
        c: "Las consultas estén ordenadas por la misma columna con ORDER BY",
        d: "Las tablas consultadas tengan una clave foránea entre ellas"
      },
      correct: "b",
      explanation: "Para usar UNION, las dos consultas SELECT deben tener el mismo número de columnas y los tipos de datos de las columnas correspondientes deben ser compatibles. UNION elimina duplicados entre los resultados (equivalente a UNION DISTINCT), mientras que UNION ALL conserva todos los resultados incluyendo duplicados, siendo más eficiente."
    },
    {
      id: 49,
      question: "¿Qué es la inyección SQL (SQL Injection) y cuál es la mejor práctica para prevenirla?",
      options: {
        a: "Un ataque de denegación de servicio; se previene con firewalls de red",
        b: "La inserción de código SQL malicioso en entradas del usuario; se previene con consultas parametrizadas (prepared statements)",
        c: "Un error de sintaxis SQL generado por aplicaciones mal configuradas; se previene con validación de tipos de datos",
        d: "La corrupción de datos por escrituras concurrentes; se previene con bloqueos pesimistas"
      },
      correct: "b",
      explanation: "La inyección SQL ocurre cuando un atacante inserta código SQL malicioso en un campo de entrada que la aplicación concatena directamente en una consulta. La mejor defensa son las consultas parametrizadas (prepared statements), que separan el código SQL de los datos del usuario, impidiendo que la entrada maliciosa sea interpretada como código. Otras medidas son: principio de mínimo privilegio, validación de entradas y procedimientos almacenados."
    },
    {
      id: 50,
      question: "El proceso ETL en data warehousing corresponde a:",
      options: {
        a: "Encriptación, Transmisión y Licenciamiento de datos corporativos",
        b: "Extracción, Transformación y Carga (Load) de datos desde fuentes operacionales al data warehouse",
        c: "Evaluación, Testing y Liberación (Launch) de nuevas versiones de la base de datos",
        d: "Eliminación, Truncado y Liberación de espacio en tablas del data warehouse"
      },
      correct: "b",
      explanation: "ETL (Extract, Transform, Load) es el proceso fundamental en data warehousing. La fase de Extracción obtiene datos de diversas fuentes operacionales. La Transformación limpia, valida, integra y convierte los datos al formato requerido (aplicando reglas de negocio). La Carga inserta los datos transformados en el data warehouse. Las herramientas ETL modernas (como Talend, Informatica o Apache Spark) automatizan este proceso."
    }
  ]
};

module.exports = modulo;
