const ListaEnlazada = require("../src/estructuras/listaEnlazada");

function medirMs(ejecutar) {
    const inicio = performance.now();
    ejecutar();
    return performance.now() - inicio;
}

let sumidero = 0; // evita que el motor descarte accesos cuyo resultado no se usa
const resultados = [];

function registrar(operacion, n, msLista, msArreglo) {
    resultados.push({
        operación: operacion,
        n: n.toLocaleString("es-CO"),
        "lista (ms)": Number(msLista.toFixed(2)),
        "arreglo (ms)": Number(msArreglo.toFixed(2)),
    });
}

for (const n of [10000, 20000, 40000]) {
    // 1. Agregar al final, n veces
    {
        const lista = new ListaEnlazada();
        const arreglo = [];
        const a = medirMs(() => {
            for (let i = 0; i < n; i++) lista.agregarAlFinal(i);
        });
        const b = medirMs(() => {
            for (let i = 0; i < n; i++) arreglo.push(i);
        });
        registrar("agregar al final (n veces)", n, a, b);
    }

    // 2. Agregar al inicio, n veces
    {
        const lista = new ListaEnlazada();
        const arreglo = [];
        const a = medirMs(() => {
            for (let i = 0; i < n; i++) lista.agregarAlInicio(i);
        });
        const b = medirMs(() => {
            for (let i = 0; i < n; i++) arreglo.unshift(i);
        });
        registrar("agregar al inicio (n veces)", n, a, b);
    }

    // Estructuras con n elementos para las demás operaciones
    const lista = new ListaEnlazada();
    const arreglo = [];
    for (let i = 0; i < n; i++) {
        lista.agregarAlFinal(i);
        arreglo.push(i);
    }

    // 3. Acceder a la última posición (k = n - 1), 200 veces
    {
        const k = n - 1;
        const a = medirMs(() => {
            for (let r = 0; r < 200; r++) {
                let actual = lista.cabeza;
                for (let paso = 0; paso < k; paso++) actual = actual.siguiente;
                sumidero += actual.dato;
            }
        });
        const b = medirMs(() => {
            for (let r = 0; r < 200; r++) sumidero += arreglo[k];
        });
        registrar("acceder a la posición k (200 veces)", n, a, b);
    }

    // 4. Buscar el último elemento (peor caso), 50 veces
    {
        const a = medirMs(() => {
            for (let r = 0; r < 50; r++)
                sumidero += lista.buscar((d) => d === n - 1);
        });
        const b = medirMs(() => {
            for (let r = 0; r < 50; r++)
                sumidero += arreglo.find((d) => d === n - 1);
        });
        registrar("buscar el último (50 veces)", n, a, b);
    }

    // 5. Eliminar la primera, n veces
    {
        const a = medirMs(() => {
            for (let i = 0; i < n; i++) lista.eliminar(() => true);
        });
        const b = medirMs(() => {
            for (let i = 0; i < n; i++) arreglo.shift();
        });
        registrar("eliminar la primera (n veces)", n, a, b);
    }
}

console.table(resultados);
console.log(`(valor de control: ${sumidero})`);
