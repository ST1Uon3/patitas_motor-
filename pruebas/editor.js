const Editor = require("../src/dominio/editor");
const { verificar, comprobar, resumen } = require("./ayudas");

const mascota = "Lola (gata)";

// Atenciones de prueba: el motivo es la etiqueta (A, B, C, D)
const A = {
    fecha: "02/02",
    motivo: "A",
    veterinario: "Dra. Ríos",
    costo: 85000,
};
const B = {
    fecha: "15/03",
    motivo: "B",
    veterinario: "Dr. Gómez",
    costo: 40000,
};
const C = {
    fecha: "20/05",
    motivo: "C",
    veterinario: "Dra. Ríos",
    costo: 150000,
};
const D = {
    fecha: "10/08",
    motivo: "D",
    veterinario: "Dr. Gómez",
    costo: 60000,
};

// Descripción esperada de una acción, con el mismo formato que usa el Editor
const d = (verbo, etiqueta) => `${verbo} ${etiqueta} (${mascota})`;

// Contenido de una pila, del tope hacia la base (se recorre desde el tope con un while)
function contenido(pila) {
    const descripciones = [];
    let actual = pila.tope;
    while (actual !== null) {
        descripciones.push(actual.dato.descripcion);
        actual = actual.siguiente;
    }
    return descripciones;
}

// Revisa el historial de la mascota y las dos pilas después de un paso
function revisar(
    titulo,
    editor,
    historialEsperado,
    deshacerEsperado,
    rehacerEsperado,
) {
    const historial = editor.registro.obtenerHistorial(mascota);
    if (historialEsperado.length === 0) {
        comprobar(
            `${titulo}: la mascota no tiene historial`,
            historial === null,
        );
    } else {
        verificar(`${titulo}: historial`, historial, historialEsperado);
    }
    comprobar(
        `${titulo}: pila de deshacer = [${deshacerEsperado.join(", ")}]`,
        JSON.stringify(contenido(editor.pilaDeshacer)) ===
            JSON.stringify(deshacerEsperado),
    );
    comprobar(
        `${titulo}: pila de rehacer = [${rehacerEsperado.join(", ")}]`,
        JSON.stringify(contenido(editor.pilaRehacer)) ===
            JSON.stringify(rehacerEsperado),
    );
}

// ===== SECUENCIA DEL ENUNCIADO =====
console.log(
    "SECUENCIA: agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C, rehacer",
);
const editor = new Editor();
revisar("Paso 0 (estado inicial)", editor, [], [], []);

editor.agregar(mascota, A);
revisar("Paso 1 (agregar A)", editor, [A], [d("agregar", "A")], []);

editor.agregar(mascota, B);
revisar(
    "Paso 2 (agregar B)",
    editor,
    [A, B],
    [d("agregar", "B"), d("agregar", "A")],
    [],
);

editor.eliminar(mascota, (atencion) => atencion.motivo === "A");
revisar(
    "Paso 3 (eliminar A)",
    editor,
    [B],
    [d("eliminar", "A"), d("agregar", "B"), d("agregar", "A")],
    [],
);

comprobar(
    "Paso 4: deshacer devuelve la descripción de lo que deshizo",
    editor.deshacer() === d("eliminar", "A"),
);
revisar(
    "Paso 4 (deshacer)",
    editor,
    [A, B],
    [d("agregar", "B"), d("agregar", "A")],
    [d("eliminar", "A")],
);

comprobar(
    "Paso 5: deshacer devuelve la descripción de lo que deshizo",
    editor.deshacer() === d("agregar", "B"),
);
revisar(
    "Paso 5 (deshacer)",
    editor,
    [A],
    [d("agregar", "A")],
    [d("agregar", "B"), d("eliminar", "A")],
);

comprobar(
    "Paso 6: rehacer devuelve la descripción de lo que rehizo",
    editor.rehacer() === d("agregar", "B"),
);
revisar(
    "Paso 6 (rehacer)",
    editor,
    [A, B],
    [d("agregar", "B"), d("agregar", "A")],
    [d("eliminar", "A")],
);

