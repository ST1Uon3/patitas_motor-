const Recepcion = require("../src/dominio/recepcion");
const { simularJornada } = require("../src/dominio/simulacion");
const { llegadasSabado } = require("../src/dominio/llegadasSabado");
const { comprobar, resumen } = require("./ayudas");

// ===== SALA VACÍA =====
console.log("SALA VACÍA");
const sala = new Recepcion();
const mensajes = [];
let llamada;
let errorSala = null;
try {
  llamada = sala.llamarSiguienteSeguro((mensaje) => mensajes.push(mensaje));
} catch (error) {
  errorSala = error;
}
comprobar("llamarSiguienteSeguro() con la sala vacía no lanza errores", errorSala === null);
comprobar("Devuelve null", llamada === null);
comprobar("Muestra un aviso de sala vacía", mensajes.length === 1 && mensajes[0].includes("vacía"));

sala.registrarLlegada({ mascota: "X", tipo: "General" });
mensajes.length = 0;
const atendida = sala.llamarSiguienteSeguro((mensaje) => mensajes.push(mensaje));
comprobar("Con alguien esperando, llama a esa mascota y no avisa nada", atendida.mascota === "X" && mensajes.length === 0);

// Las siete atenciones esperadas: mascota, motivo, hora de atención y espera
const esperadas = [
  { mascota: "Toby",  motivo: "Control de vacunas",       hora: "8:00",  espera: 0 },
  { mascota: "Luna",  motivo: "Intoxicación",             hora: "8:20",  espera: 10 },
  { mascota: "Kira",  motivo: "Herida en pata",           hora: "8:40",  espera: 15 },
  { mascota: "Rocky", motivo: "Dificultad para respirar", hora: "9:00",  espera: 0 },
  { mascota: "Max",   motivo: "Revisión de piel",         hora: "9:20",  espera: 75 },
  { mascota: "Simón", motivo: "Corte de uñas",            hora: "9:40",  espera: 80 },
  { mascota: "Nala",  motivo: "Desparasitación",          hora: "10:00", espera: 80 },
];

// Revisa que cada atención esté en el historial de la mascota correcta, y solo ahí
function revisarHistoriales(titulo, jornada) {
  const { registro } = jornada;
  comprobar(`${titulo}: hay 7 mascotas en el registro`, registro.cantidadMascotas() === 7);
  for (const esperada of esperadas) {
    const historial = registro.obtenerHistorial(esperada.mascota);
    const atenciones = historial === null ? [] : historial.aArreglo();
    const correcta =
      atenciones.length === 1 &&
      atenciones[0].motivo === esperada.motivo &&
      atenciones[0].hora === esperada.hora &&
      atenciones[0].espera === esperada.espera;
    comprobar(`${titulo}: ${esperada.mascota} tiene su atención "${esperada.motivo}" a las ${esperada.hora}`, correcta);
  }
}

function cantidadEventos(jornada, texto) {
  return jornada.eventos.filter((evento) => evento.texto.includes(texto)).length;
}

// ===== MAÑANA COMPLETA CON UN ERROR DE LA RECEPCIONISTA =====
console.log("\nMAÑANA COMPLETA CON UN ERROR (Luna registrada en Max)");
let jornada = null;
let falloJornada = null;
try {
  jornada = simularJornada(llegadasSabado, { errores: { Luna: "Max" } });
} catch (error) {
  falloJornada = error;
}
comprobar("La simulación completa corre sin errores", falloJornada === null && jornada !== null);

if (jornada !== null) {
  revisarHistoriales("Con error corregido", jornada);
  const historialMax = jornada.registro.obtenerHistorial("Max").aArreglo();
  comprobar("Max solo tiene su propia atención, no la de Luna", historialMax.length === 1 && historialMax[0].motivo === "Revisión de piel");
  comprobar("Se detectó el error una vez", cantidadEventos(jornada, "ERROR DETECTADO") === 1);
  comprobar("Se hizo un deshacer", cantidadEventos(jornada, "Deshacer:") === 1);
  comprobar("Hay 7 acciones para deshacer", jornada.editor.pilaDeshacer.tamanio() === 7);
  comprobar("La pila de rehacer quedó vacía (una acción nueva la vació)", jornada.editor.pilaRehacer.tamanio() === 0);
  comprobar("Rehacer ya no tiene efecto", jornada.editor.rehacer() === null);
  comprobar("Se avisó dos veces de la sala vacía (al abrir y al cerrar)", cantidadEventos(jornada, "sala de espera está vacía") === 2);
  comprobar(
    "El orden de atención coincide con el cálculo manual",
    jornada.resultado.atenciones.map((a) => a.mascota).join(",") === "Toby,Luna,Kira,Rocky,Max,Simón,Nala"
  );
  comprobar(
    "Los promedios coinciden con el cálculo manual (8,33 y 58,75)",
    Math.abs(jornada.resultado.promedioUrgencias - 25 / 3) < 1e-9 && jornada.resultado.promedioGenerales === 58.75
  );
}

// ===== SIN ERRORES =====
console.log("\nMAÑANA SIN ERRORES");
const sinErrores = simularJornada(llegadasSabado);
revisarHistoriales("Sin errores", sinErrores);
comprobar("No hay ningún error detectado", cantidadEventos(sinErrores, "ERROR DETECTADO") === 0);
comprobar("Hay 7 acciones para deshacer y 0 para rehacer", sinErrores.editor.pilaDeshacer.tamanio() === 7 && sinErrores.editor.pilaRehacer.tamanio() === 0);

// ===== DOS ERRORES EN LA MISMA MAÑANA =====
console.log("\nMAÑANA CON DOS ERRORES (Toby en Luna y Rocky en Max)");
const dosErrores = simularJornada(llegadasSabado, { errores: { Toby: "Luna", Rocky: "Max" } });
revisarHistoriales("Con dos errores corregidos", dosErrores);
comprobar("Se detectaron dos errores", cantidadEventos(dosErrores, "ERROR DETECTADO") === 2);
comprobar("Hay 7 acciones para deshacer y 0 para rehacer", dosErrores.editor.pilaDeshacer.tamanio() === 7 && dosErrores.editor.pilaRehacer.tamanio() === 0);

// ===== DÍA SIN LLEGADAS =====
console.log("\nDÍA SIN LLEGADAS");
let vacia = null;
let falloVacia = null;
try {
  vacia = simularJornada([]);
} catch (error) {
  falloVacia = error;
}
comprobar("Un día sin llegadas no produce errores", falloVacia === null && vacia !== null);
if (vacia !== null) {
  comprobar("No hay atenciones ni mascotas en el registro", vacia.resultado.atenciones.length === 0 && vacia.registro.cantidadMascotas() === 0);
  comprobar("Se avisó de la sala vacía", cantidadEventos(vacia, "sala de espera está vacía") === 2);
}

resumen();