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
    if (JSON.stringify(lista.cabeza.dato) !== JSON.stringify(esperado[0])) {
      errores.push(`cabeza apunta a ${JSON.stringify(lista.cabeza.dato)}`);
    }
    if (lista.cola !== ultimo) {
      errores.push("cola no apunta al último nodo");
    }
    if (JSON.stringify(lista.cola.dato) !== JSON.stringify(esperado[esperado.length - 1])) {
      errores.push(`cola apunta a ${JSON.stringify(lista.cola.dato)}`);
    }
    if (lista.cola.siguiente !== null) {
      errores.push("cola.siguiente debe ser null");
    }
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

// Revisa una condición suelta (por ejemplo, lo que devuelve un método)
function comprobar(descripcion, condicion) {
  verificaciones++;
  if (!condicion) fallos++;
  console.log(`${condicion ? "OK   " : "FALLA"}  ${descripcion}`);
}

function resumen() {
  console.log(`\n${verificaciones} verificaciones, ${fallos} con fallas`);
  console.log(fallos === 0 ? "TODO OK" : "HAY FALLAS");
  process.exitCode = fallos === 0 ? 0 : 1;
}

module.exports = { verificar, comprobar, resumen };