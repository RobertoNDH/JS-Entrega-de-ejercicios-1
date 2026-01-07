const boton = document.getElementById("clics")
const texto = document.getElementById("text")

let contador = 0;

boton.addEventListener("click", () => {
    contador++;
    texto.textContent = `Clics: ${contador}`;
})