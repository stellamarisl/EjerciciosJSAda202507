// Cuenta la cantidad total de letras en una lista de palabras
// Imagina que tienes una lista de palabras ['sol', 'luna', 'estrella']. Queremos
// saber cuántas letras hay en total entre todas las palabras. Por ejemplo, 'sol'
// tiene 3 letras, 'luna' tiene 4, y 'estrella' tiene 8. La suma total debería ser 15.
let lista = ["sol", "luna", "estrella"];
let sumaTotal = lista.reduce(function(acum, palabra){
    return acum + palabra.length;
}, 0);
console.log(sumaTotal); //15