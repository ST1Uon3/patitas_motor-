const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("=== TOTAL DE SERVICIOS ===");
console.log(contarServicios(catalogo));

console.log("\n=== CATÁLOGO COMPLETO ===");
listarCatalogo(catalogo);

console.log("\n=== PROFUNDIDAD DEL CATÁLOGO ===");
console.log(profundidad(catalogo));

const especializada = catalogo.subcategorias[0].subcategorias[0];

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Consulta oftalmológica", precio: 120000 }],
    subcategorias: [],
});

console.log("\n=== CATÁLOGO ACTUALIZADO ===");
listarCatalogo(catalogo);

console.log("\n=== RESULTADOS ACTUALIZADOS ===");
console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

console.log("=== BÚSQUEDA DE SERVICIOS ===");

console.log("Consulta general:");
console.log(buscarServicio(catalogo, "Consulta general"));

console.log("Gata:");
console.log(buscarServicio(catalogo, "Gata"));

console.log("Servicio inexistente:");
console.log(buscarServicio(catalogo, "Peluquería"));

console.log("=== RUTAS DE SERVICIOS ===");

console.log("Ruta de Gata:");
console.log(rutaDeServicio(catalogo, "Gata"));

console.log("Ruta de Rabia:");
console.log(rutaDeServicio(catalogo, "Rabia"));

console.log("Ruta de servicio inexistente:");
console.log(rutaDeServicio(catalogo, "Peluquería"));

console.log("=== PRECIO DE PAQUETES ===");

const cirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías",
);

console.log("Paquete de Cirugías:");
console.log(precioPaquete(cirugias));

console.log("Paquete de Vacunas:");
const vacunas = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Vacunas",
);
console.log(precioPaquete(vacunas));

console.log("Categoría vacía:");
console.log(
    precioPaquete({
        nombre: "Vacía",
        servicios: [],
        subcategorias: [],
    }),
);

console.log("=== SERVICIOS EN RANGO ===");

console.log("Rango entre $80.000 y $150.000:");
console.log(serviciosEnRango(catalogo, 80000, 150000));

console.log("Rango sin resultados:");
console.log(serviciosEnRango(catalogo, 500000, 600000));

console.log("Categoría vacía:");
console.log(
    serviciosEnRango(
        { nombre: "Vacía", servicios: [], subcategorias: [] },
        80000,
        150000,
    ),
);
