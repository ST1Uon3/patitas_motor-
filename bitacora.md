# Bitácora – Patitas Motor

---

# SEMANA 2 — DÍA 1 — MINIRETO 1
El nodo: atenciones clínicas enlazadas manualmente.

## Diagrama de nodos y flechas — Punto 6, minireto 1 del día 1

Historial de Lola (gata, 4 años), en orden cronológico:

    cabeza
      |
      v
    +-----------------+     +-----------------+     +-----------------+
    | dato:           |     | dato:           |     | dato:           |
    |  02/02          |     |  15/03          |     |  20/05          |
    |  Vacunación     |     |  Control de peso|     |  Limpieza dental|
    |  Dra. Ríos      |     |  Dr. Gómez      |     |  Dra. Ríos      |
    |  $85.000        |     |  $40.000        |     |  $150.000       |
    | siguiente: -----+---> | siguiente: -----+---> | siguiente: null |
    +-----------------+     +-----------------+     +-----------------+

- Cada nodo guarda una atención (dato) y una flecha al nodo siguiente (siguiente).
- cabeza es una referencia al primer nodo: es la única puerta de entrada a la lista.
- El último nodo tiene siguiente = null, y eso le indica al recorrido que ahí termina.

## Enlace perdido a propósito — Punto 6, minireto 1 del día 1

**Qué hice:** asigné null al siguiente del primer nodo (nodo1.siguiente = null).

Después de romper el enlace:

    cabeza
      |
      v
    +-----------------+
    | Vacunación      |
    | siguiente: null |
    +-----------------+

    +-----------------+     +-----------------+
    | Control de peso | --> | Limpieza dental | --> null
    +-----------------+     +-----------------+
    (ya no hay ninguna flecha que llegue hasta este grupo)

**Qué ocurre con el recorrido:**
- Antes de romper el enlace, el recorrido imprimió 3 atenciones con un total de $275.000.
- Después, solo imprimió 1 atención (la vacunación) con un total de $85.000.
- No hubo ningún error ni aviso: el programa funcionó "bien", pero con información incompleta.

**Por qué ocurre:**
- El recorrido solo puede avanzar siguiendo la flecha siguiente. Al llegar al primer nodo, su siguiente es null, y la condición while (actual !== null) se cumple en la primera vuelta pero deja de cumplirse en la segunda: el ciclo termina.
- Un nodo solo conoce a su siguiente. No existe un índice ni una lista central de todas las atenciones, así que no hay otra forma de llegar al control de peso y a la limpieza dental.
- Los nodos 2 y 3 siguen existiendo en mi script solo porque están guardados en las variables nodo2 y nodo3. En un sistema real, donde solo se guarda la cabeza, nada los señalaría y JavaScript los borraría de la memoria: los datos se perderían para siempre.

**Conclusión:** es la misma situación de la directora médica ("si alguien saca una hoja, ya no sabemos qué pasó después"). Una lista enlazada es muy frágil a un enlace perdido, y por eso las operaciones que modifican enlaces (insertar y eliminar) tienen que hacerse con mucho cuidado.