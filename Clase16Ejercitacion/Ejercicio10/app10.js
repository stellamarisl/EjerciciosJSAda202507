// Construye una frase a partir de una lista de palabras
// Dada la lista ['Me', 'gusta', 'aprender', 'JavaScript'], queremos construir una
// frase completa concatenando cada palabra en orden, separadas por
// espacios. Al final, deberíamos obtener el texto 'Me gusta aprender
// JavaScript'.
let lista = ["Me", "gusta", "aprender", "Javascript"];
let frase = lista.reduce(function(acum, palabra){
    return acum + " " + palabra;
})
console.log(frase); //Me gusta aprender Javascript
