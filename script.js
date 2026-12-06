const contenedor = document.querySelector('.contenedor');
const DIAS_PREMIO = [2, 7, 13, 20, 26];

const GIFS_SNOOPY = [
  { src: "snoopy-1.gif", alt: "Snoopy navideño 1" },
  { src: "snoopy-2.gif", alt: "Snoopy navideño 2" },
  { src: "snoopy-3.gif", alt: "Snoopy navideño 3" }
];

const dia4Config = {
  titulo: "Día 4 · Elección #1 💖",
  badge: "✨ 1000 / 10 · Siempre tú",
  notaExtra: "En cualquier momento, plan o circunstancia, tú siempre vas primero."
};

const dia5Config = {
  imagen: "Turbo_Granny_29_Infobox_29.png",
  alt: "Turbo Granny asomándose en el Día 5",
  audio: "audio-dia-5.mp3",
  volumen: 1.0
};

const dia24Config = {
  gif: "santa-dia-24.gif",
  alt: "Santa Claus en Nochebuena",
  audio: "hohoho-dia-24.mp3"
};

const cartaDia8 = {
  titulo: "Para ti, Calabaza. 💌",
  imagen: "carta-dia-8.jpg",
  alt: "Imagen especial para el día 8",
  audio: "cancion-dia-8.mp3",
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
  "🔥 ¡Échale muchas ganas! Eres muy buena en lo que haces y puedes lograr lo que te propongas.",
  "☕ Vale por una salida para comprarte un postre cuando quieras.",
  "💌 Carta especial del Día 8",
  "✨ Amo terminar el día hablando contigo y contarnos cómo nos fue; es de mis partes favoritas.",
  "🦋 Mereces todas las cosas bonitas que la vida tiene preparadas para ti.",
  "💫 Tu amistad es mi lugar seguro pase lo que pase.",
  "🌻 Eres una persona auténtica y simplemente irreemplazable.",
  "🍣 Vale para invitarte a comer sushi.",
  "⭐ Hoy es un gran día para sonreír y disfrutar lo que haces.",
  "🎃 Calabaza eres la unica a la que puedo llamar mi mejor amiga, te quiero mucho.",
  "⭐ Que nunca se te olvide lo valiosa e importante que eres para mí.",
  "💖 Qué suerte coincidir contigo y compartir tantas risas y buenos ratos.",
  "🌈 Gracias por estar en las buenas, en las malas y en las locuras.",
  "💎 Eres oro puro; nunca cambies esa esencia tan bonita que tienes.",
  "🎬 Vale para invitarte al cine.",
  "🎶 Cada recuerdo contigo se vuelve una de mis historias favoritas.",
  "🌙 Pase lo que pase, siempre vas a contar conmigo.",
  "✨ Tienes una vibra increíble y una sonrisa que me hace feliz.",
  "🎅 ¡Feliz Nochebuena! Te tengo un obsequio, no puedo esperar para dartelo.",
  "🎄 ¡Feliz Navidad! Te mando el abrazo más fuerte del mundo.",
  "🎟️ Vale para ir de shopping.",
  "💫 Lo mejor de tu historia apenas está comenzando.",
  "💖 Cada momento que paso contigo suma recuerdos que guardo con muchísimo cariño.",
  "🎁 El mejor regalo de este año fue los momentos que comparti contigo.",
  "🥂 Brindemos por todo lo que superamos este año juntos.",
  "🎆 ¡Feliz Año Nuevo! Por muchos años más siendo mejores amigos."
];

function separarEmojiYTexto(frase) {
  const textoLimpio = frase.trim();
  const match = textoLimpio.match(/^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s*/u);
  if (!match) return { emoji: "", texto: textoLimpio };
  return {
    emoji: match[1],
    texto: textoLimpio.slice(match[0].length)
  };
}

