// Ejercicio 2: Número mayor (función expresada)
// Crea una función expresada llamada encontrarMayor que reciba dos
// números como parámetros y devuelva el número mayor.
// let encontrarMayor = function (a, b) {
//     if(a > b){
//       return a
//     }else{
//         return b
//     }
// }
// console.log(encontrarMayor(35,12))

let encontrarMayor = function(a , b){
    return `El numero mayor es ${a > b ? a : b}`
}
console.log(encontrarMayor(35,12))