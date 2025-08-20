let numeroMenor = parseInt(prompt("Ingrese un número menor: "));
let numeroMayor = parseInt(prompt("Ingrese un número mayor: "));
let numeroIntentos = parseInt(prompt("Ingrese un número de intentos para adivinar el numero secreto: "));
let numeroAdivinar = Math.floor(Math.random()*(numeroMayor-numeroMenor))+numeroMenor;
let numeroUsuario = 0;
let intentos= 1;
console.log("Número aleatorio generado:", numeroAdivinar);
while (numeroAdivinar != numeroUsuario) {
    let numeroUsuario = parseInt(prompt("Ingrese el numero secreto!!!"));
    if (numeroUsuario == numeroMenor || numeroUsuario == numeroMayor) {
        alert(`Adivinaste el número secreto!!! en ${intentos} intento`);
    } 
    else if(numeroAdivinar == numeroUsuario) {
            intentos++;
            alert(`Adivinaste el numero secreto!!! en ${intentos} intentos`);
        }
        else
             if(numeroUsuario > numeroAdivinar) {
                alert("El número secreto es menor");
             }
             else if(numeroUsuario < numeroAdivinar){
                    alert("El número secreto es mayor");
                }
            intentos++;
}
    
