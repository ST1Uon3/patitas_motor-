const Nodo = require("../src/estructuras/nodo");

// Formato en pesos colombianos: 85000 -> "$85.000"
function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// ===== PASO 3: las atenciones de Lola y sus nodos =====
const vacunacion = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const controlPeso = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const limpiezaDental = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

const nodo1 = new Nodo(vacunacion);
const nodo2 = new Nodo(controlPeso);
const nodo3 = new Nodo(limpiezaDental);

// ===== PASO 4: enlazar en orden cronológico =====
nodo1.siguiente = nodo2; // vacunación -> control de peso
nodo2.siguiente = nodo3; // control de peso -> limpieza dental
// nodo3.siguiente se queda en null: es el último

const cabeza = nodo1; // la puerta de entrada a la lista

// ===== PASO 5: recorrer con while =====
console.log("HISTORIAL CLÍNICO DE LOLA (gata, 4 años)");

let actual = cabeza;
while (actual !== null) {
  const atencion = actual.dato;
  console.log(`${atencion.fecha} - ${atencion.motivo} - ${atencion.veterinario} - ${pesos(atencion.costo)}`);
  actual = actual.siguiente; // avanzar al siguiente nodo
}

// Segundo recorrido: costo total del historial
let total = 0;
actual = cabeza; // volver a empezar desde la cabeza
while (actual !== null) {
  total = total + actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`\nCosto total del historial: ${pesos(total)}`);