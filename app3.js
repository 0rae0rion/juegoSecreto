let numeroAdivinar = Math.floor(Math.random()*10)+1;;
let numeroUsuario = 0;
let contador = 1;
let numeroIntentos = 1;
console.log(numeroAdivinar);
while (numeroAdivinar != numeroUsuario) {
    numeroUsuario = prompt("ingrese su numero del 1 al 10");
    if (numeroUsuario == numeroAdivinar) { 
        if (contador == 1) {
        alert("adivinaste!!! en "+ contador +" intento");
        }
        else {
            alert(`adivinaste!!! en ${contador} intentos`);
            //alert("adivinaste!!! en "+ contador +" intentos");
        }        
    }
    //let palabraPersona = (cantidadPesonas==1 )? "persona":"personas";
    else {
        if(numeroUsuario > numeroAdivinar)
            alert("el numero secreto es menor");
        else 
            alert("En numero secreto es mayor");
    }
    contador++;
    if(numeroIntentos == 3){
        alert(`Has alcanzado el máximo de ${numeroIntentos} intentos permitidos`);
        break;
    }
    numeroIntentos++;    
}
