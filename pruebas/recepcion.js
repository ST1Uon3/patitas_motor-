const Recepcion = require("../src/dominio/recepcion");
const { simular } = require("../src/dominio/simulacion");
const { llegadasSabado } = require("../src/dominio/llegadasSabado");
const { aMinutos } = require("../src/dominio/horas");
const { comprobar, resumen } = require("./ayudas");

// ===== RECEPCIÓN: PRIORIDAD Y ORDEN =====
console.log("RECEPCIÓN: PRIORIDAD Y ORDEN");
const recepcion = new Recepcion();
comprobar(
    "llamarSiguiente() con la recepción vacía devuelve null",
    recepcion.llamarSiguiente() === null,

);
comprobar(
    "hayEsperando() con la recepción vacía es false",
    recepcion.hayEsperando() === false,
);

recepcion.registrarLlegada({ mascota: "G1", tipo: "General" });
recepcion.registrarLlegada({ mascota: "G2", tipo: "General" });
recepcion.registrarLlegada({ mascota: "U1", tipo: "Urgencia" });
recepcion.registrarLlegada({ mascota: "U2", tipo: "Urgencia" });
comprobar("Hay 4 esperando", recepcion.cantidadEsperando() === 4);

const orden = [];
while (recepcion.hayEsperando()) {
    orden.push(recepcion.llamarSiguiente().mascota);
}
comprobar(
    "Salen primero las urgencias y luego las generales, cada tipo en orden de llegada (U1, U2, G1, G2)",
    orden.join(",") === "U1,U2,G1,G2",
);
comprobar(
    "Al terminar no queda nadie esperando",
    recepcion.cantidadEsperando() === 0,
);

let errorTipo = null;
try {
    recepcion.registrarLlegada({ mascota: "X", tipo: "VIP" });
} catch (error) {
    errorTipo = error;
}
comprobar("Un tipo de turno no válido lanza un error", errorTipo !== null);

// ===== SIMULACIÓN CONTRA EL CÁLCULO MANUAL DE LA BITÁCORA =====
console.log("\nSIMULACIÓN CONTRA EL CÁLCULO MANUAL");
const resultado = simular(llegadasSabado);
const atenciones = resultado.atenciones;

// Valores esperados del cálculo manual (Punto 2, minireto 6)
const manual = [
    { mascota: "Toby", atencion: "8:00", espera: 0 },
    { mascota: "Luna", atencion: "8:20", espera: 10 },
    { mascota: "Kira", atencion: "8:40", espera: 15 },
    { mascota: "Rocky", atencion: "9:00", espera: 0 },
    { mascota: "Max", atencion: "9:20", espera: 75 },
    { mascota: "Simón", atencion: "9:40", espera: 80 },
    { mascota: "Nala", atencion: "10:00", espera: 80 },
];

comprobar("Se atendieron las 7 mascotas", atenciones.length === 7);
manual.forEach((esperado, posicion) => {
    const real = atenciones[posicion];
    const coincide =
        real !== undefined &&
        real.mascota === esperado.mascota &&
        real.horaAtencion === aMinutos(esperado.atencion) &&
        real.espera === esperado.espera;
    comprobar(
        `Posición ${posicion + 1}: ${esperado.mascota} a las ${esperado.atencion} con ${esperado.espera} min de espera`,
        coincide,
    );
});
comprobar(
    "Espera promedio de urgencias = 25/3 = 8,33",
    Math.abs(resultado.promedioUrgencias - 25 / 3) < 1e-9,
);
comprobar(
    "Espera promedio de generales = 235/4 = 58,75",
    Math.abs(resultado.promedioGenerales - 58.75) < 1e-9,
);
comprobar(
    "El consultorio termina a las 10:20",
    resultado.horaFin === aMinutos("10:20"),
);

// ===== PROPIEDADES QUE DEBE CUMPLIR CUALQUIER RESULTADO =====
console.log("\nPROPIEDADES DE LA POLÍTICA");
comprobar(
    "Ninguna mascota se atiende antes de su hora de llegada",
    atenciones.every(
        (atencion) => atencion.horaAtencion >= atencion.horaLlegada,
    ),
);

const urgenciaEsperando = (momento) =>
    atenciones.some(
        (u) =>
            u.tipo === "Urgencia" &&
            u.horaLlegada <= momento &&
            u.horaAtencion > momento,
    );
comprobar(
    "Ninguna consulta general se atiende mientras haya una urgencia esperando",
    atenciones
        .filter((a) => a.tipo === "General")
        .every((g) => !urgenciaEsperando(g.horaAtencion)),
);

function respetaLlegada(tipo) {
    const delTipo = atenciones.filter((a) => a.tipo === tipo); // ya está en orden de atención
    for (let i = 1; i < delTipo.length; i++) {
        if (delTipo[i].horaLlegada < delTipo[i - 1].horaLlegada) return false;
    }
    return true;
}
comprobar(
    "Entre urgencias se respeta el orden de llegada",
    respetaLlegada("Urgencia"),
);
comprobar(
    "Entre generales se respeta el orden de llegada",
    respetaLlegada("General"),
);

comprobar(
    "Con un solo consultorio, las atenciones no se solapan (20 min cada una)",
    atenciones.every(
        (a, i) =>
            i === 0 || a.horaAtencion >= atenciones[i - 1].horaAtencion + 20,
    ),
);

// ===== CASOS BORDE DE LA SIMULACIÓN =====
console.log("\nCASOS BORDE");
const vacio = simular([]);
comprobar(
    "Sin llegadas: no hay atenciones y los promedios son 0 (no NaN)",
    vacio.atenciones.length === 0 &&
        vacio.promedioUrgencias === 0 &&
        vacio.promedioGenerales === 0,
);

const conHueco = simular([
    { hora: "8:00", mascota: "A", tipo: "General", motivo: "x" },
    { hora: "9:00", mascota: "B", tipo: "General", motivo: "y" },
]);
comprobar(
    "Con consultorio ocioso, B se atiende a las 9:00 sin esperar",
    conHueco.atenciones[1].horaAtencion === aMinutos("9:00") &&
        conHueco.atenciones[1].espera === 0,
);

const soloGenerales = simular([
    { hora: "8:00", mascota: "A", tipo: "General", motivo: "x" },
]);
comprobar(
    "Sin urgencias, el promedio de urgencias es 0 (no NaN)",
    soloGenerales.promedioUrgencias === 0,
);

resumen();
