// Ejercicio 4: ¿Es par o impar?
// Consigna: Los números pueden ser pares o impares. Escribe un programa que le pida al usuario un número y determine si es par o impar. Muestra un mensaje explicativo indicando qué significa cada caso.

// let numero = prompt("Ingrese un numero: ");
// let numeroConvertido = parseInt(numero);

// if(numeroConvertido % 2 === 0){
//   document.write("<h1>Es par</h1>");
// }else{
//    document.write("<h1>Es impar</h1>");
// }

//Si el numero es divisible por 2 es par y el resto es 0, si no es impar.
let numero = parseInt(prompt("Ingrese un numero: "));
 numero % 2 === 0 ? document.write("<h1>Es par</h1>") :document.write("<h1>Es impar</h1>")
    


