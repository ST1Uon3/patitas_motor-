const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("./src/dominio/catalogo");

const { llegadasSabado } = require("./src/dominio/llegadasSabado");
const { simularJornada } = require("./src/dominio/simulacion");
const { atencionesDigitalizadas } = require("./src/dominio/datos");
const RegistroClinico = require("./src/dominio/registroClinico");
const Editor = require("./src/dominio/editor");

const pesos = (valor) =>
    valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    });

const separador = (titulo) => {
    console.log("\n" + "=".repeat(65));
    console.log(titulo);
    console.log("=".repeat(65));
};

// ================================================================
// 1. CATÁLOGO DE SERVICIOS JERÁRQUICO
// ================================================================

separador("1. CATÁLOGO DE SERVICIOS JERÁRQUICO");

console.log("\nCATÁLOGO COMPLETO:");
listarCatalogo(catalogo);

console.log("\nRESUMEN:");
console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad jerárquica:", profundidad(catalogo));

// ================================================================
// 2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS
// ================================================================

separador("2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS");

const jornada = simularJornada(llegadasSabado, {
    errores: { Luna: "Max" },
});

console.log("\nREGISTRO DE EVENTOS:");

for (const evento of jornada.eventos) {
    console.log(`${evento.hora} - ${evento.texto}`);
}

console.log("\nORDEN DE ATENCIÓN:");

jornada.resultado.atenciones.forEach((atencion, indice) => {
    console.log(
        `${indice + 1}. ${atencion.mascota} | ${atencion.tipo} | ` +
        `Llegada: ${atencion.horaLlegada} | ` +
        `Espera: ${atencion.espera} minutos`
    );
});

console.log("\nRESUMEN DE LA JORNADA:");
console.log("Urgencias atendidas:", jornada.resultado.cantidadUrgencias);
console.log("Consultas generales:", jornada.resultado.cantidadGenerales);
console.log(
    "Espera promedio de urgencias:",
    jornada.resultado.promedioUrgencias.toFixed(2),
    "minutos"
);
console.log(
    "Espera promedio de generales:",
    jornada.resultado.promedioGenerales.toFixed(2),
    "minutos"
);

// ================================================================
// 3. CORRECCIÓN DE ERRORES CON DESHACER Y REHACER
// ================================================================

separador("3. CORRECCIÓN DE ERRORES CON DESHACER Y REHACER");

const editor = new Editor();
const mascotaDemo = "Nala (gata)";

const atencionA = {
    fecha: "03/12",
    motivo: "Consulta general",
    veterinario: "Dra. Ríos",
    costo: 60000,
};

const atencionB = {
    fecha: "03/12",
    motivo: "Control médico",
    veterinario: "Dr. Gómez",
    costo: 40000,
};

editor.agregar(mascotaDemo, atencionA);
editor.agregar(mascotaDemo, atencionB);

const mostrarHistorial = (mensaje) => {
    const historial = editor.registro.obtenerHistorial(mascotaDemo);
    const atenciones = historial ? historial.aArreglo() : [];

    console.log(`\n${mensaje}`);
    atenciones.forEach((atencion) => {
        console.log(`- ${atencion.motivo}: ${pesos(atencion.costo)}`);
    });
};

mostrarHistorial("HISTORIAL INICIAL:");

editor.eliminar(
    mascotaDemo,
    (atencion) => atencion.motivo === "Consulta general"
);

mostrarHistorial("DESPUÉS DE ELIMINAR UNA ATENCIÓN:");

console.log("\nAcción deshecha:", editor.deshacer());
mostrarHistorial("DESPUÉS DE DESHACER:");

console.log("\nAcción rehecha:", editor.rehacer());
mostrarHistorial("DESPUÉS DE REHACER:");

// ================================================================
// 4. HISTORIALES CLÍNICOS FINALES
// ================================================================

separador("4. HISTORIALES CLÍNICOS FINALES");

const registroFinal = new RegistroClinico();

// Cargar los historiales digitalizados.
registroFinal.cargarAtenciones(atencionesDigitalizadas);

// Incorporar las atenciones de la jornada simulada.
jornada.registro.paraCadaMascota((mascota, historial) => {
    historial.recorrer((atencion) => {
        registroFinal.registrarAtencion(mascota, atencion);
    });
});

let totalAtenciones = 0;
let costoTotal = 0;

registroFinal.paraCadaMascota((mascota, historial) => {
    console.log(`\n${mascota}`);

    historial.recorrer((atencion) => {
        totalAtenciones++;

        const costo = atencion.costo || 0;
        costoTotal += costo;

        console.log(
            `  ${atencion.fecha} | ${atencion.motivo} | ` +
            `${atencion.veterinario || "Sin veterinario registrado"} | ` +
            `${pesos(costo)}`
        );
    });

    console.log("  Total de atenciones:", historial.obtenerTamanio());
});

console.log("\nRESUMEN CLÍNICO:");
console.log("Mascotas registradas:", registroFinal.cantidadMascotas());
console.log("Atenciones registradas:", totalAtenciones);
console.log("Costo acumulado:", pesos(costoTotal));

// ================================================================
// 5. BÚSQUEDA DE SERVICIOS, RUTAS Y PAQUETES
// ================================================================

separador("5. BÚSQUEDA DE SERVICIOS, RUTAS Y PAQUETES");

const nombreServicio = "Dermatología";
const servicio = buscarServicio(catalogo, nombreServicio);
const ruta = rutaDeServicio(catalogo, nombreServicio);

console.log("\nBÚSQUEDA DE SERVICIO:");
if (servicio !== null) {
    console.log("Nombre:", servicio.nombre);
    console.log("Precio:", pesos(servicio.precio));
    console.log("Ruta:", ruta.join(" > "));
} else {
    console.log("No se encontró el servicio.");
}

const cirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías"
);

// El cálculo recursivo incluye todos los servicios y subcategorías.
const precioConDescuento = precioPaquete(cirugias);
const precioOriginal = precioConDescuento / 0.9;

console.log("Precio original:", pesos(precioOriginal));
console.log("Descuento aplicado: 10 %");
console.log("Precio del paquete:", pesos(precioConDescuento));

console.log("\nSERVICIOS ENTRE $80.000 Y $150.000:");

const encontrados = serviciosEnRango(catalogo, 80000, 150000);

encontrados.forEach((servicioActual) => {
    console.log(`- ${servicioActual.nombre}: ${pesos(servicioActual.precio)}`);
});

console.log("\n" + "=".repeat(65));
console.log("FIN DE LA DEMOSTRACIÓN - CLÍNICA PATITAS v1.0");
console.log("=".repeat(65));
