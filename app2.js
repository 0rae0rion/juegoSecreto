const numeroSecreto = Math.floor(Math.random() * 10) + 1; // Número entre 1 y 10
let adivinado = false;

while (!adivinado) {
    const intento = prompt('Adivina el número (entre 1 y 10):');
    if (parseInt(intento) === numeroSecreto) {
        alert('¡Correcto! El número era ' + numeroSecreto);
        adivinado = true;
    } else {
        alert('Incorrecto, intenta de nuevo.');
    }
}