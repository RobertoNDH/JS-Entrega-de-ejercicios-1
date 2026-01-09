const longitud = document.getElementById("longitud");
const boton = document.getElementById("btn");
const resultado = document.getElementById("resultado");
const aleatorio = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!¡?¿=/&%$#@~^*";

boton.addEventListener("click", () => {
    let contraseñaFinal = "";
    resultado.textContent = "";
    const longContraseña = longitud.value;
    const longitudBuena = parseFloat(longContraseña);
    if (longContraseña === "" || longitudBuena < 4) {
        alert("La longitud debe ser mayor o igual a 4");
    } else {
        for (let i = 0; i < longitudBuena; i++) {
            const digito = Math.floor(Math.random() * aleatorio.length);
            contraseñaFinal = contraseñaFinal + aleatorio[digito];
        }
        resultado.textContent = contraseñaFinal;
    }
})