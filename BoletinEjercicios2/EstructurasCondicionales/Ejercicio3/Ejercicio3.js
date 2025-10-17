/*Realiza un algoritmo que lea un dato de teclado y 
calcule e imprima su inverso. Considere el caso especial
del valor 0 mostrando el mensaje de error correspondiente.
*/

let numero;

do {
    numero = parseFloat(prompt("Introduce un numero: "))

    if (isNaN(numero)) {
        alert("Introduce un numero para realizar el calculo")
    } else if (numero==0){
        alert("0 no tiene inverso")
    } else {
        let numeroInverso = 1/numero
        alert("El inverso de " +numero+ " es " +numeroInverso) 
    }
    
} while (isNaN(numero) || (numero==0))