// Ejercicio 10: Factorial de un número (Ejercicio entrevista)
// Crea una función expresada llamada calcularFactorial que reciba un número
// y devuelva su factorial.
function calcularFactorial(n){
    if (n === 0 || n === 1)
        return 1;

     for (let i = n - 1; i >= 1; i--){
        n = n * i;
     }
     console.log(n)
}
calcularFactorial(5);
