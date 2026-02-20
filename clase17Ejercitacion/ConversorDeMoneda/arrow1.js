// Ejercicio 1: Conversor de monedas
// Solicita al usuario un monto en dólares y una tasa de cambio a pesos. Usa
// una función flecha para convertir el monto a pesos
let dolares = parseInt(prompt("Ingrese el monto en dolares"));
let tasaCambio = parseInt(prompt("Ingrese la tasa de cambio a pesos"));
const convertirAPesos = (dolares, tasaCambio) => dolares * tasaCambio;
console.log("El monto en pesos es: " + convertirAPesos(dolares, tasaCambio));
