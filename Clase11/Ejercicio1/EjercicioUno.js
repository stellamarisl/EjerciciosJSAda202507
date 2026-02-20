// Ejercicio 1: ¿Positivo, negativo o cero?
// Consigna:
// Vamos a trabajar con números y aprender a clasificarlos. Escribe un programa que le pida al usuario un número cualquiera. El programa deberá analizar si el número ingresado es positivo, negativo o cero. Utiliza estructuras if para resolverlo y muestra un mensaje explicativo en cada caso.

let numero = parseInt(prompt("Ingresa un numero: "));

if(numero > 0){
    document.write("<h1>El numero es positivo</h1>");

}else if(numero == 0){
    document.write("<h1>El numero es cero</h1>");
}
else{
    document.write("<h1>El numero es negativo</h1>");
}
