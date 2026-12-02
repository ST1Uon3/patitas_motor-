const Recepcion = require("./recepcion");
const { llegadasSabado } = require("./llegadasSabado");
const { aMinutos, aHora } = require("./horas");

const DURACION_ATENCION = 20; // minutos por atención (un solo consultorio)

// Simula la jornada: devuelve el orden real de atención y los promedios de espera
function simular(llegadas, duracion = DURACION_ATENCION) {
    // Las llegadas pasan a minutos y se ordenan por hora (copia: no se toca la original)
    const pendientes = llegadas
        .map((llegada) => ({
            mascota: llegada.mascota,
            tipo: llegada.tipo,
            motivo: llegada.motivo,
            horaLlegada: aMinutos(llegada.hora),
        }))
        .sort((a, b) => a.horaLlegada - b.horaLlegada);

    const recepcion = new Recepcion();
    const atenciones = [];
    let siguienteLlegada = 0; // posición de la próxima llegada que falta registrar
    let reloj = 0; // minuto en que el consultorio queda libre

    while (siguienteLlegada < pendientes.length || recepcion.hayEsperando()) {
        // 1) REGISTRAR a todos los que ya llegaron (incluida la llegada justo en este minuto)
        while (
            siguienteLlegada < pendientes.length &&
            pendientes[siguienteLlegada].horaLlegada <= reloj
        ) {
            recepcion.registrarLlegada(pendientes[siguienteLlegada]);
            siguienteLlegada++;
        }

        // 2) CONSULTORIO OCIOSO: si nadie espera, el reloj salta a la próxima llegada
        if (!recepcion.hayEsperando()) {
            reloj = pendientes[siguienteLlegada].horaLlegada;
            continue;
        }

        // 3) ATENDER: el consultorio está libre, se llama al siguiente (urgencias primero)
        const turno = recepcion.llamarSiguiente();
        atenciones.push({
            ...turno,
            horaAtencion: reloj,
            espera: reloj - turno.horaLlegada, // PASO 4: minutos que esperó desde que llegó
        });
        reloj += duracion; // el consultorio queda libre al terminar
    }

    // PASO 5: acumuladores para los promedios de espera
    let esperaUrgencias = 0;
    let cantidadUrgencias = 0;
    let esperaGenerales = 0;
    let cantidadGenerales = 0;
    for (const atencion of atenciones) {
        if (atencion.tipo === Recepcion.URGENCIA) {
            esperaUrgencias += atencion.espera;
            cantidadUrgencias++;
        } else {
            esperaGenerales += atencion.espera;
            cantidadGenerales++;
        }
    }

    return {
        atenciones,
        // Se evita dividir entre cero si no hubo ningún turno de ese tipo
        promedioUrgencias:
            cantidadUrgencias > 0 ? esperaUrgencias / cantidadUrgencias : 0,
        promedioGenerales:
            cantidadGenerales > 0 ? esperaGenerales / cantidadGenerales : 0,
        cantidadUrgencias,
        cantidadGenerales,
        horaFin: reloj,
    };
}

// Formato con coma decimal: 8.3333 -> "8,33"
function formatoMinutos(valor) {
    return valor.toLocaleString("es-CO", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

// PASOS 4 y 5: reporte con la espera de cada mascota y los dos promedios
function imprimirReporte(resultado) {
    console.log("SIMULACIÓN DEL SÁBADO - CLÍNICA PATITAS");
    console.log(
        `Cada atención dura ${DURACION_ATENCION} minutos y hay un solo consultorio.\n`,
    );
    console.log("N°  Mascota   Tipo       Llegada  Atención  Espera");
    console.log("-".repeat(54));

    resultado.atenciones.forEach((atencion, posicion) => {
        console.log(
            `${String(posicion + 1).padEnd(3)} ${atencion.mascota.padEnd(9)} ${atencion.tipo.padEnd(10)} ` +
                `${aHora(atencion.horaLlegada).padStart(7)}  ${aHora(atencion.horaAtencion).padStart(8)}  ` +
                `${String(atencion.espera).padStart(3)} min`,
        );
    });

    console.log("-".repeat(54));
    console.log(
        `Orden de atención: ${resultado.atenciones.map((atencion) => atencion.mascota).join(" -> ")}`,
    );
    console.log(
        `Espera promedio de urgencias: ${formatoMinutos(resultado.promedioUrgencias)} min (${resultado.cantidadUrgencias} mascotas)`,
    );
    console.log(
        `Espera promedio de generales: ${formatoMinutos(resultado.promedioGenerales)} min (${resultado.cantidadGenerales} mascotas)`,
    );
    console.log(
        `El consultorio termina de atender a las ${aHora(resultado.horaFin)}`,
    );
}

module.exports = { simular, DURACION_ATENCION };

// node src/simulacion.js -> simula el sábado pasado
if (require.main === module) {
    imprimirReporte(simular(llegadasSabado));
}