const PATRON_CALABAZA = {
  C: [[0.9, 0], [0.55, 0], [0.2, 0.08], [0, 0.35], [0, 0.65], [0.2, 0.92], [0.55, 1], [0.9, 1]],
  A: [[0.45, 0], [0.25, 0.32], [0.65, 0.32], [0.1, 0.66], [0.45, 0.66], [0.8, 0.66], [0, 1], [0.9, 1]],
  L: [[0.1, 0], [0.1, 0.25], [0.1, 0.5], [0.1, 0.75], [0.1, 1], [0.45, 1], [0.8, 1]],
  B: [[0.05, 0], [0.45, 0], [0.8, 0.14], [0.05, 0.48], [0.48, 0.48], [0.85, 0.64], [0.05, 1], [0.45, 1], [0.8, 0.88]],
  Z: [[0, 0], [0.45, 0], [0.9, 0], [0.62, 0.34], [0.32, 0.68], [0, 1], [0.45, 1], [0.9, 1]]
};

// Nieve de fondo
(function crearNieve(cantidad = 32) {
  const capa = document.createElement('div');
  capa.id = 'nieve-fondo';
  capa.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < cantidad; i++) {
    const copo = document.createElement('span');
    copo.className = 'copo-nieve';
    copo.textContent = '❄';
    copo.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    copo.style.fontSize = `${(Math.random() * 0.75 + 0.65).toFixed(2)}rem`;
    copo.style.opacity = (Math.random() * 0.45 + 0.3).toFixed(2);
    copo.style.animationDuration = `${(Math.random() * 7 + 7).toFixed(2)}s`;
    copo.style.animationDelay = `${-(Math.random() * 12).toFixed(2)}s`;
    capa.appendChild(copo);
  }
  document.body.prepend(capa);
})();

// Utilidad general para modales
function alternarModal(modal, abrir) {
  if (!modal) return;
  modal.classList.toggle('abierta', abrir);
  modal.setAttribute('aria-hidden', String(!abrir));
}

