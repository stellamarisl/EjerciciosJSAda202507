// Calcula la suma total de los números
// Dada una lista de números [1, 2, 3, 4], necesitamos calcular el resultado de
// sumarlos todos juntos. Es decir, deberías obtener 1 + 2 + 3 + 4. Al finalizar,
// imprime el total en la consola.
let lista = [1, 2, 3, 4];
let total = lista.reduce(function(acum, num){
    return acum + num;
}, 0);
console.log(total); //10
