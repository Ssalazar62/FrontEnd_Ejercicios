let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}

function disminuir() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}

function resetear() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}   

alert("Bienvenido al contador, mueve los números pero no superes el límite de 15. ¡Diviértete!");

function actualizarColor() {
    const numeroElement = document.getElementById("numero");    
    if (cuenta >= 15) {
        numeroElement.style.color = "red";
    } else {
        numeroElement.style.color = "black";
    }
}