function controlarAudio(audio, reproducir, volumen = 1.0) {
  if (!audio) return;
  if (reproducir) {
    audio.loop = false;
    audio.volume = volumen;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}

// Control de tarjetas abiertas / cerradas
const tarjetasPorDia = new Map();

function detenerAudiosTarjetas() {
  contenedor.querySelectorAll('.audio-dia-5, .audio-dia-24').forEach((audio) => {
    controlarAudio(audio, false);
  });
  document.getElementById('gif-santa-pantalla')?.remove();
}

function cerrarTodasLasTarjetas() {
  contenedor.querySelectorAll('.tarjeta.volteada').forEach((t) => {
    t.classList.remove('volteada');
  });
  detenerAudiosTarjetas();
}

// Día 4: corazones formando "CALABAZA"
const modalDia4 = document.getElementById('modal-dia-4');

function lanzarCorazonesDia4() {
  document.getElementById('corazones-dia-4')?.remove();
  const capa = document.createElement('div');
  capa.id = 'corazones-dia-4';
  capa.setAttribute('aria-hidden', 'true');

  const corazones = ['💖', '❤️', '💗'];
  const esMovil = window.innerWidth <= 600;
  const tamanoBase = esMovil ? 0.56 : 1.1;
  const palabra = "CALABAZA";
  const anchoCartel = esMovil ? window.innerWidth * 0.96 : Math.min(window.innerWidth * 0.92, 760);
  const altoCartel = esMovil ? 78 : 120;
  const leftCartel = (window.innerWidth - anchoCartel) / 2;
  const topCartel = window.innerHeight * (esMovil ? 0.09 : 0.14);
  const pasoX = (esMovil ? 96 : 90) / palabra.length;
  const anchoLetra = pasoX * (esMovil ? 0.62 : 0.72);
  const inicioX = esMovil ? 2 : 5;

  let idx = 0;
  palabra.split("").forEach((letra, idxLetra) => {
    const matriz = PATRON_CALABAZA[letra] || PATRON_CALABAZA.A;
    matriz.forEach(([rx, ry]) => {
      const destinoX = leftCartel + ((inicioX + idxLetra * pasoX + rx * anchoLetra) / 100) * anchoCartel;
      const destinoY = topCartel + ((14 + ry * 68) / 100) * altoCartel;
      const angulo = (idx / 24) * Math.PI * 2;
      const origenX = destinoX + Math.cos(angulo) * (window.innerWidth * 0.7);
      const origenY = destinoY + Math.sin(angulo) * (window.innerHeight * 0.7);

      const corazon = document.createElement('span');
      corazon.className = 'corazon-dia-4';
      corazon.textContent = corazones[idx % corazones.length];
      corazon.style.left = `calc(${destinoX.toFixed(1)}px - ${tamanoBase / 2}rem)`;
      corazon.style.top = `calc(${destinoY.toFixed(1)}px - ${tamanoBase / 2}rem)`;
      corazon.style.fontSize = `${tamanoBase}rem`;
      corazon.style.setProperty('--desde-x', `${(origenX - destinoX).toFixed(1)}px`);
      corazon.style.setProperty('--desde-y', `${(origenY - destinoY).toFixed(1)}px`);
      corazon.style.animationDuration = '6.2s';
      corazon.style.animationDelay = `${(idx * 0.05).toFixed(2)}s`;
      capa.appendChild(corazon);
      idx++;
    });
  });

  document.body.appendChild(capa);
  setTimeout(() => capa.remove(), idx * 50 + 6300);
}

function abrirModalDia4() {
  document.getElementById('badge-modal-dia-4').textContent = dia4Config.badge;
  document.getElementById('titulo-dia-4').textContent = dia4Config.titulo;
  document.getElementById('frase-modal-dia-4').textContent = separarEmojiYTexto(frases[3]).texto;
  document.getElementById('nota-modal-dia-4').textContent = dia4Config.notaExtra;
  alternarModal(modalDia4, true);
  lanzarCorazonesDia4();
}

function cerrarModalDia4() {
  alternarModal(modalDia4, false);
  document.getElementById('corazones-dia-4')?.remove();
}

document.getElementById('cerrar-dia-4')?.addEventListener('click', cerrarModalDia4);
modalDia4?.addEventListener('click', (e) => { if (e.target === modalDia4) cerrarModalDia4(); });

// Día 5: minijuego de 3 rondas
const modalJuegoDia5 = document.getElementById('modal-juego-dia-5');
const badgeJuegoDia5 = document.getElementById('badge-juego-dia-5');
const tableroJuegoDia5 = document.getElementById('tablero-juego-dia-5');
const estadoJuegoDia5 = document.getElementById('estado-juego-dia-5');

const TOTAL_RONDAS_DIA_5 = 3;
const pistasDia5 = [
  "¡Fallaste! Turbo Granny movió la bola a otra esfera.",
  "¡Por ahí no estaba! La bola cambió de lugar.",
  "¡Casi! La bola dorada saltó a otro lado."
];

let tarjetaDia5Pendiente = null;
let juegoDia5Resuelto = false;
let rondaActualDia5 = 1;
let indiceBolaOkarun = 0;
let timerDia5 = null;

function svgBolaDorada() {
  return `
    <svg class="svg-bola-okarun" viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <defs>
        <radialGradient id="gradBolaDorada" cx="34%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#FFFDF0" />
          <stop offset="28%" stop-color="#FFE600" />
          <stop offset="68%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#B45309" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="24" fill="url(#gradBolaDorada)" stroke="#FEF08A" stroke-width="2" />
      <ellipse cx="32" cy="29" rx="7" ry="4.5" transform="rotate(-28 32 29)" fill="#FFFFFF" opacity="0.85" />
    </svg>
  `;
}

function renderizarTableroDia5(ronda = 1, mensaje = null) {
  rondaActualDia5 = ronda;
  juegoDia5Resuelto = false;
  indiceBolaOkarun = Math.floor(Math.random() * 9);
  badgeJuegoDia5.textContent = `⚡ TURBO DESAFÍO · RONDA ${rondaActualDia5}/${TOTAL_RONDAS_DIA_5}`;
  estadoJuegoDia5.textContent = mensaje || `Ronda ${rondaActualDia5} de ${TOTAL_RONDAS_DIA_5}: toca una esfera para buscar la bola dorada.`;
  tableroJuegoDia5.innerHTML = "";

  const botones = [];
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'esfera-dia-5';
    btn.setAttribute('aria-label', `Esfera ${i + 1}`);
    btn.textContent = '⚡';
    botones.push(btn);

    btn.addEventListener('click', () => {
      if (juegoDia5Resuelto || btn.disabled) return;

      if (i === indiceBolaOkarun) {
        juegoDia5Resuelto = true;
        botones.forEach((b) => { b.disabled = true; b.classList.remove('desactivada'); });
        btn.classList.add('bola-okarun');
        btn.innerHTML = svgBolaDorada();

        if (rondaActualDia5 < TOTAL_RONDAS_DIA_5) {
          estadoJuegoDia5.textContent = `¡Ronda ${rondaActualDia5} superada! Preparando ronda ${rondaActualDia5 + 1}...`;
          timerDia5 = setTimeout(() => {
            renderizarTableroDia5(rondaActualDia5 + 1, `¡Ronda ${rondaActualDia5 + 1} de ${TOTAL_RONDAS_DIA_5}! Busca la bola dorada de nuevo.`);
          }, 800);
        } else {
          estadoJuegoDia5.textContent = "¡Completaste las 3 rondas! Abriendo el Día 5...";
          timerDia5 = setTimeout(() => {
            const objetivo = tarjetaDia5Pendiente;
            cerrarJuegoDia5(false);
            if (objetivo && !objetivo.classList.contains('volteada')) {
              cerrarTodasLasTarjetas();
              objetivo.classList.add('volteada');
              controlarAudio(objetivo.querySelector('.audio-dia-5'), true, dia5Config.volumen);
            }
          }, 900);
        }
      } else {
        botones.forEach((b, idx) => {
          b.disabled = idx === i;
          b.classList.toggle('desactivada', idx === i);
          b.textContent = idx === i ? '👻' : '⚡';
        });
        let nueva = Math.floor(Math.random() * 9);
        if (nueva === indiceBolaOkarun) nueva = (nueva + 1) % 9;
        indiceBolaOkarun = nueva;
        estadoJuegoDia5.textContent = `Ronda ${rondaActualDia5}/${TOTAL_RONDAS_DIA_5} · ${pistasDia5[i % pistasDia5.length]}`;
      }
    });

    tableroJuegoDia5.appendChild(btn);
  }
}

