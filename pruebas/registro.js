const RegistroClinico = require("../src/dominio/registroClinico");
const { atencionesDigitalizadas } = require("../src/dominio/datos");
const { verificar, comprobar, resumen } = require("./ayudas");

// Solo las atenciones de una mascota, sin la propiedad mascota (como las guarda el registro)
function atencionesDe(mascota) {
    return atencionesDigitalizadas
        .filter((fila) => fila.mascota === mascota)
        .map(({ mascota: _, ...atencion }) => atencion);
}

const esVacunacion = (atencion) => atencion.motivo.includes("Vacunación");

// ===== registrarAtencion crea el historial si no existe =====
console.log("REGISTRAR ATENCIÓN");
const nuevo = new RegistroClinico();
comprobar(
    "Un registro nuevo no tiene mascotas",
    nuevo.cantidadMascotas() === 0,
);
comprobar(
    "obtenerHistorial de una mascota inexistente devuelve null",
    nuevo.obtenerHistorial("Rex (perro)") === null,
);

const primera = {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
};
const segunda = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
};
nuevo.registrarAtencion("Lola (gata)", primera);
comprobar(
    "registrarAtencion creó el historial de Lola",
    nuevo.cantidadMascotas() === 1,
);
verificar("Lola con 1 atención", nuevo.obtenerHistorial("Lola (gata)"), [
    primera,
]);
nuevo.registrarAtencion("Lola (gata)", segunda);
comprobar(
    "Una segunda atención no crea otro historial",
    nuevo.cantidadMascotas() === 1,
);
verificar(
    "La segunda atención va al final",
    nuevo.obtenerHistorial("Lola (gata)"),
    [primera, segunda],
);

// ===== Los datos de la tabla =====
console.log("\nDATOS DE LA TABLA");
const registro = new RegistroClinico();
registro.cargarAtenciones(atencionesDigitalizadas);
comprobar("Hay 3 mascotas", registro.cantidadMascotas() === 3);

const totales = {};
registro.paraCadaMascota((mascota, historial) => {
    verificar(
        `Historial de ${mascota} en orden cronológico`,
        historial,
        atencionesDe(mascota),
    );
    let total = 0;
    historial.recorrer((atencion) => {
        total += atencion.costo;
    });
    totales[mascota] = total;
});
comprobar("Costo total de Lola: $275.000", totales["Lola (gata)"] === 275000);
comprobar("Costo total de Toby: $265.000", totales["Toby (perro)"] === 265000);
comprobar("Costo total de Mía: $280.000", totales["Mía (gata)"] === 280000);

// ===== Última vacunación =====
console.log("\nÚLTIMA VACUNACIÓN");
const vacunaLola = registro
    .obtenerHistorial("Lola (gata)")
    .buscarUltimo(esVacunacion);
const vacunaToby = registro
    .obtenerHistorial("Toby (perro)")
    .buscarUltimo(esVacunacion);
const vacunaMia = registro
    .obtenerHistorial("Mía (gata)")
    .buscarUltimo(esVacunacion);
comprobar("Lola: 02/02", vacunaLola !== null && vacunaLola.fecha === "02/02");
comprobar("Toby: 05/04", vacunaToby !== null && vacunaToby.fecha === "05/04");
comprobar("Mía: sin registro (null)", vacunaMia === null);

// Si hay dos vacunaciones, buscar devuelve la primera y buscarUltimo la más reciente
const dosVacunas = new RegistroClinico();
dosVacunas.cargarAtenciones([
    {
        mascota: "Lola (gata)",
        fecha: "02/02",
        motivo: "Vacunación anual",
        veterinario: "Dra. Ríos",
        costo: 85000,
    },
    {
        mascota: "Lola (gata)",
        fecha: "20/05",
        motivo: "Limpieza dental",
        veterinario: "Dra. Ríos",
        costo: 150000,
    },
    {
        mascota: "Lola (gata)",
        fecha: "10/08",
        motivo: "Vacunación antirrábica",
        veterinario: "Dra. Ríos",
        costo: 60000,
    },
]);
const historialDos = dosVacunas.obtenerHistorial("Lola (gata)");
comprobar(
    "buscar devuelve la PRIMERA vacunación (02/02)",
    historialDos.buscar(esVacunacion).fecha === "02/02",
);
comprobar(
    "buscarUltimo devuelve la ÚLTIMA vacunación (10/08)",
    historialDos.buscarUltimo(esVacunacion).fecha === "10/08",
);

resumen();
