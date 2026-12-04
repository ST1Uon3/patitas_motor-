const RegistroClinico = require("./registroClinico");
const { atencionesDigitalizadas } = require("./datos");

const ANCHO = 52;

// 85000 -> "$85.000"
function pesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

// Condición para buscar: ¿la atención es una vacunación?
const esVacunacion = (atencion) => atencion.motivo.includes("Vacunación");

// Imprime el historial de una mascota y devuelve su costo total
function imprimirHistorial(mascota, historial) {
    console.log(`\n${mascota.toUpperCase()}`);
    console.log("-".repeat(ANCHO));

    let costoTotal = 0;
    historial.recorrer((atencion) => {
        console.log(
            `${atencion.fecha}  ${atencion.motivo.padEnd(24)} ${atencion.veterinario.padEnd(10)} ${pesos(atencion.costo).padStart(10)}`,
        );
        costoTotal += atencion.costo;
    });

    console.log("-".repeat(ANCHO));
    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${pesos(costoTotal)}`);

    // PASO 4: última vacunación, con búsqueda (sin índices)
    const vacunacion = historial.buscar(esVacunacion);
    const texto = vacunacion
        ? `${vacunacion.fecha} (${vacunacion.motivo}, ${vacunacion.veterinario})`
        : "sin registro";
    console.log(`Última vacunación: ${texto}`);

    return costoTotal;
}

// ===== Cargar los datos digitalizados =====
const registro = new RegistroClinico();
registro.cargarAtenciones(atencionesDigitalizadas);

// ===== Reporte =====
console.log("=".repeat(ANCHO));
console.log("  CLÍNICA PATITAS - HISTORIAL DE MASCOTAS (v1.0)");
console.log("=".repeat(ANCHO));

let totalClinica = 0;
let totalAtenciones = 0;
registro.paraCadaMascota((mascota, historial) => {
    totalClinica += imprimirHistorial(mascota, historial);
    totalAtenciones += historial.obtenerTamanio();
});

console.log(`\n${"=".repeat(ANCHO)}`);
console.log(
    `Mascotas: ${registro.cantidadMascotas()}   Atenciones: ${totalAtenciones}   Total: ${pesos(totalClinica)}`,
);
