const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const { verificar, comprobar, resumen } = require("./ayudas");

// Arma una lista con agregarAlFinal (esa operación ya se probó en lista.js)
function crear(datos) {
  const lista = new ListaEnlazada();
  for (const dato of datos) {
    lista.agregarAlFinal(dato);
  }
  return lista;
}

// Crea la condición "el dato es igual a valor"
const es = (valor) => (dato) => dato === valor;

// ===== LOS SEIS CASOS BORDE DEL PASO 4 =====
console.log("CASO 1: eliminar en una lista vacía");
const caso1 = new ListaEnlazada();
comprobar('eliminar(es("A")) devuelve null', caso1.eliminar(es("A")) === null);
verificar("Caso 1: la lista sigue vacía", caso1, []);

console.log("\nCASO 2: eliminar el único nodo");
const caso2 = crear(["A"]);
verificar("Caso 2: preparación", caso2, ["A"]);
comprobar('eliminar(es("A")) devuelve "A"', caso2.eliminar(es("A")) === "A");
verificar("Caso 2: cabeza y cola quedan en null", caso2, []);
caso2.agregarAlFinal("B");
verificar("Caso 2: la lista vuelve a funcionar después de vaciarse", caso2, ["B"]);

console.log("\nCASO 3: eliminar la cabeza");
const caso3 = crear(["A", "B", "C"]);
verificar("Caso 3: preparación", caso3, ["A", "B", "C"]);
comprobar('eliminar(es("A")) devuelve "A"', caso3.eliminar(es("A")) === "A");
verificar("Caso 3: la nueva cabeza es B", caso3, ["B", "C"]);

console.log("\nCASO 4: eliminar la cola");
const caso4 = crear(["A", "B", "C"]);
verificar("Caso 4: preparación", caso4, ["A", "B", "C"]);
comprobar('eliminar(es("C")) devuelve "C"', caso4.eliminar(es("C")) === "C");
verificar("Caso 4: la nueva cola es B", caso4, ["A", "B"]);
caso4.agregarAlFinal("D");
verificar("Caso 4: agregarAlFinal sigue funcionando", caso4, ["A", "B", "D"]);

console.log("\nCASO 5: eliminar algo que no existe");
const caso5 = crear(["A", "B", "C"]);
verificar("Caso 5: preparación", caso5, ["A", "B", "C"]);
comprobar('eliminar(es("Z")) devuelve null', caso5.eliminar(es("Z")) === null);
verificar("Caso 5: la lista no cambió", caso5, ["A", "B", "C"]);

console.log("\nCASO 6: insertar después de la cola");
const caso6 = crear(["A", "B", "C"]);
verificar("Caso 6: preparación", caso6, ["A", "B", "C"]);
comprobar('insertarDespuesDe(es("C"), "D") devuelve true', caso6.insertarDespuesDe(es("C"), "D") === true);
verificar("Caso 6: la cola se actualiza a D", caso6, ["A", "B", "C", "D"]);
caso6.agregarAlFinal("E");
verificar("Caso 6: agregarAlFinal sigue funcionando", caso6, ["A", "B", "C", "D", "E"]);

// ===== CASOS ADICIONALES =====
console.log("\nEXTRA: eliminar un nodo intermedio");
const extra1 = crear(["A", "B", "C"]);
comprobar('eliminar(es("B")) devuelve "B"', extra1.eliminar(es("B")) === "B");
verificar("Extra: A se salta a B", extra1, ["A", "C"]);

console.log("\nEXTRA: eliminar todos los nodos, uno por uno");
const extra2 = crear(["A", "B", "C"]);
extra2.eliminar(es("A"));
verificar("Extra: sin A", extra2, ["B", "C"]);
extra2.eliminar(es("C"));
verificar("Extra: sin C", extra2, ["B"]);
extra2.eliminar(es("B"));
verificar("Extra: sin B (vacía)", extra2, []);

