const ListaEnlazada = require("./listaEnlazada");

class RegistroClinico {
    constructor() {
        // mascota -> ListaEnlazada con sus atenciones, en orden cronológico
        this.historiales = new Map();
    }

    // O(1): busca el historial en el Map y agrega la atención al final de la lista
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada()); // primera atención: se crea el historial
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    // Carga una tabla de filas { mascota, fecha, motivo, veterinario, costo }
    cargarAtenciones(filas) {
        for (const fila of filas) {
            const { mascota, ...atencion } = fila; // separa la mascota del resto de los datos
            this.registrarAtencion(mascota, atencion);
        }
    }

    // O(1): devuelve la ListaEnlazada de la mascota, o null si no existe
    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    // O(1): cuántas mascotas tienen historial
    cantidadMascotas() {
        return this.historiales.size;
    }

    // O(m): ejecuta el callback con cada mascota y su historial (m = mascotas)
    paraCadaMascota(callback) {
        for (const [mascota, historial] of this.historiales) {
            callback(mascota, historial);
        }
    }
}

module.exports = RegistroClinico;
