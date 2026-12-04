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
- Con cola, el tiempo por inserción se mantuvo casi igual con 10.000, 100.000 y 1.000.000 de elementos: 0.067 µs, 0.072 µs y 0.058 µs.
- Recorriendo la lista hasta el final, al duplicar n el tiempo total creció 3.84× y 3.99×: 5.000 elementos tomaron 13.24 ms, 10.000 tomaron 50.8 ms y 20.000 tomaron 202.69 ms, consistente con O(n²).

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

# SEMANA 2 — DÍA 1 — MINIRETO 3 (opcional)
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

## Resultado de las pruebas — Puntos 4 y 5, minireto 3 del día 1

- Ejecuté pruebas/modificaciones.js con los seis casos borde pedidos y varios casos adicionales.
- Después de cada operación se comprobó el orden de los datos, que cabeza apunta al primero, que cola apunta al último nodo real, que cola.siguiente es null y que tamanio coincide con la cantidad real de nodos.

| Caso | Qué se probó | Resultado |
|---|---|---|
| 1 | Eliminar en una lista vacía: devuelve null y la lista sigue vacía | OK |
| 2 | Eliminar el único nodo: cabeza y cola quedan en null y la lista sigue funcionando | OK |
| 3 | Eliminar la cabeza: la nueva cabeza es el segundo nodo | OK |
| 4 | Eliminar la cola: la nueva cola es el penúltimo nodo y agregarAlFinal sigue funcionando | OK |
| 5 | Eliminar algo que no existe: devuelve null y la lista no cambia | OK |
| 6 | Insertar después de la cola: la cola se actualiza y agregarAlFinal sigue funcionando | OK |

- Casos adicionales: eliminar un nodo intermedio, vaciar la lista uno por uno, insertar en el medio, insertar sin coincidencia o en lista vacía (devuelve false), duplicados (se elimina solo el primero) y búsqueda.
- Demostración con el historial de Lola: la desparasitación quedó entre el 02/02 y el 15/03, el control de peso duplicado se eliminó una sola vez, el total bajó de $400.000 a $390.000 y la última vacunación es la del 10/08.
- Resultado: 40 verificaciones, 0 con fallas (TODO OK).

## Complejidad de cada operación — Punto 6, minireto 3 del día 1

n = cantidad de nodos. El espacio es la memoria adicional que usa la operación.

| Operación | Tiempo | Espacio | Justificación |
|---|---|---|---|
| buscar | O(n) en el peor caso (O(1) si está en la cabeza) | O(1) | Un while que se detiene en el primer nodo que cumple. Si no existe, recorre todos. |
| buscarUltimo | O(n) siempre | O(1) | Debe recorrer toda la lista porque el último que cumple puede estar en la cola. |
| insertarDespuesDe | O(n) en el peor caso | O(1) | Buscar el nodo cuesta O(n); enlazar el nuevo es O(1) (dos asignaciones). Es O(1) solo si el nodo está al principio. |
| eliminar | O(n) en el peor caso | O(1) | Buscar con los punteros anterior y actual cuesta O(n); saltarse el nodo es O(1). |
| eliminar la cabeza | O(1) | O(1) | No hay que buscar el anterior: cabeza = cabeza.siguiente. |
| eliminar la cola | O(n) | O(1) | Hay que recorrer toda la lista para encontrar el penúltimo nodo. |
| agregarAlFinal / agregarAlInicio | O(1) | O(1) | Ya implementadas: usan cola y cabeza. |

### Por qué eliminar la cola requiere recorrer la lista

- Cada nodo solo guarda una flecha hacia el siguiente. No existe ninguna flecha hacia atrás, y la cola no sabe quién es su anterior.
- Para eliminar la cola hay que hacer dos cosas: (1) que el penúltimo nodo apunte a null y (2) que cola pase a ser el penúltimo.
- El penúltimo solo se puede encontrar empezando desde la cabeza y avanzando hasta el nodo cuyo siguiente es la cola. Con n nodos son n − 1 pasos: O(n).
- Tener la referencia cola no ayuda. Sirve para llegar al último nodo rápido (agregarAlFinal es O(1)), pero no para retroceder al penúltimo.
- Por eso hay una asimetría: avanzar es instantáneo (agregar al final, eliminar la cabeza), pero retroceder cuesta.
- Cómo se evitaría: con una lista doblemente enlazada, donde cada nodo guarda también una flecha anterior. Eliminar la cola sería O(1), a cambio de una referencia más por nodo y más asignaciones en cada inserción y eliminación.

### Cómo se evita dejar el historial cortado
- insertarDespuesDe: primero se enlaza el nuevo nodo con el siguiente (nuevo.siguiente = actual.siguiente) y solo después se redirige el nodo encontrado. Al revés, se perdería el resto de la lista.
- eliminar: el nodo anterior se salta el eliminado (anterior.siguiente = actual.siguiente), y el eliminado queda con siguiente = null.
- Siempre se actualizan cabeza y cola cuando el nodo tocado es la cabeza o la cola, y la regla "cabeza es null si y solo si cola es null si y solo si tamanio es 0" se mantiene.

---

# SEMANA 2 — DÍA 1 — MINIRETO 4 (opcional)
Registro clínico con varias mascotas y comparación con un arreglo.

## Decisiones de diseño — Puntos 1 y 2, minireto 4 del día 1

- **Composición:** RegistroClinico tiene un Map donde cada mascota apunta a su propia ListaEnlazada. La lista maneja nodos y el registro maneja mascotas.
- **Clave del Map:** el nombre con la especie ("Lola (gata)"), porque dos mascotas distintas podrían llamarse igual.
- **Orden:** registrarAtencion agrega al final de la lista, así que cada historial queda en el orden en que se registraron las atenciones. Los datos de la tabla ya venían ordenados por fecha. Si llegaran desordenados, habría que usar insertarDespuesDe.
- **Complejidad de registrarAtencion:** O(1) en promedio (buscar en el Map y agregar al final con la cola).

## Última vacunación con buscar — Punto 4, minireto 4 del día 1

- El reporte utiliza `buscar` con una condición sobre el motivo, sin acceder por índices.
- En los datos proporcionados cada mascota tiene como máximo una vacunación: Lola (02/02), Toby (05/04) y Mía (sin registro). Por eso la coincidencia de `buscar` es la vacunación que se muestra.
- `buscar` devuelve la primera coincidencia; si se agregan varias vacunaciones en orden cronológico, devolverá la más antigua. `buscarUltimo` está disponible para obtener la coincidencia más reciente en ese caso.
- Las pruebas de `pruebas/registro.js` verifican ambos comportamientos, incluidos dos registros de vacunación para una misma mascota.
- Resultado de `pruebas/registro.js`: 18 verificaciones, 0 con fallas.

## Tabla comparativa: ListaEnlazada contra arreglo — Punto 5, minireto 4 del día 1

n = cantidad de atenciones del historial. La lista tiene cabeza y cola.

| Operación | ListaEnlazada | Arreglo | Por qué |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado (push) | Lista: la cola señala el último nodo. Arreglo: escribe en la siguiente posición libre; de vez en cuando debe crecer y copiarse. |
| Agregar al inicio | O(1) | O(n) (unshift) | Lista: el nuevo nodo apunta a la cabeza vieja y pasa a ser la cabeza. Arreglo: hay que desplazar los n elementos una posición. |
| Acceder a la atención número k | O(k), es decir O(n) en el peor caso | O(1) | Lista: no hay índices; hay que recorrer k nodos siguiendo las flechas. Arreglo: la posición se calcula directamente. |
| Buscar (por condición) | O(n) | O(n) | Ambas recorren hasta encontrar. En la práctica el arreglo suele ser más rápido porque sus elementos están contiguos en memoria. |
| Eliminar la primera | O(1) | O(n) (shift) | Lista: cabeza = cabeza.siguiente. Arreglo: hay que desplazar los n − 1 elementos restantes una posición hacia adelante. |

### Notas
- Eliminar la primera atención que cumple una condición es O(n) en ambas estructuras: primero hay que buscarla. En la lista, saltarse el nodo es O(1); en el arreglo, splice desplaza elementos, O(n).
- Eliminar la última atención: en la lista simplemente enlazada es O(n) (hay que recorrer hasta el penúltimo); en el arreglo es O(1) con pop.
- Memoria: cada nodo guarda una referencia extra (siguiente) y los nodos quedan dispersos; el arreglo es más compacto.
- En los motores de JavaScript, shift y unshift pueden estar optimizados en algunos tamaños, así que lo medido puede no verse tan marcado; la complejidad de la tabla es la del análisis teórico.

### Qué conviene para Patitas
- El historial clínico se agrega casi siempre al final y se recorre completo para mostrarlo: en ambas estructuras es eficiente.
- Digitalizar atenciones antiguas implica agregar al inicio: la lista enlazada lo hace en O(1) y el arreglo en O(n).
- Si el sistema necesitara consultar la atención número k con mucha frecuencia, el arreglo sería mejor.

---

# SEMANA 2 — DÍA 1 — MINIRETO 5
Cola (FIFO) basada en nodos para el orden de llegada en recepción.

