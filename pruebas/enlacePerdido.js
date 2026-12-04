const Nodo = require("../src/estructuras/nodo");

function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// Misma cadena del historial de Lola
const nodo1 = new Nodo({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
const nodo2 = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const nodo3 = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
const cabeza = nodo1;

// Recorre la cadena, imprime y cuenta (sin índices ni arreglos)
function recorrer(cabeza) {
  let actual = cabeza;
  let atenciones = 0;
  let total = 0;
  while (actual !== null) {
    const atencion = actual.dato;
    console.log(`  ${atencion.fecha} - ${atencion.motivo} - ${pesos(atencion.costo)}`);
    atenciones++;
    total = total + atencion.costo;
    actual = actual.siguiente;
  }
  console.log(`  -> ${atenciones} atención(es), total ${pesos(total)}`);
}

console.log("Antes de perder el enlace:");
recorrer(cabeza);

// ¡Se "pierde" el enlace a propósito!
nodo1.siguiente = null;

console.log("\nDespués de perder el enlace:");
recorrer(cabeza);

// Los nodos 2 y 3 siguen en memoria solo porque este script los guarda en variables
console.log("\nnodo2 todavía existe en una variable:", nodo2.dato.motivo);
console.log("pero la cadena que parte de la cabeza ya no llega hasta él.");