// Ejercicio 5: Encuentra los números pares entre dos valores
// Consigna: Escribe un programa que le pida al usuario dos números enteros (inicio y fin). El programa debe mostrar todos los números pares que se encuentran entre esos dos valores, incluyendo los límites si son pares. Utiliza un ciclo for para recorrer los números entre el inicio y el fin. Si el número inicial es mayor que el final, el programa debe mostrar un mensaje indicando que los valores son inválidos.
let inicio = parseInt(prompt("Ingresa un numero par  de inicio: "));
let fin = parseInt(prompt("Ingresa un numero par de fin: "));
if(inicio > fin){
    document.write("Los valores son invalidos");
}else{
    for (let i = inicio; i <= fin; i++){
        if(inicio % 2 == 0){
            console.log(i);

        }
    }
}





