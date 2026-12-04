const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const RegistroClinico = require("../src/dominio/registroClinico");
const { atencionesDigitalizadas } = require("../src/dominio/datos");

let verificaciones = 0;
let fallos = 0;

function comprobar(descripcion, condicion) {
    verificaciones++;

    if (!condicion) fallos++;

    console.log(`${condicion ? "OK   " : "FALLA"} ${descripcion}`);
}

// Versión iterativa de conteo para comparar los resultados.
function tamanioIterativo(historial) {
    let cantidad = 0;
    let actual = historial.cabeza;

    while (actual !== null) {
        cantidad++;
        actual = actual.siguiente;
    }

    return cantidad;
}

// Versión iterativa de suma de costos.
function costoTotalIterativo(historial) {
    let total = 0;
    let actual = historial.cabeza;

    while (actual !== null) {
        total += actual.dato.costo;
        actual = actual.siguiente;
    }

    return total;
}

// Captura lo que imprime imprimirAlReves para verificar el orden.
function capturarImpresionInversa(historial) {
    const impresos = [];
    const logOriginal = console.log;

    console.log = (dato) => impresos.push(dato);

    try {
        historial.imprimirAlReves();
    } finally {
        console.log = logOriginal;
    }

    return impresos;
}

// Cargar los historiales reales de Patitas.
const registro = new RegistroClinico();
registro.cargarAtenciones(atencionesDigitalizadas);

const mascotas = ["Lola (gata)", "Toby (perro)", "Mía (gata)"];

const esVacunacion = (atencion) => atencion.motivo.includes("Vacunación");

// ===== COMPARACIÓN CON LOS HISTORIALES REALES =====

console.log("=== COMPARACIÓN CON LOS HISTORIALES REALES ===");

for (const mascota of mascotas) {
    const historial = registro.obtenerHistorial(mascota);

    comprobar(
        `${mascota}: tamaño recursivo = tamaño iterativo`,
        historial.tamanioRecursivo() === tamanioIterativo(historial),
    );

    comprobar(
        `${mascota}: costo recursivo = costo iterativo`,
        historial.costoTotalRecursivo() === costoTotalIterativo(historial),
    );

    comprobar(
        `${mascota}: búsqueda recursiva = búsqueda iterativa`,
        historial.buscarRecursivo(esVacunacion) ===
            historial.buscar(esVacunacion),
    );

    comprobar(
        `${mascota}: impresión inversa correcta`,
        JSON.stringify(capturarImpresionInversa(historial)) ===
            JSON.stringify(historial.aArreglo().reverse()),
    );

    comprobar(
        `${mascota}: búsqueda inexistente devuelve null`,
        historial.buscarRecursivo(
            (atencion) => atencion.motivo === "Servicio inexistente",
        ) === null,
    );
}

// ===== DEMOSTRACIÓN DEL HISTORIAL INVERSO =====

console.log("\n=== HISTORIALES EN ORDEN INVERSO ===");

for (const mascota of mascotas) {
    console.log(`\n${mascota}:`);

    registro.obtenerHistorial(mascota).imprimirAlReves();
}

// ===== PRUEBA DE DESBORDAMIENTO DE PILA =====

console.log("\n=== PRUEBA DE DESBORDAMIENTO DE PILA ===");

const listaGrande = new ListaEnlazada();

for (let i = 1; i <= 100000; i++) {
    listaGrande.agregarAlFinal({
        fecha: `Atención ${i}`,
        motivo: "Control generado",
        veterinario: "Equipo Patitas",
        costo: 1000,
    });
}

console.log(`Atenciones generadas: ${listaGrande.obtenerTamanio()}`);

try {
    const resultado = listaGrande.tamanioRecursivo();

    console.log(`Tamaño recursivo: ${resultado}`);

    comprobar("La recursión completó los 100.000 nodos", resultado === 100000);
} catch (error) {
    if (error instanceof RangeError) {
        console.log(`Error capturado: ${error.name}: ${error.message}`);

        comprobar("100.000 nodos provocan desbordamiento de la pila", true);
    } else {
        throw error;
    }
}

// ===== RESULTADO FINAL =====

console.log(`\n${verificaciones} verificaciones, ${fallos} con fallas`);

console.log(fallos === 0 ? "TODO OK" : "HAY FALLAS");

process.exitCode = fallos === 0 ? 0 : 1;
