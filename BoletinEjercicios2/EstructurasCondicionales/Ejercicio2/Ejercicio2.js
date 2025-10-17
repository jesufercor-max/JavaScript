/*Diseñar un algoritmo para hallar el valor absoluto 
de un número leído de teclado y presentarlo en pantalla.
*/

let numero;

do {
    numero = parseFloat(prompt("Introduce un numero: "))

    if (isNaN(numero)) {
        alert("Introduce un numero para realizar el calculo");
    } else {
        let valorAbsoluto = Math.abs(numero)
        alert("El valor absoluto del numero introducido: " +numero+ " es " +valorAbsoluto)
    }
    
} while (isNaN(numero))