const modulo = {
  name: "Programación y Estructuras de Datos",
  questions: [
    {
      id: 1,
      question: "¿Cuál de los siguientes principios de la Programación Orientada a Objetos se refiere a ocultar los detalles internos de implementación de un objeto y exponer solo una interfaz pública?",
      options: {
        a: "Herencia",
        b: "Polimorfismo",
        c: "Encapsulamiento",
        d: "Abstracción"
      },
      correct: "c",
      explanation: "El encapsulamiento consiste en ocultar el estado interno de un objeto y requerir que toda interacción se realice a través de métodos públicos bien definidos, protegiendo la integridad de los datos."
    },
    {
      id: 2,
      question: "En POO, ¿qué mecanismo permite que una clase hija reutilice atributos y métodos de una clase padre, extendiendo o modificando su comportamiento?",
      options: {
        a: "Encapsulamiento",
        b: "Herencia",
        c: "Sobrecarga de operadores",
        d: "Composición"
      },
      correct: "b",
      explanation: "La herencia permite que una clase derive de otra, reutilizando su código y estableciendo una relación «es-un» entre la clase hija y la clase padre, lo que promueve la reutilización y la jerarquía de clases."
    },
    {
      id: 3,
      question: "¿Qué principio de POO permite que un mismo método se comporte de manera diferente según el objeto que lo invoca, facilitando la extensibilidad del código?",
      options: {
        a: "Abstracción",
        b: "Encapsulamiento",
        c: "Herencia múltiple",
        d: "Polimorfismo"
      },
      correct: "d",
      explanation: "El polimorfismo permite que objetos de distintas clases respondan al mismo mensaje (método) de forma diferente. Se puede lograr mediante sobreescritura de métodos (polimorfismo en tiempo de ejecución) o sobrecarga (en tiempo de compilación)."
    },
    {
      id: 4,
      question: "La abstracción en POO se refiere principalmente a:",
      options: {
        a: "Copiar el comportamiento de una clase en otra",
        b: "Modelar entidades del mundo real resaltando solo las características relevantes para el sistema",
        c: "Definir múltiples métodos con el mismo nombre pero diferente número de parámetros",
        d: "Restringir el acceso a los atributos usando modificadores private"
      },
      correct: "b",
      explanation: "La abstracción implica identificar las características esenciales de una entidad del dominio del problema e ignorar los detalles irrelevantes, permitiendo crear modelos simplificados que representan la realidad de forma útil para el sistema."
    },
    {
      id: 5,
      question: "Según los principios SOLID, ¿qué establece el Principio de Responsabilidad Única (SRP)?",
      options: {
        a: "Una clase debe poder extenderse sin modificar su código fuente",
        b: "Las clases derivadas deben poder sustituir a sus clases base",
        c: "Una clase debe tener una sola razón para cambiar",
        d: "Los módulos de alto nivel no deben depender de módulos de bajo nivel"
      },
      correct: "c",
      explanation: "El SRP (Single Responsibility Principle) establece que cada clase debe tener una única responsabilidad o razón para cambiar. Esto mejora la cohesión, facilita el mantenimiento y reduce el acoplamiento entre componentes."
    },
    {
      id: 6,
      question: "El Principio Abierto/Cerrado (OCP) de SOLID indica que el software debe ser:",
      options: {
        a: "Abierto para modificación y cerrado para extensión",
        b: "Abierto para extensión y cerrado para modificación",
        c: "Abierto tanto para extensión como para modificación",
        d: "Cerrado tanto para extensión como para modificación"
      },
      correct: "b",
      explanation: "El OCP establece que las entidades de software deben estar abiertas para extensión (se puede añadir nuevo comportamiento) pero cerradas para modificación (no se altera el código existente), generalmente logrado mediante abstracción e interfaces."
    },
    {
      id: 7,
      question: "El Principio de Sustitución de Liskov (LSP) establece que:",
      options: {
        a: "Ninguna clase debe depender de métodos que no utiliza",
        b: "Los objetos de una clase derivada deben poder reemplazar a los de la clase base sin alterar el funcionamiento del programa",
        c: "Las dependencias deben apuntar hacia abstracciones, no hacia clases concretas",
        d: "Una interfaz grande debe dividirse en interfaces más pequeñas y específicas"
      },
      correct: "b",
      explanation: "El LSP indica que si S es un subtipo de T, los objetos de tipo T pueden ser reemplazados por objetos de tipo S sin que el programa deje de funcionar correctamente. Viola este principio cuando una subclase cambia el comportamiento esperado."
    },
    {
      id: 8,
      question: "¿Cuál de los siguientes patrones de diseño garantiza que una clase tenga una única instancia y proporciona un punto de acceso global a ella?",
      options: {
        a: "Factory Method",
        b: "Observer",
        c: "Singleton",
        d: "Strategy"
      },
      correct: "c",
      explanation: "El patrón Singleton restringe la instanciación de una clase a un único objeto y proporciona un método estático (generalmente llamado getInstance) para acceder a esa instancia desde cualquier parte del programa."
    },
    {
      id: 9,
      question: "En el patrón de diseño Observer, ¿cuál es el rol del objeto «Subject» (sujeto)?",
      options: {
        a: "Recibir notificaciones de cambio de estado de los observadores",
        b: "Mantener una lista de observadores y notificarles cuando ocurre un evento",
        c: "Crear instancias de objetos sin especificar su clase concreta",
        d: "Encapsular un algoritmo dentro de una familia de algoritmos intercambiables"
      },
      correct: "b",
      explanation: "El Subject mantiene una lista de objetos Observer suscritos y los notifica automáticamente de cualquier cambio en su estado mediante un método notify. Es la base del patrón publicador-suscriptor."
    },
    {
      id: 10,
      question: "El patrón de diseño Strategy se utiliza principalmente para:",
      options: {
        a: "Asegurar una única instancia de una clase",
        b: "Definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables en tiempo de ejecución",
        c: "Notificar a múltiples objetos sobre cambios de estado",
        d: "Proporcionar una interfaz unificada para un conjunto de interfaces en un subsistema"
      },
      correct: "b",
      explanation: "Strategy permite seleccionar el algoritmo a utilizar en tiempo de ejecución. Define una familia de algoritmos, los encapsula en clases separadas y los hace intercambiables, promoviendo el principio OCP y eliminando condicionales complejos."
    },
    {
      id: 11,
      question: "En el patrón de arquitectura MVC, ¿cuál es la responsabilidad de la capa «Controlador»?",
      options: {
        a: "Almacenar y gestionar los datos y la lógica de negocio",
        b: "Presentar la información al usuario y capturar la entrada",
        c: "Recibir las solicitudes del usuario, interactuar con el Modelo y seleccionar la Vista adecuada",
        d: "Gestionar las conexiones a la base de datos"
      },
      correct: "c",
      explanation: "En MVC el Controlador actúa como intermediario: recibe las entradas del usuario desde la Vista, invoca la lógica correspondiente en el Modelo y determina qué Vista debe renderizarse como respuesta."
    },
    {
      id: 12,
      question: "¿Cuál es la complejidad temporal en el peor caso del algoritmo de ordenamiento de burbuja (Bubble Sort)?",
      options: {
        a: "O(n log n)",
        b: "O(log n)",
        c: "O(n)",
        d: "O(n²)"
      },
      correct: "d",
      explanation: "Bubble Sort tiene complejidad O(n²) en el peor y caso promedio, porque compara cada par de elementos adyacentes en múltiples pasadas. Solo es eficiente en arreglos casi ordenados, donde puede llegar a O(n)."
    },
    {
      id: 13,
      question: "El algoritmo Merge Sort tiene una complejidad temporal de O(n log n) en todos sus casos. ¿A qué estrategia algorítmica pertenece?",
      options: {
        a: "Programación dinámica",
        b: "Algoritmos voraces (Greedy)",
        c: "Divide y vencerás",
        d: "Backtracking"
      },
      correct: "c",
      explanation: "Merge Sort aplica la estrategia «divide y vencerás»: divide el arreglo en mitades, ordena recursivamente cada mitad y luego las fusiona. Esto garantiza O(n log n) en todos los casos, aunque requiere O(n) de espacio adicional."
    },
    {
      id: 14,
      question: "¿Cuál es la complejidad temporal promedio del algoritmo Quick Sort?",
      options: {
        a: "O(n²)",
        b: "O(n log n)",
        c: "O(log n)",
        d: "O(n)"
      },
      correct: "b",
      explanation: "Quick Sort tiene una complejidad promedio de O(n log n). Selecciona un pivote y particiona el arreglo en dos subconjuntos. En el peor caso (pivote siempre el menor o mayor elemento) degrada a O(n²), que se evita con buenas estrategias de selección del pivote."
    },
    {
      id: 15,
      question: "¿Qué algoritmo de búsqueda requiere que la estructura de datos esté previamente ordenada y tiene una complejidad de O(log n)?",
      options: {
        a: "Búsqueda lineal",
        b: "Búsqueda en profundidad (DFS)",
        c: "Búsqueda binaria",
        d: "Búsqueda en anchura (BFS)"
      },
      correct: "c",
      explanation: "La búsqueda binaria divide repetidamente el espacio de búsqueda a la mitad comparando el elemento buscado con el elemento central. Requiere un arreglo ordenado y tiene complejidad O(log n), siendo mucho más eficiente que la búsqueda lineal O(n) para grandes volúmenes de datos."
    },
    {
      id: 16,
      question: "En notación Big-O, ¿qué complejidad describe un algoritmo cuyo tiempo de ejecución permanece constante sin importar el tamaño de la entrada?",
      options: {
        a: "O(n)",
        b: "O(log n)",
        c: "O(1)",
        d: "O(n²)"
      },
      correct: "c",
      explanation: "O(1) representa complejidad constante: el tiempo de ejecución no depende del tamaño de la entrada. Ejemplos típicos son el acceso a un elemento de un arreglo por índice o la inserción en una tabla hash con función de dispersión ideal."
    },
    {
      id: 17,
      question: "¿Cuál de las siguientes complejidades crece más lentamente a medida que el tamaño de la entrada aumenta?",
      options: {
        a: "O(n²)",
        b: "O(n log n)",
        c: "O(n)",
        d: "O(log n)"
      },
      correct: "d",
      explanation: "El orden de crecimiento de menor a mayor es: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). O(log n) crece muy lentamente porque el logaritmo aumenta de forma muy moderada respecto al tamaño de la entrada."
    },
    {
      id: 18,
      question: "Una lista enlazada simple difiere de un arreglo principalmente en que:",
      options: {
        a: "Permite acceso aleatorio en O(1) a cualquier elemento",
        b: "Sus elementos se almacenan en posiciones de memoria contiguas",
        c: "No tiene un tamaño fijo y el acceso a un elemento requiere recorrer la lista desde el inicio",
        d: "Solo puede contener datos de tipo numérico"
      },
      correct: "c",
      explanation: "En una lista enlazada simple, cada nodo contiene el dato y un puntero al siguiente nodo. Los nodos no son contiguos en memoria, no existe acceso aleatorio en O(1), y navegar a un nodo específico requiere recorrer la lista desde la cabeza en O(n)."
    },
    {
      id: 19,
      question: "¿Qué estructura de datos sigue el principio LIFO (Last In, First Out)?",
      options: {
        a: "Cola (Queue)",
        b: "Árbol binario",
        c: "Pila (Stack)",
        d: "Lista doblemente enlazada"
      },
      correct: "c",
      explanation: "Una pila (Stack) opera bajo el principio LIFO: el último elemento en entrar es el primero en salir. Las operaciones fundamentales son push (insertar) y pop (extraer del tope). Se usa en la gestión de llamadas a funciones, evaluación de expresiones y algoritmos de retroceso."
    },
    {
      id: 20,
      question: "En una cola (Queue), ¿en qué extremo se insertan los nuevos elementos y en cuál se extraen?",
      options: {
        a: "Se insertan y extraen por el mismo extremo (frente)",
        b: "Se insertan por el frente y se extraen por el final",
        c: "Se insertan por el final (rear) y se extraen por el frente (front)",
        d: "Se insertan y extraen por el extremo posterior"
      },
      correct: "c",
      explanation: "Una cola sigue el principio FIFO (First In, First Out): los elementos se encolan (enqueue) por el extremo posterior y se desencolan (dequeue) por el extremo frontal. Se usa en planificación de procesos, impresión de documentos y procesamiento de eventos."
    },
    {
      id: 21,
      question: "En un árbol binario de búsqueda (BST), ¿qué propiedad deben cumplir los nodos?",
      options: {
        a: "El nodo izquierdo siempre tiene un valor mayor que el nodo padre",
        b: "Todos los nodos del subárbol izquierdo tienen valores menores que el nodo raíz, y los del subárbol derecho son mayores",
        c: "Cada nodo puede tener un máximo de tres hijos",
        d: "El árbol siempre debe estar perfectamente balanceado"
      },
      correct: "b",
      explanation: "En un BST, para cada nodo N: todos los valores del subárbol izquierdo son menores que N, y todos los del subárbol derecho son mayores. Esto permite búsquedas, inserciones y eliminaciones en O(log n) promedio, aunque degrada a O(n) si el árbol está desbalanceado."
    },
    {
      id: 22,
      question: "¿Cuál es la complejidad de búsqueda en una tabla hash (hash table) bien implementada en el caso promedio?",
      options: {
        a: "O(n log n)",
        b: "O(n)",
        c: "O(log n)",
        d: "O(1)"
      },
      correct: "d",
      explanation: "En el caso promedio, una tabla hash permite búsqueda, inserción y eliminación en O(1) gracias a la función de dispersión que calcula directamente el índice del elemento. En el peor caso (muchas colisiones) puede degradar a O(n)."
    },
    {
      id: 23,
      question: "¿Qué diferencia fundamental existe entre un grafo dirigido y uno no dirigido?",
      options: {
        a: "Un grafo dirigido solo puede tener ciclos, un no dirigido no",
        b: "En un grafo dirigido las aristas tienen una dirección específica (de un nodo a otro), mientras que en uno no dirigido las aristas son bidireccionales",
        c: "Un grafo no dirigido solo puede tener un camino entre dos nodos",
        d: "Los grafos dirigidos no pueden representar redes de computadoras"
      },
      correct: "b",
      explanation: "En un grafo dirigido (digrafo) cada arista tiene una dirección: va de un vértice origen a un vértice destino. En un grafo no dirigido, las aristas no tienen dirección y representan relaciones simétricas entre los nodos."
    },
    {
      id: 24,
      question: "¿Qué es la recursión en programación?",
      options: {
        a: "Una técnica donde un bucle se ejecuta indefinidamente",
        b: "La capacidad de una función de llamarse a sí misma directa o indirectamente hasta llegar a un caso base",
        c: "Un tipo de herencia donde una clase hereda de múltiples clases",
        d: "La reutilización de código mediante la composición de objetos"
      },
      correct: "b",
      explanation: "La recursión ocurre cuando una función se invoca a sí misma. Requiere un caso base (condición de parada) y un caso recursivo que reduce el problema. Ejemplos clásicos: factorial, serie de Fibonacci y recorrido de árboles."
    },
    {
      id: 25,
      question: "¿Cuál es la principal ventaja de usar iteración sobre recursión en términos de uso de memoria?",
      options: {
        a: "La iteración siempre es más legible que la recursión",
        b: "La iteración no consume espacio adicional en la pila de llamadas (stack), evitando desbordamientos de pila (stack overflow) en problemas con muchas iteraciones",
        c: "La iteración permite resolver problemas que la recursión no puede",
        d: "La iteración tiene siempre menor complejidad temporal que la recursión"
      },
      correct: "b",
      explanation: "Cada llamada recursiva agrega un marco a la pila de llamadas del sistema. Para problemas con gran profundidad de recursión, esto puede causar un desbordamiento de pila. La iteración usa una cantidad constante de memoria adicional O(1) al evitar este consumo de pila."
    },
    {
      id: 26,
      question: "En una API REST, ¿qué método HTTP se utiliza convencionalmente para actualizar parcialmente un recurso existente?",
      options: {
        a: "PUT",
        b: "POST",
        c: "PATCH",
        d: "DELETE"
      },
      correct: "c",
      explanation: "PATCH se usa para actualizar parcialmente un recurso (solo los campos enviados). PUT reemplaza el recurso completo. POST crea un nuevo recurso. DELETE lo elimina. PATCH es idempotente según RFC 5789 cuando se implementa correctamente."
    },
    {
      id: 27,
      question: "¿Qué código de estado HTTP indica que una solicitud fue procesada exitosamente y que se creó un nuevo recurso?",
      options: {
        a: "200 OK",
        b: "204 No Content",
        c: "201 Created",
        d: "202 Accepted"
      },
      correct: "c",
      explanation: "El código 201 Created indica que la solicitud fue exitosa y resultó en la creación de un nuevo recurso. La respuesta debe incluir la cabecera Location con la URL del recurso creado. Se usa típicamente en respuesta a solicitudes POST o PUT."
    },
    {
      id: 28,
      question: "¿Qué código de estado HTTP indica que el cliente envió una solicitud no autorizada porque no proporcionó credenciales válidas?",
      options: {
        a: "403 Forbidden",
        b: "404 Not Found",
        c: "401 Unauthorized",
        d: "500 Internal Server Error"
      },
      correct: "c",
      explanation: "El código 401 Unauthorized indica que la solicitud requiere autenticación y el cliente no la proporcionó o las credenciales son inválidas. A diferencia del 403 Forbidden (donde el servidor reconoce al usuario pero niega el acceso), el 401 implica que la autenticación puede resolver el problema."
    },
    {
      id: 29,
      question: "En el contexto de Git, ¿qué operación crea una copia independiente del historial de un repositorio para trabajar en una nueva funcionalidad sin afectar la rama principal?",
      options: {
        a: "git merge",
        b: "git branch / git checkout -b",
        c: "git pull",
        d: "git stash"
      },
      correct: "b",
      explanation: "git branch crea una nueva rama que apunta al mismo commit que la rama actual. git checkout -b (o git switch -c en versiones modernas) crea y cambia a la nueva rama en un solo paso. Las ramas permiten desarrollar funcionalidades de forma aislada."
    },
    {
      id: 30,
      question: "¿Qué es un conflicto de fusión (merge conflict) en Git?",
      options: {
        a: "Un error que ocurre cuando se intenta hacer push sin hacer pull previamente",
        b: "La situación en que dos ramas han modificado las mismas líneas de un archivo de manera diferente y Git no puede fusionarlas automáticamente",
        c: "Un estado en que el repositorio local y el remoto tienen ramas con nombres diferentes",
        d: "El error que ocurre cuando se intenta hacer commit de archivos binarios"
      },
      correct: "b",
      explanation: "Un conflicto de fusión ocurre cuando Git intenta combinar dos ramas que tienen cambios incompatibles en las mismas líneas de un archivo. Git marca el conflicto en el archivo y requiere que el desarrollador lo resuelva manualmente antes de completar el merge."
    },
    {
      id: 31,
      question: "En el modelo de colaboración de Git, ¿cuál es el propósito principal de un Pull Request (PR)?",
      options: {
        a: "Descargar los últimos cambios del repositorio remoto a la rama local",
        b: "Eliminar una rama remota después de terminar una funcionalidad",
        c: "Proponer la integración de cambios de una rama a otra, permitiendo revisión de código antes de la fusión",
        d: "Revertir el último commit realizado en la rama principal"
      },
      correct: "c",
      explanation: "Un Pull Request es un mecanismo de colaboración que permite a un desarrollador notificar a su equipo que ha completado una funcionalidad y solicita que sus cambios sean revisados y fusionados. Facilita la revisión de código, discusión y aprobación antes del merge."
    },
    {
      id: 32,
      question: "¿Cuál de los siguientes es un diagrama UML que describe las interacciones entre actores y el sistema, mostrando las funcionalidades que ofrece desde la perspectiva del usuario?",
      options: {
        a: "Diagrama de clases",
        b: "Diagrama de secuencia",
        c: "Diagrama de actividades",
        d: "Diagrama de casos de uso"
      },
      correct: "d",
      explanation: "El diagrama de casos de uso muestra las funcionalidades del sistema (casos de uso) y los actores que interactúan con él. Es una herramienta de alto nivel para capturar requisitos funcionales desde la perspectiva del usuario, sin detallar la implementación interna."
    },
    {
      id: 33,
      question: "En UML, ¿qué diagrama representa la estructura estática del sistema mostrando clases, sus atributos, métodos y las relaciones entre ellas?",
      options: {
        a: "Diagrama de secuencia",
        b: "Diagrama de actividades",
        c: "Diagrama de clases",
        d: "Diagrama de estados"
      },
      correct: "c",
      explanation: "El diagrama de clases es el diagrama estructural más utilizado en UML. Muestra las clases del sistema, sus atributos y operaciones, así como las relaciones entre clases: asociación, agregación, composición, dependencia, herencia (generalización) e implementación."
    },
    {
      id: 34,
      question: "¿Qué diagrama UML modela el flujo de mensajes entre objetos a lo largo del tiempo, mostrando el orden temporal de las interacciones?",
      options: {
        a: "Diagrama de casos de uso",
        b: "Diagrama de clases",
        c: "Diagrama de componentes",
        d: "Diagrama de secuencia"
      },
      correct: "d",
      explanation: "El diagrama de secuencia muestra cómo los objetos interactúan entre sí en un escenario concreto, enfatizando el orden temporal de los mensajes. Las líneas de vida representan objetos y las flechas horizontales los mensajes intercambiados a lo largo de un eje de tiempo vertical."
    },
    {
      id: 35,
      question: "¿Cuál es la principal característica de una arquitectura de microservicios en comparación con una arquitectura monolítica?",
      options: {
        a: "En microservicios toda la aplicación se despliega como una sola unidad",
        b: "Los microservicios no pueden comunicarse entre sí",
        c: "La aplicación se divide en servicios pequeños e independientes, cada uno con su propia lógica y base de datos, que se comunican mediante APIs",
        d: "Los microservicios solo pueden ser implementados con el lenguaje Java"
      },
      correct: "c",
      explanation: "La arquitectura de microservicios descompone una aplicación en servicios pequeños y autónomos, cada uno responsable de una funcionalidad específica. Esto permite escalado independiente, despliegue continuo y uso de diferentes tecnologías, aunque aumenta la complejidad operacional."
    },
    {
      id: 36,
      question: "¿Cuál es la principal desventaja de una arquitectura monolítica para aplicaciones que crecen en tamaño y complejidad?",
      options: {
        a: "No permite usar bases de datos relacionales",
        b: "Requiere siempre el uso de contenedores Docker",
        c: "El código base se vuelve difícil de mantener, escalar selectivamente y desplegar, ya que cualquier cambio requiere redesplegar toda la aplicación",
        d: "No puede manejar múltiples usuarios simultáneos"
      },
      correct: "c",
      explanation: "En una arquitectura monolítica, todos los módulos están fuertemente acoplados en un solo despliegue. A medida que la aplicación crece, el código se vuelve difícil de entender y modificar, el escalado debe ser total (no por módulo) y un fallo puede comprometer toda la aplicación."
    },
    {
      id: 37,
      question: "En programación, ¿cuál es la diferencia entre una variable local y una variable global?",
      options: {
        a: "Las variables globales solo pueden contener valores numéricos",
        b: "Una variable local es accesible en todo el programa, mientras que una global solo lo es dentro de la función donde se declara",
        c: "Una variable local solo es accesible dentro del bloque o función donde se declara, mientras que una global es accesible desde cualquier parte del programa",
        d: "Las variables locales se almacenan en el montículo (heap) y las globales en la pila (stack)"
      },
      correct: "c",
      explanation: "El ámbito (scope) de una variable local está limitado al bloque o función donde se declara. Las variables globales son visibles en todo el programa. El uso excesivo de variables globales dificulta el mantenimiento y puede causar efectos secundarios no deseados."
    },
    {
      id: 38,
      question: "¿Qué estructura de control permite ejecutar un bloque de código repetidamente mientras se cumpla una condición?",
      options: {
        a: "if-else",
        b: "switch-case",
        c: "try-catch",
        d: "while / for"
      },
      correct: "d",
      explanation: "Los bucles while y for son estructuras de control de iteración: ejecutan repetidamente un bloque de código mientras la condición de control sea verdadera. El bucle for es conveniente cuando se conoce el número de iteraciones; while cuando la condición es más compleja o dinámica."
    },
    {
      id: 39,
      question: "¿Cuál es el propósito del bloque try-catch en el manejo de errores?",
      options: {
        a: "Declarar variables de tipo entero sin riesgo de desbordamiento",
        b: "Repetir un bloque de código hasta que no ocurra ningún error",
        c: "Interceptar y manejar excepciones que ocurran durante la ejecución del bloque try, evitando que el programa termine abruptamente",
        d: "Importar módulos externos de forma segura"
      },
      correct: "c",
      explanation: "El bloque try contiene el código que puede lanzar una excepción. Si ocurre una excepción, el flujo salta al bloque catch donde se puede manejar el error de forma controlada. El bloque finally (opcional) se ejecuta siempre, independientemente de si ocurrió una excepción."
    },
    {
      id: 40,
      question: "¿Qué es una excepción en programación orientada a objetos?",
      options: {
        a: "Un método que no retorna ningún valor",
        b: "Un evento anormal que ocurre durante la ejecución del programa y que interrumpe el flujo normal de instrucciones",
        c: "Una clase abstracta que no puede ser instanciada directamente",
        d: "Un tipo de variable que almacena múltiples valores"
      },
      correct: "b",
      explanation: "Una excepción es un objeto que representa una condición de error o situación inesperada durante la ejecución. En Java, por ejemplo, todas las excepciones son subclases de Throwable. El manejo de excepciones permite separar el código de manejo de errores del flujo principal del programa."
    },
    {
      id: 41,
      question: "El patrón de diseño Factory Method se utiliza para:",
      options: {
        a: "Garantizar que una clase solo tenga una instancia",
        b: "Definir una interfaz para crear un objeto, pero dejar que las subclases decidan qué clase instanciar",
        c: "Convertir la interfaz de una clase en otra interfaz que el cliente espera",
        d: "Componer objetos en estructuras de árbol para representar jerarquías parte-todo"
      },
      correct: "b",
      explanation: "Factory Method define un método para crear objetos, pero permite a las subclases alterar el tipo de objeto que se crea. Promueve el principio OCP y elimina la necesidad de conocer la clase concreta al instanciar un objeto, favoreciendo la programación hacia interfaces."
    },
    {
      id: 42,
      question: "En el contexto de SOLID, el Principio de Inversión de Dependencias (DIP) establece que:",
      options: {
        a: "Las clases deben depender de implementaciones concretas para mayor eficiencia",
        b: "Los módulos de alto nivel no deben depender de módulos de bajo nivel; ambos deben depender de abstracciones",
        c: "Ninguna clase debe heredar de más de una clase base",
        d: "Las interfaces deben ser lo más grandes y completas posible"
      },
      correct: "b",
      explanation: "El DIP establece que los módulos de alto nivel (lógica de negocio) y los de bajo nivel (implementaciones concretas) deben depender de abstracciones (interfaces o clases abstractas), no uno del otro. Las abstracciones no deben depender de detalles; los detalles deben depender de abstracciones."
    },
    {
      id: 43,
      question: "¿Qué recorrido de árbol binario visita primero el nodo raíz, luego el subárbol izquierdo y finalmente el subárbol derecho?",
      options: {
        a: "Inorden (in-order)",
        b: "Postorden (post-order)",
        c: "Preorden (pre-order)",
        d: "Por niveles (level-order)"
      },
      correct: "c",
      explanation: "El recorrido preorden visita el nodo actual antes que sus hijos (Raíz - Izquierda - Derecha). El inorden visita Izquierda - Raíz - Derecha (produce valores ordenados en un BST). El postorden visita Izquierda - Derecha - Raíz. El recorrido por niveles usa una cola y visita nodo por nodo de arriba a abajo."
    },
    {
      id: 44,
      question: "¿Cuál es la complejidad espacial del algoritmo Merge Sort?",
      options: {
        a: "O(1)",
        b: "O(log n)",
        c: "O(n)",
        d: "O(n²)"
      },
      correct: "c",
      explanation: "Merge Sort requiere O(n) de espacio adicional para los arreglos auxiliares utilizados durante la fase de fusión. A diferencia de Quick Sort que puede operar con O(log n) de espacio en la pila de llamadas, Merge Sort siempre necesita un arreglo auxiliar del mismo tamaño que el original."
    },
    {
      id: 45,
      question: "En el algoritmo de ordenamiento por inserción (Insertion Sort), ¿cuál es su complejidad temporal en el mejor caso y en qué situación ocurre?",
      options: {
        a: "O(n²), cuando el arreglo está completamente desordenado",
        b: "O(n log n), cuando el arreglo está parcialmente ordenado",
        c: "O(log n), cuando el arreglo tiene un número par de elementos",
        d: "O(n), cuando el arreglo ya está completamente ordenado"
      },
      correct: "d",
      explanation: "Insertion Sort tiene complejidad O(n) en el mejor caso cuando el arreglo ya está ordenado, porque cada elemento solo necesita una comparación para determinar que está en su posición correcta. En el peor caso (arreglo invertido) es O(n²). Es eficiente para arreglos pequeños o casi ordenados."
    },
    {
      id: 46,
      question: "¿Qué principio SOLID establece que los clientes no deben verse obligados a depender de interfaces que no utilizan?",
      options: {
        a: "Principio de Responsabilidad Única (SRP)",
        b: "Principio de Segregación de Interfaces (ISP)",
        c: "Principio de Inversión de Dependencias (DIP)",
        d: "Principio Abierto/Cerrado (OCP)"
      },
      correct: "b",
      explanation: "El ISP (Interface Segregation Principle) establece que es mejor tener muchas interfaces específicas que una sola interfaz general. Esto evita que las clases implementen métodos que no necesitan, reduciendo el acoplamiento y haciendo el código más mantenible."
    },
    {
      id: 47,
      question: "En el patrón MVP (Model-View-Presenter), ¿cuál es la diferencia principal respecto a MVC en el rol del Presenter?",
      options: {
        a: "El Presenter y el Controlador son exactamente iguales en funcionalidad",
        b: "En MVP el Presenter maneja toda la lógica de presentación y la Vista es pasiva, sin lógica; en MVC la Vista puede interactuar directamente con el Modelo",
        c: "El Presenter en MVP gestiona las conexiones a la base de datos directamente",
        d: "En MVP no existe comunicación bidireccional entre el Presenter y la Vista"
      },
      correct: "b",
      explanation: "En MVP, la Vista es completamente pasiva (no contiene lógica) y se comunica con el Presenter mediante una interfaz. El Presenter maneja toda la lógica de presentación y actualiza la Vista. En MVC, la Vista puede observar el Modelo directamente. MVP facilita las pruebas unitarias de la Vista."
    },
    {
      id: 48,
      question: "¿Cuál de las siguientes afirmaciones describe correctamente la arquitectura orientada a servicios (SOA)?",
      options: {
        a: "SOA es idéntica a la arquitectura de microservicios, solo cambia el nombre",
        b: "SOA organiza el software como un conjunto de servicios interoperables que se comunican a través de un bus de servicios empresarial (ESB) y comparten contratos bien definidos",
        c: "SOA requiere que todos los servicios compartan la misma base de datos y el mismo lenguaje de programación",
        d: "SOA solo se aplica a aplicaciones web y no a sistemas empresariales"
      },
      correct: "b",
      explanation: "SOA organiza la aplicación como servicios de negocio reutilizables, generalmente comunicados mediante un ESB (Enterprise Service Bus) usando protocolos como SOAP/WSDL. A diferencia de los microservicios, los servicios SOA tienden a ser más grandes y frecuentemente comparten recursos. Prioriza la interoperabilidad empresarial."
    },
    {
      id: 49,
      question: "¿Cuál es la complejidad temporal del algoritmo Selection Sort en todos sus casos (mejor, promedio y peor)?",
      options: {
        a: "O(n) en el mejor caso y O(n²) en el peor caso",
        b: "O(n log n) en todos los casos",
        c: "O(n²) en todos los casos",
        d: "O(log n) en el mejor caso"
      },
      correct: "c",
      explanation: "Selection Sort siempre tiene complejidad O(n²) independientemente del estado inicial del arreglo, porque siempre realiza n*(n-1)/2 comparaciones para encontrar el mínimo en cada pasada, sin importar si el arreglo ya está ordenado. Su ventaja es que realiza como máximo n-1 intercambios."
    },
    {
      id: 50,
      question: "En el manejo de excepciones, ¿qué sucede con el código dentro de un bloque finally?",
      options: {
        a: "Solo se ejecuta si no ocurrió ninguna excepción en el bloque try",
        b: "Solo se ejecuta si ocurrió una excepción que no fue capturada por ningún bloque catch",
        c: "Se ejecuta siempre, independientemente de si ocurrió o no una excepción, garantizando la liberación de recursos",
        d: "Se ejecuta únicamente cuando se lanza una excepción de tipo RuntimeException"
      },
      correct: "c",
      explanation: "El bloque finally se ejecuta siempre al final del bloque try-catch, ya sea que se haya lanzado una excepción o no, y ya sea que haya sido capturada o no. Se utiliza para liberar recursos (cerrar archivos, conexiones de base de datos, etc.) garantizando que no queden recursos abiertos."
    }
  ]
};

module.exports = modulo;