## Dibujo previo: estado de la cola — Punto 1, minireto 5 del día 1

Notación: [Lola|→] es un nodo con su dato y su flecha siguiente. Se encola por el final y se desencola por el frente.

### Estado 0: cola vacía

    frente: null    final: null    tamanio: 0

### Estado 1: encolar a Lola

    frente ──► [Lola|null] ◄── final             tamanio: 1

- Cambian: frente (null a Lola), final (null a Lola) y tamanio.
- En una cola vacía, el primer nodo es a la vez frente y final.

### Estado 2: encolar a Toby

    frente ──► [Lola|→] ──► [Toby|null] ◄── final        tamanio: 2

- Cambian: Lola.siguiente (null a Toby), final (Lola a Toby) y tamanio.
- No cambia: frente.

### Estado 3: encolar a Mía

    frente ──► [Lola|→] ──► [Toby|→] ──► [Mía|null] ◄── final        tamanio: 3

- Cambian: Toby.siguiente (null a Mía), final (Toby a Mía) y tamanio.
- No cambia: frente.

### Estado 4: desencolar una vez (sale Lola)

    antes:    frente ──► [Lola|→] ──► [Toby|→] ──► [Mía|null] ◄── final
    después:  frente ──► [Toby|→] ──► [Mía|null] ◄── final         tamanio: 2
              [Lola|null]  (suelto: ya salió de la fila)

- Cambian: frente (Lola a Toby) y tamanio.
- No cambia: final.
- El nodo que sale se devuelve y se desconecta (su siguiente queda en null).

### Casos borde
- Desencolar la cola vacía: devuelve null y no cambia nada.
- Desencolar cuando queda un solo nodo: frente pasa a null y, como la cola quedó vacía, final también debe pasar a null.
- Regla que debe cumplirse siempre: frente es null si y solo si final es null si y solo si tamanio es 0.

## Comparación: Cola de nodos contra arreglo con push y shift — Puntos 5 y 6, minireto 5 del día 1

Medido con console.time en mi computador (Linux, Node.js), con turnos como objetos { mascota, tutor, horaLlegada, motivo }. En las dos implementaciones el tiempo incluye crear cada turno.

### Medición

| Turnos | Cola: encolar | Arreglo: push | Cola: desencolar | Arreglo: shift |
|---|---|---|---|---|
| 25.000 | 22,13 ms | 5,23 ms | 2,42 ms | 29,15 ms |
| 50.000 | 6,13 ms | 3,89 ms | 0,80 ms | 115,70 ms |
| 100.000 | 22,49 ms | 13,47 ms | 1,68 ms | 535,87 ms |

### Lo que muestran los números

**Desencolar (la operación que importa):**
- Con 100.000 turnos, desencolar con la Cola tardó 1,68 ms y con shift tardó 535,87 ms: shift fue ≈ 319 veces más lento.
- Procesar la fila completa (encolar y desencolar 100.000 turnos): 24,17 ms con la Cola y 549,34 ms con el arreglo, ≈ 23 veces más lento.
- Crecimiento de shift: al duplicar los turnos, el tiempo se multiplicó por 3,97 (de 25.000 a 50.000) y por 4,63 (de 50.000 a 100.000). Al pasar de 25.000 a 100.000 (4 veces más turnos), el tiempo se multiplicó por 18,4; en un crecimiento cuadrático se espera ×16. Es el comportamiento de O(n²) en total.
- Tiempo por cada shift: 1,17 µs, 2,31 µs y 5,36 µs. Se duplica al duplicar los turnos, es decir, cada shift cuesta O(n).
- Tiempo por cada desencolar de la Cola: 0,097 µs, 0,016 µs y 0,017 µs. Se mantiene constante (el primer valor incluye el calentamiento del motor): es O(1).

**Encolar:**
- La Cola es más lenta que push: 22,49 ms contra 13,47 ms con 100.000 turnos y 6,13 ms contra 3,89 ms con 50.000. La diferencia viene de que la Cola crea un objeto Nodo por cada turno, y push solo guarda el turno.
- Ambos son O(1) por operación. Los tiempos de encolar tienen ruido: el valor de 25.000 turnos en la Cola (22,13 ms) es mayor que el de 50.000 (6,13 ms) porque la primera ejecución incluye el calentamiento del motor de JavaScript, no por un crecimiento real. En 100.000 turnos influye además el recolector de basura al crear tantos objetos.

**Nota:** los motores de JavaScript pueden optimizar shift en algunos casos, pero en este rango de tamaños no se notó: su tiempo creció de forma cuadrática.

**Estimación (no medida):** con 1.000.000 de turnos, shift tardaría ≈ 535,87 ms × 100 ≈ 54 s, y procesar la fila con la Cola ≈ 24,17 ms × 10 ≈ 0,24 s.

### Complejidad de cada operación

n = cantidad de turnos en la fila.

| Operación | Cola de nodos | Arreglo (push y shift) | Justificación |
|---|---|---|---|
| Encolar (agregar al final) | O(1) | O(1) amortizado (push) | Cola: el final señala al último nodo y solo se reasignan dos referencias. Arreglo: escribe en la siguiente posición libre; de vez en cuando debe crecer y copiarse. |
| Desencolar (sacar el primero) | O(1) | O(n) (shift) | Cola: el frente avanza al siguiente nodo. Arreglo: hay que desplazar los n − 1 elementos restantes una posición. |
| Ver el frente | O(1) | O(1) | Cola: frente.dato. Arreglo: arreglo[0]. |
| Está vacía | O(1) | O(1) | Cola: frente es null. Arreglo: length es 0. |
| Tamaño | O(1) | O(1) | Cola: contador cantidad. Arreglo: length. |
| Procesar todos los turnos (encolar n y desencolar n) | O(n) | O(n²) | Cola: 2n operaciones de O(1). Arreglo: n desencolados de O(n) cada uno. |

### Por qué hay diferencia
- Un arreglo guarda sus elementos contiguos y los identifica por posición. Al sacar el primero, todos los demás deben moverse una posición para que el arreglo siga empezando en 0: eso cuesta O(n) cada vez.
- La cola de nodos no tiene posiciones: cada nodo apunta al siguiente. Sacar el primero es mover la referencia frente al siguiente nodo, sin tocar los demás.
- Con pocas personas esperando la diferencia no se nota. Con miles de turnos, el costo de shift se acumula: con 100.000 turnos fue de más de medio segundo contra menos de dos milisegundos.

### Qué se paga por usar nodos
- Una referencia extra por turno (siguiente) y un objeto Nodo por turno, lo que hace el encolado algo más lento en la práctica (≈ 1,7 veces con 100.000 turnos en mi medición).
- No se puede acceder directamente al turno número k (habría que recorrer la fila), pero una cola solo mira el frente.

### Conclusión
Para una fila de recepción, donde solo se agrega al final y se saca del frente, la Cola de nodos es la estructura adecuada: mantiene O(1) en las dos operaciones, mientras que el arreglo con shift se vuelve lento a medida que crece la fila.

---

---

# SEMANA 2 — DÍA 1 — MINIRETO 6 (opcional)
Dos colas con prioridad y simulación de la mañana del sábado.

## Decisiones de diseño — Puntos 1 y 2, minireto 6 del día 1

- **Dos colas:** Recepcion tiene una Cola de urgencias y otra de generales. Cada una respeta el orden de llegada y llamarSiguiente() siempre mira primero las urgencias.
- **Sin interrupciones:** una atención que ya empezó no se interrumpe aunque llegue una urgencia.
- **Misma hora:** quien llega justo en el minuto en que el consultorio queda libre cuenta como ya llegado y se registra antes de llamar al siguiente.
- **Consultorio ocioso:** si nadie espera, el consultorio queda libre hasta la próxima llegada.
- **Reloj:** los eventos se calculan en minutos desde las 00:00 (8:00 = 480). La simulación salta de evento en evento en vez de contar minuto a minuto.
- **Tipos válidos:** "Urgencia" y "General". Cualquier otro tipo lanza un error con un mensaje claro.
- **Complejidad:** registrarLlegada y llamarSiguiente son O(1). La simulación es O(n log n): ordenar las llegadas cuesta O(n log n) y el recorrido es O(n).

## Cálculo manual del orden de atención — Punto 2, minireto 6 del día 1

Cada atención dura 20 minutos y hay un solo consultorio. Una atención ya iniciada no se interrumpe.

Llegadas:

| Hora | Mascota | Tipo |
|---|---|---|
| 8:00 | Toby | General |
| 8:05 | Max | General |
| 8:10 | Luna | Urgencia |
| 8:20 | Simón | General |
| 8:25 | Kira | Urgencia |
| 8:40 | Nala | General |
| 9:00 | Rocky | Urgencia |

Cada vez que el consultorio queda libre, se registra a quien ya llegó (incluida la llegada justo en ese minuto) y se llama al siguiente:

