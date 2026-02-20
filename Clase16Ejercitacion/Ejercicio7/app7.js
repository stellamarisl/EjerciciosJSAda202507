// Filtra nombres que empiecen con la letra 'A'
// Dada una lista de nombres ['Ana', 'Luis', 'Andrea', 'María'], queremos
// quedarnos solo con los nombres que comiencen con la letra 'A'. Por
// ejemplo, el nombre 'Luis' no debería estar en el resultado porque empieza
// con 'L'.
let lista = ["Ana", "Luis", "Andrea", "Maria"];
let nuevaLista = lista.filter(function(nombre){
    return nombre.charAt(0) === "A";
})
console.log(nuevaLista); //['Ana', 'Andrea']
