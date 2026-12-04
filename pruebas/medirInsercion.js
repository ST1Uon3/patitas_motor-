const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const Nodo = require("../src/estructuras/nodo");

// Versión lenta, solo para comparar: recorre toda la lista para llegar al final (O(n))
function agregarAlFinalRecorriendo(lista, dato) {
  const nuevo = new Nodo(dato);
  if (lista.cabeza === null) {
    lista.cabeza = nuevo;
    lista.cola = nuevo;
  } else {
    let actual = lista.cabeza;
    while (actual.siguiente !== null) {
      actual = actual.siguiente;
    }
    actual.siguiente = nuevo;
    lista.cola = nuevo;
  }
  lista.tamanio++;
}

function medirMs(ejecutar) {
  const inicio = performance.now();
  ejecutar();
  return performance.now() - inicio;
}

console.log("agregarAlFinal con cola (O(1) cada una): se agregan n elementos");
const filasRapida = [];
for (const n of [10000, 100000, 1000000]) {
  const lista = new ListaEnlazada();
  const ms = medirMs(() => {
    for (let i = 0; i < n; i++) lista.agregarAlFinal(i);
  });
  filasRapida.push({
    n: n.toLocaleString("es-CO"),
    "tiempo total (ms)": Number(ms.toFixed(2)),
    "tiempo por inserción (µs)": Number(((ms * 1000) / n).toFixed(3)),
  });
}
console.table(filasRapida);

console.log("Versión que recorre la lista (O(n) cada una): se agregan n elementos");
const filasLenta = [];
let anterior = null;
for (const n of [5000, 10000, 20000]) {
  const lista = new ListaEnlazada();
  const ms = medirMs(() => {
    for (let i = 0; i < n; i++) agregarAlFinalRecorriendo(lista, i);
  });
  filasLenta.push({
    n: n.toLocaleString("es-CO"),
    "tiempo total (ms)": Number(ms.toFixed(2)),
    "veces más que antes": anterior === null ? "-" : (ms / anterior).toFixed(2),
  });
  anterior = ms;
}
console.table(filasLenta);