| Consultorio libre | Han llegado | Urgencias esperando | Generales esperando | Se llama a | Atención |
|---|---|---|---|---|---|
| 8:00 | Toby | (ninguna) | Toby | Toby (no hay urgencias esperando) | 8:00 a 8:20 |
| 8:20 | Max (8:05), Luna (8:10), Simón (8:20) | Luna | Max, Simón | Luna (las urgencias van primero) | 8:20 a 8:40 |
| 8:40 | Kira (8:25), Nala (8:40) | Kira | Max, Simón, Nala | Kira | 8:40 a 9:00 |
| 9:00 | Rocky (9:00) | Rocky | Max, Simón, Nala | Rocky | 9:00 a 9:20 |
| 9:20 | (nadie nuevo) | (ninguna) | Max, Simón, Nala | Max | 9:20 a 9:40 |
| 9:40 | (nadie nuevo) | (ninguna) | Simón, Nala | Simón | 9:40 a 10:00 |
| 10:00 | (nadie nuevo) | (ninguna) | Nala | Nala | 10:00 a 10:20 |

**Orden de atención:** Toby, Luna, Kira, Rocky, Max, Simón, Nala.

Tiempos de espera (hora de atención menos hora de llegada):

| Mascota | Tipo | Llegada | Atención | Espera |
|---|---|---|---|---|
| Toby | General | 8:00 | 8:00 | 0 min |
| Luna | Urgencia | 8:10 | 8:20 | 10 min |
| Kira | Urgencia | 8:25 | 8:40 | 15 min |
| Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| Max | General | 8:05 | 9:20 | 75 min |
| Simón | General | 8:20 | 9:40 | 80 min |
| Nala | General | 8:40 | 10:00 | 80 min |

**Promedios:**
- Urgencias: (10 + 15 + 0) / 3 = 25 / 3 = 8,33 minutos.
- Generales: (0 + 75 + 80 + 80) / 4 = 235 / 4 = 58,75 minutos.
- El consultorio termina de atender a las 10:20.

### Observaciones
- Toby, que es general, se atiende primero: a las 8:00 todavía no había llegado ninguna urgencia. La política dice que las urgencias van antes que las generales que están esperando, no que una general no pueda atenderse si no hay nadie más.
- Luna es una urgencia, pero espera 10 minutos porque Toby ya estaba en el consultorio.
- Las consultas generales esperan más de una hora porque mientras llegan urgencias se les pasa por delante.
- Casos de llegada en el mismo minuto: Simón (8:20), Nala (8:40) y Rocky (9:00) llegan justo cuando el consultorio queda libre. Cuentan como ya llegados. Con Rocky es crítico: a las 9:00 debe pasar antes que Max, que lleva esperando desde las 8:05.

## Resultado del programa — Puntos 3, 4 y 5, minireto 6 del día 1

Resultado de src/simulacion.js, verificado por pruebas/recepcion.js:

| N° | Mascota | Tipo | Llegada | Atención | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

- **Espera promedio de urgencias:** 8,33 min (3 mascotas).
- **Espera promedio de generales:** 58,75 min (4 mascotas).
- **El consultorio termina de atender a las 10:20.**
- Los promedios se calculan con acumuladores (espera total y cantidad de cada tipo) y se protege la división para que, si no hubo turnos de un tipo, el promedio sea 0 y no NaN.

## Comparación del programa con el cálculo manual — Punto 6, minireto 6 del día 1

**Resultado: el programa coincide con el cálculo manual.** No hubo diferencias que documentar.

- El orden de atención (Toby, Luna, Kira, Rocky, Max, Simón, Nala), la hora de atención y la espera de cada mascota son iguales a los calculados a mano.
- Los promedios (8,33 y 58,75 min) y la hora de fin (10:20) también coinciden.
- Resultado de pruebas/recepcion.js: **25 verificaciones, 0 con fallas (TODO OK).**

| Grupo de pruebas | Verificaciones | Resultado |
|---|---|---|
| Recepción: prioridad y orden (incluye el error por tipo no válido) | 6 | OK |
| Simulación contra el cálculo manual (7 posiciones, 2 promedios, hora de fin y cantidad atendida) | 11 | OK |
| Propiedades de la política | 5 | OK |
| Casos borde de la simulación | 3 | OK |

### Propiedades de la política verificadas
- Ninguna mascota se atiende antes de su hora de llegada.
- Ninguna consulta general se atiende mientras haya una urgencia esperando.
- Dentro de cada tipo se respeta el orden de llegada.
- Con un solo consultorio, las atenciones no se solapan (20 minutos cada una).

### Casos borde verificados
- Sin llegadas: no hay atenciones y los promedios son 0 (no NaN).
- Consultorio ocioso entre dos llegadas: la segunda mascota se atiende a su hora de llegada, sin esperar.
- Sin urgencias: el promedio de urgencias es 0 (no NaN).

### Error que se evita: el orden de los eventos en un mismo minuto
- **Riesgo:** a las 9:00 el consultorio queda libre y Rocky (urgencia) llega justo en ese minuto. Si el programa llamara al siguiente antes de registrar las llegadas de ese minuto, atendería a Max (general), con una urgencia esperando.
- **Cómo se evita:** el while interno registra a todas las llegadas con horaLlegada <= reloj antes de llamar. Con la comparación < en vez de <=, el programa fallaría con Simón (8:20), Nala (8:40) y Rocky (9:00).
- **Evidencia:** la posición 4 de la prueba (Rocky a las 9:00 con 0 min de espera) y la propiedad "ninguna general con una urgencia esperando".

---

---

# SEMANA 2 — DÍA 1 — MINIRETO 7
Pila (LIFO) y sistema de deshacer y rehacer sobre el registro clínico.

## Decisión: Pila con nodos o con arreglo — Punto 1, minireto 7 del día 1

| Criterio | Pila con nodos (elegida) | Pila con arreglo |
|---|---|---|
| apilar | O(1) estricto | O(1) amortizado (push; de vez en cuando el arreglo crece y se copia) |
| desapilar | O(1) | O(1) (pop) |
| verTope, estaVacia, tamanio | O(1) | O(1) |
| vaciar | O(1) (se suelta la referencia al tope) | O(1) (asignar un arreglo nuevo) |
| Memoria | Una referencia extra por elemento; nodos dispersos | Más compacto |
| Velocidad en la práctica | Algo más lenta por crear un nodo por elemento | Suele ser más rápida |

**Decisión:** nodos.

**Justificación:**
- El enunciado pide todas las operaciones en tiempo constante. Con nodos, cada una lo es en el peor caso, sin copias por crecimiento.
- Reutiliza la clase Nodo, igual que Cola y ListaEnlazada.
- Solo hay un extremo de trabajo (el tope), así que una sola referencia basta.

**Costo aceptado:** una referencia extra por elemento y algo menos de velocidad que un arreglo. Para las pilas de deshacer y rehacer, que guardan pocas acciones, no es relevante.

**Aclaración:** un arreglo también habría sido una decisión válida. La elección depende de qué se prioriza: garantía estricta de O(1) o velocidad en la práctica.

## Diseño: acciones reversibles con dos pilas — Puntos 2, 3 y 4, minireto 7 del día 1

- **Editor:** envuelve a RegistroClinico y tiene dos pilas: pilaDeshacer (acciones hechas) y pilaRehacer (acciones deshechas).
- **Acción reversible:** un objeto { descripcion, aplicar, revertir }. aplicar hace la acción y revertir la deshace exactamente.
- **Agregar:** aplicar agrega la atención al final del historial; revertir la quita (por identidad, con a === atencion).
- **Eliminar:** antes de quitar la atención se guarda también la atención anterior (o null si era la primera). revertir la devuelve a su lugar: al inicio si no hay anterior, o justo después de la anterior.
- **Si el historial queda vacío**, la mascota sale del registro, y deshacer la vuelve a crear.
- **Flujo:** acción nueva = aplicar y apilar en deshacer. Deshacer = desapilar de deshacer, revertir y apilar en rehacer. Rehacer = desapilar de rehacer, aplicar y apilar en deshacer.
- **Regla:** toda acción nueva vacía la pila de rehacer (ejecutar llama a pilaRehacer.vaciar()). Deshacer y rehacer no pasan por ahí.
- **Pilas vacías:** deshacer y rehacer devuelven null sin producir errores.
- **Eliminar algo que no existe** no registra ninguna acción.

## Traza de la secuencia de prueba — Punto 5, minireto 7 del día 1

Mascota: Lola (gata). Atenciones de prueba: A, B y C. Las pilas se leen del tope hacia la base: el tope es lo primero que sale. Cada fila fue verificada por pruebas/editor.js.

| Paso | Acción | Historial de Lola | Pila de deshacer (tope a base) | Pila de rehacer (tope a base) |
|---|---|---|---|---|
| 0 | Estado inicial | (sin historial) | (vacía) | (vacía) |
| 1 | agregar A | [A] | agregar A | (vacía) |
| 2 | agregar B | [A, B] | agregar B, agregar A | (vacía) |
| 3 | eliminar A | [B] | eliminar A, agregar B, agregar A | (vacía) |
| 4 | deshacer | [A, B] | agregar B, agregar A | eliminar A |
| 5 | deshacer | [A] | agregar A | agregar B, eliminar A |
| 6 | rehacer | [A, B] | agregar B, agregar A | eliminar A |
| 7 | agregar C | [A, B, C] | agregar C, agregar B, agregar A | (vacía) |
| 8 | rehacer | [A, B, C] (no cambia) | agregar C, agregar B, agregar A | (vacía) |

