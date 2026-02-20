// Ejercicio 2: Do While
// Escribe un programa que solicite al usuario ingresar una contraseña. Si la
// contraseña es incorrecta, debe volver a pedirla hasta que el usuario ingrese
// la correcta. La contraseña correcta es "1234"
let contraseñaCorrecta = "1234";
let contraseña;
do{
    contraseña = prompt("Ingrese la contraseña: ");
}while(contraseña !== contraseñaCorrecta);

alert("Contraseña correcta, acceso concedido!");


    
