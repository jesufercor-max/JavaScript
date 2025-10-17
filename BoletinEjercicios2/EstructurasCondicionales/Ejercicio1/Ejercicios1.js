/*Calcular el área y el volumen de 
la esfera cuyo radio se pide al usuario.
*/

let radioEsfera; 

do{
    radioEsfera = parseFloat(prompt("¿Cuál es el radio de la esfera?"))

    if (isNaN(radioEsfera)){
        alert("Introduce un numero para realizar el calculo")
    } else if(radioEsfera<0){
        alert("Para calcular el valor del area y el volumen de la esfera el radio debe ser superior a 0.")
    }

} while (radioEsfera<0 || (isNaN(radioEsfera)))

let areaEsfera = 4*Math.PI*(radioEsfera**2)
let volumenEsfera = (4/3)*Math.PI*(radioEsfera**3)

alert("El area de la esfera es de: " +areaEsfera.toFixed(2) + " , y el volumen es de :  " + volumenEsfera.toFixed(2));