### Qué pasa en cada paso
1. agregar A: A queda al final del historial y la acción se apila para poder deshacerla.
2. agregar B: B queda después de A. La última acción (agregar B) queda en el tope.
3. eliminar A: A era la primera atención, así que se guarda con anterior = null. El historial queda [B].
4. deshacer: sale el tope (eliminar A) y se revierte: A vuelve al inicio, porque su anterior era null. La acción pasa a la pila de rehacer.
5. deshacer: sale agregar B y se revierte quitando B. La acción pasa a rehacer, encima de eliminar A.
6. rehacer: sale agregar B de rehacer y se vuelve a aplicar. Vuelve a la pila de deshacer. En rehacer queda eliminar A.
7. agregar C: es una acción nueva, así que se aplica y se vacía la pila de rehacer. Se descarta eliminar A, que ya no se puede rehacer.
8. rehacer: la pila de rehacer está vacía, así que no hace nada, no cambia el historial y no produce errores.

## Resultado de las pruebas — Punto 6, minireto 7 del día 1

Ejecuté pruebas/pila.js y pruebas/editor.js. Las dos terminaron en TODO OK.

| Prueba | Verificaciones | Con fallas |
|---|---|---|
| pruebas/pila.js | 17 | 0 |
| pruebas/editor.js | 48 | 0 |

### pruebas/pila.js (17 verificaciones)

| Grupo | Verificaciones | Resultado |
|---|---|---|
| Pila vacía (verTope y desapilar devuelven null sin errores) | 5 | OK |
| Orden LIFO (sale C, B y A; verTope no saca nada) | 8 | OK |
| Reutilizar y vaciar | 4 | OK |

### pruebas/editor.js (48 verificaciones)

| Grupo | Verificaciones | Resultado |
|---|---|---|
| Secuencia de ocho pasos (historial, pila de deshacer y pila de rehacer en cada paso, más los valores que devuelven deshacer y rehacer) | 31 | OK |
| Pilas vacías (deshacer y rehacer devuelven null sin errores) | 4 | OK |
| Eliminar algo que no existe (no registra ninguna acción) | 3 | OK |
| Eliminar en el medio, en la cola y la única atención, con deshacer y rehacer | 10 | OK |

### Lo que se comprobó
- Después de cada uno de los ocho pasos, el historial (orden de los datos, cabeza, cola y tamanio) y el contenido de las dos pilas coinciden con la traza esperada del Punto 5.
- **El último rehacer (paso 8) no hace nada:** devuelve null y no cambia el historial ni las pilas.
- **Después de una acción nueva (paso 7),** la pila de rehacer quedó vacía.
- **Deshacer y rehacer con las pilas vacías** devuelven null sin producir errores.
- **Deshacer una eliminación devuelve la atención a su mismo lugar:** en el medio (B entre A y C), en la cola (C, y la cola se actualiza para poder seguir agregando al final) y cuando era la única atención (el historial se vuelve a crear).
- **Deshacer el primer agregar** quita a la mascota del registro, y rehacer la vuelve a crear.

### Evidencia de O(1) en la pila

| Elementos | apilar (por operación) | desapilar (por operación) |
|---|---|---|
| 100.000 | 0,105 µs | 0,019 µs |
| 1.000.000 | 0,056 µs | 0,006 µs |

- Al multiplicar por 10 los elementos, el tiempo por operación no aumentó: es O(1).
- Los valores incluso bajaron en la segunda fila. Eso no significa que sea más rápida con más datos, sino que la primera medición incluye el calentamiento del motor de JavaScript, y por eso sale más alta. Lo importante es que el tiempo por operación no crece con el tamaño de la pila.

## Cumplimiento de los criterios — minireto 7 del día 1

| Criterio | Evidencia |
|---|---|
| Todas las operaciones de Pila son O(1) | Ninguna tiene ciclos (apilar, desapilar, verTope, estaVacia, tamanio y vaciar) y el tiempo por operación no crece con el tamaño |
| Deshacer revierte la última acción y rehacer la vuelve a aplicar | Pasos 4, 5 y 6 de la traza |
| Después de una acción nueva, rehacer no tiene efecto | Pasos 7 y 8 de la traza |
| La traza muestra el estado de ambas pilas en los ocho pasos | Tabla del Punto 5 |
| Deshacer o rehacer con la pila vacía no produce errores | Grupo "Pilas vacías" de pruebas/editor.js |

---

# SEMANA 2 — DÍA 1 — MINIRETO 8 (opcional)
Simulación completa del motor Patitas v0.2: colas, pilas y listas enlazadas trabajando juntas.

## Traza esperada del error de la recepcionista — Punto 2, minireto 8 del día 1

Cuando termina cada atención se registra en el historial de la mascota con Editor.agregar. Con el error simulado, al terminar Luna la recepcionista escribe Max en lugar de Luna. Las pilas se leen del tope hacia la base.

| Momento | Qué ocurre | Historiales | Pila de deshacer | Pila de rehacer |
|---|---|---|---|---|
| 8:20 | Termina Toby: se registra en Toby | Toby [Control de vacunas] | agregar Control de vacunas (Toby) | (vacía) |
| 8:40 (a) | Termina Luna: se registra por error en Max | Toby [Control de vacunas]; Max [Intoxicación] | agregar Intoxicación (Max), agregar Control de vacunas (Toby) | (vacía) |
| 8:40 (b) | Se detecta el error y se hace deshacer | Toby [Control de vacunas]; Max ya no tiene historial | agregar Control de vacunas (Toby) | agregar Intoxicación (Max) |
| 8:40 (c) | Se registra la atención en Luna (acción nueva) | Toby [Control de vacunas]; Luna [Intoxicación] | agregar Intoxicación (Luna), agregar Control de vacunas (Toby) | (vacía) |
| 10:20 | Termina Nala: las siete atenciones están registradas | 7 mascotas con una atención cada una | 7 acciones | (vacía) |

- En (b), al deshacer, Max se queda sin atenciones y sale del registro, porque el historial vacío se elimina.
- En (c), la acción nueva vació la pila de rehacer: el registro equivocado en Max ya no se puede rehacer. Es la regla del editor.
- Max solo recibe su propia atención cuando le toca (9:40).

## Validación de seguridad: sala vacía — Punto 4, minireto 8 del día 1

- **Qué ocurría antes:** llamarSiguiente() con la sala vacía devolvía null sin error, pero sin avisar a nadie.
- **Qué hace ahora:** llamarSiguienteSeguro(avisar) muestra el mensaje "Aviso: la sala de espera está vacía, no hay a quién llamar." y devuelve null.
- **Dónde se prueba en la simulación:** antes de abrir (7:55, nadie ha llegado) y al cerrar (10:20, ya se atendió a todos).
- **Por qué recibe la función avisar:** así la simulación puede guardar el aviso en su registro de eventos y las pruebas pueden comprobarlo, en vez de depender de console.log.

---

# SEMANA 2 — DÍA 1 — MINIRETO 8 (opcional)
Simulación completa del motor Patitas v0.2: colas, pilas y listas enlazadas trabajando juntas.

## Traza esperada del error de la recepcionista — Punto 2, minireto 8 del día 1

Cuando termina cada atención se registra en el historial de la mascota con Editor.agregar. Con el error simulado, al terminar Luna la recepcionista escribe Max en lugar de Luna. Las pilas se leen del tope hacia la base.

| Momento | Qué ocurre | Historiales | Pila de deshacer | Pila de rehacer |
|---|---|---|---|---|
| 8:20 | Termina Toby: se registra en Toby | Toby [Control de vacunas] | agregar Control de vacunas (Toby) | (vacía) |
| 8:40 (a) | Termina Luna: se registra por error en Max | Toby [Control de vacunas]; Max [Intoxicación] | agregar Intoxicación (Max), agregar Control de vacunas (Toby) | (vacía) |
| 8:40 (b) | Se detecta el error y se hace deshacer | Toby [Control de vacunas]; Max ya no tiene historial | agregar Control de vacunas (Toby) | agregar Intoxicación (Max) |
| 8:40 (c) | Se registra la atención en Luna (acción nueva) | Toby [Control de vacunas]; Luna [Intoxicación] | agregar Intoxicación (Luna), agregar Control de vacunas (Toby) | (vacía) |
| 10:20 | Termina Nala: las siete atenciones están registradas | 7 mascotas con una atención cada una | 7 acciones | (vacía) |

- En (b), al deshacer, Max se queda sin atenciones y sale del registro, porque el historial vacío se elimina.
- En (c), la acción nueva vació la pila de rehacer: el registro equivocado en Max ya no se puede rehacer. Es la regla del editor.
- Max solo recibe su propia atención cuando le toca (9:40).

## Validación de seguridad: sala vacía — Punto 4, minireto 8 del día 1

- **Qué ocurría antes:** llamarSiguiente() con la sala vacía devolvía null sin error, pero sin avisar a nadie.
- **Qué hace ahora:** llamarSiguienteSeguro(avisar) muestra el mensaje "Aviso: la sala de espera está vacía, no hay a quién llamar." y devuelve null.
- **Dónde se prueba en la simulación:** antes de abrir (7:55, nadie ha llegado) y al cerrar (10:20, ya se atendió a todos).
- **Por qué recibe la función avisar:** así la simulación puede guardar el aviso en su registro de eventos y las pruebas pueden comprobarlo, en vez de depender de console.log.

