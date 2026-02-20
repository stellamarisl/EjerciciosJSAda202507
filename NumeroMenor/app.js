//Ejercicio1: Declara dos variables numericos numero1 y numero2.
//Pide al usuario que ingrese dos numeros y muestra cual es mayor o si son iguales

//let numero1;
//let numero2;
//numero1 = prompt("Ingresa el primer numero");
//let numero1Convertido = parseInt(numero1);
//numero2 = prompt("Ingresa el segundo numero");
//let numero2Convertido = parseInt(numero2);

//if(numero1Convertido > numero2Convertido){
//    console.log(`${numero1Convertido} es mayor a ${numero2Convertido}`)
//}else if(numero1Convertido < numero2Convertido){
//    console.log(`${numero1Convertido} es menor a ${numero2Convertido}`)
//}else{
//    console.log(`${numero1Convertido} y ${numero2Convertido} son iguales`)
//}

let numero1 = parseInt(prompt("Ingresa el primer numero"));
let numero2 = parseInt(prompt("Ingresa el segundo numero"));

if(numero1 > numero2){
   console.log(`${numero1} es mayor a ${numero2}`)
}else if(numero1 < numero2){
    console.log(`${numero1} es menor a ${numero2}`)
}else{
    console.log(`${numero1} y ${numero2} son iguales`)
}

