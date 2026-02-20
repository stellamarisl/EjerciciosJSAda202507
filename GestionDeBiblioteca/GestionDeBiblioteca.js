// 1 Estructura de Datos
// a) Crear un array de objetos llamado libros que contenga al menos 10
// libros. Cada libro debe tener las siguientes propiedades:
// ✓ id (número)
// ✓ título (string),
// ✓ autor (string),
// ✓ año (número),
// ✓ género (string),
// ✓ disponible (booleano).
let libros = [
    { id: 1,
      titulo: "Cien Años de Soledad",
      autor: "Gabriel Garcia Marquez",
      anio: 1967,
      genero: "Realismo",
      disponible: true
    },
    { id: 2,
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        anio: 1605,
        genero: "Novela",
        disponible: false
    },
    { id: 3,
        titulo: "La Sombre del Viento",
        autor: "Carlos Ruiz Zafon",
        anio: 2001,
        genero: "Misterio",
        disponible: true
    },
    { id: 4,
        titulo: "1984",
        autor: "George Orwell",
        anio: 1949,
        genero: "Distopia",
        disponible: true
    },
    { id: 5,
        titulo: "El Principito",
        autor: "Antoine de Saint-Exupery",
        anio: 1943,
        genero: "Fantasia",
        disponible: false
    },
    { id: 6,
        titulo: "Orgullo y Prejuicio",
        autor: "Jane Austen",
        anio: 1813,
        genero: "Romance",
        disponible: true
    },
    { id: 7,
        titulo: "El Alquimista",
        autor: "Paulo Coelho",
        anio: 1988,
        genero: "Aventura",
        disponible: true
    },
    { id: 8,
        titulo: "Crimen y Castigo",
        autor: "Fiodor Dostoievski",
        anio: 1966,
        genero: "Filosofia",
        disponible: false
    },
    { id: 9,
        titulo: "El Gran Gatsby",
        autor: "F. Scott Fitzgerald",
        anio: 1925,
        genero: "Tragedia",
        disponible: true
    },
    { id: 10, 
        titulo: "Harry Potter y la Piedra Filosofal",
        autor: "J. K. Rowling",
        anio: 1997,
        genero: "Fantasia",
        disponible: true
    },
  
]
//--------------------🐞🐞🐞---------------------//
//1b) Crear un array de objetos llamado usuarios con al menos 5 usuarios.
// Cada usuario debe tener:
// ✓ id (número)
// ✓ nombre (string)
// ✓ email (string)
// ✓ librosPrestados (array de ids de libros).
let usuarios = [
    { id: 1,
        nombre: "Ana Perez",
        email: "anaperez@gmail.com",
        librosPrestados: [2]
    },
    { id: 2,
        nombre: "Juan Gomez",
        email: "juangomez@yahoo.com.ar",
        librosPrestados:[5]
    },
    { id: 3,
        nombre: "Maria Rodriguez",
        email: "mariar@gmail.com",
        librosPrestados: [8]
    },
    { id: 4,
        nombre: "Luis Fernandez",
        email: "luisfernandez@gmail.com",
        librosPrestados: []
    },
    { id: 5,
        nombre: "Sofia Martinez",
        email: "lasofimartinez@yahoo.com.ar",
        librosPrestados: []
    }
         
]
//--------------------🐞🐞🐞---------------------//
// 2-a)Implementar una función agregarLibro(id, titulo, autor, anio, genero)
// que agregue un nuevo libro al array libros.
let nuevoLibro =[];
function agregarLibro(id, titulo, autor, anio, genero){
    let nuevoLibro = {
        id: id,
        titulo: titulo,
        autor: autor,
        anio: anio,
        genero: genero,
        
    };

    libros.push(nuevoLibro);
}
    console.log("Libro agregado: ", nuevoLibro);
    agregarLibro(11, "Paula", "Isabel Allede", 1994, "Novela");
    console.log("Lista actualizados: ", libros);

 //Se utiliza push para agregar el nuevo libro al array libros y se imprime en consola el nuevo libro (que ha sido declarado como array vacio) y el array libros actualizado. Se valido al tener 11 objetos ahora. 
