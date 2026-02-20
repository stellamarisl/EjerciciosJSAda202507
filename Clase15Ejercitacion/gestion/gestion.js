// Gestión de inventario de una tienda
// Eres encargado de una tienda y tienes un inventario inicial de productos. La
// lista de productos es:
// let inventario = ["Laptop", "Teclado", "Mouse", "Monitor"];
// Debes realizar las siguientes acciones:
// 1. Agregar un nuevo producto "Impresora" al inventario usando el
// método adecuado.
// 2. Comprobar si "Tablet" está en el inventario y mostrar un mensaje
// adecuado.
// 3. Eliminar el primer producto del inventario.
// 4. Mostrar la lista actualizada de productos en una sola cadena,
// separados por comas.
let inventario = ["Laptop", "Teclado", "Mouse", "Monitor"];
console.log(inventario);
inventario.push("Impresora");
console.log("Agregue a la lista: " + inventario); //Agregue a la lista: Laptop,Teclado,Mouse,Monitor,Impresora
let tieneTablet = inventario.includes("Tablet");
console.log("El inventario, ¿contiene Tablet? \n" + tieneTablet); //El inventario, ¿contiene Tablet? 
//false
let eliminoProducto = inventario.shift();
console.log("Elimine el primer producto: " + eliminoProducto); //Elimine el primer producto: Laptop
console.log("La lista actualizada es: " + inventario.join (", ")); //La lista actualizada es: Teclado, Mouse, Monitor, Impresora





