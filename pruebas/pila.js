const Pila = require("../src/estructuras/pila");
const { comprobar, resumen } = require("./ayudas");

console.log("PILA VACÍA");
const vacia = new Pila();
comprobar("Una pila nueva está vacía", vacia.estaVacia() === true);
comprobar("tamanio() de una pila nueva es 0", vacia.tamanio() === 0);
comprobar("verTope() en pila vacía devuelve null", vacia.verTope() === null);
comprobar(
    "desapilar() en pila vacía devuelve null sin errores",
    vacia.desapilar() === null,
);
comprobar(
    "La pila sigue vacía después de desapilar",
    vacia.estaVacia() && vacia.tamanio() === 0 && vacia.tope === null,
);

console.log("\nORDEN LIFO");
const pila = new Pila();
pila.apilar("A");
pila.apilar("B");
pila.apilar("C");
comprobar("tamanio() es 3", pila.tamanio() === 3);
comprobar("verTope() muestra C (el último en entrar)", pila.verTope() === "C");
comprobar("verTope() no saca nada", pila.tamanio() === 3);
comprobar("Sale C", pila.desapilar() === "C");
comprobar("Sale B", pila.desapilar() === "B");
comprobar("Sale A", pila.desapilar() === "A");
comprobar(
    "Después de sacar todo, la pila está vacía",
    pila.estaVacia() && pila.tope === null,
);
comprobar("desapilar() otra vez devuelve null", pila.desapilar() === null);

console.log("\nREUTILIZAR Y VACIAR");
pila.apilar("X");
comprobar(
    "La pila vuelve a funcionar después de vaciarse",
    pila.verTope() === "X" && pila.tamanio() === 1,
);
pila.apilar("Y");
pila.apilar("Z");
pila.vaciar();
comprobar(
    "vaciar() deja la pila vacía",
    pila.estaVacia() && pila.tamanio() === 0 && pila.tope === null,
);
comprobar(
    "desapilar() después de vaciar devuelve null",
    pila.desapilar() === null,
);
pila.apilar("W");
comprobar(
    "Se puede apilar de nuevo después de vaciar",
    pila.verTope() === "W" && pila.tamanio() === 1,
);

resumen();

// Evidencia de O(1): el tiempo por operación no depende de cuántos elementos hay
console.log("\nEVIDENCIA O(1): tiempo por operación");
for (const n of [100000, 1000000]) {
    const grande = new Pila();
    const inicioApilar = performance.now();
    for (let i = 0; i < n; i++) grande.apilar(i);
    const msApilar = performance.now() - inicioApilar;

    const inicioDesapilar = performance.now();
    for (let i = 0; i < n; i++) grande.desapilar();
    const msDesapilar = performance.now() - inicioDesapilar;

    console.log(
        `n = ${n.toLocaleString("es-CO")}: apilar ${((msApilar * 1000) / n).toFixed(3)} µs c/u, desapilar ${((msDesapilar * 1000) / n).toFixed(3)} µs c/u`,
    );
}
