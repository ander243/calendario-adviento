const contenedor = document.querySelector('.contenedor');

const TU_NUMERO = "5214421391786";

const GIFS_SNOOPY_RELLENO = [
  { src: "snoopy-1.gif", alt: "Snoopy navideño 1" }, // Hueco después del Día 7
  { src: "snoopy-2.gif", alt: "Snoopy navideño 2" }, // Hueco después del Día 23
  { src: "snoopy-3.gif", alt: "Snoopy navideño 3" }  // Hueco final después del Día 31
];

const dia4Config = {
  titulo: "Día 4 · Elección #1 💖",
  badge: "✨ 1000 / 10 · Siempre tú",
  notaExtra: "En cualquier momento, plan o circunstancia, tú siempre vas primero."
};

// Configura aquí la imagen y el audio de la tarjeta del Día 5
const dia5Config = {
  imagen: "Turbo_Granny_29_Infobox_29.png",
  alt: "Turbo Granny asomándose en el Día 5",
  audio: "audio-dia-5.mp3", // Cambia por el nombre exacto de tu archivo de audio en la misma carpeta
  volumen: 1.0
};

// Configura aquí el contenido especial del Día 24
const dia24Config = {
  gif: "santa-dia-24.gif",     // Cambia por el nombre exacto de tu GIF
  alt: "Santa Claus en Nochebuena",
  audio: "hohoho-dia-24.mp3"   // Cambia por el nombre exacto de tu audio
};

function crearNieveFondo(cantidad = 36) {
  const capaNieve = document.createElement('div');
  capaNieve.id = 'nieve-fondo';
  capaNieve.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < cantidad; i++) {
    const copo = document.createElement('span');
    copo.classList.add('copo-nieve');
    copo.textContent = '❄';

    const tamano = (Math.random() * 0.75 + 0.65).toFixed(2);
    const izquierda = (Math.random() * 100).toFixed(2);
    const duracion = (Math.random() * 7 + 7).toFixed(2);
    const retraso = -(Math.random() * 12).toFixed(2);
    const opacidad = (Math.random() * 0.45 + 0.3).toFixed(2);

    copo.style.left = `${izquierda}%`;
    copo.style.fontSize = `${tamano}rem`;
    copo.style.opacity = opacidad;
    copo.style.animationDuration = `${duracion}s`;
    copo.style.animationDelay = `${retraso}s`;

    capaNieve.appendChild(copo);
  }

  document.body.prepend(capaNieve);
}

crearNieveFondo();

// Configura aquí el contenido especial del Día 8
const cartaDia8 = {
  titulo: "Para ti, Calabaza. 💌",
  imagen: "carta-dia-8.jpg", // Cambia por el nombre exacto de tu imagen en la misma carpeta
  alt: "Imagen especial para el día 8",
  audio: "cancion-dia-8.mp3", // Cambia por el nombre exacto de tu archivo de audio en la misma carpeta
  parrafos: [
    "Sabes amiga hoy es un día muy especial, al menos para mí, porque hoy hace 1 año conocí a la personita que sin saberlo tomaría gran importancia en mi vida.",
    "Y es que como iba a saber que esa chica que se suponía sería una compañera más o si acaso solo una amiga del trabajo llegaría a ser alguien de quien no quiero alejarme jamás, alguien con quien adoro pasar el tiempo, alguien por quien me preocupo genuinamente y que me importa incluso más que mí mismo.",
    "Tienes una personalidad increíble porque apenas llegaste encajaste perfectamente y en muy poco tiempo te hiciste de un gran especio en mi corazón. Desde que llegaste era cómo si siempre hubieras estado, me acostumbre tanto a ti que hoy no me imagino estando sin ti.",
    "Gracias por cada risa, por acompañarme en días buenos y no tan buenos, y por hacer que el trabajo fuera más sencillo mientras estabas conmigo. Espero de todo corazón tenerte siempre conmigo y seguir compartiendo tan buenos momentos, te quiero.",
    "Feliz aniversario de nuestra amistad!!!"
  ]
};

