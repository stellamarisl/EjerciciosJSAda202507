// Números Naturales
// Se ingresa por teclado un número natural de hasta 2 cifras, si tiene una cifra
// que muestre lo mínimo que le falta para ser un número de 2 cifras; de lo
// contrario, que muestre lo mínimo que le falta para ser un número de 3 cifras.
// Considerar que el usuario ingresa números de hasta dos cifras.
let numero = parseInt(prompt("Ingrese un numero natural de hasta 2 cifras"));
if (numero < 10){
    console.log("Le falta " + (10 - numero) + " para ser un numero de 2 cifras");
} else{
    console.log("Le falta " + (100 - numero) + " para ser un numero de 3 cifras");
}
 