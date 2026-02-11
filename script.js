// Variables para controlar el juego
let contadorNo = 0;
const limiteClicks = 22; // Exactamente 20 veces
const tamañoBaseBtnSi = 1.2; 

// Referencias a los elementos
const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const imagenTriste = document.getElementById('imagen-triste');

// === AQUÍ ESTÁ EL TRUCO PARA LAS 20 IMÁGENES ===
// En lugar de escribir una por una, creamos la lista vacía...
const imagenesTristes = [];

// ...y la llenamos automáticamente (asumiendo que se llaman 1.jpg, 2.jpg... hasta 20.jpg)
for (let i = 1; i <= 22; i++) {
    imagenesTristes.push(`${i}.jpg`); 
}
// NOTA: Si tus imágenes son png o tienen nombres distintos, 
// tendrás que escribirlas a mano en la lista como antes.


// Función 1: Mostrar razones
function mostrarRazones() {
    const razones = document.getElementById('razones-ocultas');
    if (razones.style.display === 'block') {
        razones.style.display = 'none';
    } else {
        razones.style.display = 'block';
    }
}

// Función 2: Ir a Pregunta
function irAPregunta() {
    document.getElementById('card-inicial').style.display = 'none';
    const cardPregunta = document.getElementById('card-pregunta');
    cardPregunta.classList.remove('oculto-al-inicio');
    cardPregunta.classList.add('mostrar-card');
    
    // Cargar la primera imagen (1.jpg) al iniciar esta pantalla
    imagenTriste.src = imagenesTristes[0];
}

// Función 3: Lógica NO
function presionarNo() {
    contadorNo++;

    if (contadorNo < limiteClicks) {
        // Crecimiento del botón SI
        const nuevoTamano = tamañoBaseBtnSi + (contadorNo * 0.2); 
        const nuevoPadding = 15 + (contadorNo * 1.5);
        btnSi.style.fontSize = `${nuevoTamano}rem`;
        btnSi.style.padding = `${nuevoPadding}px ${nuevoPadding * 1.5}px`;

        // CAMBIO DE IMAGEN
        // Como tenemos 20 imágenes y son 20 clicks, usamos el contador directamente
        // Restamos 1 porque los arrays empiezan en 0
        if (contadorNo < imagenesTristes.length) {
            imagenTriste.src = imagenesTristes[contadorNo];
        } else {
            // Si por alguna razón sigue dando clicks, repetimos la última
            imagenTriste.src = imagenesTristes[imagenesTristes.length - 1];
        }
        
        // Animación botón NO
        btnNo.style.transform = 'scale(0.9)';
        setTimeout(() => btnNo.style.transform = 'scale(1)', 100);
        
    } else {
        // FINAL (Click 20)
        btnNo.style.display = 'none';

        btnSi.style.fontSize = '3.5em';
        btnSi.style.padding = '30px 20px';
        btnSi.style.width = '100%';
        btnSi.style.borderRadius = '20px'; 
        btnSi.innerText = "¡YA PERDÓNAME PUES! 🤨"; 

        // Imagen final triste antes del SI (puede ser la última de la lista)
        imagenTriste.src = 'triste-final.jpg';
    }
}

// Función 4: Finalizar
function finalizar() {
    document.getElementById('card-pregunta').style.display = 'none';
    const cardFinal = document.getElementById('card-final');
    cardFinal.classList.remove('oculto-al-inicio');
    cardFinal.classList.add('mostrar-card');
}