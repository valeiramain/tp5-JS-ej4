
function actualizarReloj() {
    const ahora = new Date();

    //Fecha formateada para Argentina
    const opcionesFecha = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    fechaReloj.textContent = ahora.toLocaleDateString('es-AR', opcionesFecha);


    // Obtener hora en 12h con am/pm
    const opcionesHora = { hour: '2-digit', hour12: true };
    let hora = ahora.toLocaleTimeString('es-AR', opcionesHora);

    // saco el am y pm
    let soloHora = hora.substring(0, 2).padStart(2, '0');

    // Obtener minutos
    const opcionesMinutos = { minute: '2-digit' };
    let minutos = ahora.toLocaleTimeString('es-AR', opcionesMinutos).padStart(2, '0');
    // console.log('minutos:'+ minutos)

    // Extraer AM/PM
    const esAM = hora.includes('a. m.');
    const ampm = esAM ? 'AM' : 'PM';

    // Obtener segundos
    const segundos = ahora.toLocaleTimeString('es-AR', { second: '2-digit' }).padStart(2, '0');
    // console.log('segundos:'+ segundos)

    // Mostrar en pantalla
    horaReloj.textContent = soloHora;
    minutosReloj.textContent = minutos;
    segundosReloj.textContent = segundos;
    ampmReloj.textContent = ampm;


}



//=========== DOM ===============

const fechaReloj = document.querySelector('h3')
console.log(fechaReloj)

const horaReloj = document.querySelector('#hora')
console.log(horaReloj)
const minutosReloj = document.querySelector('#minutos')
console.log(minutosReloj)
const segundosReloj = document.querySelector('#segundos')
console.log(segundosReloj)
const ampmReloj = document.querySelector('#ampm')
console.log(ampmReloj)


window.addEventListener('load', actualizarReloj);

// actualizarReloj(); // Ejecutar al cargar
setInterval(actualizarReloj, 1000); // Actualizar cada segundo