//--------------------🐞🐞🐞---------------------//
//2-b)Crear una función buscarLibro(criterio, valor) que permita buscar
// libros por título, autor o género utilizando el algoritmo de búsqueda
// lineal.

 function buscarLibro(criterio, valor){
     let resultados = [];
        for (let i = 0; i < libros.length; i++){
            if (libros[i][criterio] && libros[i][criterio].toString().toLowerCase() === valor.toString().toLowerCase()){
                resultados.push(libros[i]);
            }

        }
        return resultados;
 }
    console.log("Busqueda de libro por autor: ", buscarLibro("autor", "gabriel garcia marquez"));
    console.log("Busqueda de libro por genero: ", buscarLibro("genero", "fantasia"));
    buscarLibro("titulo", "paula");
    console.log("Busqueda de libro por titulo: ", buscarLibro("titulo", "paula"));

    //se crea un array vacio para almacenar los resultados y se recorre el array libros comparando el criterio y valor proporcionados. Si hay coincidencia, se agrega el libro a resultados. Se imprime en consola los resultados de las busquedas por autor y genero.
//---------------------🐞🐞🐞--------------------//
// 2-c)Desarrollar una función ordenarLibros(criterio) que ordene los libros
// por título o año utilizando el algoritmo de ordenamiento burbuja
// (bubble sort) y luego muestre los libros ordenados en la consola.
 
 function ordenarLibrosTitulo(librosArray) {
  // Ordena el array original directamente
  librosArray.sort(function(a, b) {
    return a.titulo.localeCompare(b.titulo, "es");
  });

  return librosArray;
}
let ordenados = ordenarLibrosTitulo(libros);
ordenados.forEach(function(libro) {
  console.log(libro.titulo);
});

function ordenarLibrosAnio(librosArray) {
  // Ordena el array de menor a mayor año
  librosArray.sort(function(a, b) {
    return a.anio - b.anio;
  });

  return librosArray;
}
let ordenadosPorAnio = ordenarLibrosAnio(libros);
ordenadosPorAnio.forEach(function(libro) {
  console.log(libro.anio + " - " + libro.titulo);
});

// En ambos casos se utiliza el metodo sort y toLowerCase para unificar todos los strings en minuscula.
//  localeCompare, compara textos en orden alfabeticos que a veces el sort no respeta y "es" para que ordene bien en el caso de uso de "ñ"
//-------------------🐞🐞🐞----------------------//
// 2-d) Desarrollar una función borrarLibro(id) que elimine el //libro que se le  pase por parámetro.
 function borrarLibro(id){
     let libroEliminado = libros.find(function(libro){
         return libro.id === id;
     });

 if (libroEliminado){
     console.log("Libro eliminado: ", libroEliminado.titulo);
     libros = libros.filter(function(libro){
         return libro.id !== id;
     });
     }
     else{
         console.log("No se encontro ningun libro con id " + id);
     }
 }
 borrarLibro(5);  // Libro eliminado:  El Principito
 console.log(libros);  // Array actualizado sin ese libro

//  Se utiliza find para encontrar el libro identificado por su id,
//  se filtran los libros que no tenga ese id y regresan a listado de libros. Se llama a la funcion para que elimine un libro
 //--------------------🐞🐞🐞---------------------//
 // 3-a)Implementar una función registrarUsuario(nombre, email) que
 // agregue un nuevo usuario al array usuarios
 // 3-b)Implementar una función mostrarTodosLosUsuarios() que me
 // devuelva el array completo de usuarios

 function registrarUsuario(nombre, email) {
   let nuevoId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1;
     // Creo un nuevo id tomando el último id + 1. (a usuarios.length le resto 1 porque el orden comienza en 0)
   let nuevoUsuario = {
     id: nuevoId,
     nombre: nombre,
     email: email,
     librosPrestados: [] 
   };
 
   usuarios.push(nuevoUsuario);
    // Agrego el nuevo usuario al array   
     console.log("Usuario registrado:", nuevoUsuario);
 }

 registrarUsuario("Carlos López", "carloslopez@gmail.com");

 console.log(usuarios); //array actualizado con el nuevo usuario
 //-------------------🐞🐞🐞----------------------//
 // 3-c)Crear una función buscarUsuario(email) que devuelva la información
 // de un usuario dado su email.
  function buscarUsuario(email){
       let usuarioEncontrado = usuarios.filter(function(usuarios){
         return usuarios.email.toLowerCase() === email.toLowerCase();
       });
        
  if(usuarioEncontrado.length === 0){
     return "No se encontro ningun usuario con ese email";
  }
  return usuarioEncontrado;
  }
  console.log(buscarUsuario("mariar@gmail.com"));//email: "mariar@gmail.com" id :3 librosPrestados :[8] nombre:"Maria Rodriguez"

  console.log(buscarUsuario("sml65ar@yahoo.com.ar"));//No se encontro ningun usuario con ese email

