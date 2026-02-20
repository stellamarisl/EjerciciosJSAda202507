const prompt = require(`prompt-sync`) ();
//1.  Pedir al usuario el precio original del producto.
let precioOriginal = parseFloat(prompt("Ingrese el precio original del producto: "));
//2. Pedir al usuario el porcentaje de descuento.
let porcentajeDescuento = parseFloat(prompt("Ingrese el porcentaje de descuento: "));
//3. Calcular el porcentaje de  descuento.
let descuento = (precioOriginal * porcentajeDescuento) / 100;
//4. Calcular el precio final.
let precioFinal = precioOriginal - descuento;
//5. Mostrar el precio final al usuario.
console.log(`El precio final del producto es: $${precioFinal.toFixed(2)}`); 