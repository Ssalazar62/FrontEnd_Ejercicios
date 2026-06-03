const form = document.querySelector("#userImput");
const input = document.querySelector("input[type='text']");
const lista = document.querySelector("#list-container");
const stats = document.querySelector("#stats");

form.addEventListener("submit", function(event){
    event.preventDefault();

    if(input.value == ""){
        alert("Escribe una tarea");
        return;
    }

    lista.innerHTML += `<div class="task-container">
        <input type="checkbox" class="check">
        <label>${input.value}</label>
        <img src="./Imagenes/papelera.png" class="closeBtn">
    </div>`;

    input.value = "";

    actualizar();
});

lista.addEventListener("click", function(event){

    if(event.target.classList.contains("closeBtn")){
        event.target.parentElement.remove();
    }

    actualizar();
});

lista.addEventListener("change", function(){
    actualizar();
});

function actualizar(){

    const tareas = document.querySelectorAll(".task-container").length;
    const completadas = document.querySelectorAll(".check:checked").length;

    stats.textContent =
    `Tareas pendientes : ${tareas - completadas} 
    Tareas completadas : ${completadas}`;
}