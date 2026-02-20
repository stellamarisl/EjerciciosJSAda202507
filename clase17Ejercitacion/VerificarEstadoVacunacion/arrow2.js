// Verificar estado de vacunación
// Solicita al usuario el nombre de su mascota y si está vacunada. Usa una
// // función flecha para verificar y mostrar su estado de vacunación
let nombreMascota = prompt("Ingrese el nombre de su mascota");
let vacunacion = prompt("¿Esta vacunada? (si/no)");
const estadoVacunacion = (nombreMascota, vacunacion) =>
    vacunacion === "si"
    ? nombreMascota +  " esta vacunado/a"
    : nombreMascota +  " no esta vacunado/a";
    console.log(estadoVacunacion(nombreMascota, vacunacion));


