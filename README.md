# Patitas – Motor de historial clínico y atención (v0.2)

Programa en JavaScript (Node.js) para la clínica veterinaria Patitas. Guarda el historial de atenciones de cada mascota, ordena la fila de la recepción dando prioridad a las urgencias, permite deshacer y rehacer los registros de la recepcionista y simula una mañana completa de atención.

Todo está construido desde cero con **nodos**: listas enlazadas, colas y pilas, sin usar arreglos para guardar los datos.

## Requisitos

- **Node.js 18 o superior** (https://nodejs.org). Para comprobar la versión: `node --version`
- **Git**, solo para clonar el repositorio.
- No hay dependencias externas: no hace falta `npm install`.

## Instalación

    git clone https://github.com/ST1Uon3/patitas-motor.git
    cd patitas-motor

## Cómo ejecutarlo

### Simulación de la mañana del sábado (novedad de la v0.2)

    node src/simulacion.js

Simula la mañana completa: llegan las mascotas, se atienden con la política de urgencias (un solo consultorio, 20 minutos por atención), cada atención terminada queda en el historial de su mascota y la recepcionista corrige un error con deshacer. Al final muestra:

- El registro de eventos de la mañana, con el error, su detección y su corrección.
- El reporte de atención: orden, hora de llegada, hora de atención y minutos de espera de cada mascota, y la espera promedio de urgencias y de consultas generales.
- El historial actualizado de las mascotas atendidas.

Si alguien intenta llamar al siguiente con la sala vacía, el sistema muestra un aviso y no falla.

### Reporte de historiales

    node src/reporte.js

Historial de Lola, Toby y Mía, con el número de atenciones, el costo total y la última vacunación de cada una.

### Pruebas

    node pruebas/nodos.js            (tres nodos enlazados a mano)
    node pruebas/enlacePerdido.js    (qué pasa si se pierde un enlace)
    node pruebas/lista.js            (lista enlazada: inserción al inicio y al final)
    node pruebas/modificaciones.js   (búsqueda, inserción después de un nodo y eliminación)
    node pruebas/registro.js         (registro clínico y última vacunación)
    node pruebas/cola.js             (cola FIFO de turnos)
    node pruebas/recepcion.js        (prioridad de urgencias y simulación contra el cálculo manual)
    node pruebas/pila.js             (pila LIFO)
    node pruebas/editor.js           (deshacer y rehacer)
    node pruebas/simulacion.js       (simulación completa: historiales, error corregido y sala vacía)

Cada prueba termina en `TODO OK` si todo está bien. Las comparaciones con mediciones son `pruebas/compararEstructuras.js` y `pruebas/compararCola.js`.

Si en Windows las tildes se ven raras, ejecuta antes `chcp 65001`.

## Estructuras que contiene

| Estructura | Archivo | Principio | Qué hace |
|---|---|---|---|
| `Nodo` | `src/nodo.js` | Bloque básico | Un dato y una flecha al siguiente nodo |
| `ListaEnlazada` | `src/listaEnlazada.js` | Secuencial | Historial de una mascota; inserción al inicio y al final en O(1), búsqueda, inserción después de un nodo y eliminación |
| `Cola` | `src/cola.js` | FIFO | Fila de turnos; encolar y desencolar en O(1) |
| `Pila` | `src/pila.js` | LIFO | Acciones para deshacer y rehacer; apilar y desapilar en O(1) |
| `RegistroClinico` | `src/registroClinico.js` | Índice por clave | Un `Map` de mascota a su `ListaEnlazada` |
| `Recepcion` | `src/recepcion.js` | FIFO con prioridad | Dos colas (urgencias y generales): las urgencias van primero |
| `Editor` | `src/editor.js` | LIFO | Agregar y eliminar atenciones con deshacer y rehacer (dos pilas) |

## Estructura del proyecto

    patitas-motor/
    ├── src/
    │   ├── nodo.js               nodo de las estructuras
    │   ├── listaEnlazada.js      lista enlazada con cabeza y cola
    │   ├── cola.js               cola FIFO
    │   ├── pila.js               pila LIFO
    │   ├── registroClinico.js    un historial por mascota
    │   ├── recepcion.js          dos colas con prioridad de urgencias
    │   ├── editor.js             deshacer y rehacer sobre el registro
    │   ├── datos.js              atenciones digitalizadas de Lola, Toby y Mía
    │   ├── llegadasSabado.js     llegadas de la mañana del sábado
    │   ├── horas.js              conversión entre horas y minutos
    │   ├── reporte.js            reporte de historiales
    │   └── simulacion.js         simulación completa de la mañana (punto de entrada)
    ├── pruebas/                  una prueba por estructura y por funcionalidad
    ├── bitacora.md               diagramas, trazas, mediciones y tablas de complejidad
    └── README.md                 este documento

## Decisiones importantes

- La clave de cada historial es el nombre de la mascota; en el reporte de historiales incluye la especie ("Lola (gata)"), porque dos mascotas podrían llamarse igual.
- Las urgencias se atienden antes que las consultas generales, y dentro de cada tipo se respeta el orden de llegada. Una atención ya iniciada no se interrumpe.
- Quien llega justo en el minuto en que el consultorio queda libre cuenta como ya llegado.
- Toda acción nueva de la recepcionista borra lo que se podía rehacer, como en cualquier editor.
- Si un historial queda vacío, la mascota sale del registro; deshacer la vuelve a crear.

## Versiones

- **v0.1**: registro clínico con varias mascotas, reporte por consola y comparación entre lista enlazada y arreglo.
- **v0.2**: colas con prioridad, pila, deshacer y rehacer, y simulación completa de la mañana.

## Solución de problemas

- **`node` no se reconoce como comando:** instala Node.js y abre una terminal nueva.
- **`Cannot find module`:** ejecuta los comandos desde la carpeta `patitas-motor`, no desde `src`. En Linux y macOS importan las mayúsculas: los archivos están en camelCase (`listaEnlazada.js`).