const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);

    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio}`);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);

        if (profundidadActual > profundidadMaxima) {
            profundidadMaxima = profundidadActual;
        }
    }

    return profundidadMaxima + 1;
}

function buscarServicio(categoria, nombre) {
    // Buscar primero en los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio; // Retorno temprano
        }
    }

    // Si no está, buscar recursivamente en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado; // Detiene la búsqueda al encontrarlo
        }
    }

    // No se encontró en ninguna categoría
    return null;
}

function rutaDeServicio(categoria, nombre) {
    // Buscar el servicio en la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    // Buscar en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    // El servicio no existe en esta categoría ni en sus descendientes
    return null;
}

function sumarPrecios(categoria) {
    let total = 0;

    // Sumar los precios de los servicios actuales
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    // Sumar recursivamente los precios de las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);

    // Aplicar el descuento del 10 % una sola vez
    return total * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    const encontrados = [];

    // Revisar los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio < max) {
            encontrados.push(servicio);
        }
    }

    // Buscar recursivamente en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const resultados = serviciosEnRango(subcategoria, min, max);
        encontrados.push(...resultados);
    }

    return encontrados;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
};