editor.agregar(mascota, C);
revisar(
    "Paso 7 (agregar C): la acción nueva vació rehacer",
    editor,
    [A, B, C],
    [d("agregar", "C"), d("agregar", "B"), d("agregar", "A")],
    [],
);

comprobar(
    "Paso 8: el último rehacer no hace nada (devuelve null)",
    editor.rehacer() === null,
);
revisar(
    "Paso 8 (rehacer)",
    editor,
    [A, B, C],
    [d("agregar", "C"), d("agregar", "B"), d("agregar", "A")],
    [],
);

// ===== PILAS VACÍAS =====
console.log("\nPILAS VACÍAS");
const nuevo = new Editor();
comprobar(
    "deshacer() con la pila vacía devuelve null sin errores",
    nuevo.deshacer() === null,
);
comprobar(
    "rehacer() con la pila vacía devuelve null sin errores",
    nuevo.rehacer() === null,
);
comprobar(
    "puedeDeshacer() y puedeRehacer() son false",
    nuevo.puedeDeshacer() === false && nuevo.puedeRehacer() === false,
);
comprobar(
    "Todavía no hay mascotas en el registro",
    nuevo.registro.cantidadMascotas() === 0,
);

// ===== ELIMINAR ALGO QUE NO EXISTE =====
console.log("\nELIMINAR ALGO QUE NO EXISTE");
const sinNada = new Editor();
comprobar(
    "eliminar() de una mascota sin historial devuelve null",
    sinNada.eliminar(mascota, () => true) === null,
);
sinNada.agregar(mascota, A);
comprobar(
    "eliminar() sin coincidencias devuelve null",
    sinNada.eliminar(mascota, (atencion) => atencion.motivo === "Z") === null,
);
comprobar(
    "Eliminar algo que no existe no registra ninguna acción",
    sinNada.pilaDeshacer.tamanio() === 1,
);

// ===== DESHACER UNA ELIMINACIÓN VUELVE AL MISMO LUGAR =====
console.log("\nELIMINAR EN EL MEDIO, EN LA COLA Y LA ÚNICA");
const medio = new Editor();
medio.agregar(mascota, A);
medio.agregar(mascota, B);
medio.agregar(mascota, C);
medio.eliminar(mascota, (atencion) => atencion.motivo === "B");
verificar(
    "Se eliminó B (del medio)",
    medio.registro.obtenerHistorial(mascota),
    [A, C],
);
medio.deshacer();
verificar(
    "Deshacer devolvió B a su lugar, entre A y C",
    medio.registro.obtenerHistorial(mascota),
    [A, B, C],
);
medio.rehacer();
verificar(
    "Rehacer volvió a eliminar B",
    medio.registro.obtenerHistorial(mascota),
    [A, C],
);

const cola = new Editor();
cola.agregar(mascota, A);
cola.agregar(mascota, B);
cola.agregar(mascota, C);
cola.eliminar(mascota, (atencion) => atencion.motivo === "C");
verificar("Se eliminó C (la última)", cola.registro.obtenerHistorial(mascota), [
    A,
    B,
]);
cola.deshacer();
verificar(
    "Deshacer devolvió C y la cola se actualizó",
    cola.registro.obtenerHistorial(mascota),
    [A, B, C],
);
cola.agregar(mascota, D);
verificar(
    "Se puede seguir agregando al final",
    cola.registro.obtenerHistorial(mascota),
    [A, B, C, D],
);

const unica = new Editor();
unica.agregar(mascota, A);
unica.eliminar(mascota, (atencion) => atencion.motivo === "A");
comprobar(
    "Al eliminar la única atención, la mascota sale del registro",
    unica.registro.cantidadMascotas() === 0,
);
unica.deshacer();
verificar(
    "Deshacer volvió a crear el historial",
    unica.registro.obtenerHistorial(mascota),
    [A],
);

const agregada = new Editor();
agregada.agregar(mascota, A);
agregada.deshacer();
comprobar(
    "Deshacer el primer agregar quita a la mascota del registro",
    agregada.registro.cantidadMascotas() === 0,
);
agregada.rehacer();
verificar(
    "Rehacer vuelve a crear el historial",
    agregada.registro.obtenerHistorial(mascota),
    [A],
);

resumen();
