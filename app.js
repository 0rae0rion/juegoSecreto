//alert('hola mundo');
let numeroSecreto = 8;
let numeroUsuario = 0;
let intentos = 1;
while(numeroSecreto != numeroUsuario) {
    numeroUsuario = prompt("Me indicas tu numero entre 1 y 10 por faovor?");
    //let mensajeDeBienvenida = 'Bienvenido a la aplicación';
    /*
    Este codigo realiza una comparación entre el número secreto y el número proporcionado por el usuario.
    Si el número del usuario es igual al número secreto, se muestra un mensaje de éxito.
    */
    //console.log(numeroUsuario);
    if (numeroUsuario == numeroSecreto) {
        // la condición se cumple
        alert(`Felicidades, has acertado el número secreto y es: ${numeroSecreto}. Lo hiciste en ${intentos} intento`);
        //console.log('aqui consola');
    } else {
        if(numeroUsuario > numeroSecreto) {
            alert(`El número secreto es menor que <b> ${numeroUsuario} </b> y llevas ${intentos} intentos`);
        } else {
            alert(`El número secreto es mayor que <b> ${numeroUsuario} </b> y llevas ${intentos} intentos`);
        }
        // la condición no se cumple
        //alert('Lo siento, no has acertado el número secreto');
        //cuando la persona no acierta, se incrementa el número de intentos
        intentos++;
       // alert(`Llevas ${intentos} intentos`);
    }
    //console.log('El número secreto es: ' + numeroSecreto);
}