let horas = 0;
let minutos = 0;
let segundos = 0;
let intervaloId = null;
const pantalla = document.getElementById("reloj");

const actualizarContador = () => {
    segundos = segundos + 1;
    if (segundos === 60) {
        segundos = 0;
        minutos = minutos + 1;
    }
    if (minutos === 60) {
        minutos = 0;
        horas = horas + 1;
    }

    mostrarEnPantalla();
}

const formatearValor = (valor) => {
    if (valor < 10) {
        return "0" + valor;
    }

    return valor
}

const mostrarEnPantalla = () => {
    const h = formatearValor(horas);
    const m = formatearValor(minutos);
    const s = formatearValor(segundos);
    pantalla.textContent = h + ":" + m + ":" + s;
}

document.getElementById("iniciar").addEventListener("click", () => {
    if (intervaloId === null) {
        intervaloId = setInterval(actualizarContador, 1000);
    }
})

document.getElementById("pausar").addEventListener("click", () => {
    clearInterval(intervaloId);
    intervaloId = null;
})

document.getElementById("reiniciar").addEventListener("click", () => {
    clearInterval(intervaloId);
    intervaloId = null;
    horas = 0;
    minutos = 0;
    segundos = 0;

    mostrarEnPantalla();
})