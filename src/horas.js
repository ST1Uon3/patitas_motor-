// "8:05" -> 485 (minutos desde las 00:00)
function aMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

// 485 -> "8:05"
function aHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return `${horas}:${String(resto).padStart(2, "0")}`;
}

module.exports = { aMinutos, aHora };