## Tabla de estructuras del motor — Punto 5, minireto 8 del día 1

n = elementos de la estructura, m = mascotas en el registro, k = atenciones de una mascota.

| Estructura | Principio | Uso en Patitas | Complejidad de sus operaciones principales |
|---|---|---|---|
| Nodo | Bloque básico | Guarda un dato (una atención, un turno o una acción) y una referencia al siguiente | Crear un nodo: O(1) |
| ListaEnlazada (con cabeza y cola) | Secuencial | Historial clínico de cada mascota, en orden cronológico | agregarAlFinal: O(1). agregarAlInicio: O(1). recorrer: O(n). buscar: O(n) (O(1) si está en la cabeza). insertarDespuesDe: O(n) (buscar) y O(1) (enlazar). eliminar: O(n); eliminar la cabeza: O(1). eliminar la cola: O(n), hay que llegar al penúltimo. obtenerTamanio y estaVacia: O(1) |
| Cola (con frente y final) | FIFO | Cada fila de la recepción: el primero que llega es el primero que sale | encolar: O(1). desencolar: O(1). verFrente, estaVacia y tamanio: O(1) |
| Pila (con tope) | LIFO | Acciones de deshacer y rehacer: lo último que se hizo es lo primero que se revierte | apilar: O(1). desapilar: O(1). verTope, estaVacia, tamanio y vaciar: O(1) |
| RegistroClinico (Map de mascota a ListaEnlazada) | Índice por clave + secuencial | Un historial por mascota | registrarAtencion y obtenerHistorial: O(1) en promedio. eliminarAtencion e insertarAtencion: O(k), por buscar en el historial de esa mascota. paraCadaMascota: O(m) |
| Recepcion (dos Cola) | FIFO con prioridad | Urgencias antes que consultas generales; entre ellas, orden de llegada | registrarLlegada: O(1). llamarSiguiente y llamarSiguienteSeguro: O(1). hayEsperando y cantidadEsperando: O(1) |
| Editor (dos Pila + RegistroClinico) | LIFO | Deshacer y rehacer de los registros de la recepcionista | agregar: O(1). eliminar: O(k) (busca la atención y la anterior). deshacer y rehacer: O(1) en las pilas más el costo de revertir o aplicar la acción, O(k) en el peor caso |

### Complejidad de la simulación completa
- simular: ordenar las llegadas cuesta O(n log n) y el recorrido de eventos O(n), así que en total O(n log n). Cada llamada a la recepción es O(1).
- Registrar cada atención en el historial es O(1) (agregar al final con la cola).
- Mostrar los historiales es O(n): se recorre cada lista una vez.
- En total la simulación completa es O(n log n), con n = mascotas del día. No hay ningún ciclo anidado que dependa de n.

### Cómo se complementan las estructuras
- Las colas (FIFO) deciden quién pasa: el orden de llegada.
- Las listas enlazadas (secuenciales) guardan lo que pasó: el historial en orden.
- Las pilas (LIFO) guardan lo que se hizo, para poder revertir lo último primero.

## Resultado de la simulación integrada — Puntos 1, 2 y 3, minireto 8 del día 1

### Registro de eventos de la mañana

| Hora | Evento |
|---|---|
| 7:55 | Se intenta llamar al siguiente con la sala vacía. Aviso: la sala de espera está vacía, no hay a quién llamar. |
| 8:20 | Termina Toby (General). Se registra "Control de vacunas" en el historial de Toby. |
| 8:40 | Termina Luna (Urgencia). Se registra "Intoxicación" en el historial de Max (error de la recepcionista). |
| 8:40 | ERROR DETECTADO: la atención de Luna quedó en el historial de Max. |
| 8:40 | Deshacer: se revirtió "agregar Intoxicación (Max)". |
| 8:40 | Se registra "Intoxicación" en el historial correcto de Luna. |
| 9:00 | Termina Kira (Urgencia). Se registra "Herida en pata" en el historial de Kira. |
| 9:20 | Termina Rocky (Urgencia). Se registra "Dificultad para respirar" en el historial de Rocky. |
| 9:40 | Termina Max (General). Se registra "Revisión de piel" en el historial de Max. |
| 10:00 | Termina Simón (General). Se registra "Corte de uñas" en el historial de Simón. |
| 10:20 | Termina Nala (General). Se registra "Desparasitación" en el historial de Nala. |
| 10:20 | Se intenta llamar al siguiente con la sala vacía. Aviso: la sala de espera está vacía, no hay a quién llamar. |

### Reporte de atención

| N° | Mascota | Tipo | Llegada | Atención | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

- **Espera promedio:** urgencias 8,33 min y generales 58,75 min. El consultorio termina a las 10:20.
- **Coincide con el cálculo manual del minireto 6:** mismo orden, mismas horas, mismas esperas y mismos promedios.

### Historial actualizado de las mascotas atendidas

| Mascota | Atenciones | Registro |
|---|---|---|
| Toby | 1 | Sábado 8:00, Control de vacunas (General, espera 0 min) |
| Luna | 1 | Sábado 8:20, Intoxicación (Urgencia, espera 10 min) |
| Kira | 1 | Sábado 8:40, Herida en pata (Urgencia, espera 15 min) |
| Rocky | 1 | Sábado 9:00, Dificultad para respirar (Urgencia, espera 0 min) |
| Max | 1 | Sábado 9:20, Revisión de piel (General, espera 75 min) |
| Simón | 1 | Sábado 9:40, Corte de uñas (General, espera 80 min) |
| Nala | 1 | Sábado 10:00, Desparasitación (General, espera 80 min) |

- **Error de la recepcionista:** a las 8:40 la atención de Luna se registró por error en el historial de Max. Se detectó, se hizo deshacer (Max volvió a quedar sin historial) y se registró en Luna. Max solo recibió su propia atención a las 9:40.
- **Editor al final:** 7 acciones para deshacer y 0 para rehacer. La acción nueva de registrar a Luna vació lo que se podía rehacer del error.

## Resultado de las pruebas — Puntos 1 a 4, minireto 8 del día 1

Resultado de pruebas/simulacion.js: **45 verificaciones, 0 con fallas (TODO OK).**

| Grupo de pruebas | Verificaciones | Qué comprueba | Resultado |
|---|---|---|---|
| Sala vacía | 4 | llamarSiguienteSeguro no lanza errores, devuelve null y muestra un aviso; con alguien esperando llama a esa mascota sin avisar | OK |
| Mañana con un error (Luna registrada en Max) | 18 | La simulación corre sin errores; las siete atenciones están en el historial correcto; Max no tiene la atención de Luna; un error detectado y un deshacer; 7 acciones para deshacer; rehacer vacío y sin efecto; dos avisos de sala vacía; orden y promedios iguales al cálculo manual | OK |
| Mañana sin errores | 10 | Las siete atenciones en los historiales correctos, ningún error detectado, 7 acciones para deshacer y 0 para rehacer | OK |
| Mañana con dos errores (Toby en Luna y Rocky en Max) | 10 | Los dos errores se detectan y se corrigen, y los siete historiales quedan correctos con 7 acciones para deshacer y 0 para rehacer | OK |
| Día sin llegadas | 3 | No hay errores, no hay atenciones ni mascotas y se avisa de la sala vacía | OK |

- Con uno y con dos errores, los historiales finales son idénticos a los de la mañana sin errores: la corrección con deshacer deja el sistema exactamente como si el error no hubiera ocurrido.
- Con dos errores, cada corrección vacía la pila de rehacer, así que al final siempre quedan 7 acciones para deshacer y 0 para rehacer.

## Cumplimiento de los criterios — minireto 8 del día 1

| Criterio | Evidencia |
|---|---|
| node src/simulacion.js ejecuta la mañana completa sin errores | Prueba "La simulación completa corre sin errores" y registro de eventos completo |
| Las siete atenciones quedan en los historiales correctos después de corregir el error | Siete verificaciones de historial con error corregido, otras siete sin errores y otras siete con dos errores |
| Llamar al siguiente con la sala vacía no produce errores | Eventos de las 7:55 y las 10:20, y grupos "Sala vacía" y "Día sin llegadas" |
| La tabla de estructuras está completa y con complejidades correctas | Sección "Punto 5" de esta bitácora, con las siete estructuras |
| El historial del repositorio muestra un commit por cada MiniReto del día | git log --oneline |

## DÍA 3 – MINIRETO 9

### Diseño recursivo de las funciones

El catálogo de servicios de Patitas tiene una estructura jerárquica con categorías, servicios y subcategorías. Como la cantidad de niveles puede variar, se utilizarán funciones recursivas para recorrerlo sin establecer una profundidad fija.

#### 1. Función `contarServicios(categoria)`

- **Caso base:** cuando una categoría no tiene subcategorías, la función devuelve la cantidad de servicios propios de esa categoría.
- **Reducción:** se recorre cada subcategoría mediante un ciclo `for...of` y se llama recursivamente a `contarServicios()`.
- **Combinación:** se suman los servicios de la categoría actual con los resultados obtenidos de todas sus subcategorías.