function abrirJuegoDia5(tarjeta) {
  clearTimeout(timerDia5);
  tarjetaDia5Pendiente = tarjeta;
  renderizarTableroDia5(1);
  alternarModal(modalJuegoDia5, true);
}

function cerrarJuegoDia5(limpiar = true) {
  clearTimeout(timerDia5);
  alternarModal(modalJuegoDia5, false);
  if (limpiar) tarjetaDia5Pendiente = null;
}

document.getElementById('cerrar-juego-dia-5')?.addEventListener('click', () => cerrarJuegoDia5(true));
modalJuegoDia5?.addEventListener('click', (e) => { if (e.target === modalJuegoDia5) cerrarJuegoDia5(true); });

// Día 6: minijuego de detener el moño en movimiento horizontal (3 rondas, dificultad alta)
const modalJuegoDia6 = document.getElementById('modal-juego-dia-6');
const estadoJuegoDia6 = document.getElementById('estado-juego-dia-6');
const escenaJuegoDia6 = document.getElementById('escena-juego-dia-6');
const monoMovilDia6 = document.getElementById('mono-movil-dia-6');
const btnDetenerMonoDia6 = document.getElementById('btn-detener-mono-dia-6');

let tarjetaDia6Pendiente = null;
let juegoDia6Resuelto = false;
let monoDia6EnMovimiento = false;
let animFrameDia6 = null;
let ultimoTiempoDia6 = 0;
let posHorizontalMonoDia6 = 16;
let direccionMonoDia6 = 1;
let rondaActualDia6 = 1;
const TOTAL_RONDAS_DIA_6 = 3;
const VELOCIDAD_BASE_MONO_DIA_6 = 104;
const INCREMENTO_VELOCIDAD_DIA_6 = 28;
const OBJETIVO_MONO_DIA_6 = 72.5;
const TOLERANCIA_MONO_DIA_6 = 3.2;
let timerDia6 = null;
let timerReintentoDia6 = null;

function obtenerVelocidadMonoDia6() {
  return VELOCIDAD_BASE_MONO_DIA_6 + (rondaActualDia6 - 1) * INCREMENTO_VELOCIDAD_DIA_6;
}

