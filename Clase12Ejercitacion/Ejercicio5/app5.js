// Ejercicio 5: Uso de Arrays y Condicionales
// Crea un programa que solicite al usuario ingresar 5 nombres y los
// almacene en un array. Luego, solicita al usuario ingresar un nombre y
// verifica si ese nombre se encuentra en el array. (Pueden desglosar en
// pasos el código si eso les facilita su desarrollo)
let nombres = [];
for (let i = 0; i < 5; i++) {
    let nombre= prompt(`Ingrese el nombre ${i + 1}: `);
    nombres.push(nombre);
}
console.log("Nombres ingresados: " + nombres);

let nombreBuscado = prompt("Ingrese el nombre que desea encontrar: ");
if(nombres.includes(nombreBuscado)){
    alert(`El nombre "${nombreBuscado}" se encuetra en la lista ✅`);

}else{
    alert(`El nombre "${nombreBuscado}" No se encuentra en la lista ❎`);
}
