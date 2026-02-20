// Calcula el total de ventas de productos seleccionados
// Supón que tienes una lista de productos con sus precios en formato de
// objeto:
// const products = [
//  { name: 'Laptop', price: 1000 },
//  { name: 'Mouse', price: 25 },
//  { name: 'Teclado', price: 50 },
//  { name: 'Monitor', price: 200 },
//  { name: 'Audífonos', price: 75 }
// ];
// Queremos:
// o Seleccionar los productos cuyo precio sea mayor o igual a 50.
// o Obtener solo los nombres de esos productos.
// o Calcular el precio total sumando los precios de los productos
// seleccionados.
// o Imprime el total y los nombres de los productos seleccionados en la
// consola
const products = [
    { name: "Laptop", price: 1000},
    { name: "Mouse", price: 25},
    { name: "Teclado", price: 50},
    { name: "Monitor", price: 200},
    { name: "Audifonos", price: 75}
]
let filtro = products.filter(function(products){
    return products.price >= 50;
})
 console.log(filtro); //(4) [{…}, {…}, {…}, {…}]
// 0 :{name: 'Laptop', price: 1000}1:{name: 'Teclado', price: 50}2:{name: 'Monitor', price: 200}3:{name: 'Audifonos', price: 75}length:4
let nombres = filtro.map(function(products){
    return products.name;
})
console.log(nombres);//['Laptop', 'Teclado', 'Monitor', 'Audifonos']

let total = products.reduce(function(acum, products){
    return acum + products.price;
},0);
console.log(total); //1350
let final = "El total de la venta es: " + total + " y los productos seleccionados son: " + nombres;
console.log(final); //El total de la venta es: 1350 y los productos seleccionados son: Laptop,Teclado,Monitor,Audifonos