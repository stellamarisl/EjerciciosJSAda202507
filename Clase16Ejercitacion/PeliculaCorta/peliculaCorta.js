// Encuentra la película más corta y analiza los títulos largos
// Supón que tienes una lista de películas con su duración en minutos:
const movies = [
  { title: 'El Señor de los Anillos', duration: 200 },
  { title: 'Inception', duration: 148 },
  { title: 'Matrix', duration: 136 },
  { title: 'Toy Story', duration: 81 },
  { title: 'Coco', duration: 105 }
 ];
// Queremos:
// o Encontrar la película más corta en duración.
// o De las películas restantes, quedarnos con aquellas cuyo título tenga
// más de 10 caracteres.
// o Crear una lista de los títulos largos en minúsculas.
// o Imprime en la consola:
// o El título de la película más corta.
// o La lista de títulos largos en minúsculas.
let peliculaCorta = movies.reduce(function(acum, movies){
    if (acum.duration < movies.duration){
        return acum;
    } else{
        return movies;
    }
    }, movies[0]);
    console.log(peliculaCorta.title); //Toy Story

let filtro = movies.filter(function(movies){
   return movies.title.length > 10;
})
console.log(filtro);  
//{title: 'El Señor de los Anillos', duration: 200}
let titulosMinusculas = filtro.map(function(movies){
    return movies.title.toLowerCase();
})
console.log(titulosMinusculas); //['el señor de los anillos']
let final = "El titulo de la pelicula mas corta es: " + peliculaCorta.title + " y el titulo mas largo en minusculas es: " + titulosMinusculas; 
console.log(final); //El titulo de la pelicula mas corta es: Toy Story y el titulo mas largo en minusculas es: el señor de los anillos
