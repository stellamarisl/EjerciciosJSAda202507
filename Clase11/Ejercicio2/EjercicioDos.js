// Ejercicio 2: Semáforo inteligente
// Consigna: Vamos a programar un semáforo. Escribe un programa que le pida al usuario ingresar un color del semáforo: rojo, amarillo o verde. Dependiendo del color ingresado, el programa debe imprimir un mensaje con la acción correspondiente:
// •
// Rojo: "Alto, no puedes avanzar."
// •
// Amarillo: "Precaución, prepárate para avanzar."
// •
// Verde: "Avanza con seguridad." Si el usuario ingresa un color inválido, el programa debe mostrar un mensaje: "Color no reconocido, ingresa rojo, amarillo o verde." Utiliza un switch para resolver este ejercicio.

let semaforo = prompt("Ingresa un color: ");

switch (semaforo.toLowerCase()){
    case "rojo":
        document.write("<h1>Alto, no puedes avanzar.</h1>");
        break;
    case "amarillo":
        document.write("<h1>Precaucion, preparate para avanzar.</h1>");
        break;
    case "verde":
        document.write("<h1>Avanza con seguridad</h1>");
        break;
    default:
        document.write("<h1>Color no reconocido, ingresa rojo, amarillo o verde</h1>");
        break;
}