#### 2. Función `listarCatalogo(categoria, nivel)`

- **Caso base:** cuando una categoría no tiene subcategorías, no se realizan nuevas llamadas recursivas.
- **Reducción:** se recorren las subcategorías y se llama recursivamente a `listarCatalogo()`, aumentando el nivel de profundidad.
- **Combinación:** se muestra el nombre de la categoría y sus servicios con sus respectivos precios, utilizando sangría según el nivel.

#### 3. Función `profundidad(categoria)`

- **Caso base:** cuando una categoría no tiene subcategorías, su profundidad es 1.
- **Reducción:** se calcula recursivamente la profundidad de cada subcategoría.
- **Combinación:** se obtiene la mayor profundidad entre las subcategorías y se suma 1 para incluir la categoría actual.

#### Conclusión del diseño

Las tres funciones utilizan recursión para recorrer cualquier cantidad de niveles del catálogo. Cada llamada procesa una categoría y delega el recorrido de sus subcategorías a nuevas llamadas, permitiendo que el sistema se adapte a futuras ampliaciones sin modificar la lógica de las funciones.

### Traza de la pila de llamadas de `contarServicios()` — Punto 7

Se realiza la traza utilizando la categoría **Cirugías**, que contiene dos subcategorías: Esterilización y Limpieza dental.

#### Desarrollo de las llamadas

| Orden | Llamada | Servicios propios | Resultado |
|---|---|---:|---:|
| 1 | `contarServicios(Cirugías)` | 0 | Espera los resultados de sus subcategorías |
| 2 | `contarServicios(Esterilización)` | 2 | 2 |
| 3 | `contarServicios(Limpieza dental)` | 1 | 1 |
| 4 | Retorno a `Cirugías` | 0 | 3 |

#### Representación de la pila

```text
ENTRA contarServicios(Cirugías)
    ENTRA contarServicios(Esterilización)
    SALE contarServicios(Esterilización) → 2

    ENTRA contarServicios(Limpieza dental)
    SALE contarServicios(Limpieza dental) → 1

SALE contarServicios(Cirugías) → 0 + 2 + 1 = 3
```

#### Resultado

La función devuelve **3 servicios** para la categoría Cirugías.

La llamada principal queda pendiente mientras se procesan sus subcategorías. Cuando cada llamada termina, devuelve su cantidad de servicios y el resultado se acumula en la categoría principal.

### Resultados esperados de la ampliación del catálogo — Punto 6

Se agrega la subcategoría Oftalmología dentro de Especializada, con el servicio Consulta oftalmológica de precio 120000.

| Comprobación | Catálogo original | Catálogo ampliado |
|---|---:|---:|
| Total de servicios | 9 | 10 |
| Profundidad | 3 | 4 |

La ampliación demuestra que las funciones recursivas se adaptan a nuevos servicios y niveles sin necesidad de cambiar su implementación.

### Verificación de las funciones recursivas

Se ejecutó el archivo `pruebas/catalogo.js` mediante el comando `node pruebas/catalogo.js` para comprobar el funcionamiento de las tres funciones implementadas.

#### Resultados del catálogo original

- `contarServicios(catalogo)`: devolvió **9 servicios**.
- `listarCatalogo(catalogo)`: mostró correctamente las categorías, subcategorías y precios, respetando la jerarquía mediante sangría.
- `profundidad(catalogo)`: devolvió **3 niveles**.

#### Resultados después de ampliar el catálogo

Se agregó la subcategoría **Oftalmología** dentro de Especializada, incluyendo el servicio Consulta oftalmológica con un precio de $120000.

Después de ejecutar nuevamente el programa, se obtuvieron los siguientes resultados:

- `contarServicios(catalogo)`: devolvió **10 servicios**.
- `listarCatalogo(catalogo)`: mostró correctamente la nueva subcategoría y su servicio.
- `profundidad(catalogo)`: devolvió **4 niveles**.

#### Conclusión

Las pruebas confirmaron que las tres funciones recursivas trabajan correctamente. La incorporación de una nueva subcategoría permitió comprobar que el código se adapta automáticamente a los cambios en la estructura del catálogo, sin necesidad de modificar las funciones implementadas.

### Traza de la pila de llamadas de `contarServicios()`

Se realizó una traza de la función `contarServicios()` utilizando la categoría **Cirugías**, para observar cómo se ejecutan las llamadas recursivas y cómo se combinan sus resultados.

#### Estructura de la categoría

- Cirugías: 0 servicios propios.
  - Esterilización: 2 servicios.
  - Limpieza dental: 1 servicio.

#### Orden de ejecución

| Orden | Llamada | Acción | Resultado |
|---|---|---|---:|
| 1 | `contarServicios(Cirugías)` | Inicia el conteo y espera las subcategorías | Pendiente |
| 2 | `contarServicios(Esterilización)` | Cuenta sus servicios | 2 |
| 3 | `contarServicios(Limpieza dental)` | Cuenta sus servicios | 1 |
| 4 | Retorno a `Cirugías` | Suma los resultados de las subcategorías | 3 |

#### Representación de la pila de llamadas

```text
contarServicios(Cirugías)
│
├── contarServicios(Esterilización)
│   └── Retorna 2
│
└── contarServicios(Limpieza dental)
    └── Retorna 1

contarServicios(Cirugías)
└── Retorna 0 + 2 + 1 = 3
```

#### Resultado y aprendizaje

La función devuelve **3 servicios** para la categoría Cirugías.

Esta traza permite comprender cómo una función recursiva procesa cada subcategoría de manera independiente y, al finalizar, retorna los resultados a la llamada principal para obtener el total.

## DÍA 3 - MINIRETO 10: Búsquedas, rutas y paquetes recursivos

### Diseño de las funciones

Para ampliar el catálogo de servicios se implementarán funciones recursivas que permitan buscar información, construir rutas jerárquicas, calcular paquetes y filtrar servicios por precio.

#### 1. Función `buscarServicio(categoria, nombre)`

- **Caso base:** cuando se encuentra un servicio cuyo nombre coincide con el solicitado, se devuelve ese servicio. Si se termina de recorrer una categoría sin encontrarlo, se devuelve `null`.
- **Reducción:** se revisan los servicios de la categoría actual y después se recorren sus subcategorías mediante llamadas recursivas.
- **Combinación:** se devuelve inmediatamente el primer servicio encontrado, evitando continuar el recorrido innecesariamente.

#### 2. Función `rutaDeServicio(categoria, nombre)`

- **Caso base:** cuando se encuentra el servicio solicitado, se devuelve un arreglo con el nombre de la categoría actual y el nombre del servicio.
- **Reducción:** se busca recursivamente en cada subcategoría.
- **Combinación:** si una subcategoría devuelve una ruta válida, se agrega al inicio el nombre de la categoría actual. Si no se encuentra el servicio, se devuelve `null`.

#### 3. Función `precioPaquete(categoria)`

- **Caso base:** una categoría sin servicios ni subcategorías aporta un total de cero.
- **Reducción:** una función auxiliar suma recursivamente los precios de los servicios propios y de todas las subcategorías.
- **Combinación:** la función principal recibe la suma completa y aplica una sola vez el descuento del 10 %.

#### 4. Función `serviciosEnRango(categoria, min, max)`

- **Caso base:** cuando una categoría no tiene servicios ni subcategorías, devuelve un arreglo vacío.
- **Reducción:** se recorren los servicios actuales y las subcategorías mediante llamadas recursivas.
- **Combinación:** se reúnen en un solo arreglo los servicios cuyo precio está dentro del rango indicado.

### Consideraciones de diseño

- Las búsquedas deben detenerse al encontrar el servicio solicitado.
- Las rutas deben conservar el orden jerárquico desde la categoría principal hasta el servicio.
- El descuento de los paquetes debe aplicarse una sola vez sobre la suma total.
- Las funciones deben contemplar categorías vacías y elementos inexistentes.

## Error común: aplicar el descuento en cada llamada recursiva

Un error que puede presentarse al calcular el precio de un paquete es aplicar el descuento del 10 % dentro de cada llamada recursiva de la función que suma los precios.

Esto provoca que cada categoría y subcategoría aplique su propio descuento antes de retornar el resultado. Como consecuencia, el descuento termina aplicándose varias veces y el precio final no corresponde al valor esperado.

### Ejemplo del error

En la categoría Cirugías tenemos:

- Esterilización:
  - Gata: $280.000
  - Perra: $350.000
- Limpieza dental:
  - Con anestesia: $150.000

La suma real es:

$280.000 + $350.000 + $150.000 = $780.000

El cálculo correcto aplica el descuento una sola vez:

$780.000 × 0,90 = $702.000

Si se aplica el descuento en cada nivel de la recursividad, se pueden obtener resultados diferentes debido a que el descuento se repite sobre subtotales que ya fueron descontados.

### Solución implementada

Para evitar este problema, se separaron las responsabilidades en dos funciones:

