const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
} = require("../src/catalogo");

console.log("=== TOTAL DE SERVICIOS ===");
console.log(contarServicios(catalogo));

console.log("\n=== CATÁLOGO COMPLETO ===");
listarCatalogo(catalogo);

console.log("\n=== PROFUNDIDAD DEL CATÁLOGO ===");
console.log(profundidad(catalogo));

const especializada = catalogo.subcategorias[0].subcategorias[0];

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Consulta oftalmológica", precio: 120000 }
    ],
    subcategorias: []
});

console.log("\n=== CATÁLOGO ACTUALIZADO ===");
listarCatalogo(catalogo);

console.log("\n=== RESULTADOS ACTUALIZADOS ===");
console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));