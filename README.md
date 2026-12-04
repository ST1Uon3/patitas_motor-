# Patitas – Motor de historial clínico y atención veterinaria (v1.0)

## Descripción

Patitas es un motor de gestión para una clínica veterinaria, desarrollado en JavaScript con Node.js. Permite administrar historiales clínicos de mascotas, organizar la recepción mediante turnos con prioridad para urgencias, corregir operaciones mediante deshacer y rehacer, y consultar un catálogo jerárquico de servicios.

El proyecto integra estructuras de datos implementadas desde cero y algoritmos iterativos y recursivos. Su desarrollo se realizó progresivamente a través de doce MiniRetos de Algoritmia 2.

## Características principales

- Registro de múltiples mascotas y sus atenciones clínicas.
- Historial independiente para cada mascota.
- Inserción, búsqueda y eliminación de atenciones.
- Recepción con dos colas: urgencias y consultas generales.
- Atención prioritaria de urgencias, respetando el orden de llegada dentro de cada categoría.
- Editor de operaciones con deshacer y rehacer.
- Catálogo jerárquico de servicios veterinarios.
- Búsqueda recursiva de servicios y construcción de rutas.
- Cálculo recursivo de paquetes y aplicación de descuentos.
- Simulación de una jornada de atención.
- Pruebas integradas para las estructuras principales.

## Requisitos

- Node.js 18 o superior.
- Git, para clonar el repositorio.
- No se requieren dependencias externas ni ejecutar `npm install`.

Para comprobar la versión de Node.js:

    node --version

## Instalación

Clonar el repositorio:

    git clone https://github.com/ST1Uon3/patitas-motor.git

Ingresar al proyecto:

    cd patitas-motor

## Cómo ejecutar el proyecto

### Demostración integral

El punto de entrada recomendado para conocer el funcionamiento de Patitas v1.0 es:

    node demo.js

La demostración está organizada en cinco secciones:

1. Catálogo de servicios jerárquico: muestra los servicios, su organización, cantidad y profundidad.
2. Simulación de la mañana: representa las llegadas, la atención prioritaria de urgencias y la generación de historiales.
3. Corrección de errores: demuestra las operaciones de deshacer y rehacer.
4. Historiales clínicos: presenta las atenciones registradas y sus costos acumulados.
5. Búsquedas y paquetes: consulta servicios, muestra sus rutas jerárquicas y calcula precios con descuentos.

### Simulación de la jornada

    node src/dominio/simulacion.js

Ejecuta la simulación de recepción y atención de mascotas, incluyendo el manejo de urgencias, el registro de atenciones y la corrección de errores.

### Reporte de historiales

    node src/dominio/reporte.js

Muestra los historiales clínicos y sus datos acumulados.

## Pruebas

### Pruebas integradas

    node pruebas/todo.js

Ejecuta las verificaciones principales de las cuatro estructuras fundamentales:

- Nodo.
- Lista enlazada.
- Cola.
- Pila.

Cada verificación informa `OK` o `FALLA`. Al finalizar muestra el total de verificaciones realizadas, exitosas y fallidas. El proceso devuelve un código de salida distinto de cero si encuentra fallos.

### Pruebas individuales

Se pueden ejecutar también las pruebas específicas de cada módulo:

    node pruebas/nodos.js
    node pruebas/lista.js
    node pruebas/modificaciones.js
    node pruebas/registro.js
    node pruebas/cola.js
    node pruebas/recepcion.js
    node pruebas/pila.js
    node pruebas/editor.js
    node pruebas/catalogo.js
    node pruebas/recursividadLista.js
    node pruebas/simulacion.js

### Pruebas y mediciones complementarias

    node pruebas/enlacePerdido.js
    node pruebas/medirInsercion.js
    node pruebas/compararEstructuras.js
    node pruebas/compararCola.js

Estos archivos permiten explorar el comportamiento de los enlaces, medir operaciones y comparar estructuras. Son ejercicios complementarios y no forman parte del conjunto de 23 verificaciones integradas.

## Estructuras de datos y responsabilidades

| Estructura o módulo | Archivo | Responsabilidad |
|---|---|---|
| `Nodo` | `src/estructuras/nodo.js` | Unidad básica que almacena un dato y la referencia al siguiente nodo. |
| `ListaEnlazada` | `src/estructuras/listaEnlazada.js` | Almacena las atenciones de cada mascota y permite recorrerlas, buscarlas, insertarlas y eliminarlas. |
| `Cola` | `src/estructuras/cola.js` | Administra turnos mediante el principio FIFO: primero en entrar, primero en salir. |
| `Pila` | `src/estructuras/pila.js` | Administra acciones reversibles mediante el principio LIFO: último en entrar, primero en salir. |
| `RegistroClinico` | `src/dominio/registroClinico.js` | Relaciona cada mascota con su lista enlazada de atenciones. |
| `Recepcion` | `src/dominio/recepcion.js` | Gestiona dos colas independientes y prioriza las urgencias. |
| `Editor` | `src/dominio/editor.js` | Registra operaciones y permite deshacerlas o rehacerlas mediante dos pilas. |
| Catálogo | `src/dominio/catalogo.js` | Organiza servicios en una estructura jerárquica y permite búsquedas y cálculos recursivos. |
| Simulación | `src/dominio/simulacion.js` | Integra la recepción, la atención y el registro clínico durante una jornada. |

## Complejidad algorítmica

Sea `n` la cantidad de elementos de una estructura y `h` la profundidad de una categoría del catálogo.

