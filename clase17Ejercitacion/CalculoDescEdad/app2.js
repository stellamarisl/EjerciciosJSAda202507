// Cálculo de descuento por edad
// Solicita al usuario su edad y usa una función flecha para aplicar un descuento
// dependiendo de la edad. Puedes tomar punto de partida los siguientes datos:
// ✓ 65 anos = 15% de descuento
// ✓ Menor a 65 = No hay descuento
let edad = prompt("Ingrese su edad");
const calcularDescuento = (edad) =>
    edad >= 65 ? "Tienes un descuento del 15%" : "No tienes descuento";
console.log(calcularDescuento(edad));