const frases = [
  "🎄 Calabaza gracias por existir y hacer mis días mucho más felices.",
  "🍔 Vale por un combo de burger king con juguete de Snoopy",
  "✨ Tienes una luz única que alegra cualquier lugar al que llegas.",
  "💖 Hoy y siempre te prefiero 1000 veces frente a cualquier otra persona; eres mi elección favorita.",
  "💖 Tenerte como mejor amiga es de las mejores suertes de mi vida.",
  "☕ Vale por una salida por café o algo rico cuando quieras.",
  "🌸 Admiro muchísimo tu forma de ser y el corazón tan grande que tienes.",
  "💌 Carta especial del Día 8",
  "🍣 Vale para ir a comer sushi.",
  "🦋 Mereces todas las cosas bonitas que la vida tiene preparadas para ti.",
  "💫 Tu amistad es mi lugar seguro pase lo que pase.",
  "🌻 Eres una persona auténtica y simplemente irreemplazable.",
  "🎬 Vale por una salida al cine.",
  "🎁 El mejor regalo de este año fue los momentos que comparti contigo.",
  "🎃 Calabaza eres la unica a la que puedo llamar mi mejor amiga, te quiero mucho.",
  "⭐ Que nunca se te olvide lo valiosa e importante que eres para mí.",
  "🍫 Tómate un respiro hoy, consiéntete y descansa un ratito.",
  "🌈 Gracias por estar en las buenas, en las malas y en las locuras.",
  "💎 Eres oro puro; nunca cambies esa esencia tan bonita que tienes.",
  "🕊️ Suelta lo que te pesa: estás cerrando el año siendo más sabia.",
  "🎶 Cada recuerdo contigo se vuelve una de mis historias favoritas.",
  "🌙 Pase lo que pase, siempre vas a contar conmigo.",
  "✨ Tienes una vibra increíble y una sonrisa que me hace feliz.",
  "🎅 ¡Feliz Nochebuena! Te tengo un obsequio, no puedo esperar para dartelo.",
  "🎄 ¡Feliz Navidad! Te mando el abrazo más fuerte del mundo.",
  "🌎 Que llegaras a mi vida cambio mi mundo, gracias por todo.",
  "💫 Lo mejor de tu historia apenas está comenzando.",
  "🎟️ Vale para una salida a comer o hacer lo que quieras.",
  "🔥 Tienes un talento y una inteligencia admirables; créetelo más.",
  "🥂 Brindemos por todo lo que superamos este año juntos.",
  "🎆 ¡Feliz Año Nuevo! Por muchos años más siendo mejores amigos."
];

// Días (1 a 31) que muestran el botón para canjear el cupón por WhatsApp
const diasConCupon = {
  2: "¡Hola! Abrí el Día 2 del calendario y quiero canjear mi vale por un combo de Burger King con juguete de Snoopy 🍔",
  6: "¡Hola! Abrí el Día 6 del calendario y quiero canjear mi vale por una salida por café o algo rico ☕",
  9: "¡Hola! Abrí el Día 9 del calendario y quiero canjear mi vale para ir a comer sushi 🍣",
  13: "¡Hola! Abrí el Día 13 del calendario y quiero canjear mi vale por una salida al cine 🎬",
  28: "¡Hola! Abrí el Día 28 del calendario y quiero canjear mi vale para una salida a comer o hacer lo que quiera 🎟️"
};

// Coordenadas (x, y en %) dentro del área para formar "CALABAZA"
const PATRON_LETRAS_CALABAZA = {
  C: [
    [0.9, 0.0], [0.55, 0.0], [0.2, 0.08], [0.0, 0.35],
    [0.0, 0.65], [0.2, 0.92], [0.55, 1.0], [0.9, 1.0]
  ],
  A: [
    [0.45, 0.0], [0.25, 0.32], [0.65, 0.32], [0.1, 0.66],
    [0.45, 0.66], [0.8, 0.66], [0.0, 1.0], [0.9, 1.0]
  ],
  L: [
    [0.1, 0.0], [0.1, 0.25], [0.1, 0.5], [0.1, 0.75],
    [0.1, 1.0], [0.45, 1.0], [0.8, 1.0]
  ],
  B: [
    [0.05, 0.0], [0.45, 0.0], [0.8, 0.14], [0.05, 0.48],
    [0.48, 0.48], [0.85, 0.64], [0.05, 1.0], [0.45, 1.0], [0.8, 0.88]
  ],
  Z: [
    [0.0, 0.0], [0.45, 0.0], [0.9, 0.0], [0.62, 0.34],
    [0.32, 0.68], [0.0, 1.0], [0.45, 1.0], [0.9, 1.0]
  ]
};

