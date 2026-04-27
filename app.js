const contenedorResultado = document.getElementById("salida");

let datoUsuario = prompt("Escribe un número entero positivo para calcular su factorial:");

let numeroBase = Number(datoUsuario);

function calcularFactorial(numero) {
    let acumulado = 1;

    for (let contador = numero; contador >= 1; contador--) {
        acumulado *= contador;
    }

    return acumulado;
}

function mostrarMensaje(mensaje) {
    contenedorResultado.textContent = mensaje;
}

if (datoUsuario === null || datoUsuario.trim() === "") {
    mostrarMensaje("No ingresaste ningún valor.");
} else if (Number.isNaN(numeroBase)) {
    mostrarMensaje("El valor ingresado no es un número válido.");
} else if (!Number.isInteger(numeroBase)) {
    mostrarMensaje("El número debe ser entero, no decimal.");
} else if (numeroBase < 0) {
    mostrarMensaje("El número debe ser positivo.");
} else {
    let respuesta = calcularFactorial(numeroBase);

    mostrarMensaje(`El factorial de ${numeroBase} es ${respuesta}.`);
}