function renderizarMonoHorizontalDia6() {
  if (!monoMovilDia6) return;
  monoMovilDia6.style.left = `${posHorizontalMonoDia6.toFixed(2)}%`;
  monoMovilDia6.style.top = "25.5%";
  monoMovilDia6.style.transform = "translate(-50%, -50%) rotate(24deg)";
}

function detenerAnimacionMonoDia6() {
  monoDia6EnMovimiento = false;
  if (animFrameDia6 !== null) {
    cancelAnimationFrame(animFrameDia6);
    animFrameDia6 = null;
  }
  ultimoTiempoDia6 = 0;
}

function pasoMovimientoMonoDia6(timestamp) {
  if (!monoDia6EnMovimiento || juegoDia6Resuelto) return;
  if (!ultimoTiempoDia6) ultimoTiempoDia6 = timestamp;
  const deltaSeg = Math.min((timestamp - ultimoTiempoDia6) / 1000, 0.05);
  ultimoTiempoDia6 = timestamp;

  posHorizontalMonoDia6 += direccionMonoDia6 * obtenerVelocidadMonoDia6() * deltaSeg;
  if (posHorizontalMonoDia6 >= 84) {
    posHorizontalMonoDia6 = 84;
    direccionMonoDia6 = -1;
  } else if (posHorizontalMonoDia6 <= 16) {
    posHorizontalMonoDia6 = 16;
    direccionMonoDia6 = 1;
  }

  renderizarMonoHorizontalDia6();
  animFrameDia6 = requestAnimationFrame(pasoMovimientoMonoDia6);
}

function iniciarMovimientoMonoDia6() {
  detenerAnimacionMonoDia6();
  if (juegoDia6Resuelto) return;
  monoDia6EnMovimiento = true;
  if (btnDetenerMonoDia6) btnDetenerMonoDia6.disabled = false;
  animFrameDia6 = requestAnimationFrame(pasoMovimientoMonoDia6);
}

function intentarDetenerMonoDia6() {
  if (juegoDia6Resuelto || !monoDia6EnMovimiento) return;
  detenerAnimacionMonoDia6();
  if (btnDetenerMonoDia6) btnDetenerMonoDia6.disabled = true;

  const distancia = Math.abs(posHorizontalMonoDia6 - OBJETIVO_MONO_DIA_6);

  if (distancia <= TOLERANCIA_MONO_DIA_6) {
    if (rondaActualDia6 < TOTAL_RONDAS_DIA_6) {
      rondaActualDia6 += 1;
      estadoJuegoDia6.textContent = `🎀 ¡Ronda ${rondaActualDia6 - 1} lista! Ronda ${rondaActualDia6} de ${TOTAL_RONDAS_DIA_6}: sube la velocidad...`;
      clearTimeout(timerReintentoDia6);
      timerReintentoDia6 = setTimeout(() => {
        if (!juegoDia6Resuelto && modalJuegoDia6?.classList.contains('abierta')) {
          posHorizontalMonoDia6 = Math.random() < 0.5 ? 16 : 84;
          direccionMonoDia6 = posHorizontalMonoDia6 < 50 ? 1 : -1;
          renderizarMonoHorizontalDia6();
          iniciarMovimientoMonoDia6();
        }
      }, 750);
      return;
    }

    juegoDia6Resuelto = true;
    posHorizontalMonoDia6 = OBJETIVO_MONO_DIA_6;
    renderizarMonoHorizontalDia6();
    monoMovilDia6?.classList.add('encajado');
    estadoJuegoDia6.textContent = "🎀 ¡Épico! Completaste las 3 rondas. Abriendo el Día 6...";

    timerDia6 = setTimeout(() => {
      const objetivo = tarjetaDia6Pendiente;
      cerrarJuegoDia6(false);
      if (objetivo && !objetivo.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        objetivo.classList.add('volteada');
      }
    }, 850);
  } else {
    estadoJuegoDia6.textContent = posHorizontalMonoDia6 < OBJETIVO_MONO_DIA_6
      ? "¡Muy pronto! Espera un poco más a que llegue a su oreja."
      : "¡Te pasaste! Intenta detenerlo justo sobre la guía.";

    clearTimeout(timerReintentoDia6);
    timerReintentoDia6 = setTimeout(() => {
      if (!juegoDia6Resuelto && modalJuegoDia6?.classList.contains('abierta')) {
        estadoJuegoDia6.textContent = `Ronda ${rondaActualDia6}/${TOTAL_RONDAS_DIA_6} · Haz clic o toca cuando pase por su oreja izquierda.`;
        iniciarMovimientoMonoDia6();
      }
    }, 750);
  }
}