function lanzarCorazonesDia4() {
  const capaPrevia = document.getElementById('corazones-dia-4');
  if (capaPrevia) {
    capaPrevia.remove();
  }

  const capa = document.createElement('div');
  capa.id = 'corazones-dia-4';
  capa.setAttribute('aria-hidden', 'true');

  const corazones = ['💖', '❤️', '💗'];
  const esMovil = window.innerWidth <= 600;
  const tamanoBase = esMovil ? 0.56 : 1.1;

  const palabra = "CALABAZA";
  const anchoCartel = esMovil
    ? window.innerWidth * 0.96
    : Math.min(window.innerWidth * 0.92, 760);
  const altoCartel = esMovil ? 78 : 120;
  const leftCartel = (window.innerWidth - anchoCartel) / 2;
  const topCartel = window.innerHeight * (esMovil ? 0.09 : 0.14);

  const inicioX = esMovil ? 2 : 5;
  const anchoTotal = esMovil ? 96 : 90;
  const inicioY = 14;
  const altoLetra = 68;
  const pasoX = anchoTotal / palabra.length;
  const anchoLetra = pasoX * (esMovil ? 0.62 : 0.72);

  const puntosSeparados = [];
  palabra.split("").forEach((letra, idxLetra) => {
    const matriz = PATRON_LETRAS_CALABAZA[letra] || PATRON_LETRAS_CALABAZA.A;
    const baseX = inicioX + idxLetra * pasoX;

    matriz.forEach(([rx, ry]) => {
      puntosSeparados.push({
        x: baseX + rx * anchoLetra,
        y: inicioY + ry * altoLetra
      });
    });
  });

  const anchoVW = window.innerWidth;
  const altoVH = window.innerHeight;

  puntosSeparados.forEach((punto, idx) => {
    const destinoX = leftCartel + (punto.x / 100) * anchoCartel;
    const destinoY = topCartel + (punto.y / 100) * altoCartel;

    const direccion = idx % 8;
    let origenX = destinoX;
    let origenY = destinoY;

    switch (direccion) {
      case 0:
        origenX = Math.random() * anchoVW;
        origenY = -80;
        break;
      case 1:
        origenX = anchoVW + 80;
        origenY = Math.random() * altoVH;
        break;
      case 2:
        origenX = Math.random() * anchoVW;
        origenY = altoVH + 80;
        break;
      case 3:
        origenX = -80;
        origenY = Math.random() * altoVH;
        break;
      case 4:
        origenX = -70;
        origenY = -70;
        break;
      case 5:
        origenX = anchoVW + 70;
        origenY = -70;
        break;
      case 6:
        origenX = -70;
        origenY = altoVH + 70;
        break;
      case 7:
        origenX = anchoVW + 70;
        origenY = altoVH + 70;
        break;
    }

    const deltaX = (origenX - destinoX).toFixed(1);
    const deltaY = (origenY - destinoY).toFixed(1);
    const retraso = (idx * 0.05).toFixed(2);

    const corazon = document.createElement('span');
    corazon.classList.add('corazon-dia-4');
    corazon.textContent = corazones[idx % corazones.length];
    corazon.style.left = `calc(${destinoX.toFixed(1)}px - ${tamanoBase / 2}rem)`;
    corazon.style.top = `calc(${destinoY.toFixed(1)}px - ${tamanoBase / 2}rem)`;
    corazon.style.fontSize = `${tamanoBase}rem`;
    corazon.style.setProperty('--desde-x', `${deltaX}px`);
    corazon.style.setProperty('--desde-y', `${deltaY}px`);
    corazon.style.animationDuration = '6.2s';
    corazon.style.animationDelay = `${retraso}s`;

    capa.appendChild(corazon);
  });

  document.body.appendChild(capa);

  const ultimoRetrasoMs = (puntosSeparados.length - 1) * 50;
  const tiempoTotal = ultimoRetrasoMs + 6300;
  setTimeout(() => {
    capa.remove();
  }, tiempoTotal);
}

// Modal del Día 4
const modalDia4 = document.getElementById('modal-dia-4');
const btnCerrarDia4 = document.getElementById('cerrar-dia-4');
const badgeModalDia4 = document.getElementById('badge-modal-dia-4');
const tituloModalDia4 = document.getElementById('titulo-dia-4');
const fraseModalDia4 = document.getElementById('frase-modal-dia-4');
const notaModalDia4 = document.getElementById('nota-modal-dia-4');