console.log("\nEXTRA: insertar en el medio y después de la cabeza");
const extra3 = crear(["A", "C"]);
comprobar('insertarDespuesDe(es("A"), "B") devuelve true', extra3.insertarDespuesDe(es("A"), "B") === true);
verificar("Extra: B quedó entre A y C", extra3, ["A", "B", "C"]);

console.log("\nEXTRA: insertar cuando no hay dónde");
const extra4 = new ListaEnlazada();
comprobar("insertarDespuesDe en lista vacía devuelve false", extra4.insertarDespuesDe(es("A"), "B") === false);
verificar("Extra: la lista vacía no cambió", extra4, []);
const extra5 = crear(["A", "B"]);
comprobar("insertarDespuesDe con condición que no existe devuelve false", extra5.insertarDespuesDe(es("Z"), "X") === false);
verificar("Extra: la lista no cambió", extra5, ["A", "B"]);

console.log("\nEXTRA: eliminar solo el primero cuando hay duplicados");
const extra6 = crear(["A", "B", "B", "C"]);
extra6.eliminar(es("B"));
verificar("Extra: quedó un B", extra6, ["A", "B", "C"]);

console.log("\nBÚSQUEDA");
const busqueda = crear(["A", "B", "C"]);
comprobar('buscar(es("B")) devuelve "B"', busqueda.buscar(es("B")) === "B");
comprobar('buscar(es("Z")) devuelve null', busqueda.buscar(es("Z")) === null);
comprobar("buscar en lista vacía devuelve null", new ListaEnlazada().buscar(es("A")) === null);
verificar("La búsqueda no modifica la lista", busqueda, ["A", "B", "C"]);

const registros = crear([
  { id: 1, tipo: "vacuna" },
  { id: 2, tipo: "peso" },
  { id: 3, tipo: "vacuna" },
]);
const esVacuna = (registro) => registro.tipo === "vacuna";
comprobar("buscar devuelve la PRIMERA vacuna (id 1)", registros.buscar(esVacuna).id === 1);
comprobar("buscarUltimo devuelve la ÚLTIMA vacuna (id 3)", registros.buscarUltimo(esVacuna).id === 3);
comprobar("buscarUltimo sin coincidencias devuelve null", registros.buscarUltimo((r) => r.tipo === "cirugía") === null);

// ===== DEMOSTRACIÓN: corregir el historial de Lola =====
console.log("\nDEMOSTRACIÓN: correcciones del historial de Lola");
const vacunacion1 = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const desparasitacion = { fecha: "28/02", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 30000 };
const control = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const limpieza = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };
const vacunacion2 = { fecha: "10/08", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };

function imprimir(titulo, lista) {
  console.log(titulo);
  let costo = 0;
  lista.recorrer((atencion) => {
    console.log(`  ${atencion.fecha} - ${atencion.motivo} - ${atencion.veterinario} - $${atencion.costo.toLocaleString("es-CO")}`);
    costo += atencion.costo;
  });
  console.log(`  Total: $${costo.toLocaleString("es-CO")} (${lista.obtenerTamanio()} atenciones)\n`);
}

// Como llegó de la digitalización: el control de peso está duplicado y falta la desparasitación
const historial = crear([vacunacion1, control, { ...control }, limpieza, vacunacion2]);
imprimir("Como llegó de la digitalización:", historial);

// Falta una atención que va entre el 02/02 y el 15/03
historial.insertarDespuesDe((a) => a.fecha === "02/02", desparasitacion);
// El control de peso está duplicado: se elimina solo el primero
historial.eliminar((a) => a.fecha === "15/03");
imprimir("Historial corregido:", historial);

const ultimaVacuna = historial.buscarUltimo((a) => a.motivo === "Vacunación");
console.log(`Última vacunación: ${ultimaVacuna.fecha} con ${ultimaVacuna.veterinario}`);
verificar("Historial corregido", historial, [vacunacion1, desparasitacion, control, limpieza, vacunacion2]);

resumen();