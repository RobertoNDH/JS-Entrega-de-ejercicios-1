const boton = document.getElementById("btn");
const body = document.body;

const numeroAleatorio = (max) => {
    const decimal = Math.random();
    const multiplicacion = decimal * max;
    return Math.floor(multiplicacion);
}

boton.addEventListener("click", () => {
    const primero = numeroAleatorio(256);
    const segundo = numeroAleatorio(256);
    const tercero = numeroAleatorio(256);
    body.style.backgroundColor = `rgb(${primero}, ${segundo}, ${tercero})`;
})