function abrirModalDia4() {
  if (!modalDia4) return;
  badgeModalDia4.textContent = dia4Config.badge;
  tituloModalDia4.textContent = dia4Config.titulo;
  fraseModalDia4.textContent = frases[3];
  notaModalDia4.textContent = dia4Config.notaExtra;

  modalDia4.classList.add('abierta');
  modalDia4.setAttribute('aria-hidden', 'false');

  lanzarCorazonesDia4();
}

function cerrarModalDia4() {
  if (!modalDia4) return;
  modalDia4.classList.remove('abierta');
  modalDia4.setAttribute('aria-hidden', 'true');

  const capaCorazones = document.getElementById('corazones-dia-4');
  if (capaCorazones) {
    capaCorazones.remove();
  }
}

if (btnCerrarDia4) {
  btnCerrarDia4.addEventListener('click', cerrarModalDia4);
}

if (modalDia4) {
  modalDia4.addEventListener('click', (e) => {
    if (e.target === modalDia4) {
      cerrarModalDia4();
    }
  });
}

// Helpers para el audio del Día 5
function reproducirAudioDia5(tarjetaElemento) {
  if (!tarjetaElemento || !dia5Config.audio) return;
  const audio5 = tarjetaElemento.querySelector('.audio-dia-5');
  if (!audio5) return;
  audio5.loop = false;
  audio5.volume = 1.0;
  audio5.currentTime = 0;
  audio5.play().catch(() => {});
}

function detenerAudioDia5(tarjetaElemento) {
  if (!tarjetaElemento) return;
  const audio5 = tarjetaElemento.querySelector('.audio-dia-5');
  if (!audio5) return;
  audio5.pause();
  audio5.currentTime = 0;
}

// Minijuego del Día 5: 3 rondas encontrando la bola dorada de Okarun
const modalJuegoDia5 = document.getElementById('modal-juego-dia-5');
const btnCerrarJuegoDia5 = document.getElementById('cerrar-juego-dia-5');
const badgeJuegoDia5 = document.getElementById('badge-juego-dia-5');
const tableroJuegoDia5 = document.getElementById('tablero-juego-dia-5');
const estadoJuegoDia5 = document.getElementById('estado-juego-dia-5');

const TOTAL_RONDAS_DIA_5 = 3;

let tarjetaDia5Pendiente = null;
let juegoDia5Resuelto = false;
let rondaActualDia5 = 1;
let indiceBolaOkarun = 0;
let timerSiguienteAccionDia5 = null;

const pistasVaciasDia5 = [
  "¡Fallaste! Turbo Granny movió la bola a otra esfera.",
  "¡Por ahí no estaba! La bola cambió de lugar.",
  "¡Casi! La bola dorada saltó a otro lado."
];

function crearSvgBolaDoradaOkarun() {
  return `
    <svg class="svg-bola-okarun" viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <defs>
        <radialGradient id="gradBolaDorada" cx="34%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#FFFDF0" />
          <stop offset="28%" stop-color="#FFE600" />
          <stop offset="68%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#B45309" />
        </radialGradient>
        <radialGradient id="auraDoradaOkarun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE600" stop-opacity="0.75" />
          <stop offset="65%" stop-color="#C084FC" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#C084FC" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="37" fill="url(#auraDoradaOkarun)" />
      <path d="M12 24 C20 12, 34 8, 44 10" fill="none" stroke="#C084FC" stroke-width="2.5" stroke-linecap="round" />
      <path d="M68 54 C60 67, 46 71, 35 69" fill="none" stroke="#FFE600" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="40" cy="40" r="21" fill="url(#gradBolaDorada)" stroke="#FEF08A" stroke-width="2" />
      <ellipse cx="32" cy="29" rx="7" ry="4.5" transform="rotate(-28 32 29)" fill="#FFFFFF" opacity="0.85" />
      <circle cx="51" cy="50" r="3" fill="#FEF08A" opacity="0.7" />
    </svg>
  `;
}

function moverBolaOkarunAEsferaDistinta() {
  let nuevaPosicion = Math.floor(Math.random() * 9);
  if (nuevaPosicion === indiceBolaOkarun) {
    nuevaPosicion = (indiceBolaOkarun + 1 + Math.floor(Math.random() * 8)) % 9;
  }
  indiceBolaOkarun = nuevaPosicion;
}

