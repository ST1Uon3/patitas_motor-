const ListaEnlazada = require("../estructuras/listaEnlazada");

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

    // Elimina la primera atención de la mascota que cumple la condición.
    // Si el historial queda vacío, la mascota sale del registro. Devuelve la atención o null.
    eliminarAtencion(mascota, condicion) {
        const historial = this.historiales.get(mascota);
        if (historial === undefined) {
            return null; // la mascota no tiene historial
        }
        const eliminada = historial.eliminar(condicion);
        if (historial.estaVacia()) {
            this.historiales.delete(mascota); // historial vacío: la mascota sale del registro
        }
        return eliminada;
    }

    // Devuelve una atención a su lugar: al inicio (anterior es null) o justo después de la anterior
    insertarAtencion(mascota, atencion, anterior) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada()); // se vuelve a crear el historial
        }
        const historial = this.historiales.get(mascota);
        if (anterior === null) {
            historial.agregarAlInicio(atencion);
        } else if (
            !historial.insertarDespuesDe((a) => a === anterior, atencion)
        ) {
            throw new Error(
                "No se encontró la atención anterior para restaurar el historial",
            );
        }
    }
}

module.exports = RegistroClinico;
