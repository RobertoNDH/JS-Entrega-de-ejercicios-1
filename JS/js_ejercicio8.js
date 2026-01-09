const input = document.getElementById("texto");
const palabras = document.getElementById("palabras");
const caracteres = document.getElementById("caracteres");

input.addEventListener("input", () => {
    const contenido = input.value;
    const valor = contenido.replaceAll(" ", "");
    caracteres.textContent = `Caracteres: ${valor.length}`;
    const array = contenido.trim().split(" ");
    const filtrar = array.filter((espacio) => {
        return espacio.length > 0;
    })
    palabras.textContent = `Palabras: ${filtrar.length}`;
})