function actualizarIndicadorRondaDia5() {
  if (badgeJuegoDia5) {
    badgeJuegoDia5.textContent = `⚡ TURBO DESAFÍO · RONDA ${rondaActualDia5}/${TOTAL_RONDAS_DIA_5}`;
  }
}

function renderizarTableroDia5(ronda = 1, mensajeInicial = null) {
  if (!tableroJuegoDia5) return;
  rondaActualDia5 = ronda;
  actualizarIndicadorRondaDia5();
  tableroJuegoDia5.innerHTML = "";
  juegoDia5Resuelto = false;
  indiceBolaOkarun = Math.floor(Math.random() * 9);
  estadoJuegoDia5.textContent = mensajeInicial || `Ronda ${rondaActualDia5} de ${TOTAL_RONDAS_DIA_5}: toca una esfera para buscar la bola dorada.`;

  const botonesEsfera = [];

  for (let i = 0; i < 9; i++) {
    const botonEsfera = document.createElement('button');
    botonEsfera.type = 'button';
    botonEsfera.className = 'esfera-dia-5';
    botonEsfera.setAttribute('aria-label', `Esfera ${i + 1}`);
    botonEsfera.textContent = '⚡';
    botonesEsfera.push(botonEsfera);

    botonEsfera.addEventListener('click', () => {
      if (juegoDia5Resuelto || botonEsfera.disabled) return;

      if (i === indiceBolaOkarun) {
        juegoDia5Resuelto = true;
        botonesEsfera.forEach((btn) => {
          btn.disabled = true;
          btn.classList.remove('desactivada');
        });
        botonEsfera.classList.add('bola-okarun');
        botonEsfera.innerHTML = crearSvgBolaDoradaOkarun();

        if (rondaActualDia5 < TOTAL_RONDAS_DIA_5) {
          estadoJuegoDia5.textContent = `¡Ronda ${rondaActualDia5} superada! Preparando ronda ${rondaActualDia5 + 1}...`;
          timerSiguienteAccionDia5 = setTimeout(() => {
            renderizarTableroDia5(
              rondaActualDia5 + 1,
              `¡Ronda ${rondaActualDia5 + 1} de ${TOTAL_RONDAS_DIA_5}! Busca la bola dorada de nuevo.`
            );
          }, 800);
        } else {
          estadoJuegoDia5.textContent = "¡Completaste las 3 rondas! Abriendo el Día 5...";
          timerSiguienteAccionDia5 = setTimeout(() => {
            const tarjetaObjetivo = tarjetaDia5Pendiente;
            cerrarJuegoDia5(false);
            if (tarjetaObjetivo && !tarjetaObjetivo.classList.contains('volteada')) {
              tarjetaObjetivo.classList.add('volteada');
              reproducirAudioDia5(tarjetaObjetivo);
            }
          }, 900);
        }
      } else {
        botonesEsfera.forEach((btn, idx) => {
          const esUltimaFallada = idx === i;
          btn.disabled = esUltimaFallada;
          btn.classList.toggle('desactivada', esUltimaFallada);
          btn.textContent = esUltimaFallada ? '👻' : '⚡';
        });
        moverBolaOkarunAEsferaDistinta();
        estadoJuegoDia5.textContent = `Ronda ${rondaActualDia5}/${TOTAL_RONDAS_DIA_5} · ${pistasVaciasDia5[i % pistasVaciasDia5.length]}`;
      }
    });

    tableroJuegoDia5.appendChild(botonEsfera);
  }
}

function abrirJuegoDia5(tarjetaElemento) {
  if (!modalJuegoDia5) return;
  if (timerSiguienteAccionDia5) {
    clearTimeout(timerSiguienteAccionDia5);
    timerSiguienteAccionDia5 = null;
  }
  tarjetaDia5Pendiente = tarjetaElemento;
  renderizarTableroDia5(1);
  modalJuegoDia5.classList.add('abierta');
  modalJuegoDia5.setAttribute('aria-hidden', 'false');
}

function cerrarJuegoDia5(limpiarPendiente = true) {
  if (!modalJuegoDia5) return;
  if (timerSiguienteAccionDia5) {
    clearTimeout(timerSiguienteAccionDia5);
    timerSiguienteAccionDia5 = null;
  }
  modalJuegoDia5.classList.remove('abierta');
  modalJuegoDia5.setAttribute('aria-hidden', 'true');
  if (limpiarPendiente) {
    tarjetaDia5Pendiente = null;
  }
}

