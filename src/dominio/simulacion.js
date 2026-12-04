const Recepcion = require("./recepcion");
const Editor = require("./editor");
const { llegadasSabado } = require("./llegadasSabado");
const { aMinutos, aHora } = require("./horas");

const DURACION_ATENCION = 20; // minutos por atención (un solo consultorio)
const ANCHO = 54;

// Simula la atención: devuelve el orden real, las esperas y los promedios.
// alTerminar(atencion, horaFin) es opcional: se llama cada vez que una atención termina
function simular(llegadas, duracion = DURACION_ATENCION, alTerminar = null) {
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
  let reloj = 0;            // minuto en que el consultorio queda libre

  while (siguienteLlegada < pendientes.length || recepcion.hayEsperando()) {
    // 1) REGISTRAR a TODOS los que ya llegaron (incluida la llegada justo en este minuto)
    while (siguienteLlegada < pendientes.length && pendientes[siguienteLlegada].horaLlegada <= reloj) {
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
    const atencion = {
      ...turno,
      horaAtencion: reloj,
      espera: reloj - turno.horaLlegada, // minutos que esperó desde que llegó
    };
    atenciones.push(atencion);
    reloj += duracion; // el consultorio queda libre al terminar

    // 4) EVENTO: la atención terminó (reloj ya es la hora de fin)
    if (alTerminar !== null) {
      alTerminar(atencion, reloj);
    }
  }

  // Acumuladores para los promedios de espera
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
    promedioUrgencias: cantidadUrgencias > 0 ? esperaUrgencias / cantidadUrgencias : 0,
    promedioGenerales: cantidadGenerales > 0 ? esperaGenerales / cantidadGenerales : 0,
    cantidadUrgencias,
    cantidadGenerales,
    horaFin: reloj,
    recepcion, // se devuelve para poder probar la sala vacía al cerrar
  };
}

// PASOS 1 y 2: simulación completa. Cada atención terminada se registra en el historial
// a través del Editor. opciones.errores = { mascotaAtendida: "mascotaEquivocada" }
function simularJornada(llegadas, opciones = {}) {
  const errores = opciones.errores || {};
  const editor = new Editor(); // el Editor trae su RegistroClinico, con una ListaEnlazada por mascota
  const eventos = [];          // bitácora de eventos de la mañana, en orden cronológico
  const registrarEvento = (hora, texto) => eventos.push({ hora, texto });

  // SEGURIDAD (antes de abrir): se intenta llamar al siguiente con la sala vacía
  new Recepcion().llamarSiguienteSeguro((mensaje) =>
    registrarEvento(aMinutos("7:55"), `Se intenta llamar al siguiente. ${mensaje}`)
  );

  const resultado = simular(llegadas, DURACION_ATENCION, (atencion, horaFin) => {
    // Lo que se guarda en el historial de la mascota
    const anotacion = {
      fecha: "Sábado",
      hora: aHora(atencion.horaAtencion),
      motivo: atencion.motivo,
      tipo: atencion.tipo,
      espera: atencion.espera,
    };

    // La recepcionista puede equivocarse de mascota (error simulado)
    const teclada = errores[atencion.mascota] || atencion.mascota;

    editor.agregar(teclada, anotacion);
    registrarEvento(
      horaFin,
      `Termina ${atencion.mascota} (${atencion.tipo}). Se registra "${atencion.motivo}" en el historial de ${teclada}.`
    );

    // DETECCIÓN: la mascota registrada no es la que se atendió
    if (teclada !== atencion.mascota) {
      registrarEvento(horaFin, `ERROR DETECTADO: la atención de ${atencion.mascota} quedó en el historial de ${teclada}.`);
      const deshecho = editor.deshacer(); // CORRECCIÓN: se revierte el último registro
      registrarEvento(horaFin, `Deshacer: se revirtió "${deshecho}".`);
      editor.agregar(atencion.mascota, anotacion); // ahora sí, en la mascota correcta
      registrarEvento(horaFin, `Se registra "${atencion.motivo}" en el historial correcto de ${atencion.mascota}.`);
    }
  });

  // SEGURIDAD (al cerrar): la sala quedó vacía y se intenta llamar otra vez
  resultado.recepcion.llamarSiguienteSeguro((mensaje) =>
    registrarEvento(resultado.horaFin, `Se intenta llamar al siguiente. ${mensaje}`)
  );

  return { resultado, editor, registro: editor.registro, eventos };
}

// Formato con coma decimal: 8.3333 -> "8,33"
function formatoMinutos(valor) {
  return valor.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Reporte de atención: orden, horas, esperas y los dos promedios
function imprimirReporte(resultado) {
  console.log("SIMULACIÓN DEL SÁBADO - CLÍNICA PATITAS");
  console.log(`Cada atención dura ${DURACION_ATENCION} minutos y hay un solo consultorio.\n`);
  console.log("N°  Mascota   Tipo       Llegada  Atención  Espera");
  console.log("-".repeat(ANCHO));

  resultado.atenciones.forEach((atencion, posicion) => {
    console.log(
      `${String(posicion + 1).padEnd(3)} ${atencion.mascota.padEnd(9)} ${atencion.tipo.padEnd(10)} ` +
      `${aHora(atencion.horaLlegada).padStart(7)}  ${aHora(atencion.horaAtencion).padStart(8)}  ` +
      `${String(atencion.espera).padStart(3)} min`
    );
  });

  console.log("-".repeat(ANCHO));
  console.log(`Orden de atención: ${resultado.atenciones.map((atencion) => atencion.mascota).join(" -> ")}`);
  console.log(`Espera promedio de urgencias: ${formatoMinutos(resultado.promedioUrgencias)} min (${resultado.cantidadUrgencias} mascotas)`);
  console.log(`Espera promedio de generales: ${formatoMinutos(resultado.promedioGenerales)} min (${resultado.cantidadGenerales} mascotas)`);
  console.log(`El consultorio termina de atender a las ${aHora(resultado.horaFin)}`);
}

// PASO 3: eventos de la mañana, reporte de atención e historial actualizado
function imprimirJornada(jornada) {
  const { resultado, editor, registro, eventos } = jornada;

  console.log("REGISTRO DE EVENTOS DE LA MAÑANA");
  console.log("-".repeat(ANCHO));
  for (const evento of eventos) {
    console.log(`${aHora(evento.hora).padStart(5)}  ${evento.texto}`);
  }

  console.log();
  imprimirReporte(resultado);

  console.log("\nHISTORIAL ACTUALIZADO DE LAS MASCOTAS ATENDIDAS");
  console.log("-".repeat(ANCHO));
  registro.paraCadaMascota((mascota, historial) => {
    const cantidad = historial.obtenerTamanio();
    console.log(`${mascota} (${cantidad} ${cantidad === 1 ? "atención" : "atenciones"})`);
    historial.recorrer((a) => {
      console.log(`  ${a.fecha} ${a.hora} - ${a.motivo} (${a.tipo}, espera ${a.espera} min)`);
    });
  });

  console.log(
    `\nEditor: ${editor.pilaDeshacer.tamanio()} acciones para deshacer, ${editor.pilaRehacer.tamanio()} para rehacer`
  );
}

module.exports = { simular, simularJornada, DURACION_ATENCION };

// node src/simulacion.js -> mañana completa del sábado, con un error de la recepcionista corregido
if (require.main === module) {
  imprimirJornada(simularJornada(llegadasSabado, { errores: { Luna: "Max" } }));
}