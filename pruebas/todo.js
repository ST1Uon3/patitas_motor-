const assert = require("node:assert/strict");

const Nodo = require("../src/estructuras/nodo");
const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const Cola = require("../src/estructuras/cola");
const Pila = require("../src/estructuras/pila");

let verificaciones = 0;
let fallos = 0;

// Ejecuta una prueba y registra su resultado.
function probar(descripcion, prueba) {
    verificaciones++;

    try {
        prueba();
        console.log(`OK    ${descripcion}`);
    } catch (error) {
        fallos++;
        console.log(`FALLA ${descripcion}`);
        console.log(`      ${error.message}`);
    }
}

console.log("==================================================");
console.log("       PRUEBAS INTEGRADAS - PATITAS v1.0");
console.log("==================================================");

// ==================================================
// 1. PRUEBAS DE NODO
// ==================================================

console.log("\n1. ESTRUCTURA NODO");

probar("Crear un nodo con un dato", () => {
    const nodo = new Nodo("Lola");
    assert.equal(nodo.dato, "Lola");
});

probar("Un nodo nuevo no tiene siguiente", () => {
    const nodo = new Nodo("Toby");
    assert.equal(nodo.siguiente, null);
});

probar("Enlazar dos nodos correctamente", () => {
    const primero = new Nodo("Lola");
    const segundo = new Nodo("Toby");

    primero.siguiente = segundo;

    assert.equal(primero.siguiente, segundo);
    assert.equal(primero.siguiente.dato, "Toby");
});

// ==================================================
// 2. PRUEBAS DE LISTA ENLAZADA
// ==================================================

console.log("\n2. ESTRUCTURA LISTA ENLAZADA");

probar("Una lista nueva está vacía", () => {
    const lista = new ListaEnlazada();

    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.obtenerTamanio(), 0);
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
});

probar("Agregar un elemento al final", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Lola");

    assert.deepEqual(lista.aArreglo(), ["Lola"]);
    assert.equal(lista.tamanio, 1);
    assert.equal(lista.cabeza, lista.cola);
});

probar("Agregar elementos al inicio y al final", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlInicio("Lola");
    lista.agregarAlFinal("Mía");

    assert.deepEqual(lista.aArreglo(), ["Lola", "Toby", "Mía"]);
    assert.equal(lista.obtenerTamanio(), 3);
});

probar("Buscar un elemento existente", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Lola");
    lista.agregarAlFinal("Toby");

    const encontrado = lista.buscar((dato) => dato === "Toby");

    assert.ok(encontrado);
    assert.equal(encontrado, "Toby");
});

probar("Buscar un elemento inexistente", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Lola");

    assert.equal(lista.buscar((dato) => dato === "Rocky"), null);
});

probar("Recorrer todos los elementos en orden", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Lola");
    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Mía");

    const resultado = [];

    lista.recorrer((dato) => resultado.push(dato));

    assert.deepEqual(resultado, ["Lola", "Toby", "Mía"]);
});

probar("Recorrer una lista vacía sin errores", () => {
    const lista = new ListaEnlazada();
    const resultado = [];

    lista.recorrer((dato) => resultado.push(dato));

    assert.deepEqual(resultado, []);
});

// ==================================================
// 3. PRUEBAS DE COLA
// ==================================================

console.log("\n3. ESTRUCTURA COLA");

probar("Una cola nueva está vacía", () => {
    const cola = new Cola();

    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.tamanio(), 0);
    assert.equal(cola.verFrente(), null);
});

probar("Desencolar una cola vacía devuelve null", () => {
    const cola = new Cola();

    assert.equal(cola.desencolar(), null);
    assert.equal(cola.estaVacia(), true);
});

probar("Encolar un elemento establece frente y final", () => {
    const cola = new Cola();

    cola.encolar("Lola");

    assert.equal(cola.verFrente(), "Lola");
    assert.equal(cola.frente.dato, "Lola");
    assert.equal(cola.final.dato, "Lola");
    assert.equal(cola.tamanio(), 1);
});

probar("La cola respeta el orden FIFO", () => {
    const cola = new Cola();

    cola.encolar("Lola");
    cola.encolar("Toby");
    cola.encolar("Mía");

    assert.equal(cola.desencolar(), "Lola");
    assert.equal(cola.desencolar(), "Toby");
    assert.equal(cola.desencolar(), "Mía");
});

probar("La cola queda correctamente vacía después de extraer todo", () => {
    const cola = new Cola();

    cola.encolar("Lola");
    cola.desencolar();

    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.tamanio(), 0);
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
});

probar("La cola puede reutilizarse después de quedar vacía", () => {
    const cola = new Cola();

    cola.encolar("Lola");
    cola.desencolar();
    cola.encolar("Toby");

    assert.equal(cola.verFrente(), "Toby");
    assert.equal(cola.desencolar(), "Toby");
});

// ==================================================
// 4. PRUEBAS DE PILA
// ==================================================

console.log("\n4. ESTRUCTURA PILA");

probar("Una pila nueva está vacía", () => {
    const pila = new Pila();

    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.tamanio(), 0);
    assert.equal(pila.verTope(), null);
});

probar("Desapilar una pila vacía devuelve null", () => {
    const pila = new Pila();

    assert.equal(pila.desapilar(), null);
    assert.equal(pila.estaVacia(), true);
});

probar("Apilar elementos establece el tope", () => {
    const pila = new Pila();

    pila.apilar("Lola");
    pila.apilar("Toby");

    assert.equal(pila.verTope(), "Toby");
    assert.equal(pila.tamanio(), 2);
});

probar("La pila respeta el orden LIFO", () => {
    const pila = new Pila();

    pila.apilar("Lola");
    pila.apilar("Toby");
    pila.apilar("Mía");

    assert.equal(pila.desapilar(), "Mía");
    assert.equal(pila.desapilar(), "Toby");
    assert.equal(pila.desapilar(), "Lola");
});

probar("La pila queda vacía después de extraer todo", () => {
    const pila = new Pila();

    pila.apilar("Lola");
    pila.desapilar();

    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.tamanio(), 0);
    assert.equal(pila.tope, null);
});

probar("Vaciar elimina todos los elementos", () => {
    const pila = new Pila();

    pila.apilar("Lola");
    pila.apilar("Toby");
    pila.apilar("Mía");
    pila.vaciar();

    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.tamanio(), 0);
    assert.equal(pila.verTope(), null);
});

probar("La pila puede reutilizarse después de vaciarse", () => {
    const pila = new Pila();

    pila.apilar("Lola");
    pila.vaciar();
    pila.apilar("Toby");

    assert.equal(pila.verTope(), "Toby");
    assert.equal(pila.tamanio(), 1);
});

// ==================================================
// RESULTADO FINAL
// ==================================================

console.log("\n==================================================");
console.log("              RESULTADO FINAL");
console.log("==================================================");

console.log(`Verificaciones realizadas: ${verificaciones}`);
console.log(`Verificaciones fallidas:   ${fallos}`);
console.log(`Verificaciones exitosas:   ${verificaciones - fallos}`);

if (fallos === 0) {
    console.log("\nTODAS LAS PRUEBAS FUERON EXITOSAS.");
} else {
    console.log("\nSE DETECTARON ERRORES EN LAS PRUEBAS.");
}

console.log("==================================================");

process.exitCode = fallos === 0 ? 0 : 1;