if (btnCerrarJuegoDia5) {
  btnCerrarJuegoDia5.addEventListener('click', () => cerrarJuegoDia5(true));
}

if (modalJuegoDia5) {
  modalJuegoDia5.addEventListener('click', (e) => {
    if (e.target === modalJuegoDia5) {
      cerrarJuegoDia5(true);
    }
  });
}

// Modal del Día 8
const modalCarta = document.getElementById('modal-carta');
const btnCerrarCarta = document.getElementById('cerrar-carta');
const tituloCarta = document.getElementById('titulo-carta');
const imagenCarta = document.getElementById('imagen-carta');
const audioCarta8 = document.getElementById('audio-carta-8');
const cuerpoCarta = document.getElementById('cuerpo-carta');

function abrirCartaDia8() {
  if (!modalCarta) return;
  tituloCarta.textContent = cartaDia8.titulo;
  imagenCarta.src = cartaDia8.imagen;
  imagenCarta.alt = cartaDia8.alt;

  cuerpoCarta.innerHTML = "";
  cartaDia8.parrafos.forEach((texto) => {
    const p = document.createElement('p');
    p.textContent = texto;
    cuerpoCarta.appendChild(p);
  });

  modalCarta.classList.add('abierta');
  modalCarta.setAttribute('aria-hidden', 'false');

  if (audioCarta8 && cartaDia8.audio) {
    if (audioCarta8.getAttribute('src') !== cartaDia8.audio) {
      audioCarta8.src = cartaDia8.audio;
    }
    audioCarta8.volume = 0.2;
    audioCarta8.currentTime = 0;
    audioCarta8.play().catch(() => {});
  }
}

function cerrarCartaDia8() {
  if (!modalCarta) return;
  modalCarta.classList.remove('abierta');
  modalCarta.setAttribute('aria-hidden', 'true');

  if (audioCarta8) {
    audioCarta8.pause();
    audioCarta8.currentTime = 0;
  }
}

if (btnCerrarCarta) {
  btnCerrarCarta.addEventListener('click', cerrarCartaDia8);
}

if (modalCarta) {
  modalCarta.addEventListener('click', (e) => {
    if (e.target === modalCarta) {
      cerrarCartaDia8();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modalDia4 && modalDia4.classList.contains('abierta')) {
      cerrarModalDia4();
    }
    if (modalJuegoDia5 && modalJuegoDia5.classList.contains('abierta')) {
      cerrarJuegoDia5(true);
    }
    if (modalCarta && modalCarta.classList.contains('abierta')) {
      cerrarCartaDia8();
    }
  }
});

function puedeAbrirTarjeta(diaTarjeta) {
  const hoy = new Date();
  const anioActual = hoy.getFullYear(); // Cambiado a 2027 para pruebas; cámbialo a hoy.getFullYear() al terminar
  const mesActual = hoy.getMonth(); // 11 = diciembre, 0 = enero
  const diaActual = hoy.getDate();   // 1 a 31

  // Después de diciembre de 2026 (enero 2027 en adelante): todas disponibles
  if (anioActual > 2026) {
    return true;
  }

  // En diciembre de 2026: desbloquea el día actual y los días anteriores
  if (anioActual === 2026 && mesActual === 11) {
    return diaActual >= diaTarjeta;
  }

  // Antes de diciembre de 2026: bloqueadas
  return false;
}

function crearTarjetaRellenoSnoopy(indiceGif) {
  const gifData = GIFS_SNOOPY_RELLENO[indiceGif] || GIFS_SNOOPY_RELLENO[0];
  const relleno = document.createElement('div');
  relleno.classList.add('tarjeta', 'tarjeta-relleno-snoopy');
  relleno.setAttribute('aria-hidden', 'true');
  relleno.innerHTML = `
    <div class="tarjeta-relleno-inner">
      <img src="${gifData.src}" alt="${gifData.alt}" class="gif-relleno-snoopy">
    </div>
  `;
  return relleno;
}

