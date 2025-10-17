/*Escriba un algoritmo que lea un instante de tiempo dado 
en horas y minutos y escriba como respuesta los mensajes 
“Buenos días” “Buenas tardes” “Buenas noches”, 
de acuerdo con las siguientes reglas:
a. Es de día desde las 7:30 hasta las 14:00 horas.
b. Es tarde desde las 14:01 hasta las horas 20:30.
c. Es noche desde las 20:31 hasta las horas 7:29.
*/

let horas;
let minutos;

do{
    horas = parseInt(prompt("Introduce la hora (0-23):"))
    minutos = parseInt(prompt("Introduce los minutos (0-59):"))

    if (isNaN(horas) || isNaN(minutos) || horas < 0 || horas > 23 || minutos < 0 || minutos > 59) {
    alert("Por favor introduce una hora y minutos válidos.");
    } else {

    if (horas >= 7 && horas <= 14 && minutos >=30) {
        alert("Buenos días");
    } else if (horas >= 14 && minutos>=1 && horas < 20 && minutos<=30) {
        alert("Buenas tardes");
    } else {
        alert("Buenas noches");
    }
    }

} while (isNaN(horas) || isNaN(minutos) || horas < 0 || horas > 23 || minutos < 0 || minutos > 59)