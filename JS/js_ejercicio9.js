const input = document.getElementById("inputTarea");
const btnAñadir = document.getElementById("btnAñadir");
const listaUl = document.getElementById("listaTareas");
const btnLimpiar = document.getElementById("btnLimpiar");
const datosGuardados = localStorage.getItem("mis_tareas") || "[]";
let tareas = JSON.parse(datosGuardados);

const sincronizarStorage = () => {
    localStorage.setItem("mis_tareas", JSON.stringify(tareas));
};

const renderizarTareas = () => {
    listaUl.innerHTML = "";

    tareas.forEach((tarea) => {
        const li = document.createElement("li");
        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarea.completada;
        
        check.addEventListener("change", () => {
            tarea.completada = check.checked; 
            sincronizarStorage(); 
        });

        const span = document.createElement("span");
        span.textContent = tarea.texto;
        li.appendChild(check);
        li.appendChild(span);
        listaUl.appendChild(li);
    });
};

renderizarTareas();

btnAñadir.addEventListener("click", () => {
    const texto = input.value.trim();
    
    if (texto !== "") {
        const nuevaTarea = {
            id: Date.now(), 
            texto: texto,
            completada: false
        };

        tareas.push(nuevaTarea); 
        input.value = ""; 
        sincronizarStorage(); 
        renderizarTareas();   
    }
});

btnLimpiar.addEventListener("click", () => {
    tareas = tareas.filter(t => t.completada === false);
    sincronizarStorage();
    renderizarTareas();
});