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

---

# SEMANA 2 — DÍA 1 — MINIRETO 2
Lista enlazada con cabeza y cola: inserción en O(1).

## Dibujos previos: qué referencias cambian — Punto 1, minireto 2 del día 1

Notación: [A|→] es un nodo con dato A y su flecha siguiente. [A|null] es un nodo sin siguiente.

### Caso 1: agregarAlFinal en una lista vacía

    Antes:    cabeza: null    cola: null    tamanio: 0

    Después:  cabeza ──► [A|null] ◄── cola      tamanio: 1

- Cambian: cabeza (null a A), cola (null a A) y tamanio.
- El nodo A es a la vez cabeza y cola.

### Caso 2: agregarAlFinal en una lista con un nodo

    Antes:    cabeza ──► [A|null] ◄── cola                      tamanio: 1

    Después:  cabeza ──► [A|→] ──► [B|null] ◄── cola            tamanio: 2

- Cambian: A.siguiente (null a B), cola (A a B) y tamanio.
- No cambia: cabeza.

### Caso 3: agregarAlFinal en una lista con varios nodos

    Antes:    cabeza ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola                  tamanio: 3

    Después:  cabeza ──► [A|→] ──► [B|→] ──► [C|→] ──► [D|null] ◄── cola        tamanio: 4

- Cambian: C.siguiente (null a D), cola (C a D) y tamanio.
- No cambian: cabeza ni los nodos A y B.
- No hace falta recorrer la lista: la cola ya señala el último nodo.

### Caso 4: agregarAlInicio en una lista vacía

    Antes:    cabeza: null    cola: null    tamanio: 0

    Después:  cabeza ──► [A|null] ◄── cola      tamanio: 1

- Cambian: cabeza, cola y tamanio. Es idéntico al caso 1.

### Caso 5: agregarAlInicio en una lista con un nodo

    Antes:    cabeza ──► [A|null] ◄── cola                      tamanio: 1

    Después:  cabeza ──► [N|→] ──► [A|null] ◄── cola            tamanio: 2

- Cambian: N.siguiente (apunta a la antigua cabeza A), cabeza (A a N) y tamanio.
- No cambia: cola (sigue siendo A).

### Caso 6: agregarAlInicio en una lista con varios nodos

    Antes:    cabeza ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola                  tamanio: 3

    Después:  cabeza ──► [N|→] ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola        tamanio: 4

- Cambian: N.siguiente (apunta a A), cabeza (A a N) y tamanio.
- No cambian: cola ni los nodos A, B y C.

### Resumen

- Al final: se cambia la cola y el siguiente de la cola vieja. El nuevo nodo queda con siguiente = null.
- Al inicio: el nuevo nodo apunta a la cabeza vieja y pasa a ser la cabeza. La cola no cambia, salvo en la lista vacía.
- En la lista vacía, cabeza y cola cambian juntas.
- Regla que debe cumplirse siempre: cabeza es null si y solo si cola es null si y solo si tamanio es 0.
- Por qué existe cola: sin ella, agregar al final obligaría a recorrer todos los nodos desde la cabeza hasta encontrar el último (O(n)).

## Complejidad de cada método — Puntos 3, 4 y 5, minireto 2 del día 1

n = cantidad de nodos de la lista. El espacio es la memoria adicional que usa el método.

| Método | Tiempo | Espacio | Justificación |
|---|---|---|---|
| constructor | O(1) | O(1) | Tres asignaciones. |
| agregarAlFinal | O(1) | O(1) | Crea un solo nodo y hace unas pocas asignaciones usando la cola. No tiene ciclos, así que no depende de n. |
| agregarAlInicio | O(1) | O(1) | Crea un solo nodo y reasigna la cabeza. No tiene ciclos. |
| recorrer(callback) | O(n) | O(1) | Un while visita cada nodo una vez. Si el callback también cuesta O(1). Si el callback tuviera un costo mayor, el total sería mayor. |
| aArreglo | O(n) | O(n) | Recorre los n nodos y crea un arreglo con los n datos. |
| estaVacia | O(1) | O(1) | Compara la cabeza con null. |
| obtenerTamanio | O(1) | O(1) | Devuelve el contador tamanio. Es O(1) porque cada inserción lo actualiza; si hubiera que contar los nodos sería O(n). |

