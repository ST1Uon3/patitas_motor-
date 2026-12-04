const Cola = require("../src/estructuras/cola");

// Crea un turno de ejemplo (el contenido no importa para medir)
function crearTurno(numero) {
    return {
        mascota: `Mascota ${numero}`,
        tutor: `Tutor ${numero}`,
        horaLlegada: "08:00",
        motivo: "Consulta",
    };
}

let sumidero = 0; // evita que el motor descarte operaciones cuyo resultado no se usa

// Mide en ms (para la tabla) y muestra el tiempo con console.time
function medir(etiqueta, ejecutar) {
    console.time(etiqueta);
    const inicio = performance.now();
    ejecutar();
    const ms = performance.now() - inicio;
    console.timeEnd(etiqueta);
    return ms;
}

const resultados = [];

for (const n of [25000, 50000, 100000]) {
    console.log(`\n===== ${n.toLocaleString("es-CO")} turnos =====`);

    // --- Cola de nodos ---
    const cola = new Cola();
    const encolarCola = medir(`Cola: encolar ${n}`, () => {
        for (let i = 0; i < n; i++) cola.encolar(crearTurno(i));
    });
    const desencolarCola = medir(`Cola: desencolar ${n}`, () => {
        for (let i = 0; i < n; i++)
            sumidero += cola.desencolar().mascota.length;
    });

    // --- Arreglo con push y shift ---
    const arreglo = [];
    const encolarArreglo = medir(`Arreglo: push ${n}`, () => {
        for (let i = 0; i < n; i++) arreglo.push(crearTurno(i));
    });
    const desencolarArreglo = medir(`Arreglo: shift ${n}`, () => {
        for (let i = 0; i < n; i++) sumidero += arreglo.shift().mascota.length;
    });

    resultados.push({
        turnos: n.toLocaleString("es-CO"),
        "Cola encolar (ms)": Number(encolarCola.toFixed(2)),
        "Arreglo push (ms)": Number(encolarArreglo.toFixed(2)),
        "Cola desencolar (ms)": Number(desencolarCola.toFixed(2)),
        "Arreglo shift (ms)": Number(desencolarArreglo.toFixed(2)),
    });
}

console.log("\nResumen:");
console.table(resultados);
console.log(`(valor de control: ${sumidero})`);
