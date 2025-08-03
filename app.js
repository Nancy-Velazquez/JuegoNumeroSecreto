let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 20;
let numeroMaximoIntentos = 5; //Número Maximo de intentos
let intentosRealizados = 0; //Número de intentos realizados

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    asignarTextoElemento('#intentosRestantes', `Tienes ${numeroMaximoIntentos} intentos`); // Muestra el número de intentos restantes
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    intentosRealizados = 0;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    intentosRealizados++; // Incrementa la variable intentosRealizados
    asignarTextoElemento('#intentosRestantes', `Tienes ${numeroMaximoIntentos - intentosRealizados} intentos restantes`); // Actualiza el número de intentos restantes
    nuevoJuego();
    return;
}

function nuevoJuego(){
    if (intentosRealizados >= numeroMaximoIntentos){
        asignarTextoElemento('p','¡Has agotado tus intentos!');
         document.getElementById('reiniciar').removeAttribute('disabled')
        return;//Detiene la recursion
    }
    if (listaNumerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p', 'Todos los números posibles ya se han sorteado');
         document.getElementById('reiniciar').removeAttribute('disabled')
        return;
    }
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';

}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        //Si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Restablecer la lista de números sorteados
    listaNumerosSorteados = [];
    //Indicar mensaje de intervalo de número
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.getElementById('reiniciar').removeAttribute('disabled')
}
condicionesIniciales();