// Número secreto
// Escribí un programa que piense un número de forma aleatoria del 1 al 10 y
// le pida al usuario que lo trate de adivinar. Si el número es correcto debe
// imprimir en la consola “Felicitaciones, ¡ese era!", de lo contrario, debe
// imprimir "Lo siento, ¡intenta nuevamente!"
let numeroSecreto = Math.floor(Math.random() * 10) +1;
let numeroUsuario = parseInt(prompt("Adivina el numero secreto del 1 al 10"));
if (numeroSecreto === numeroUsuario){
    console.log("Felicitaciones, ¡ese era!");
} else{
    console.log("Lo siento, ¡intenta nuevamente!");
}
 console.log("El numero secreto era: " + numeroSecreto);
  