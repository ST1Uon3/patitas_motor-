const Cola = require("../estructuras/cola");

// Tipos de turno válidos
const URGENCIA = "Urgencia";
const GENERAL = "General";

// Recepción con dos colas: las urgencias pasan antes que las consultas generales
class Recepcion {
  constructor() {
    this.urgencias = new Cola(); // FIFO entre urgencias
    this.generales = new Cola(); // FIFO entre consultas generales
  }

  // O(1): el turno se encola al final de la cola que le corresponde
  registrarLlegada(turno) {
    if (turno.tipo === URGENCIA) {
      this.urgencias.encolar(turno);
    } else if (turno.tipo === GENERAL) {
      this.generales.encolar(turno);
    } else {
      throw new Error(`Tipo de turno no válido: "${turno.tipo}" (usa "${URGENCIA}" o "${GENERAL}")`);
    }
  }

  // O(1): PRIORIDAD: primero las urgencias; si no hay, las generales; null si no hay nadie
  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar(); // devuelve null si la cola está vacía
  }

  // O(1): llamada SEGURA: si la sala está vacía avisa con un mensaje y no falla
  llamarSiguienteSeguro(avisar = console.log) {
    if (!this.hayEsperando()) {
      avisar("Aviso: la sala de espera está vacía, no hay a quién llamar.");
      return null; // sin errores: simplemente no hay nadie
    }
    return this.llamarSiguiente();
  }

  // O(1): ¿hay alguien esperando en alguna de las dos colas?
  hayEsperando() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }

  // O(1): cuántos esperan en total
  cantidadEsperando() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

Recepcion.URGENCIA = URGENCIA;
Recepcion.GENERAL = GENERAL;

module.exports = Recepcion;