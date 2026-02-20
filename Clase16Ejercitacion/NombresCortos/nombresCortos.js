// Encuentra los nombres más cortos y transforma su formato
// Tienes una lista de nombres de personas: ['Lucía', 'Ana', 'María', 'Luis', 'José',
// 'Pablo']. Queremos realizar varias tareas con esta lista:
// o Primero, filtra los nombres que tengan menos de 5 letras.
// o Luego, transforma los nombres resultantes para que estén en
// mayúsculas.
// o Finalmente, construye una frase que diga: "Los nombres
// seleccionados son: [nombres]", donde [nombres] sea la lista resultante
// unida por comas.
// Al final, imprime la frase en la consola.
let lista = ["Lucia", "Ana", "Maria", "Luis", "Jose", "Pablo"];
let nombresCortos = lista.filter(function(nombre){
    return nombre.length < 5;
})
console.log(nombresCortos); //['Ana', 'Luis', 'Jose']
let nombresMayusculas = nombresCortos.map(function(nombre){
    return nombre.toUpperCase();
})
console.log(nombresMayusculas); // ['ANA', 'LUIS', 'JOSE']
let frase = "Los nombres seleccionados son: " + nombresMayusculas.join(", ");
console.log(frase);//Los nombres seleccionados son: ANA, LUIS, JOSE