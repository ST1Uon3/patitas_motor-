const Nodo = require("./nodo");

// Cola FIFO: el primero que llega es el primero que sale
class Cola {
    constructor() {
        this.frente = null; // nodo que sale primero (null si la cola está vacía)
        this.final = null; // nodo que llegó último (null si la cola está vacía)
        this.cantidad = 0; // cantidad de elementos en la cola
    }

    // O(1): agrega al FINAL de la fila, sin recorrer nada
    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.final === null) {
            // Cola vacía: el nuevo nodo es frente y final a la vez
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo; // el último actual apunta al nuevo
            this.final = nuevo; // el nuevo pasa a ser el último
        }
        this.cantidad++;
    }

    // O(1): saca el FRENTE de la fila. Devuelve el dato, o null si no hay nadie
    desencolar() {
        if (this.frente === null) {
            return null; // cola vacía: no hay error, solo null
        }
        const saliente = this.frente; // 1) se guarda el nodo que sale
        this.frente = saliente.siguiente; // 2) el frente avanza al siguiente
        if (this.frente === null) {
            this.final = null; // la cola quedó vacía: final también es null
        }
        saliente.siguiente = null; // 3) se desconecta el nodo que salió
        this.cantidad--;
        return saliente.dato;
    }

    // O(1): mira quién sigue SIN sacarlo de la fila
    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    // O(1): ¿no hay nadie esperando?
    estaVacia() {
        return this.frente === null;
    }

    // O(1): cuántos esperan
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
