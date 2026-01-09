const numero1 = document.getElementById("num1")
const numero2 = document.getElementById("num2")
const sumar = document.getElementById("sum");
const restar = document.getElementById("res");
const multiplicar = document.getElementById("mult");
const dividir = document.getElementById("div");
const texto = document.getElementById("etiqueta")

sumar.addEventListener("click", () => {
    texto.textContent = ""
    const num1 = numero1.value;
    const num2 = numero2.value;
    if (num1 === "" || num2 === "") {
        alert("Error: Los campos tienen que estar rellenados")
    } else {
        const valor1 = parseFloat(num1);
        const valor2 = parseFloat(num2);
        const resultado = valor1 + valor2;
        texto.textContent = `El resultado de la suma es: ${resultado}`;
    }
})

restar.addEventListener("click", () => {
    texto.textContent = ""
    const num1 = numero1.value;
    const num2 = numero2.value;
    if (num1 === "" || num2 === "") {
        alert("Error: Los campos tienen que estar rellenados")
    } else {
        const valor1 = parseFloat(num1);
        const valor2 = parseFloat(num2);
        const resultado = valor1 - valor2;
        texto.textContent = `El resultado de la resta es: ${resultado}`;
    }
})

multiplicar.addEventListener("click", () => {
    texto.textContent = ""
    const num1 = numero1.value;
    const num2 = numero2.value;
    if (num1 === "" || num2 === "") {
        alert("Error: Los campos tienen que estar rellenados")
    } else {
        const valor1 = parseFloat(num1);
        const valor2 = parseFloat(num2);
        const resultado = valor1 * valor2;
        texto.textContent = `El resultado de la multiplicacion es: ${resultado}`;
    }
})

dividir.addEventListener("click", () => {
    texto.textContent = ""
    const num1 = numero1.value;
    const num2 = numero2.value;
    if (num1 === "" || num2 === "" || num2 === "0") {
        alert("Error: Los campos tienen que estar rellenados correctamente")
    } else {
        const valor1 = parseFloat(num1);
        const valor2 = parseFloat(num2);
        const resultado = valor1 / valor2;
        texto.textContent = `El resultado de la division es: ${resultado}`;
    }
})


