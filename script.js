const boton = document.getElementById('btnGenerar');
const textoColor = document.getElementById('colorCode');
const cuerpoCapa = document.body;

// Función para generar el color multiplicando por 16 como explico el profe math.random(floor  *16)
function generarColorHex() {
    const letras = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Con esta función voy a hacer los cambios al generar un nuevo color
function cambiarColor() {
    const nuevoColor = generarColorHex();
    cuerpoCapa.style.backgroundColor = nuevoColor;
    textoColor.textContent = nuevoColor;
}

boton.addEventListener('click', cambiarColor);
window.onload = cambiarColor;