frases.forEach((frase, index) => {
  const diaTarjeta = index + 1;
  const tarjeta = document.createElement('div');
  tarjeta.classList.add('tarjeta');

  if (diaTarjeta === 3) {
    tarjeta.classList.add('tarjeta-dia-3');
  }

  if (diaTarjeta === 5) {
    tarjeta.classList.add('tarjeta-dia-5');
  }

  if (diaTarjeta === 8) {
    tarjeta.classList.add('tarjeta-dia-8');
  }

  if (diaTarjeta === 24) {
    tarjeta.classList.add('tarjeta-dia-24');
  }

  const disponible = puedeAbrirTarjeta(diaTarjeta);
  if (!disponible) {
    tarjeta.classList.add('bloqueada');
  }

  let botonCupon = "";
  if (diasConCupon[diaTarjeta]) {
    const mensajeCodificado = encodeURIComponent(diasConCupon[diaTarjeta]);
    const urlWhatsApp = `https://wa.me/${TU_NUMERO}?text=${mensajeCodificado}`;
    botonCupon = `
      <a href="${urlWhatsApp}" target="_blank" rel="noopener noreferrer" class="btn-cupon" onclick="event.stopPropagation()">
        🎟️ Canjear cupón
      </a>
    `;
  }

  let extraDia5 = "";
  if (diaTarjeta === 5 && dia5Config.audio) {
    extraDia5 = `
      <audio src="${dia5Config.audio}" preload="none" controls class="audio-dia-5" onclick="event.stopPropagation()"></audio>
    `;
  }

  let extraDia24 = "";
  if (diaTarjeta === 24) {
    extraDia24 = `
      <audio src="${dia24Config.audio}" preload="none" class="audio-dia-24"></audio>
    `;
  }

  const imagenAsomadaDia5 = diaTarjeta === 5
    ? `<img src="${dia5Config.imagen}" alt="${dia5Config.alt}" class="imagen-asomada-dia-5" aria-hidden="true">`
    : "";

  tarjeta.innerHTML = `
    ${imagenAsomadaDia5}
    <div class="tarjeta-inner">
      <div class="tarjeta-frente">
        <span>${diaTarjeta}</span>
        ${!disponible ? '<small class="candado">🔒</small>' : ''}
      </div>
      <div class="tarjeta-reverso">
        <p>${frase}</p>
        ${extraDia5}
        ${extraDia24}
        ${botonCupon}
      </div>
    </div>
  `;

  tarjeta.addEventListener('click', () => {
    if (!puedeAbrirTarjeta(diaTarjeta)) {
      tarjeta.classList.remove('sacudir');
      void tarjeta.offsetWidth;
      tarjeta.classList.add('sacudir');
      return;
    }

    if (diaTarjeta === 4) {
      abrirModalDia4();
      return;
    }

    if (diaTarjeta === 5) {
      if (!tarjeta.classList.contains('volteada')) {
        abrirJuegoDia5(tarjeta);
        return;
      }
      tarjeta.classList.remove('volteada');
      detenerAudioDia5(tarjeta);
      return;
    }

    if (diaTarjeta === 8) {
      abrirCartaDia8();
      return;
    }

    tarjeta.classList.toggle('volteada');

    if (diaTarjeta === 24) {
      const audio24 = tarjeta.querySelector('.audio-dia-24');
      const gifExistente = document.getElementById('gif-santa-pantalla');
      if (gifExistente) {
        gifExistente.remove();
      }

      if (tarjeta.classList.contains('volteada')) {
        const gifSanta = document.createElement('img');
        gifSanta.id = 'gif-santa-pantalla';
        gifSanta.src = dia24Config.gif;
        gifSanta.alt = dia24Config.alt;
        gifSanta.className = 'gif-dia-24';
        document.body.appendChild(gifSanta);

        setTimeout(() => {
          gifSanta.remove();
        }, 3500);

        if (audio24) {
          audio24.volume = 0.5;
          audio24.currentTime = 0;
          audio24.play().catch(() => {});
        }
      } else if (audio24) {
        audio24.pause();
        audio24.currentTime = 0;
      }
    }
  });

  contenedor.appendChild(tarjeta);

  if (diaTarjeta === 7) {
    contenedor.appendChild(crearTarjetaRellenoSnoopy(0));
  }

  if (diaTarjeta === 23) {
    contenedor.appendChild(crearTarjetaRellenoSnoopy(1));
  }
});

contenedor.appendChild(crearTarjetaRellenoSnoopy(2));