// Configuración de Colores Neon
const coloresNeon = [
    '#ff00ff', // Magenta
    '#00ffff', // Cyan
    '#bc13fe', // Morado
    '#ff3333', // Rojo
    '#ffffff', // Blanco
    '#ffff00'  // Amarillo
];

const audio = document.getElementById('musica');
const btnAudio = document.getElementById('btn-audio');
let audioPlaying = false;

// 1. Inicialización
document.getElementById('btn-comenzar').addEventListener('click', function() {
    const pantallaInicio = document.getElementById('inicio');
    
    // Desvanecer pantalla de inicio
    pantallaInicio.style.opacity = '0';
    setTimeout(() => {
        pantallaInicio.style.display = 'none';
        comenzarAnimacion();
    }, 1000);

    // Reproducir música
    audio.volume = 0.5;
    audio.play();
    audioPlaying = true;
});

// 2. Control de Audio (Mute/Play)
btnAudio.addEventListener('click', () => {
    if(audioPlaying) {
        audio.pause();
        btnAudio.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else {
        audio.play();
        btnAudio.innerHTML = '<i class="fas fa-volume-up"></i>';
    }
    audioPlaying = !audioPlaying;
});

// 3. Lógica del Jardín
function comenzarAnimacion() {
    const jardin = document.getElementById('jardin');
    const cantidadFlores = 40; // Puedes aumentar este número

    for (let i = 0; i < cantidadFlores; i++) {
        // Retraso aleatorio para que no salgan todas a la vez
        const retraso = Math.random() * 4000;
        
        setTimeout(() => {
            crearFlor(jardin);
        }, retraso);
    }

    // Mostrar mensaje final después de unos segundos
    setTimeout(() => {
        const carta = document.getElementById('carta-mensaje');
        carta.classList.remove('oculto');
        // Pequeño timeout para permitir que el display:block se renderice antes de la opacidad
        setTimeout(() => carta.classList.add('mostrar'), 10);
    }, 5000);
}

function crearFlor(contenedor) {
    const flor = document.createElement('div');
    flor.classList.add('flor');

    // Propiedades aleatorias
    const altura = 150 + Math.random() * 250; // Entre 150 y 400px
    const posicionX = Math.random() * 95; // Posición horizontal (0-95%)
    const duracion = 2 + Math.random() * 3; // Duración de crecimiento

    flor.style.left = `${posicionX}%`;
    flor.style.height = `${altura}px`;
    flor.style.animation = `crecer ${duracion}s ease-out forwards`;

    // Crear el capullo (la parte de color)
    const capullo = document.createElement('div');
    capullo.classList.add('capullo');
    const colorRandom = coloresNeon[Math.floor(Math.random() * coloresNeon.length)];
    
    capullo.style.color = colorRandom; // Usamos currentColor en CSS
    capullo.style.backgroundColor = colorRandom;
    capullo.style.boxShadow = `0 0 20px ${colorRandom}, 0 0 40px ${colorRandom}`;

    flor.appendChild(capullo);
    contenedor.appendChild(flor);
}

// 4. Sistema de QR
function generarQR() {
    const modal = document.getElementById('modal-qr');
    const qrContainer = document.getElementById('qrcode');
    
    qrContainer.innerHTML = ""; // Limpiar anterior
    
    new QRCode(qrContainer, {
        text: window.location.href,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });

    modal.classList.remove('oculto');
}

function cerrarQR() {
    document.getElementById('modal-qr').classList.add('oculto');
}

function reiniciar() {
    location.reload();
}