//Se filtran todos los usuarios que coincidan con el email, para eso me aseguro con toLowerCase, utilzo el if para ver que se cumpla la condicion y se devuelve el array encontrado
//---------------------🐞🐞🐞--------------------//
//  3-d)Implementar una función borrarUsuario(nombre, email) que elimine el usuario seleccionado.
 function borrarUsuario(nombre, email) {
     let usuarioEliminado = usuarios.find(function(usuarios){
         return usuarios.nombre.toLowerCase() === nombre.toLowerCase() && usuarios.email.toLowerCase() === email.toLowerCase();
     });
     if(usuarioEliminado){
         console.log("Usuario eliminado: ", usuarioEliminado);
         usuarios = usuarios.filter(function(usuario){
             return !(usuario.nombre.toLowerCase() === nombre.toLowerCase() && usuario.email.toLowerCase() === email.toLowerCase());
         });
     }else{
         console.log( "No se encontro ningun usuario con ese nombre y email");
     }
     }
    borrarUsuario("Maria Rodriguez", "maria@gmail.com");
    console.log(usuarios); //Maria Rodriguez ya no esta en el array

// Se unifica la tipografia con toLowerCase para encontrar el usuario que estamos buscando. Todos los usuarios que NO coinciden con nombre y email regresa al Array. 
 //----------------------🐞🐞🐞-------------------//
 // 4-a) Desarrollar una función prestarLibro(idLibro, idUsuario) que marque un libro como no disponible y lo agregue a la lista de libros prestados  del usuario.
 function prestarLibro(idLibro, idUsuario){
    //Se busca el libro por id
     let libro = libros.find(function(libroActual){
         return libroActual.id === idLibro;
     });
     //Buscar el usuario
    let usuario = usuarios.find(function(usuario){
     return usuario.id === idUsuario;
    });
    if (libro.disponible === false) {
    console.log("El libro no está disponible.");
    return;
    } else{
        //Marcar el libro como no disponible
      libro.disponible === true;
    }
   //agrega el id del libro a la lista del usuario
    usuario.librosPrestados.push(idLibro);
    console.log("El libro  " + libro.titulo + "fue prestado a " + usuario.nombre); //El libro  Cien Años de Soledadfue prestado a Juan Gomez
     }
     prestarLibro(1, 2); //se llama a la funcion por id del libro y id del usuario
 //-------------------🐞🐞🐞----------------------// 
 // 4-b) Implementar una función devolverLibro(idLibro, idUsuario) que  marque un libro como disponible y lo elimine de la lista de libros  prestados del usuario.//
 function devolverLibro(idLibro, idUsuario) {
     let usuario = usuarios.find(u => u.id === idUsuario);
     if (!usuario) {
         console.log("Usuario no encontrado.");
         return;
     }

     // Verifico si el usuario tiene ese libro
     if (!usuario.librosPrestados.includes(idLibro)) {
         console.log("El usuario no tiene ese libro prestado.");
         return;
     }
     //Buscar libro
     let libro = libros.find(libro => libro.id === idLibro);
     if (!libro) {
         console.log("Libro no encontrado.");
         return;
     }

     // Elimin0 el libro de la lista de prestados del usuario
     usuario.librosPrestados = usuario.librosPrestados.filter(l => l !== idLibro);

     // Marco el libro como disponible
     libro.disponible = true;

     console.log("Libro devuelto: " + libro.titulo + " por " + usuario.nombre);
 }
      devolverLibro(1, 2); //Libro devuelto: Cien Años de Soledad por Juan Gomez
 //------------------🐞🐞🐞-----------------------// 
 // 5 - Crear una función generarReporteLibros() que utilice métodos
 // avanzados de arrays (.map(), .filter(), .reduce()) para generar un
 // reporte con la siguiente información:
 // ✓ Cantidad total de libros.
 // ✓ Cantidad de libros prestados.
 // ✓ Cantidad de libros por género.
 // ✓ Libro más antiguo y más nuevo
 function generarReporteLibros() {
    //total de libros
     let totalLibros = libros.length;
    //libros prestados (no disponible)
     let prestados = libros.filter(libros => !libros.disponible).length;
    //cantidad de libros por genero usando reduce y la acumuladora
     let librosPorGenero = libros.reduce((acc, libros) => {
         acc[libros.genero] = (acc[libros.genero] || 0) + 1;
         return acc;
     }, {});
    //libro mas antiguo y mas nuevo usando reduce y operador ternario 
     let libroMasAntiguo = libros.reduce((antiguo, actual) =>
         actual.anio < antiguo.anio ? actual : antiguo
     );

     let libroMasNuevo = libros.reduce((nuevo, actual) =>
         actual.anio > nuevo.anio ? actual : nuevo
     );

     let reporte = {
         cantidadTotal: totalLibros,
         cantidadPrestados: prestados,
         cantidadPorGenero: librosPorGenero,
         libroMasAntiguo: libroMasAntiguo.titulo + " (" + libroMasAntiguo.anio + ")",
         libroMasNuevo: libroMasNuevo.titulo + " (" + libroMasNuevo.anio + ")"
     };

     return reporte;
    }

    console.log(generarReporteLibros()); 
 //{cantidadTotal: 10, cantidadPrestados: 3, cantidadPorGenero:cantidadPorGenero:{Novela: 2, Romance: 1, Tragedia: 1, Distopia: 1, Filosofia: 1, …} {…}, libroMasAntiguo: 'Don Quijote de la Mancha (1605)', libroMasNuevo: 'La Sombre del Viento (2001)'}//

 //-------------------🐞🐞🐞----------------------// 
 // 6- a)Implementar una función librosConPalabrasEnTitulo() que identifique
 // y muestre todos los libros cuyo título contiene más de una palabra
 // (no títulos que contengan números ni otros caracteres).
 // 6-b)La función debe devolver un array con los títulos de esos libros y
 // mostrarlo en la consola.
  function librosConPalabrasEnTitulo() {
       let librosFiltrados = libros.filter(function(libro) {
           // Divido el título en palabras usando espacios
           let palabras = libro.titulo.split(/\s+/);

           if (palabras.length <= 1) return false;

           // Compruebo que ninguna palabra tenga números
           for (let i = 0; i < palabras.length; i++) {
               if (/\d/.test(palabras[i])) {
                   return false; // Si hay un número, lo descarto
               }
           }
           // Si pasó todas las pruebas, lo incluyo
           return true;
       });

       // Mostrar resultados
       librosFiltrados.forEach(libro => console.log(libro.titulo));

       return librosFiltrados;
   }
   librosConPalabrasEnTitulo();
 // test() es un método de los objetos RegExp (expresiones regulares) que sirve para verificar si el texto coincide con un patron de lo que quiero buscar. Con /\d/, busca cualquier numero
 //-------------------🐞🐞🐞----------------------// 
 // 7-a)Desarrollar una función calcularEstadisticas() que utilice el objeto
 // Math para calcular y mostrar:
 // ✓ Promedio de años de publicación de los libros.
 // ✓ Año de publicación más frecuente.
 // ✓ Diferencia en años entre el libro más antiguo y el más nuevo.
 function calcularEstadisticas(){
     let anio = libros.map(libro => libro.anio);
     let suma = anio.reduce((total, anio) => total + anio, 0);
     let promedio = Math.round(suma/anio.length);
     let frecuencias = {};
     anio.forEach(anio => {
         frecuencias[anio] = (frecuencias[anio] || 0) + 1;
     });
     let anioMasFrecuente = null;
     let maxFrecuencia = 0;
     for (let anio in frecuencias){
         if (frecuencias[anio] > maxFrecuencia){
             maxFrecuencia = frecuencias[anio];
             anioMasFrecuente = anio;
         }
     }

 let anioMasAntiguo = Math.min(...anio);
 let anioMasNuevo = Math.max(...anio);
 let diferencia = anioMasNuevo - anioMasAntiguo;

 console.log("Promedio de años de publicacion: ", promedio); //1921
 console.log("Año de publicacion mas frecuente: ", anioMasFrecuente); //1605
 console.log("Diferencia en años entre el mas antiguo y el mas nuevo: ", diferencia); // 396
 }
 calcularEstadisticas();
 //Con el map, saco todos los años de publicacion en un array. Luego saco el promedio con reduce y con el Math.round, redondeo la cifra. Con frecuencias hago un conteo y me quedo con el año que mas se repite. Saco la diferencia con Math.min y Math.max
 //------------------🐞🐞🐞-----------------------// 
 // 8-a) Crear una función normalizarDatos() que utilice métodos de strings
 // para:
 // ✓ Convertir todos los títulos a mayúsculas.
 // ✓ Eliminar espacios en blanco al inicio y final de los nombres de
 // autores.
 // ✓ Formatear los emails de los usuarios a minúsculas.

 function normalizarDatos() {
    
     libros = libros.map(libro => {
         return {
             ...libro, 
             //paso libros a mayusculas
             titulo: libro.titulo.toUpperCase(),
             //elimino los espacios al inicio y al final
             autor: libro.autor.trim()   
         };
     });
     //paso los emails a minusculas y nombres sin espacios
     usuarios = usuarios.map(usuario => {
         return {
             ...usuario, 
             nombre: usuario.nombre.trim(),
             email: usuario.email.toLowerCase()
         };
     });

     console.log("Libros normalizados: ", libros);
     console.log("Usuarios normalizados: ", usuarios);
 }
 normalizarDatos();
 // Normalice emails de usuarios a minúsculas y nombre sin espacios extra. El return tiene "...libro o ...usuario" porque es la forma de evitar que conserve el resto de los datos (al no poner que muestra solamente el titulo y el autor en el primer caso y en el segundo, nombre y email)
 //--------------------🐞🐞🐞---------------------// 
 // 9-a)Implementar una función menuPrincipal() que muestre un menú de
 // opciones al usuario y permita interactuar con el sistema utilizando
 // prompt().
 // b) El menú debe incluir opciones para todas las funcionalidades
 // anteriores y utilizar estructuras de control (if, switch, ciclos) para
 // manejar la lógica
 function menuPrincipal() {
     let opcion;
     do {
         opcion = prompt(
             "=== MENÚ PRINCIPAL ===\n" +
             "1. Registrar usuario\n" +
             "2. Buscar usuario por email\n" +
             "3. Borrar usuario\n" +
             "4. Prestar libro\n" +
             "5. Devolver libro\n" +
             "6. Generar reporte de libros\n" +
             "7. Calcular estadisticas de libros\n" +
             "8. Normalizar datos\n" +
             "9. Ordenar libros por titulo\n" +
             "10. Ordenar libros por año\n" +
             "11. Mostrar libros con mas de una palabra en el tituo\n" +
             "0. Salir\n" +
             "Ingrese una opcion:"
        );
         switch (opcion) {
             case "1": 
                 let nombre = prompt("Ingrese el nombre del nuevo usuario:");
                 let email = prompt("Ingrese el email del nuevo usuario:");
                 registrarUsuario(nombre, email);
                 console.log("Usuario registrado:", nombre, email);
         
         break;
          
             case "2": 
                 let emailBuscar = prompt("Ingrese el email a buscar:");
                 let usuario = buscarUsuario(emailBuscar);
                 console.log("Usuario encontrado:", usuario);
                 break;
             

             case "3": 
                 let emailBorrar = prompt("Ingrese el email del usuario a borrar:");
                 borrarUsuario(emailBorrar);
                 console.log("Usuario borrado.");
                 break;
             
            
             case "4": 
                 let idLibroPrestamo = parseInt(prompt("Ingrese ID del libro:"));
                 let idUsuarioPrestamo = parseInt(prompt("Ingrese ID del usuario:"));
                 prestarLibro(idLibroPrestamo, idUsuarioPrestamo);
                 break;
                

             case "5":
                 let idLibroDevolver = parseInt(prompt("Ingrese ID del libro:"));
                 let idUsuarioDevolver = parseInt(prompt("Ingrese ID del usuario:"));
                 devolverLibro(idLibroDevolver, idUsuarioDevolver);
                 break;
             

             case "6":
                 let reporte = generarReporteLibros();
                 console.log(reporte);
                 break;
             

             case "7":
                 console.log("Estadisticas de libros: ");
                 calcularEstadisticas();
                
                 break;
             

             case "8":
                 normalizarDatos();
                 console.log("Libros normalizados: ", libros),  
                 ("Usuarios normalizados: ", usuarios);
                 break;
             
             case "9": 
                 ordenarLibrosTitulo(libros);
                 console.log("Libros ordenados por título:" , libros);
                 break;
            

             case "10": 
             ordenarLibrosAnio(libros);
             console.log("Libros ordenados por año.", libros);
             break;
            

             case "11": 
             let librosConMasDeUnaPalabra = librosConPalabrasEnTitulo();
             console.log("Libros con más de una palabra en el título:", librosConMasDeUnaPalabra);
             break;
            
             case "0":
                 alert("Saliendo del sistema...");
                 break;
             

             default:
                 alert("Opción inválida, intente de nuevo.");
                 break;
         }
     } while (opcion !== "0");
 }
//el menu es un bucle do...while, se repite hasta que elijo la opcio 0. Los prompt devuelven siempre un string, en los casos que las respuestas es un numero (id), use parseInt(). Trate de reutilizar codigo anterior en la medida que pude.

//❗❗❗Importante
//Para poder ver el contenido del array en las opciones de menu 8, 9 y 10, hay que salir del sistema y haciendo click sobre el array en consola se puede ver el contenido del mismo.
//Por otro lado, en un momento (no se porque motivo), el prompt no funcionaba y puse en el html "window.onlead...."