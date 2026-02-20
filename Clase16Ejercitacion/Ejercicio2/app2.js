// Filtra los números pares de una lista
// Tienes una lista con varios números: [1, 2, 3, 4, 5, 6]. Queremos separar y
// guardar únicamente los números pares en una nueva lista. Los números
// pares son aquellos que se pueden dividir entre 2 sin dejar residuo. Una vez
// que hayas creado la nueva lista, muéstrala en la consola.
let lista = [1, 2, 3, 4, 5, 6];
let nuevaLista = lista.filter(function(num){
    return num % 2 === 0;

});
console.log(nuevaLista); //[2, 4, 6]