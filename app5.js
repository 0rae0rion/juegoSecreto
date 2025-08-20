let numeroSecreto = Math.floor(Math.random()*10) + 1;
let numeroUsuario = 0;
//como numero de usuario al inicio es cero al menos va entrar por el while al menos 1 sola vez
let intentos = 0;
let chance = 5;
while( numeroUsuario != numeroSecreto) {
    numeroUsuario = parseInt(prompt(`Cual es el numero secreto? y solo tienes ${chance} oportunidade`));
    if(numeroUsuario == null) {
        alert("tienes que ingresar un numero entero");
        break;
    }
    if(numeroSecreto == numeroUsuario) {
        if(intentos == 0) {
            alert("Felicidades, adivinaste el numero secreto en tu primer intento");
        }else {
            alert(`Adivinaste el numero secreto en  ${intentos} intentos`);
        }
    } else {
        if(numeroSecreto < numeroUsuario) {
            alert("El numero secreto es menor que " + numeroUsuario);
        } else {
            alert("El numero secreto es mayor que " + numeroUsuario);
        }
    }
    intentos++;
    if (chance == 1){
        alert(`Perdiste el juego, solo tenias 3 oportunidades para adivinar el numero secreto`);
         break;
    }
    chance--;
}
