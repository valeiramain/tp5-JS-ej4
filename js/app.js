
function actualizarReloj() {
    const ahora = new Date();

    //Fecha formateada para Argentina
    const opcionesFecha = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    fechaReloj.textContent = ahora.toLocaleDateString('es-AR', opcionesFecha);


    // Formatear hora en 12h con am/pm
    const opcionesHora = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    horaReloj.textContent = ahora.toLocaleTimeString('es-AR', opcionesHora);


}



//=========== DOM ===============

const fechaReloj = document.querySelector('h3')
console.log(fechaReloj)

const horaReloj = document.querySelector('h1')
console.log(horaReloj)

window.addEventListener('load', actualizarReloj);

// actualizarReloj(); // Ejecutar al cargar
setInterval(actualizarReloj, 1000); // Actualizar cada segundo







