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