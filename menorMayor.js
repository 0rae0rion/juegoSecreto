let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let arr2 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100,-1];
//let numeroSecreto = parseInt(prompt("Ingrese un número secreto entre 1 y 10:"));

function promedio(arr){
    let suma = 0;
    for(let i=0;i<arr.length;i++){
        suma = suma + arr[i];
    }
    return suma/arr.length;
}
function menorMayor(arr) {
    let menor = 0;
    let mayor = 0;
    console.log(arr.length);
    
    for(let i=0; i<=arr.length ; i++) {
        if(menor>arr[i]){
            menor = arr[i];
        }else {
            if(mayor<arr[i]){
                mayor = arr[i];
            }
        }
    }
    
    return `El numero menor es ${menor} y el numero mayor es ${mayor}`;
    //console.log(`Hola`);
    
}
//alert(menorMayor(arr))
//alert(promedio(arr))
function inverse(arr){
    let arr2 = [];
    for(i=0;i<arr.length;i++){
        arr2[i] = arr[arr.length-1-i]
    }
    return arr2;
}
//alert(inverse(arr));
function suma(arr){
    let suma = 0;
    for(i=0;i<arr.length;i++){
        suma += arr[i];
    }
    return suma;
}
//alert(suma(arr));

function indice(arr, number){
    let position = -1;
    for(i=0; i<arr.length; i++){
        if(number == arr[i]){
            position = i+1;
            break;            
        }
    }
    return position;
}
//alert(indice(arr,200));
function sumaArray(arr1, arr2) {
    let arr3 = [];
    if (arr1.length == arr2.length) {
        for (i = 0; i < arr1.length; i++) {
            arr3[i] = arr1[i] + arr2[i];
        }
    }
    else {
        console.log("Los arrays no tienen la misma longitud");
    }
    return arr3;
}
//alert(sumaArray(arr, arr2));
function cuadrado(arr){
    let arr2 =[];
    for(i=0;i<arr.length;i++){
        arr2[i] = arr[i] * arr[i];
    }
    return arr2;
}
alert(cuadrado(arr));