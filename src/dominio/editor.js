const RegistroClinico = require("./registroClinico");
const Pila = require("../estructuras/pila");

// Busca la primera atención que cumple la condición y la atención que está justo antes
// (anterior es null si es la primera). Devuelve null si no hay ninguna.
function buscarConAnterior(historial, condicion) {
    let anterior = null;
    let hallazgo = null;
    historial.recorrer((atencion) => {
        if (hallazgo !== null) return; // ya se encontró: se ignora el resto del recorrido
        if (condicion(atencion)) {
            hallazgo = { atencion, anterior };
        } else {
            anterior = atencion;
        }
    });
    return hallazgo;
}

// Editor del registro clínico con deshacer y rehacer (dos pilas)
class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila(); // acciones hechas, la última arriba
        this.pilaRehacer = new Pila(); // acciones deshechas, la última deshecha arriba
    }

    // Agrega una atención al final del historial de la mascota (acción reversible)
    agregar(mascota, atencion) {
        this.ejecutar({
            descripcion: `agregar ${atencion.motivo} (${mascota})`,
            aplicar: () => this.registro.registrarAtencion(mascota, atencion),
            revertir: () =>
                this.registro.eliminarAtencion(mascota, (a) => a === atencion),
        });
    }

    // Elimina la primera atención que cumple la condición. Devuelve la atención o null
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null; // no hay historial: no se registra ninguna acción
        }
        const hallazgo = buscarConAnterior(historial, condicion);
        if (hallazgo === null) {
            return null; // no hay nada que eliminar: no se registra ninguna acción
        }
        const { atencion, anterior } = hallazgo;
        this.ejecutar({
            descripcion: `eliminar ${atencion.motivo} (${mascota})`,
            aplicar: () =>
                this.registro.eliminarAtencion(mascota, (a) => a === atencion),
            revertir: () =>
                this.registro.insertarAtencion(mascota, atencion, anterior),
        });
        return atencion;
    }

    // PASO 3 y 4: aplica una acción nueva, la guarda para deshacer y BORRA el futuro
    ejecutar(accion) {
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.vaciar(); // REGLA: una acción nueva vacía la pila de rehacer
    }

    // Pilas O(1); revertir cuesta O(k) en el peor caso (k = atenciones de la mascota): revierte la última acción y la pasa a la pila de rehacer.
    // Devuelve la descripción de lo que deshizo, o null si no había nada que deshacer
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            return null; // pila vacía: no hace nada y no produce errores
        }
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return accion.descripcion;
    }

    // Pilas O(1); aplicar cuesta O(k) en el peor caso (k = atenciones de la mascota): vuelve a aplicar la última acción deshecha y la devuelve a la pila de deshacer.
    // Devuelve la descripción de lo que rehizo, o null si no había nada que rehacer
    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            return null; // pila vacía: no hace nada y no produce errores
        }
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return accion.descripcion;
    }

    puedeDeshacer() {
        return !this.pilaDeshacer.estaVacia();
    }

    puedeRehacer() {
        return !this.pilaRehacer.estaVacia();
    }
}

module.exports = Editor;