| Estructura | Operación | Tiempo | Espacio auxiliar |
|---|---|---|---|
| Lista enlazada | Agregar al inicio | O(1) | O(1) |
| Lista enlazada | Agregar al final, con referencia a cola | O(1) | O(1) |
| Lista enlazada | Consultar tamaño almacenado | O(1) | O(1) |
| Lista enlazada | Buscar un dato | O(n) | O(1) |
| Lista enlazada | Buscar el último dato que cumple una condición | O(n) | O(1) |
| Lista enlazada | Recorrer o convertir a arreglo | O(n) | O(n) al crear el arreglo |
| Lista enlazada | Insertar después de un nodo localizado | O(n) para localizar; O(1) para enlazar | O(1) |
| Lista enlazada | Eliminar según condición | O(n) | O(1) |
| Lista enlazada | Contar recursivamente | O(n) | O(n) por la pila de llamadas |
| Lista enlazada | Sumar costos recursivamente | O(n) | O(n) por la pila de llamadas |
| Lista enlazada | Buscar recursivamente | O(n) | O(n) por la pila de llamadas |
| Lista enlazada | Imprimir en orden inverso mediante recursión | O(n) | O(n) por la pila de llamadas |
| Cola | Encolar | O(1) | O(1) |
| Cola | Desencolar | O(1) | O(1) |
| Cola | Consultar frente | O(1) | O(1) |
| Pila | Apilar | O(1) | O(1) |
| Pila | Desapilar | O(1) | O(1) |
| Pila | Consultar tope | O(1) | O(1) |
| Registro clínico | Consultar una mascota en el `Map` | O(1) promedio | O(1) auxiliar |
| Recepción | Registrar llegada | O(1) | O(1) |
| Recepción | Llamar al siguiente turno | O(1) | O(1) |
| Editor | Deshacer o rehacer | O(1) para gestionar las pilas, más O(k) en el peor caso para revertir o aplicar una acción, donde k es el número de atenciones de la mascota | O(1) auxiliar, sin contar los datos almacenados |
| Catálogo | Recorrer o contar servicios | O(n) | O(h) por la recursión |
| Catálogo | Buscar un servicio o construir su ruta | O(n) | O(h) |
| Catálogo | Calcular el precio de un paquete | O(n) | O(h) |
| Catálogo | Filtrar servicios por rango de precios | O(n) | O(n) para almacenar resultados |

Las complejidades representan el costo algorítmico de las operaciones bajo las condiciones indicadas. En las operaciones recursivas, la memoria auxiliar corresponde a la profundidad de la pila de llamadas.

## Estructura del proyecto

    patitas-motor/
    ├── demo.js
    ├── README.md
    ├── bitacora.md
    ├── src/
    │   ├── estructuras/
    │   │   ├── nodo.js
    │   │   ├── listaEnlazada.js
    │   │   ├── cola.js
    │   │   └── pila.js
    │   └── dominio/
    │       ├── catalogo.js
    │       ├── datos.js
    │       ├── editor.js
    │       ├── horas.js
    │       ├── llegadasSabado.js
    │       ├── recepcion.js
    │       ├── registroClinico.js
    │       ├── reporte.js
    │       └── simulacion.js
    └── pruebas/
        ├── ayudas.js
        ├── catalogo.js
        ├── cola.js
        ├── compararCola.js
        ├── compararEstructuras.js
        ├── editor.js
        ├── enlacePerdido.js
        ├── lista.js
        ├── medirInsercion.js
        ├── modificaciones.js
        ├── nodos.js
        ├── pila.js
        ├── recepcion.js
        ├── recursividadLista.js
        ├── registro.js
        ├── simulacion.js
        └── todo.js

## Decisiones de diseño

- Cada mascota se relaciona con su historial clínico mediante el registro y una lista enlazada.
- La lista enlazada conserva referencias a cabeza y cola para realizar inserciones en los extremos en O(1).
- La recepción utiliza dos colas para separar urgencias y consultas generales.
- Las urgencias tienen prioridad, pero una atención que ya comenzó no se interrumpe.
- Las pilas permiten revertir y repetir operaciones del editor.
- Una acción nueva elimina las acciones disponibles para rehacer, manteniendo el comportamiento esperado de un editor.
- El catálogo se organiza jerárquicamente y se procesa mediante recursividad.
- Las operaciones recursivas sobre listas se comparan con alternativas iterativas para evaluar sus costos y límites.
- Se mantienen versiones iterativas para las operaciones del historial que deben funcionar sin depender de una profundidad recursiva grande.

## Versiones

- **v0.1:** registro clínico de varias mascotas, listas enlazadas y reportes.
- **v0.2:** recepción con prioridad, colas, pilas, editor y simulación de atención.
- **v1.0:** integración de estructuras y módulos, catálogo jerárquico, algoritmos recursivos, demostración integral, pruebas y documentación final.

## Solución de problemas

- **`node` no se reconoce como comando:** instala Node.js y abre una terminal nueva.
- **`Cannot find module`:** ejecuta los comandos desde la raíz del proyecto y verifica las rutas dentro de `src/estructuras/` y `src/dominio/`.
- **Error de sintaxis en una prueba:** ejecuta `node --check ruta/del/archivo.js` para localizar problemas de sintaxis.
- **Pruebas fallidas:** revisa el mensaje de la verificación correspondiente antes de modificar la implementación.
- **Tildes incorrectas en Windows:** configura la terminal para utilizar UTF-8.

## Bitácora de desarrollo

El archivo `bitacora.md` conserva el proceso de los doce MiniRetos: planteamiento, diseño, trazas, implementación, pruebas, análisis de complejidad y decisiones tomadas durante el desarrollo.
