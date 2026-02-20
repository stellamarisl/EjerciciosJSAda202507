// Busca un nombre específico
// Tienes una lista de nombres ['Carlos', 'Daniel', 'Laura', 'Ana']. Queremos
// saber si el nombre 'Laura' está presente en la lista y, si lo está, deberías
// devolverlo.
let lista = ["Carlos", "Daniel", "Laura", "Ana"];
 let resultado = lista.find(function(nombre){
    return nombre === "Laura";
 });
 console.log(resultado); //Laura
