// Ejercicio 5: Concatenar nombres (función expresada)
// Crea una función expresada llamada concatenarNombres que reciba dos
// nombres (nombre y apellido) como parámetros y devuelva el nombre
// completo concatenado
let concatenarNombres = function (nombre, apellido) {
    return  `Mi nombre completo es ${nombre + " " + apellido}`;
}
let nombreCompleto = concatenarNombres("Stella Maris", "Loreto");
console.log(nombreCompleto)

