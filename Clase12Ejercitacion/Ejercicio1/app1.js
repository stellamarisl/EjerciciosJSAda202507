//Ejercicio 1: While
//Crea un programa que solicite al usuario ingresar números continuamente
//hasta que el usuario ingrese un número negativo. Luego, imprime la suma
//de todos los números ingresados

let suma = 0;
let numero = parseInt(prompt("Ingrese un número (negativo para terminar):"));

while (numero >= 0) {
    suma += numero;
    numero++;
    numero = parseInt(prompt("Ingrese otro número (negativo para terminar):"));
}

alert(`La suma de los números ingresados es: ${suma}`);