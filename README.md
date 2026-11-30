# Patitas – Motor de historial clínico

Proyecto de la clínica veterinaria Patitas. Representa el historial de atenciones de una mascota como una **lista enlazada**: cada atención es un nodo que apunta a la siguiente.

## Requisitos
- Node.js 18 o superior

## Cómo ejecutarlo

    node pruebas/nodos.js
    node pruebas/enlacePerdido.js
    node pruebas/modificaciones.js

## Estructura
- `src/Nodo.js`: clase Nodo (dato y siguiente)
- `pruebas/nodos.js`: tres atenciones de Lola enlazadas y recorridas con while
- `pruebas/enlacePerdido.js`: qué pasa cuando se pierde un enlace
- `bitacora.md`: diagramas y explicaciones
- `pruebas/ayudas.js`: funciones de verificación compartidas por las pruebas
- `pruebas/modificaciones.js`: pruebas de búsqueda, inserción después de un nodo y eliminación