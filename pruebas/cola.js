const Cola = require("../src/estructuras/cola");

let verificaciones = 0;
let fallos = 0;

// Revisa una condición y la imprime como OK o FALLA
function comprobar(descripcion, condicion) {
    verificaciones++;
    if (!condicion) fallos++;
    console.log(`${condicion ? "OK   " : "FALLA"}  ${descripcion}`);
}

// Revisa el estado interno de la cola: frente, final, tamanio y estaVacia
function verificarEstado(
    descripcion,
    cola,
    esperadoFrente,
    esperadoFinal,
    esperadoTamanio,
) {
    const errores = [];
    const frente = cola.frente === null ? null : cola.frente.dato;
    const final = cola.final === null ? null : cola.final.dato;

    if (frente !== esperadoFrente)
        errores.push(`frente es ${frente} y debía ser ${esperadoFrente}`);
    if (final !== esperadoFinal)
        errores.push(`final es ${final} y debía ser ${esperadoFinal}`);
    if (cola.tamanio() !== esperadoTamanio)
        errores.push(
            `tamanio es ${cola.tamanio()} y debía ser ${esperadoTamanio}`,
        );
    if (cola.estaVacia() !== (esperadoTamanio === 0))
        errores.push("estaVacia() incorrecto");
    if (cola.final !== null && cola.final.siguiente !== null)
        errores.push("final.siguiente debe ser null");
    if (esperadoTamanio === 1 && cola.frente !== cola.final)
        errores.push("con un elemento, frente y final deben ser el mismo nodo");

    verificaciones++;
    if (errores.length > 0) fallos++;
    console.log(
        `${errores.length === 0 ? "OK   " : "FALLA"}  ${descripcion}  (frente: ${frente}, final: ${final}, tamanio: ${cola.tamanio()})`,
    );
    for (const error of errores) {
        console.log(`        - ${error}`);
    }
}

// ===== CASOS BORDE: COLA VACÍA =====
console.log("COLA VACÍA");
const vacia = new Cola();
verificarEstado("Cola nueva", vacia, null, null, 0);
comprobar(
    "verFrente() en cola vacía devuelve null",
    vacia.verFrente() === null,
);
comprobar(
    "desencolar() en cola vacía devuelve null sin errores",
    vacia.desencolar() === null,
);
verificarEstado("Sigue vacía después de desencolar", vacia, null, null, 0);

// ===== UN SOLO ELEMENTO =====
console.log("\nUN SOLO ELEMENTO");
const una = new Cola();
una.encolar("A");
verificarEstado("encolar(A)", una, "A", "A", 1);
comprobar("desencolar() devuelve A", una.desencolar() === "A");
verificarEstado("Al quedar vacía, frente y final son null", una, null, null, 0);
una.encolar("B");
verificarEstado(
    "La cola vuelve a funcionar después de vaciarse",
    una,
    "B",
    "B",
    1,
);

// ===== FIFO CON CINCO TURNOS =====
console.log("\nFIFO: CINCO TURNOS");
const turnos = [
    {
        mascota: "Lola",
        tutor: "Carmen Pérez",
        horaLlegada: "08:00",
        motivo: "Vacunación anual",
    },
    {
        mascota: "Toby",
        tutor: "Andrés Mora",
        horaLlegada: "08:10",
        motivo: "Consulta por cojera",
    },
    {
        mascota: "Mía",
        tutor: "Laura Gil",
        horaLlegada: "08:15",
        motivo: "Control posquirúrgico",
    },
    {
        mascota: "Rocky",
        tutor: "Juan Díaz",
        horaLlegada: "08:25",
        motivo: "Limpieza dental",
    },
    {
        mascota: "Nala",
        tutor: "Sofía Ruiz",
        horaLlegada: "08:40",
        motivo: "Control de peso",
    },
];

const recepcion = new Cola();
for (const turno of turnos) {
    recepcion.encolar(turno);
}
comprobar("Se encolaron 5 turnos", recepcion.tamanio() === 5);
comprobar(
    "verFrente() muestra a Lola (la primera en llegar)",
    recepcion.verFrente().mascota === "Lola",
);
comprobar("verFrente() no saca a nadie de la fila", recepcion.tamanio() === 5);
comprobar(
    "El final es Nala (la última en llegar)",
    recepcion.final.dato.mascota === "Nala",
);

console.log("\nAtendiendo en orden de llegada:");
const atendidos = [];
while (!recepcion.estaVacia()) {
    const turno = recepcion.desencolar();
    atendidos.push(turno.mascota);
    console.log(
        `  ${turno.horaLlegada} - ${turno.mascota} (${turno.tutor}) - ${turno.motivo}`,
    );
}
comprobar(
    "Salieron en el mismo orden en que llegaron",
    JSON.stringify(atendidos) ===
        JSON.stringify(turnos.map((turno) => turno.mascota)),
);
verificarEstado("Cola vacía al final", recepcion, null, null, 0);
comprobar("Desencolar otra vez devuelve null", recepcion.desencolar() === null);

// ===== ENCOLAR Y DESENCOLAR INTERCALADOS =====
console.log("\nINTERCALADOS");
const mezcla = new Cola();
mezcla.encolar("A");
mezcla.encolar("B");
comprobar("Sale A", mezcla.desencolar() === "A");
mezcla.encolar("C");
verificarEstado("Quedan B (frente) y C (final)", mezcla, "B", "C", 2);
comprobar("Sale B", mezcla.desencolar() === "B");
comprobar("Sale C", mezcla.desencolar() === "C");
verificarEstado("Vacía otra vez", mezcla, null, null, 0);

// ===== RESULTADO =====
console.log(`\n${verificaciones} verificaciones, ${fallos} con fallas`);
console.log(fallos === 0 ? "TODO OK" : "HAY FALLAS");
process.exitCode = fallos === 0 ? 0 : 1;
