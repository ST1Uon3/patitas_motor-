const Nodo = require("./nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null; // primer nodo (null si la lista está vacía)
    this.cola = null;   // último nodo (null si la lista está vacía)
    this.tamanio = 0;   // cantidad de nodos
  }

    // O(1): usa la cola, no recorre la lista
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      // Lista vacía: el nuevo nodo es cabeza y cola a la vez
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo; // la cola vieja apunta al nuevo
      this.cola = nuevo;           // el nuevo pasa a ser la cola
    }
    this.tamanio++;
  }

  // O(1): solo toca la cabeza
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      // Lista vacía: el nuevo nodo es cabeza y cola a la vez
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza; // primero se engancha a la cabeza vieja
      this.cabeza = nuevo;           // y luego pasa a ser la cabeza
    }
    this.tamanio++;
  }

    // O(n): visita cada nodo una vez y ejecuta el callback con su dato
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n) en tiempo y O(n) en memoria: devuelve los datos en orden, útil para pruebas
  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  buscarUltimo(condicion) {
    let actual = this.cabeza;
    let encontrado = null;
    while (actual !== null) {
      if (condicion(actual.dato)) encontrado = actual.dato;
      actual = actual.siguiente;
    }
    return encontrado;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }
    if (actual === null) return false;

    const nuevo = new Nodo(dato);
    nuevo.siguiente = actual.siguiente;
    actual.siguiente = nuevo;
    if (this.cola === actual) this.cola = nuevo;
    this.tamanio++;
    return true;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }
    if (actual === null) return null;

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }
    if (this.cola === actual) this.cola = anterior;
    actual.siguiente = null;
    this.tamanio--;
    return actual.dato;
  }

  // O(1): no hay primer nodo
  estaVacia() {
    return this.cabeza === null;
  }

  // O(1): el contador se mantiene al día en cada inserción
  obtenerTamanio() {
    return this.tamanio;
  }


  // Cuenta los nodos mediante recursión.
  tamanioRecursivo() {
    return this._contarNodosRecursivo(this.cabeza);
  }

  _contarNodosRecursivo(nodo) {
    if (nodo === null) return 0;

    return 1 + this._contarNodosRecursivo(nodo.siguiente);
  }

  // Suma los costos de todas las atenciones mediante recursión.
  costoTotalRecursivo() {
    return this._sumarCostosRecursivo(this.cabeza);
  }

  _sumarCostosRecursivo(nodo) {
    if (nodo === null) return 0;

    return nodo.dato.costo + this._sumarCostosRecursivo(nodo.siguiente);
  }

  // Busca la primera atención que cumple la condición.
  buscarRecursivo(condicion) {
    return this._buscarRecursivo(this.cabeza, condicion);
  }

  _buscarRecursivo(nodo, condicion) {
    if (nodo === null) return null;

    if (condicion(nodo.dato)) {
      return nodo.dato;
    }

    return this._buscarRecursivo(nodo.siguiente, condicion);
  }

  // Imprime el historial desde la atención más reciente.
  imprimirAlReves() {
    this._imprimirAlRevesRecursivo(this.cabeza);
  }

  _imprimirAlRevesRecursivo(nodo) {
    if (nodo === null) return;

    this._imprimirAlRevesRecursivo(nodo.siguiente);

    console.log(nodo.dato);
  }

  
}

module.exports = ListaEnlazada;