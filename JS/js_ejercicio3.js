const texto = document.getElementById("text");
const boton = document.getElementById("btn");
const lista = document.getElementById("list");

boton.addEventListener("click", () => {
    const valorTexto = texto.value;
    const nuevaLista = document.createElement("li");
    nuevaLista.textContent = valorTexto;
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => {
        nuevaLista.remove();
    });
    nuevaLista.appendChild(eliminar);
    lista.appendChild(nuevaLista);
    texto.value = "";
})