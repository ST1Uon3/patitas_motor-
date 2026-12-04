const Nodo = require("./nodo");

// Pila LIFO: el último en entrar es el primero en salir
class Pila {
    constructor() {
        this.tope = null; // nodo de arriba (null si la pila está vacía)
        this.cantidad = 0; // cantidad de elementos
    }

    // O(1): el nuevo nodo apunta al tope actual y pasa a ser el tope
    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope; // 1) se engancha al tope actual
        this.tope = nuevo; // 2) pasa a ser el tope
        this.cantidad++;
    }

    // O(1): saca el tope y lo devuelve; null si la pila está vacía (sin errores)
    desapilar() {
        if (this.tope === null) {
            return null; // pila vacía: no hay nada que sacar
        }
        const saliente = this.tope;
        this.tope = saliente.siguiente; // el siguiente pasa a ser el tope
        saliente.siguiente = null; // el nodo que salió se desconecta
        this.cantidad--;
        return saliente.dato;
    }

    // O(1): mira el tope SIN sacarlo
    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    // O(1): ¿no hay nada en la pila?
    estaVacia() {
        return this.tope === null;
    }

    // O(1): cuántos elementos hay
    tamanio() {
        return this.cantidad;
    }

    // O(1): suelta toda la pila de una vez (el recolector de basura libera los nodos)
    vaciar() {
        this.tope = null;
        this.cantidad = 0;
    }
}

module.exports = Pila;