- `sumarPrecios(categoria)`: recorre recursivamente las categorías y acumula los precios sin aplicar descuentos.
- `precioPaquete(categoria)`: recibe la suma total y aplica el descuento del 10 % una sola vez.

Esta separación garantiza que el cálculo sea correcto, facilita el mantenimiento del código y evita repetir operaciones durante el recorrido recursivo.

## DÍA 3 - MINIRETO 11: Recursividad sobre listas enlazadas

### Implementación de operaciones recursivas

Se ampliaron las funcionalidades de `ListaEnlazada` mediante métodos recursivos que recorren los nodos utilizando la referencia `siguiente`.

Cada operación utiliza una función auxiliar que recibe un nodo y contempla como caso base la referencia `null`.

#### 1. Método `tamanioRecursivo()`

Cuenta los nodos de la lista mediante llamadas recursivas.

- **Caso base:** cuando el nodo recibido es `null`, devuelve 0.
- **Reducción:** cuenta el nodo actual y continúa con el siguiente.
- **Combinación:** suma 1 al resultado de la llamada recursiva.

#### 2. Método `costoTotalRecursivo()`

Calcula el costo acumulado de todas las atenciones.

- **Caso base:** cuando el nodo es `null`, devuelve 0.
- **Reducción:** obtiene el costo de la atención actual y continúa con el siguiente nodo.
- **Combinación:** suma el costo actual al resultado de la siguiente llamada.

#### 3. Método `buscarRecursivo(condicion)`

Busca la primera atención que cumple una condición.

- **Caso base:** si el nodo es `null`, devuelve `null`.
- **Reducción:** evalúa la condición sobre el dato del nodo actual y continúa con el siguiente si no hay coincidencia.
- **Combinación:** devuelve inmediatamente el dato encontrado, evitando continuar el recorrido.

#### 4. Método `imprimirAlReves()`

Muestra las atenciones desde la más reciente hasta la más antigua.

- **Caso base:** cuando el nodo es `null`, termina la recursión.
- **Reducción:** continúa llamando a la función auxiliar con el siguiente nodo.
- **Combinación:** imprime el dato cuando la llamada recursiva retorna.

### Uso de la pila de llamadas

El método `imprimirAlReves()` no necesita arreglos ni pilas explícitas. La propia pila de llamadas de JavaScript conserva las llamadas pendientes.

Primero se llega al último nodo de la lista. Después, al regresar de cada llamada, se imprime el dato del nodo anterior. De esta manera se obtiene el orden inverso sin modificar los enlaces de la lista.

### Comparación de resultados con los historiales reales

Se utilizaron los historiales de Lola (gata), Toby (perro) y Mía (gata), cargados desde `src/datos.js`.

Las versiones recursivas se compararon con sus equivalentes iterativas:

- El tamaño recursivo se comparó con un conteo iterativo de los nodos.
- El costo total recursivo se comparó con una suma iterativa.
- La búsqueda recursiva se comparó con el método iterativo `buscar()`.
- La impresión inversa se verificó comparando el orden de salida con el orden inverso esperado.

También se comprobó que las búsquedas sin coincidencias devuelven `null`.

### Prueba de estrés con 100.000 atenciones

Se creó una lista enlazada con 100.000 atenciones generadas y se ejecutó `tamanioRecursivo()`.

En Node.js se espera que la operación produzca el error:

`RangeError: Maximum call stack size exceeded`

Este comportamiento ocurre porque cada llamada recursiva necesita espacio en la pila de llamadas. Al recorrer una cantidad muy grande de nodos, la profundidad de la recursión supera el límite disponible.

La prueba utiliza `try...catch` para capturar el error y permitir que el programa muestre el resultado de las demás verificaciones.

### Complejidad temporal y espacial

Sea n la cantidad de nodos de la lista.

| Operación | Versión | Tiempo | Memoria auxiliar |
|---|---|---|---|
| Contar nodos | Iterativa, recorriendo la lista | O(n) | O(1) |
| Contar nodos | Recursiva | O(n) | O(n) |
| Consultar tamaño almacenado | `obtenerTamanio()` | O(1) | O(1) |
| Sumar costos | Iterativa | O(n) | O(1) |
| Sumar costos | Recursiva | O(n) | O(n) |
| Buscar atención | Iterativa | O(n) | O(1) |
| Buscar atención | Recursiva | O(n) | O(n) |
| Imprimir al revés | Iterativa con pila auxiliar | O(n) | O(n) |
| Imprimir al revés | Recursiva | O(n) | O(n) |

La memoria O(n) de las versiones recursivas corresponde a las llamadas pendientes almacenadas en la pila de ejecución. En la impresión inversa, la pila de llamadas realiza el trabajo que en una solución iterativa se podría hacer con una estructura auxiliar explícita.

### Decisión sobre las versiones oficiales del motor

Después de comparar las operaciones, se toman las siguientes decisiones:

| Operación | Versión oficial | Justificación |
|---|---|---|
| Consultar tamaño | Iterativa mediante `obtenerTamanio()` | El contador almacenado permite obtener el resultado en O(1), sin recorrer nodos. |
| Calcular costo total | Iterativa | Recorre la lista en O(n) y utiliza O(1) de memoria auxiliar, evitando desbordamientos de pila. |
| Buscar una atención | Iterativa mediante `buscar()` | Tiene tiempo O(n), memoria auxiliar O(1) y permite detenerse al encontrar la coincidencia. |
| Imprimir historial al revés | Recursiva para los historiales actuales | Es sencilla, conserva los enlaces y aprovecha la pila de llamadas. Para historiales muy grandes convendría una alternativa iterativa con pila explícita. |

### Conclusión

La implementación permitió comprobar que una lista enlazada puede recorrerse recursivamente porque cada nodo contiene una referencia a otra lista más pequeña.

Las versiones recursivas producen los mismos resultados que las iterativas, pero utilizan memoria adicional proporcional a la cantidad de nodos debido a la pila de llamadas.

La recursividad permite expresar algunas operaciones de manera clara y directa. Sin embargo, para el motor Patitas se deben considerar los límites de memoria y profundidad de ejecución, por lo que las versiones iterativas se mantienen como oficiales para las operaciones de tamaño, costo y búsqueda.

El ejercicio demuestra que la recursividad es una herramienta útil, pero no siempre representa la alternativa más eficiente o segura para procesar listas extensas.
# SEMANA 2 — CIERRE DEL PROYECTO — MINIRETO 12: PATITAS v1.0

## 1. Objetivo del MiniReto 12

Integrar los componentes desarrollados durante los once MiniRetos anteriores en una versión funcional y organizada del motor veterinario Patitas.

El objetivo fue consolidar las estructuras de datos, los módulos de dominio, las funcionalidades recursivas y las pruebas en un único proyecto ejecutable y documentado.

También se buscó comprobar que las decisiones algorítmicas tomadas durante el desarrollo funcionaran correctamente en conjunto.

## 2. Organización final del proyecto

Se reorganizó el código fuente para separar las estructuras de datos de la lógica del dominio.

### 2.1. Carpeta `src/estructuras/`

Contiene las implementaciones fundamentales:

- `nodo.js`: unidad básica de almacenamiento y enlace.
- `listaEnlazada.js`: lista enlazada con referencias a cabeza y cola.
- `cola.js`: estructura FIFO para administrar turnos.
- `pila.js`: estructura LIFO para administrar acciones reversibles.

### 2.2. Carpeta `src/dominio/`

Contiene los módulos que implementan las funcionalidades de la clínica:

- `catalogo.js`: catálogo jerárquico y operaciones recursivas sobre servicios.
- `datos.js`: datos de atenciones clínicas digitalizadas.
- `editor.js`: operaciones de deshacer y rehacer.
- `horas.js`: conversiones y operaciones relacionadas con el tiempo.
- `llegadasSabado.js`: datos de llegada de las mascotas para la simulación.
- `recepcion.js`: gestión de turnos y prioridad de urgencias.
- `registroClinico.js`: administración de los historiales de las mascotas.
- `reporte.js`: presentación de los historiales clínicos.
- `simulacion.js`: integración de recepción, atención y registro clínico.

### 2.3. Punto de entrada

Se creó `demo.js` en la raíz del proyecto para presentar las funcionalidades principales de Patitas v1.0 mediante una demostración organizada.

Esta separación permite distinguir las estructuras reutilizables, la lógica del dominio, las pruebas y la ejecución general del producto.

## 3. Demostración integral: `demo.js`

La demostración se organizó en cinco secciones.

### 3.1. Catálogo de servicios jerárquico

Se presenta el catálogo de servicios de la clínica mediante categorías y subcategorías.

Resultados observados:

- Total de servicios: 9.
- Profundidad jerárquica: 3.

Se comprueba que el catálogo puede recorrerse y mostrarse respetando sus niveles.

### 3.2. Simulación de la mañana con urgencias

Se ejecuta una jornada de atención con siete mascotas y dos tipos de turnos: urgencias y consultas generales.

Resultados observados:

- Mascotas atendidas: 7.
- Urgencias atendidas: 3.
- Consultas generales atendidas: 4.
- Las urgencias tienen prioridad sobre los turnos generales que todavía esperan.
- Se conserva el orden de llegada dentro de cada categoría.
- Se registran las atenciones en los historiales correspondientes.

