const input = document.getElementById("text");
const lista = document.querySelectorAll("#list li");

input.addEventListener("input", () => {
    const texto = input.value.toLowerCase();
    lista.forEach(animal => {
        const nombre = animal.textContent;
        if (nombre.toLowerCase().includes(texto)) {
            animal.style.display = "block";
        } else {
            animal.style.display = "none";
        }
    }) 
})