### Por qué la cola es la que hace constante al final
- Sin cola, agregarAlFinal tendría que recorrer los n nodos desde la cabeza para encontrar el último: O(n) por inserción, y O(n²) para armar una lista de n elementos.
- Con cola, el último nodo siempre está a una referencia de distancia: O(1).
- Lo que se paga: mantener la cola al día en cada operación (una asignación más y un caso especial para la lista vacía).

### Lo que esta estructura no hace en O(1)
- Agregar o buscar en el medio: requiere recorrer.
- Eliminar el último nodo: aunque la cola lo señala, para dejar la cola en el penúltimo nodo habría que recorrer desde la cabeza (todavía no se implementa).

### Evidencia medida (pruebas/medirInsercion.js)
- Con cola, el tiempo por inserción se mantiene casi igual con 10.000, 100.000 y 1.000.000 de elementos: 0.19 µs, 0.194 µs y 0.168 µs.
- Recorriendo la lista hasta el final, al duplicar n el tiempo total se multiplicó por ≈ [ ].

## Resultado de las pruebas — Punto 6, minireto 2 del día 1

- Ejecuté pruebas/lista.js con los seis casos del dibujo más un caso de operaciones mezcladas.
- Después de cada operación se comprobó el orden de los datos, que cabeza apunta al primero, que cola apunta al último nodo real y que tamanio coincide con la cantidad real de nodos.
- Con un solo nodo, cabeza y cola son el mismo nodo (casos 1 y 4).
- Resultado: 24 verificaciones, 0 con fallas (TODO OK).

| Caso | Operación | Verificaciones | Resultado |
|---|---|---|---|
| 1 | agregarAlFinal en lista vacía | 2 | OK |
| 2 | agregarAlFinal en lista con un nodo | 3 | OK |
| 3 | agregarAlFinal en lista con varios nodos | 5 | OK |
| 4 | agregarAlInicio en lista vacía | 2 | OK |
| 5 | agregarAlInicio en lista con un nodo | 3 | OK |
| 6 | agregarAlInicio en lista con varios nodos | 5 | OK |
| Extra | Operaciones mezcladas | 4 | OK |

- La demostración con el historial de Lola imprimió las tres atenciones en orden cronológico (02/02, 15/03 y 20/05) aunque la vacunación se agregó al inicio, y el costo total fue de $275.000 en 3 atenciones.

---

# SEMANA 2 — DÍA 1 — MINIRETO 3
Búsqueda, inserción después de un nodo y eliminación.

## Dibujos previos de eliminación — Punto 3, minireto 3 del día 1

Para saltarse un nodo hace falta conocer el nodo anterior, porque cada nodo solo conoce a su siguiente. Por eso el recorrido lleva dos referencias: anterior y actual.

### Caso 1: eliminar la cabeza

    Antes:    cabeza ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola          tamanio: 3

    Después:  cabeza ──► [B|→] ──► [C|null] ◄── cola                    tamanio: 2
              [A|null]  (suelto: ya nadie apunta a él)

- Cambian: cabeza (A a B) y tamanio.
- No cambian: cola ni los demás enlaces.
- No hay nodo anterior: anterior vale null.

### Caso 2: eliminar un nodo intermedio (B)

    Antes:    cabeza ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola          tamanio: 3

    Después:  cabeza ──► [A|→] ──────────► [C|null] ◄── cola            tamanio: 2
              [B|null]  (suelto)

- Cambia: A.siguiente (de B a C) y tamanio. A "se salta" a B.
- No cambian: cabeza ni cola.

### Caso 3: eliminar la cola (C)

    Antes:    cabeza ──► [A|→] ──► [B|→] ──► [C|null] ◄── cola          tamanio: 3

    Después:  cabeza ──► [A|→] ──► [B|null] ◄── cola                    tamanio: 2
              [C|null]  (suelto)

- Cambian: B.siguiente (de C a null), cola (de C a B) y tamanio.
- No cambia: cabeza.
- Para llegar a B (el penúltimo) hay que recorrer la lista desde la cabeza.

### Casos extremos
- Eliminar el único nodo: cabeza y cola pasan a null y tamanio a 0 (se cumplen el caso 1 y el caso 3 a la vez).
- Eliminar en una lista vacía: no hay nada que borrar; se devuelve null y no cambia nada.
- Eliminar algo que no existe: se recorre toda la lista, se devuelve null y no cambia nada.