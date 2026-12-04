// Un nodo guarda un dato (la atención) y una flecha al siguiente nodo
class Nodo {
  constructor(dato) {
    this.dato = dato;      // la atención clínica
    this.siguiente = null; // todavía no apunta a nadie
  }
}

module.exports = Nodo;