function abrirJuegoDia6(tarjeta) {
  clearTimeout(timerDia6);
  clearTimeout(timerReintentoDia6);
  tarjetaDia6Pendiente = tarjeta;
  juegoDia6Resuelto = false;
  rondaActualDia6 = 1;
  posHorizontalMonoDia6 = Math.random() < 0.5 ? 16 : 84;
  direccionMonoDia6 = posHorizontalMonoDia6 < 50 ? 1 : -1;

  monoMovilDia6?.classList.remove('encajado');
  renderizarMonoHorizontalDia6();
  estadoJuegoDia6.textContent = `Ronda 1/${TOTAL_RONDAS_DIA_6} · Haz clic o toca cuando el moño pase por su oreja izquierda.`;
  alternarModal(modalJuegoDia6, true);
  iniciarMovimientoMonoDia6();
}

function cerrarJuegoDia6(limpiar = true) {
  clearTimeout(timerDia6);
  clearTimeout(timerReintentoDia6);
  detenerAnimacionMonoDia6();
  alternarModal(modalJuegoDia6, false);
  if (limpiar) tarjetaDia6Pendiente = null;
}

escenaJuegoDia6?.addEventListener('click', intentarDetenerMonoDia6);
escenaJuegoDia6?.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    intentarDetenerMonoDia6();
  }
});
btnDetenerMonoDia6?.addEventListener('click', intentarDetenerMonoDia6);

document.getElementById('cerrar-juego-dia-6')?.addEventListener('click', () => cerrarJuegoDia6(true));
modalJuegoDia6?.addEventListener('click', (e) => { if (e.target === modalJuegoDia6) cerrarJuegoDia6(true); });

// Día 8: carta modal
const modalCarta = document.getElementById('modal-carta');
const audioCarta8 = document.getElementById('audio-carta-8');

function abrirCartaDia8() {
  document.getElementById('titulo-carta').textContent = cartaDia8.titulo;
  const img = document.getElementById('imagen-carta');
  img.src = cartaDia8.imagen;
  img.alt = cartaDia8.alt;

  const cuerpo = document.getElementById('cuerpo-carta');
  cuerpo.innerHTML = cartaDia8.parrafos.map((p) => `<p>${p}</p>`).join("");

  alternarModal(modalCarta, true);
  if (audioCarta8 && cartaDia8.audio) {
    if (audioCarta8.getAttribute('src') !== cartaDia8.audio) audioCarta8.src = cartaDia8.audio;
    audioCarta8.volume = 0.2;
    audioCarta8.currentTime = 0;
    audioCarta8.play().catch(() => {});
  }
}

function cerrarCartaDia8() {
  alternarModal(modalCarta, false);
  if (audioCarta8) {
    audioCarta8.pause();
    audioCarta8.currentTime = 0;
  }
}

document.getElementById('cerrar-carta')?.addEventListener('click', cerrarCartaDia8);
modalCarta?.addEventListener('click', (e) => { if (e.target === modalCarta) cerrarCartaDia8(); });

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modalDia4?.classList.contains('abierta')) cerrarModalDia4();
  if (modalJuegoDia5?.classList.contains('abierta')) cerrarJuegoDia5(true);
  if (modalJuegoDia6?.classList.contains('abierta')) cerrarJuegoDia6(true);
  if (modalCarta?.classList.contains('abierta')) cerrarCartaDia8();
});

// Disponibilidad y tarjetas
function puedeAbrirTarjeta(dia) {
  const hoy = new Date();
  const anio = hoy.getFullYear(); // Cámbialo a hoy.getFullYear() al terminar pruebas
  if (anio > 2026) return true;
  if (anio === 2026 && hoy.getMonth() === 11) return hoy.getDate() >= dia;
  return false;
}

