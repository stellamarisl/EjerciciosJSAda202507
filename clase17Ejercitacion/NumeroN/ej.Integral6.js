// Numero N
// Hacer un programa que calcule la suma de los N primeros números
// naturales, dónde N es el número límite ingresado por teclado.
let n = parseInt(prompt("Ingrese un numero natural"));
let suma = 0;
for (let i = 1; i <= n; i++){
    suma += i;
}
console.log("La suma de los  " + n +  "  primeros numeros naturales es:  "  + suma);