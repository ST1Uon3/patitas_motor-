# Patitas – Motor de historial clínico (v0.1)

Programa en JavaScript (Node.js) para la clínica veterinaria Patitas. Guarda el historial de atenciones de cada mascota y genera un reporte por consola con las atenciones en orden cronológico, el número de atenciones, el costo total y la última vacunación de cada una.

El historial de cada mascota se guarda en una **lista enlazada** programada desde cero, no en un arreglo.

## Requisitos

- **Node.js 18 o superior** (https://nodejs.org). Para comprobar la versión: `node --version`
- **Git**, solo para clonar el repositorio.
- No hay dependencias externas: no hace falta `npm install`.

## Instalación

    git clone https://github.com/ST1Uon3/patitas_motor-.git
    cd patitas_motor-

## Cómo ejecutarlo

Reporte con las atenciones digitalizadas de Lola, Toby y Mía:

    node src/reporte.js

Si en Windows las tildes se ven raras, ejecuta antes `chcp 65001`.

### Pruebas

    node pruebas/nodos.js              (tres nodos enlazados a mano)
    node pruebas/enlacePerdido.js      (qué pasa si se pierde un enlace)
    node pruebas/lista.js              (inserción al inicio y al final)
    node pruebas/modificaciones.js     (búsqueda, inserción después de un nodo y eliminación)
    node pruebas/registro.js           (registro clínico y última vacunación)
    node pruebas/compararEstructuras.js (lista enlazada contra arreglo, con mediciones)
    node pruebas/cola.js           (cola FIFO de turnos de recepción)
    node pruebas/compararCola.js   (cola de nodos contra arreglo con push y shift)
    node pruebas/pila.js           (pila LIFO)
    node pruebas/editor.js         (deshacer y rehacer sobre el registro clínico)
    node src/simulacion.js         (simula la mañana del sábado con dos colas)
    node pruebas/recepcion.js      (prueba la prioridad de urgencias y la simulación)

Las pruebas con verificaciones automáticas terminan en `TODO OK` si todo está bien; los scripts de demostración y medición muestran sus resultados.

## Estructuras que contiene

| Estructura | Archivo | Qué hace |
|---|---|---|
| `nodo` | `src/nodo.js` | Una atención (dato) y una flecha al siguiente nodo |
| `ListaEnlazada` | `src/listaEnlazada.js` | Lista con cabeza y cola. Inserción al inicio y al final en O(1), recorrido con callback, búsqueda, inserción después de un nodo y eliminación |
| `RegistroClinico` | `src/RegistroClinico.js` | Un `Map` de mascota a su `ListaEnlazada` (composición) |
| `Cola` | `src/cola.js` | Cola FIFO con frente y final; encolar y desencolar en O(1) |
| `Recepcion` | `src/recepcion.js` | Dos colas (urgencias y generales): las urgencias se atienden primero |
| `Pila` | `src/pila.js` | Pila LIFO con tope; apilar y desapilar en O(1) |
| `Editor` | `src/editor.js` | Agregar y eliminar atenciones con deshacer y rehacer (dos pilas) |

## Estructura del proyecto

    patitas-motor/
    ├── src/
    │   ├── cola.js               cola FIFO de turnos
    │   ├── nodo.js               nodo de la lista
    │   ├── listaEnlazada.js      lista enlazada con cabeza y cola
    │   ├── RegistroClinico.js    un historial por mascota
    │   ├── datos.js              atenciones digitalizadas
    │   ├── recepcion.js          recepción con prioridad de urgencias
    │   ├── simulacion.js         simulación de la mañana del sábado
    │   ├── pila.js               pila LIFO
    │   ├── editor.js             deshacer y rehacer sobre el registro clínico
    │   └── reporte.js            reporte por consola (punto de entrada)
    ├── pruebas/                  pruebas de cada estructura
    ├── bitacora.md               diagramas, complejidad y comparaciones
    └── README.md                 este documento

## Decisiones importantes

- La clave de cada historial es el nombre con la especie ("Lola (gata)"), porque dos mascotas podrían llamarse igual.
- Las atenciones se agregan al final, así que cada historial queda en el orden en que se registran.
- La vacunación se encuentra con `buscar`, sin índices. Con los datos actuales hay como máximo una por mascota; si no hay ninguna, el reporte dice "sin registro".
- Una atención con costo $0 (por ejemplo, un control incluido en una cirugía) cuenta como atención.

## Versiones

- **v0.1**: registro clínico con varias mascotas, reporte por consola y comparación entre lista enlazada y arreglo.