function crearRellenoSnoopy(indice) {
  const gif = GIFS_SNOOPY[indice] || GIFS_SNOOPY[0];
  const div = document.createElement('div');
  div.className = 'tarjeta tarjeta-relleno-snoopy';
  div.setAttribute('aria-hidden', 'true');
  div.innerHTML = `<div class="tarjeta-relleno-inner"><img src="${gif.src}" alt="${gif.alt}" class="gif-relleno-snoopy"></div>`;
  return div;
}

frases.forEach((frase, index) => {
  const dia = index + 1;
  const esPremio = DIAS_PREMIO.includes(dia);
  const { emoji, texto } = separarEmojiYTexto(frase);
  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta';
  if ([3, 5, 6, 8, 24].includes(dia)) tarjeta.classList.add(`tarjeta-dia-${dia}`);
  if (esPremio) tarjeta.classList.add('tarjeta-premio');

  const disponible = puedeAbrirTarjeta(dia);
  if (!disponible) tarjeta.classList.add('bloqueada');

  const extraDia5 = (dia === 5 && dia5Config.audio)
    ? `<audio src="${dia5Config.audio}" preload="none" controls class="audio-dia-5" onclick="event.stopPropagation()"></audio>`
    : "";

  const extraDia24 = dia === 24
    ? `<audio src="${dia24Config.audio}" preload="none" class="audio-dia-24"></audio>`
    : "";

  const asomadaDia5 = dia === 5
    ? `<img src="${dia5Config.imagen}" alt="${dia5Config.alt}" class="imagen-asomada-dia-5" aria-hidden="true">`
    : "";

  const emojiFondo = emoji
    ? `<span class="emoji-fondo-tarjeta" aria-hidden="true">${emoji}</span>`
    : "";

  tarjeta.innerHTML = `
    ${asomadaDia5}
    <div class="tarjeta-inner">
      <div class="tarjeta-frente">
        <span>${dia}</span>
        ${!disponible ? '<small class="candado">🔒</small>' : ''}
      </div>
      <div class="tarjeta-reverso">
        ${emojiFondo}
        <p>${texto}</p>
        ${extraDia5}
        ${extraDia24}
      </div>
    </div>
  `;

  tarjeta.addEventListener('click', () => {
    if (!puedeAbrirTarjeta(dia)) {
      tarjeta.classList.remove('sacudir');
      void tarjeta.offsetWidth;
      tarjeta.classList.add('sacudir');
      return;
    }

    if (esPremio) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
      } else {
        cerrarTodasLasTarjetas();
        DIAS_PREMIO.forEach((dPremio) => {
          if (puedeAbrirTarjeta(dPremio)) {
            tarjetasPorDia.get(dPremio)?.classList.add('volteada');
          }
        });
      }
      return;
    }

    if (dia === 4) {
      cerrarTodasLasTarjetas();
      return abrirModalDia4();
    }

    if (dia === 8) {
      cerrarTodasLasTarjetas();
      return abrirCartaDia8();
    }

    if (dia === 5) {
      if (!tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        return abrirJuegoDia5(tarjeta);
      }
      cerrarTodasLasTarjetas();
      return;
    }

    if (dia === 6) {
      if (!tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        return abrirJuegoDia6(tarjeta);
      }
      cerrarTodasLasTarjetas();
      return;
    }

    if (tarjeta.classList.contains('volteada')) {
      cerrarTodasLasTarjetas();
      return;
    }

    cerrarTodasLasTarjetas();
    tarjeta.classList.add('volteada');

    if (dia === 24) {
      const audio24 = tarjeta.querySelector('.audio-dia-24');
      const gifSanta = document.createElement('img');
      gifSanta.id = 'gif-santa-pantalla';
      gifSanta.src = dia24Config.gif;
      gifSanta.alt = dia24Config.alt;
      gifSanta.className = 'gif-dia-24';
      document.body.appendChild(gifSanta);
      setTimeout(() => gifSanta.remove(), 3500);
      controlarAudio(audio24, true, 0.5);
    }
  });

  tarjetasPorDia.set(dia, tarjeta);
  contenedor.appendChild(tarjeta);
  if (dia === 7) contenedor.appendChild(crearRellenoSnoopy(0));
  if (dia === 23) contenedor.appendChild(crearRellenoSnoopy(1));
});

contenedor.appendChild(crearRellenoSnoopy(2));