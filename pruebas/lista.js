const ListaEnlazada = require("../src/estructuras/listaEnlazada");

let verificaciones = 0;
let fallos = 0;

// Revisa orden de los datos, cabeza, cola y tamanio después de una operación
function verificar(descripcion, lista, esperado) {
  const errores = [];
  const reales = lista.aArreglo();

  // Cuenta los nodos reales y encuentra el último, recorriendo desde la cabeza
  let contador = 0;
  let ultimo = null;
  let actual = lista.cabeza;
  while (actual !== null) {
    contador++;
    ultimo = actual;
    actual = actual.siguiente;
  }

  if (JSON.stringify(reales) !== JSON.stringify(esperado)) {
    errores.push(`datos ${JSON.stringify(reales)} en vez de ${JSON.stringify(esperado)}`);
  }
  if (lista.tamanio !== contador) {
    errores.push(`tamanio vale ${lista.tamanio} pero hay ${contador} nodos`);
  }
  if (esperado.length === 0) {
    if (lista.cabeza !== null || lista.cola !== null) {
      errores.push("lista vacía: cabeza y cola deben ser null");
    }
  } else if (lista.cabeza === null || lista.cola === null) {
    errores.push("cabeza o cola son null en una lista con datos");
  } else {
    if (lista.cabeza.dato !== esperado[0]) errores.push(`cabeza apunta a ${lista.cabeza.dato}`);
    if (lista.cola !== ultimo) errores.push("cola no apunta al último nodo");
    if (lista.cola.siguiente !== null) errores.push("cola.siguiente debe ser null");
    if (esperado.length === 1 && lista.cabeza !== lista.cola) {
      errores.push("con un solo nodo, cabeza y cola deben ser el mismo nodo");
    }
  }
  if (lista.estaVacia() !== (esperado.length === 0)) errores.push("estaVacia() incorrecto");
  if (lista.obtenerTamanio() !== esperado.length) errores.push("obtenerTamanio() incorrecto");

  verificaciones++;
  if (errores.length > 0) fallos++;
  console.log(`${errores.length === 0 ? "OK   " : "FALLA"}  ${descripcion}  ->  ${JSON.stringify(reales)}  (tamanio ${lista.tamanio})`);
  for (const error of errores) {
    console.log(`        - ${error}`);
  }
}

// Arma una lista con agregarAlFinal, verificando después de cada operación
function armar(nombreCaso, datos) {
  const lista = new ListaEnlazada();
  verificar(`${nombreCaso}: lista nueva`, lista, []);
  const acumulado = [];
  for (const dato of datos) {
    lista.agregarAlFinal(dato);
    acumulado.push(dato);
    verificar(`${nombreCaso}: preparación agregarAlFinal("${dato}")`, lista, [...acumulado]);
  }
  return lista;
}

// ===== LOS SEIS CASOS DEL DIBUJO =====
console.log("CASO 1: agregarAlFinal en una lista vacía");
const lista1 = armar("Caso 1", []);
lista1.agregarAlFinal("A");
verificar('Caso 1: agregarAlFinal("A")', lista1, ["A"]);

console.log("\nCASO 2: agregarAlFinal en una lista con un nodo");
const lista2 = armar("Caso 2", ["A"]);
lista2.agregarAlFinal("B");
verificar('Caso 2: agregarAlFinal("B")', lista2, ["A", "B"]);

console.log("\nCASO 3: agregarAlFinal en una lista con varios nodos");
const lista3 = armar("Caso 3", ["A", "B", "C"]);
lista3.agregarAlFinal("D");
verificar('Caso 3: agregarAlFinal("D")', lista3, ["A", "B", "C", "D"]);

console.log("\nCASO 4: agregarAlInicio en una lista vacía");
const lista4 = armar("Caso 4", []);
lista4.agregarAlInicio("A");
verificar('Caso 4: agregarAlInicio("A")', lista4, ["A"]);

console.log("\nCASO 5: agregarAlInicio en una lista con un nodo");
const lista5 = armar("Caso 5", ["A"]);
lista5.agregarAlInicio("N");
verificar('Caso 5: agregarAlInicio("N")', lista5, ["N", "A"]);

console.log("\nCASO 6: agregarAlInicio en una lista con varios nodos");
const lista6 = armar("Caso 6", ["A", "B", "C"]);
lista6.agregarAlInicio("N");
verificar('Caso 6: agregarAlInicio("N")', lista6, ["N", "A", "B", "C"]);

// ===== CASO EXTRA: operaciones mezcladas =====
console.log("\nCASO EXTRA: operaciones mezcladas");
const mezcla = new ListaEnlazada();
mezcla.agregarAlInicio("B");
verificar('Extra: agregarAlInicio("B")', mezcla, ["B"]);
mezcla.agregarAlInicio("A");
verificar('Extra: agregarAlInicio("A")', mezcla, ["A", "B"]);
mezcla.agregarAlFinal("C");
verificar('Extra: agregarAlFinal("C")', mezcla, ["A", "B", "C"]);
mezcla.agregarAlFinal("D");
verificar('Extra: agregarAlFinal("D")', mezcla, ["A", "B", "C", "D"]);

// ===== DEMOSTRACIÓN: historial de Lola con atenciones reales y un callback =====
console.log("\nDEMOSTRACIÓN: historial de Lola");
const historial = new ListaEnlazada();
historial.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
historial.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
// Atención antigua que se digitaliza desde papel: va al inicio
historial.agregarAlInicio({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });

let costoTotal = 0;
historial.recorrer((atencion) => {
  console.log(`${atencion.fecha} - ${atencion.motivo} - ${atencion.veterinario}`);
  costoTotal += atencion.costo;
});
console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")} en ${historial.obtenerTamanio()} atenciones`);

// ===== RESULTADO =====
console.log(`\n${verificaciones} verificaciones, ${fallos} con fallas`);
console.log(fallos === 0 ? "TODO OK" : "HAY FALLAS");
process.exitCode = fallos === 0 ? 0 : 1;