También se provoca un error controlado: la atención de Luna queda registrada inicialmente en el historial de Max.

El editor detecta el error, deshace la operación incorrecta y registra la atención en el historial correcto.

### 3.3. Corrección de errores con deshacer y rehacer

Se demuestra la eliminación de una atención y la posterior recuperación de la operación mediante `deshacer()`.

Después se ejecuta `rehacer()` para repetir la eliminación.

Esto comprueba el funcionamiento de las dos pilas utilizadas por el editor.

### 3.4. Historiales clínicos finales

Se muestran los historiales de las mascotas y sus respectivas atenciones.

Resultados observados:

- Mascotas registradas: 10.
- Atenciones registradas: 15.
- Costo acumulado: $820.000.

También se comprueba que las atenciones de la simulación quedan asociadas a las mascotas correspondientes.

### 3.5. Búsquedas, rutas y paquetes

Se comprueba la búsqueda recursiva de servicios, la construcción de rutas jerárquicas y el cálculo de paquetes.

Resultados observados:

- Servicio consultado: Dermatología.
- Precio: $110.000.
- Ruta: Patitas > Consultas > Especializada > Dermatología.
- Precio original del paquete de cirugías: $780.000.
- Descuento aplicado: 10 %.
- Precio final del paquete: $702.000.

También se ejecuta el filtro de servicios en un rango de precios.

## 4. Pruebas integradas

Se creó `pruebas/todo.js` para reunir verificaciones de las cuatro estructuras fundamentales.

La ejecución se realiza mediante:

    node pruebas/todo.js

Cada prueba utiliza una función de verificación que captura los errores y muestra el resultado individual como `OK` o `FALLA`.

### 4.1. Distribución de las pruebas

| Estructura | Verificaciones |
|---|---:|
| Nodo | 3 |
| Lista enlazada | 7 |
| Cola | 6 |
| Pila | 7 |
| **Total** | **23** |

### 4.2. Resultado de ejecución

| Indicador | Resultado |
|---|---:|
| Verificaciones realizadas | 23 |
| Verificaciones exitosas | 23 |
| Verificaciones fallidas | 0 |

Resultado:

**TODAS LAS PRUEBAS FUERON EXITOSAS.**

### 4.3. Corrección realizada durante la validación

Durante la primera ejecución se detectaron dos fallos en las pruebas de búsqueda de la lista enlazada.

La implementación de `buscar(condicion)` recibe una función que evalúa cada dato y devuelve directamente el elemento encontrado, no el nodo.

Por lo tanto, se corrigieron las pruebas para utilizar funciones de comparación y comprobar directamente el dato devuelto.

No fue necesario modificar la implementación de `ListaEnlazada`, porque su comportamiento era correcto.

Después de la corrección se ejecutaron nuevamente las pruebas y se obtuvieron 23 resultados exitosos y cero fallos.

## 5. Validación de la demostración

Se ejecutó:

    node demo.js

Resultado observado:

- El catálogo se mostró correctamente.
- La simulación atendió las siete mascotas.
- Se aplicó la prioridad de urgencias.
- El error de registro de Luna fue corregido mediante deshacer.
- El editor permitió deshacer y rehacer una eliminación.
- Se generaron los historiales clínicos finales.
- Las búsquedas, rutas y cálculos de paquetes produjeron los resultados esperados.

Código de salida del proceso:

    0

El código de salida cero confirma que la demostración terminó sin errores de ejecución.

## 6. Documentación del producto

Se actualizó `README.md` para reflejar la versión Patitas v1.0.

La documentación incluye:

- Descripción y características principales.
- Requisitos e instalación.
- Instrucciones para ejecutar la demostración.
- Comandos para ejecutar las pruebas.
- Responsabilidades de cada estructura y módulo.
- Tabla de complejidades temporales y espaciales.
- Organización de los directorios.
- Decisiones de diseño.
- Evolución de las versiones del proyecto.

La documentación también distingue las pruebas integradas de los ejercicios complementarios de medición y comparación.

## 7. Resumen de los doce MiniRetos y estructuras elegidas

| MiniReto | Problema trabajado | Estructura o técnica elegida | Justificación |
|---|---|---|---|
| 1. Consulta cero | Representar datos conectados | Nodo | Permite almacenar un dato y enlazarlo con otro nodo. |
| 2. Historial clínico como lista | Almacenar atenciones de una mascota | Lista enlazada | Permite agregar atenciones y mantener una secuencia dinámica. |
| 3. Corregir historial | Buscar, insertar y eliminar atenciones | Lista enlazada | Permite recorrer los nodos y modificar los enlaces sin desplazar los demás elementos. |
| 4. Patitas v0.1 | Administrar historiales de varias mascotas | `Map` y listas enlazadas | El `Map` relaciona cada mascota con su historial y la lista almacena sus atenciones. |
| 5. Sala de espera | Administrar turnos por orden de llegada | Cola FIFO | Garantiza que el primero en llegar sea el primero en ser atendido. |
| 6. Urgencias primero | Priorizar determinados turnos | Dos colas FIFO | Separa urgencias y consultas generales y permite atender primero las urgencias. |
| 7. Deshacer y rehacer | Revertir y repetir operaciones | Dos pilas LIFO | Conserva el orden inverso de las acciones para deshacerlas y rehacerlas. |
| 8. Patitas v0.2 | Integrar recepción, historiales y atención | Composición de listas, colas y pilas | Cada estructura resuelve una responsabilidad específica dentro del sistema. |
| 9. Catálogo anidado | Representar categorías y subcategorías | Estructura jerárquica y recursividad | Permite recorrer niveles de profundidad variable. |
| 10. Rutas y paquetes | Buscar servicios y calcular precios | Recursividad | Permite recorrer categorías, construir rutas y acumular precios. |
| 11. Historial recursivo | Recorrer y procesar listas mediante recursividad | Lista enlazada y pila de llamadas | Permite contar, sumar, buscar e imprimir en orden inverso mediante llamadas recursivas. |
| 12. Patitas v1.0 | Integrar, probar y documentar el producto | Arquitectura modular y pruebas integradas | Organiza el proyecto, verifica sus componentes y facilita su mantenimiento. |

## 8. Justificación general de las decisiones algorítmicas

Las estructuras se seleccionaron según las necesidades de cada problema, evitando utilizar una sola estructura para todas las funcionalidades.

### 8.1. Lista enlazada para los historiales

Cada mascota necesita conservar una secuencia de atenciones que puede aumentar o modificarse.

La lista enlazada permite:

- Insertar al inicio en O(1).
- Insertar al final en O(1), gracias a la referencia a la cola.
- Buscar elementos en O(n).
- Recorrer el historial en orden.
- Insertar y eliminar elementos mediante modificaciones de enlaces.

### 8.2. Colas para la recepción

La recepción necesita respetar el orden de llegada y dar prioridad a las urgencias.

La utilización de dos colas permite separar los turnos generales de los urgentes.

Encolar y desencolar se realizan en O(1).

### 8.3. Pilas para el editor

Las operaciones de deshacer y rehacer necesitan recuperar la acción más reciente.

El principio LIFO de las pilas permite implementar este comportamiento de manera natural.

El editor utiliza una pila para deshacer y otra para rehacer.

### 8.4. Recursividad para el catálogo

El catálogo tiene categorías que contienen otras categorías y servicios.

La recursividad permite recorrer sus niveles sin establecer una cantidad fija de subcategorías.

También facilita la búsqueda de servicios, la construcción de rutas y el cálculo de paquetes.

### 8.5. Iteración y recursividad en las listas

El MiniReto 11 permitió comparar ambas técnicas.

Aunque las operaciones recursivas son claras y producen los mismos resultados, utilizan O(n) de espacio en la pila de llamadas.

Por esa razón se conservaron las versiones iterativas como oficiales para las operaciones de tamaño, costo y búsqueda.

## 9. Resultado final del MiniReto 12

Con la integración se consolidó Patitas v1.0 con los siguientes componentes:

- Cuatro estructuras fundamentales implementadas desde cero.
- Módulos de dominio separados de las estructuras.
- Registro clínico para múltiples mascotas.
- Recepción con prioridad de urgencias.
- Editor con deshacer y rehacer.
- Catálogo jerárquico con operaciones recursivas.
- Simulación integral de una jornada.
- Demostración general mediante `demo.js`.
- Archivo de pruebas integradas.
- README actualizado y documentación de complejidades.

### Conclusión

El MiniReto 12 permitió reunir los conocimientos desarrollados durante los once retos anteriores en un producto funcional.

Cada estructura de datos se eligió de acuerdo con el comportamiento requerido: listas enlazadas para los historiales, colas para la recepción, pilas para las acciones reversibles y recursividad para recorrer estructuras jerárquicas.

La validación final de las 23 pruebas integradas terminó con cero fallos. La demostración general también terminó correctamente y devolvió el código de salida cero.

El resultado es un proyecto organizado, probado y documentado, que demuestra cómo las estructuras de datos y los algoritmos pueden combinarse para resolver un problema de gestión veterinaria.

**Estado del proyecto: integración y documentación de Patitas v1.0 completadas.**
