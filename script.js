const contenedor = document.querySelector('.contenedor');
const DIAS_PREMIO = [2, 7, 13, 17, 20];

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

const dia16Config = {
  imagenObjetivo: "darkar.png",
  metaAtrapadas: 8
};

const dia24Config = {
  gif: "santa-dia-24.gif",
  alt: "Santa Claus en Nochebuena",
  audio: "hohoho-dia-24.mp3"
};

const cartaDia8 = {
  titulo: "Para ti, Calabaza.",
  imagenes: [
    { src: "carta-dia-8.jpg", alt: "Recuerdo 1 para el Día 8" },
    { src: "carta-dia-8-2.jpg", alt: "Recuerdo 2 para el Día 8" },
    { src: "carta-dia-8-3.jpg", alt: "Recuerdo 3 para el Día 8" },
    { src: "carta-dia-8-4.jpg", alt: "Recuerdo 4 para el Día 8" }
  ],
  intervaloCrossfadeMs: 4200,
  audio: "cancion-dia-8.mp3",
  parrafos: [
    "Sabes amiga hoy es un día muy especial, al menos para mí, porque hoy hace 1 año conocí a la personita que sin saberlo tomaría gran importancia en mi vida.",
    "Y es que como iba a saber que esa chica que se suponía sería una compañera más o si acaso solo una amiga del trabajo llegaría a ser alguien de quien no quiero alejarme jamás, alguien con quien adoro pasar el tiempo, alguien por quien me preocupo genuinamente y que me importa incluso más que mí mismo.",
    "Tienes una personalidad increíble porque apenas llegaste encajaste perfectamente y en muy poco tiempo te hiciste de un gran especio en mi corazón. Desde que llegaste era cómo si siempre hubieras estado, me acostumbre tanto a ti que hoy no me imagino estando sin ti.",
    "Gracias por cada risa, por acompañarme en días buenos y no tan buenos, y por hacer que el trabajo fuera más sencillo mientras estabas conmigo. Espero de todo corazón tenerte siempre conmigo y seguir compartiendo tan buenos momentos, te quiero mucho.",
    "Feliz aniversario de nuestra amistad!!!"
  ]
};

const cartaDia18 = {
  parrafos: [
    "¿Qué? ¿Sigues abriendo las tarjetas del calendario? Bueno, pues escucha. Tienes razón: hice mal, cometí errores y me equivoqué. Todos fallamos en algún momento y hacemos cosas mal, y aun así yo nunca quise irme ni tirar por la borda nuestra amistad.",
    "Sabes que te quiero y no hay nadie que pueda ponerlo en duda; y si tú también me quieres al menos la mitad de lo que yo lo hago, sé que podemos resolver esto. Quiero arreglar las cosas, solo te pido que me des la oportunidad.",
    "No dudo que en el futuro vuelva a equivocarme o a hacer algo mal, pero te pido que me lo digas en el momento y lo hablemos, para no llegar a estos extremos. Solo te pido que lo pienses; sabes que aquí estoy. Cuídate."
  ]
};

const frases = [
  "🎄 Calabaza. gracias por existir y hacer mis días mucho más felices.",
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
  "🎃 Calabaza. eres la unica a la que puedo llamar mi mejor amiga, te quiero mucho.",
  "⭐ Que nunca se te olvide lo valiosa e importante que eres para mí.",
  "🛍️ Vale para ir de shopping.",
  "💌 Carta del Día 18",
  "💎 Eres oro puro; nunca cambies esa esencia tan bonita que tienes.",
  "🎬 Vale para invitarte al cine.",
  "🎶 Cada recuerdo contigo se vuelve una de mis historias favoritas.",
  "🌙 Pase lo que pase, siempre vas a contar conmigo.",
  "🎁 El mejor regalo de este año fue los momentos que comparti contigo.",
  "🎅 ¡Feliz Nochebuena! Te tengo un obsequio, no puedo esperar para dartelo."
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

// Control de fechas: restringido día a día en diciembre de 2026; libre después de diciembre
const hoy = new Date();
const anioActual = hoy.getFullYear();
const mesActual = hoy.getMonth(); // 0 = enero ... 11 = diciembre
const diaActual = hoy.getDate();

function puedeAbrirTarjeta(dia) {
  if (anioActual < 2026) return false;
  if (anioActual === 2026 && mesActual === 11) return dia <= diaActual;
  return anioActual > 2026;
}

// Control de tarjetas abiertas / cerradas e indicadores de vales fuera de pantalla
const tarjetasPorDia = new Map();

const barraIndicadoresVales = (function crearBarraIndicadoresVales() {
  const barra = document.createElement('div');
  barra.id = 'indicadores-vales-abiertos';
  barra.setAttribute('aria-label', 'Vales abiertos fuera de pantalla');
  document.body.appendChild(barra);
  return barra;
})();

function irATarjetaVale(dia) {
  const tarjeta = tarjetasPorDia.get(dia);
  if (!tarjeta) return;
  tarjeta.scrollIntoView({ behavior: 'smooth', block: 'center' });
  tarjeta.classList.remove('destacar-vale');
  void tarjeta.offsetWidth;
  tarjeta.classList.add('destacar-vale');
  setTimeout(() => tarjeta.classList.remove('destacar-vale'), 950);
}

function actualizarIndicadoresVales() {
  const altoVentana = window.innerHeight || document.documentElement.clientHeight;
  const margenSeguro = 12;
  const fueraDePantalla = [];

  DIAS_PREMIO.forEach((dia) => {
    const tarjeta = tarjetasPorDia.get(dia);
    if (!tarjeta || !tarjeta.classList.contains('volteada')) return;

    const rect = tarjeta.getBoundingClientRect();
    const arribaFuera = rect.bottom < margenSeguro;
    const abajoFuera = rect.top > altoVentana - margenSeguro;

    if (arribaFuera || abajoFuera) {
      fueraDePantalla.push({
        dia,
        direccion: arribaFuera ? '↑' : '↓'
      });
    }
  });

  if (fueraDePantalla.length === 0) {
    barraIndicadoresVales.classList.remove('visible');
    barraIndicadoresVales.innerHTML = "";
    return;
  }

  barraIndicadoresVales.innerHTML = "";
  fueraDePantalla.forEach(({ dia, direccion }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-indicador-vale';
    btn.textContent = `🎟️ Vale Día ${dia} ${direccion}`;
    btn.setAttribute('aria-label', `Ir al vale del Día ${dia}`);
    btn.addEventListener('click', () => irATarjetaVale(dia));
    barraIndicadoresVales.appendChild(btn);
  });

  barraIndicadoresVales.classList.add('visible');
}

let rafIndicadores = null;
function programarActualizacionIndicadores() {
  if (rafIndicadores !== null) return;
  rafIndicadores = requestAnimationFrame(() => {
    rafIndicadores = null;
    actualizarIndicadoresVales();
  });
}

window.addEventListener('scroll', programarActualizacionIndicadores, { passive: true });
window.addEventListener('resize', programarActualizacionIndicadores, { passive: true });

function detenerAudiosTarjetas() {
  contenedor.querySelectorAll('.audio-dia-5, .audio-dia-24').forEach((audio) => {
    controlarAudio(audio, false);
  });
  document.getElementById('gif-santa-pantalla')?.remove();
}

function esValeDesbloqueado(dia) {
  if (!DIAS_PREMIO.includes(dia)) return false;
  if (DIAS_CADENA_11_13.includes(dia)) {
    return puedeAccederCadena(dia) && obtenerDiasCadenaResueltos().includes(dia);
  }
  return puedeAbrirTarjeta(dia);
}

function alternarTodosLosValesDesbloqueados(abrir) {
  DIAS_PREMIO.forEach((diaVale) => {
    if (!esValeDesbloqueado(diaVale)) return;
    const tarjetaVale = tarjetasPorDia.get(diaVale);
    if (tarjetaVale) {
      tarjetaVale.classList.toggle('volteada', abrir);
    }
  });
  actualizarIndicadoresVales();
}

function cerrarTodasLasTarjetas(excluirValesDesbloqueados = false) {
  contenedor.querySelectorAll('.tarjeta.volteada').forEach((t) => {
    const diaTarjeta = Number(t.dataset.dia);
    if (excluirValesDesbloqueados && esValeDesbloqueado(diaTarjeta)) return;
    t.classList.remove('volteada');
  });
  detenerAudiosTarjetas();
  actualizarIndicadoresVales();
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

// Día 6: minijuego de detener el moño en movimiento horizontal (1 ronda, dificultad extrema)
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
const VELOCIDAD_MONO_DIA_6 = 165;
const OBJETIVO_MONO_DIA_6 = 72.5;
const TOLERANCIA_MONO_DIA_6 = 2.0;
let timerDia6 = null;
let timerReintentoDia6 = null;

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

  posHorizontalMonoDia6 += direccionMonoDia6 * VELOCIDAD_MONO_DIA_6 * deltaSeg;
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
    juegoDia6Resuelto = true;
    posHorizontalMonoDia6 = OBJETIVO_MONO_DIA_6;
    renderizarMonoHorizontalDia6();
    monoMovilDia6?.classList.add('encajado');
    estadoJuegoDia6.textContent = "🎀 ¡Precisión total! El moño quedó exacto. Abriendo el Día 6...";

    timerDia6 = setTimeout(() => {
      const objetivo = tarjetaDia6Pendiente;
      cerrarJuegoDia6(false);
      if (objetivo && !objetivo.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        objetivo.classList.add('volteada');
        actualizarIndicadoresVales();
      }
    }, 850);
  } else {
    estadoJuegoDia6.textContent = posHorizontalMonoDia6 < OBJETIVO_MONO_DIA_6
      ? "¡Muy pronto! Espera un poco más a que llegue a su oreja."
      : "¡Te pasaste! Intenta detenerlo justo sobre la guía.";

    clearTimeout(timerReintentoDia6);
    timerReintentoDia6 = setTimeout(() => {
      if (!juegoDia6Resuelto && modalJuegoDia6?.classList.contains('abierta')) {
        estadoJuegoDia6.textContent = "Haz clic o toca cuando el moño pase por su oreja izquierda.";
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
  posHorizontalMonoDia6 = Math.random() < 0.5 ? 16 : 84;
  direccionMonoDia6 = posHorizontalMonoDia6 < 50 ? 1 : -1;

  monoMovilDia6?.classList.remove('encajado');
  renderizarMonoHorizontalDia6();
  estadoJuegoDia6.textContent = "Haz clic o toca cuando el moño pase por su oreja izquierda.";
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

// Día 8: transformación a sobre en el 1er clic y apertura de carta en el 2do clic
const modalCarta = document.getElementById('modal-carta');
const btnAudioCarta8 = document.getElementById('toggle-audio-carta-8');
const galeriaCrossfadeDia8 = document.getElementById('galeria-crossfade-dia-8');
const indicadoresFotosDia8 = document.getElementById('indicadores-fotos-dia-8');
const audioCarta8 = cartaDia8.audio ? new Audio() : null;

let indiceFotoActualDia8 = 0;
let intervaloCrossfadeDia8 = null;
let timerAbrirSobreDia8 = null;

function obtenerTarjetaDia8() {
  return tarjetasPorDia.get(8) || null;
}

function convertirTarjetaDia8EnSobre(tarjeta) {
  if (!tarjeta) return;
  const frente = tarjeta.querySelector('.tarjeta-frente');
  if (!frente) return;
  if (!frente.dataset.contenidoOriginal) {
    frente.dataset.contenidoOriginal = frente.innerHTML;
  }
  const candadoHtml = tarjeta.classList.contains('bloqueada') ? '<small class="candado">🔒</small>' : '';
  frente.innerHTML = `
    <div class="sobre-dia-8">
      <div class="solapa-sobre-dia-8" aria-hidden="true">
        <svg viewBox="0 0 300 110" preserveAspectRatio="none">
          <polygon points="0,0 300,0 150,96" fill="#FCF8EE" stroke="#D4B490" stroke-width="2" stroke-linejoin="round" />
        </svg>
      </div>
      <span class="sello-sobre-dia-8" aria-hidden="true">8</span>
      <span class="etiqueta-sobre-dia-8">Abrir sobre</span>
      ${candadoHtml}
    </div>
  `;
  tarjeta.classList.add('es-sobre');
  tarjeta.classList.remove('sobre-abierto');
}

function restaurarTarjetaDia8(tarjeta) {
  if (!tarjeta) return;
  clearTimeout(timerAbrirSobreDia8);
  timerAbrirSobreDia8 = null;
  const frente = tarjeta.querySelector('.tarjeta-frente');
  if (frente && frente.dataset.contenidoOriginal) {
    frente.innerHTML = frente.dataset.contenidoOriginal;
  }
  tarjeta.classList.remove('es-sobre', 'sobre-abierto');
}

function obtenerFotosDia8() {
  if (Array.isArray(cartaDia8.imagenes) && cartaDia8.imagenes.length > 0) {
    return cartaDia8.imagenes.filter((item) => item && item.src);
  }
  if (cartaDia8.imagen) {
    return [{ src: cartaDia8.imagen, alt: cartaDia8.alt || "Imagen especial para el día 8" }];
  }
  return [];
}

function detenerCrossfadeDia8() {
  if (intervaloCrossfadeDia8 !== null) {
    clearInterval(intervaloCrossfadeDia8);
    intervaloCrossfadeDia8 = null;
  }
}

function mostrarFotoDia8(indice, reiniciarTemporizador = false) {
  const fotos = galeriaCrossfadeDia8 ? Array.from(galeriaCrossfadeDia8.querySelectorAll('.foto-crossfade-dia-8')) : [];
  const puntos = indicadoresFotosDia8 ? Array.from(indicadoresFotosDia8.querySelectorAll('.punto-foto-dia-8')) : [];
  if (fotos.length === 0) return;

  indiceFotoActualDia8 = ((indice % fotos.length) + fotos.length) % fotos.length;

  fotos.forEach((img, idx) => {
    img.classList.toggle('activa', idx === indiceFotoActualDia8);
  });

  puntos.forEach((punto, idx) => {
    const activa = idx === indiceFotoActualDia8;
    punto.classList.toggle('activo', activa);
    punto.setAttribute('aria-selected', String(activa));
  });

  if (reiniciarTemporizador) {
    iniciarCrossfadeDia8();
  }
}

function iniciarCrossfadeDia8() {
  detenerCrossfadeDia8();
  const fotos = galeriaCrossfadeDia8 ? galeriaCrossfadeDia8.querySelectorAll('.foto-crossfade-dia-8') : [];
  if (fotos.length <= 1) return;

  const ms = cartaDia8.intervaloCrossfadeMs || 4200;
  intervaloCrossfadeDia8 = setInterval(() => {
    mostrarFotoDia8(indiceFotoActualDia8 + 1, false);
  }, ms);
}

function construirGaleriaDia8() {
  const cabeceraFoto = modalCarta?.querySelector('.cabecera-foto-carta');
  if (!galeriaCrossfadeDia8 || !indicadoresFotosDia8) return;

  const fotos = obtenerFotosDia8();
  galeriaCrossfadeDia8.innerHTML = "";
  indicadoresFotosDia8.innerHTML = "";

  if (fotos.length === 0) {
    if (cabeceraFoto) cabeceraFoto.style.display = "none";
    return;
  }

  if (cabeceraFoto) cabeceraFoto.style.display = "";

  fotos.forEach((foto, idx) => {
    const img = document.createElement('img');
    img.src = foto.src;
    img.alt = foto.alt || `Recuerdo ${idx + 1} del Día 8`;
    img.className = `foto-crossfade-dia-8${idx === 0 ? ' activa' : ''}`;
    galeriaCrossfadeDia8.appendChild(img);

    const punto = document.createElement('button');
    punto.type = 'button';
    punto.className = `punto-foto-dia-8${idx === 0 ? ' activo' : ''}`;
    punto.setAttribute('role', 'tab');
    punto.setAttribute('aria-label', `Ver foto ${idx + 1} de ${fotos.length}`);
    punto.setAttribute('aria-selected', String(idx === 0));
    punto.addEventListener('click', (e) => {
      e.stopPropagation();
      mostrarFotoDia8(idx, true);
    });
    indicadoresFotosDia8.appendChild(punto);
  });

  indiceFotoActualDia8 = 0;
}

function sincronizarBotonAudioCarta8() {
  if (!btnAudioCarta8) return;
  const pausado = !audioCarta8 || audioCarta8.paused;
  btnAudioCarta8.textContent = pausado ? "▶" : "⏸";
  btnAudioCarta8.setAttribute("aria-label", pausado ? "Continuar música" : "Pausar música");
  btnAudioCarta8.setAttribute("aria-pressed", String(pausado));
}

if (audioCarta8) {
  audioCarta8.preload = 'none';
  audioCarta8.addEventListener('play', sincronizarBotonAudioCarta8);
  audioCarta8.addEventListener('pause', sincronizarBotonAudioCarta8);
  audioCarta8.addEventListener('ended', sincronizarBotonAudioCarta8);
}

btnAudioCarta8?.addEventListener('click', () => {
  if (!audioCarta8 || !cartaDia8.audio) return;
  if (!audioCarta8.getAttribute('src')) {
    audioCarta8.src = cartaDia8.audio;
    audioCarta8.volume = 0.2;
  }
  if (audioCarta8.paused) {
    audioCarta8.play().catch(() => {});
  } else {
    audioCarta8.pause();
  }
  sincronizarBotonAudioCarta8();
});

function abrirCartaDia8() {
  document.getElementById('titulo-carta').textContent = cartaDia8.titulo;
  construirGaleriaDia8();

  const cuerpo = document.getElementById('cuerpo-carta');
  cuerpo.innerHTML = cartaDia8.parrafos.map((p) => `<p>${p}</p>`).join("");

  alternarModal(modalCarta, true);
  mostrarFotoDia8(0, true);

  if (audioCarta8 && cartaDia8.audio) {
    if (audioCarta8.getAttribute('src') !== cartaDia8.audio) audioCarta8.src = cartaDia8.audio;
    audioCarta8.volume = 0.2;
    audioCarta8.currentTime = 0;
    audioCarta8.play().catch(() => {});
  }
  sincronizarBotonAudioCarta8();
}

function cerrarCartaDia8() {
  detenerCrossfadeDia8();
  alternarModal(modalCarta, false);
  restaurarTarjetaDia8(obtenerTarjetaDia8());
  if (audioCarta8) {
    audioCarta8.pause();
    audioCarta8.currentTime = 0;
  }
  sincronizarBotonAudioCarta8();
}

document.getElementById('cerrar-carta')?.addEventListener('click', cerrarCartaDia8);
modalCarta?.addEventListener('click', (e) => { if (e.target === modalCarta) cerrarCartaDia8(); });

// Día 10: minijuego cortina de globos ascendente (1 sola ronda, 10 globos, movimiento horizontal)
const modalJuegoDia10 = document.getElementById('modal-juego-dia-10');
const badgeJuegoDia10 = document.getElementById('badge-juego-dia-10');
const consignaJuegoDia10 = document.getElementById('consigna-juego-dia-10');
const estadoJuegoDia10 = document.getElementById('estado-juego-dia-10');
const escenaJuegoDia10 = document.getElementById('escena-juego-dia-10');

const TIPOS_GLOBO_DIA_10 = [
  { id: "rojo", etiqueta: "ROJOS", color: "#FF5C77", simbolo: "🎈" },
  { id: "dorado", etiqueta: "DORADOS", color: "#FFD166", simbolo: "⭐" },
  { id: "menta", etiqueta: "MENTA", color: "#72EFDD", simbolo: "❄️" }
];

const OBJETIVO_ID_DIA_10 = "rojo";
const META_GLOBOS_DIA_10 = 10;
const VELOCIDAD_VERTICAL_10 = 84;
const VELOCIDAD_HORIZONTAL_10 = 42;
const MAX_GLOBOS_SIMULTANEOS_10 = 10;

let tarjetaDia10Pendiente = null;
let juegoDia10Activo = false;
let sesionJuegoDia10 = 0;
let reventadosEnRonda10 = 0;
let globosActivos10 = [];
let animFrameDia10 = null;
let ultimoTiempoDia10 = 0;
let timerSpawnDia10 = null;
let timersSpawnIniciales10 = [];
let timerCierreDia10 = null;
let timerReinicioRonda10 = null;

function limpiarTimersDia10() {
  clearTimeout(timerSpawnDia10);
  timerSpawnDia10 = null;
  clearTimeout(timerCierreDia10);
  timerCierreDia10 = null;
  clearTimeout(timerReinicioRonda10);
  timerReinicioRonda10 = null;
  timersSpawnIniciales10.forEach((id) => clearTimeout(id));
  timersSpawnIniciales10 = [];
}

function limpiarEscenaGlobos10() {
  clearTimeout(timerSpawnDia10);
  timerSpawnDia10 = null;
  timersSpawnIniciales10.forEach((id) => clearTimeout(id));
  timersSpawnIniciales10 = [];
  if (animFrameDia10 !== null) {
    cancelAnimationFrame(animFrameDia10);
    animFrameDia10 = null;
  }
  ultimoTiempoDia10 = 0;
  globosActivos10 = [];
  if (escenaJuegoDia10) escenaJuegoDia10.replaceChildren();
}

function actualizarConsignaDia10() {
  const tipoObj = TIPOS_GLOBO_DIA_10.find((t) => t.id === OBJETIVO_ID_DIA_10);
  if (badgeJuegoDia10) badgeJuegoDia10.textContent = "🎈 CORTINA DE GLOBOS";
  consignaJuegoDia10.textContent = `Revienta solo los globos ${tipoObj.etiqueta} ${tipoObj.simbolo} (${reventadosEnRonda10}/${META_GLOBOS_DIA_10})`;
}

function programarSiguienteSpawn10(sesion) {
  clearTimeout(timerSpawnDia10);
  timerSpawnDia10 = setTimeout(() => {
    if (sesion !== sesionJuegoDia10 || !juegoDia10Activo) return;
    spawnearCortinaGlobo10(sesion);
  }, 460);
}

function spawnearCortinaGlobo10(sesion) {
  if (sesion !== sesionJuegoDia10 || !juegoDia10Activo || !escenaJuegoDia10) return;

  if (globosActivos10.length < MAX_GLOBOS_SIMULTANEOS_10) {
    const objetivosEnPantalla = globosActivos10.filter((g) => g.tipo.id === OBJETIVO_ID_DIA_10).length;

    const tipoElegido = objetivosEnPantalla < 2 && Math.random() < 0.72
      ? TIPOS_GLOBO_DIA_10.find((t) => t.id === OBJETIVO_ID_DIA_10)
      : TIPOS_GLOBO_DIA_10[Math.floor(Math.random() * TIPOS_GLOBO_DIA_10.length)];

    const carriles = [18, 38, 62, 82];
    const xInicial = carriles[Math.floor(Math.random() * carriles.length)];
    const yInicial = -60;
    const dirX = Math.random() < 0.5 ? 1 : -1;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'globo-cortina-10';
    btn.style.backgroundColor = tipoElegido.color;
    btn.style.left = `${xInicial}%`;
    btn.style.bottom = `${yInicial}px`;
    btn.textContent = tipoElegido.simbolo;
    btn.setAttribute('aria-label', `Globo ${tipoElegido.etiqueta.toLowerCase()}`);

    const item = {
      el: btn,
      tipo: tipoElegido,
      x: xInicial,
      y: yInicial,
      dirX,
      velocidadY: VELOCIDAD_VERTICAL_10,
      velocidadX: VELOCIDAD_HORIZONTAL_10,
      reventado: false
    };

    btn.addEventListener('click', () => {
      if (sesion !== sesionJuegoDia10 || !juegoDia10Activo || item.reventado) return;

      if (item.tipo.id !== OBJETIVO_ID_DIA_10) {
        juegoDia10Activo = false;
        const sesionFallo = ++sesionJuegoDia10;
        limpiarEscenaGlobos10();
        estadoJuegoDia10.textContent = "¡Ese no era el indicado! Intentemos de nuevo...";
        timerReinicioRonda10 = setTimeout(() => {
          if (sesionFallo === sesionJuegoDia10 && modalJuegoDia10?.classList.contains('abierta')) {
            iniciarJuegoDia10();
          }
        }, 700);
        return;
      }

      item.reventado = true;
      reventadosEnRonda10++;
      actualizarConsignaDia10();
      btn.remove();

      if (reventadosEnRonda10 >= META_GLOBOS_DIA_10) {
        juegoDia10Activo = false;
        const sesionGanada = ++sesionJuegoDia10;
        limpiarEscenaGlobos10();
        estadoJuegoDia10.textContent = "¡Listo! Abriendo el Día 10...";
        timerCierreDia10 = setTimeout(() => {
          if (sesionGanada !== sesionJuegoDia10) return;
          const objetivo = tarjetaDia10Pendiente;
          cerrarJuegoDia10(false);
          if (objetivo && !objetivo.classList.contains('volteada')) {
            cerrarTodasLasTarjetas();
            objetivo.classList.add('volteada');
            actualizarIndicadoresVales();
          }
        }, 700);
      }
    });

    escenaJuegoDia10.appendChild(btn);
    globosActivos10.push(item);
  }

  programarSiguienteSpawn10(sesion);
}

function pasoCortinaGlobos10(timestamp) {
  const sesionActual = sesionJuegoDia10;
  if (!juegoDia10Activo) return;
  if (!ultimoTiempoDia10) ultimoTiempoDia10 = timestamp;
  const dt = Math.min((timestamp - ultimoTiempoDia10) / 1000, 0.05);
  ultimoTiempoDia10 = timestamp;

  const altoEscena = escenaJuegoDia10 ? escenaJuegoDia10.clientHeight : 310;
  const siguientes = [];

  for (const item of globosActivos10) {
    if (item.reventado) continue;
    item.y += item.velocidadY * dt;
    item.x += item.dirX * item.velocidadX * dt;

    if (item.x >= 88) {
      item.x = 88;
      item.dirX = -1;
    } else if (item.x <= 12) {
      item.x = 12;
      item.dirX = 1;
    }

    item.el.style.bottom = `${Math.round(item.y)}px`;
    item.el.style.left = `${item.x.toFixed(1)}%`;

    if (item.y > altoEscena + 20) {
      item.el.remove();
    } else {
      siguientes.push(item);
    }
  }

  globosActivos10 = siguientes;
  if (juegoDia10Activo && sesionActual === sesionJuegoDia10) {
    animFrameDia10 = requestAnimationFrame(pasoCortinaGlobos10);
  }
}

function iniciarJuegoDia10() {
  const sesion = ++sesionJuegoDia10;
  limpiarTimersDia10();
  limpiarEscenaGlobos10();

  reventadosEnRonda10 = 0;
  juegoDia10Activo = true;
  actualizarConsignaDia10();
  estadoJuegoDia10.textContent = "Toca solo los globos rojos mientras suben y se mueven a los lados.";

  for (let i = 0; i < 4; i++) {
    const idTimer = setTimeout(() => {
      if (sesion === sesionJuegoDia10 && juegoDia10Activo) {
        spawnearCortinaGlobo10(sesion);
      }
    }, i * 160);
    timersSpawnIniciales10.push(idTimer);
  }

  ultimoTiempoDia10 = 0;
  animFrameDia10 = requestAnimationFrame(pasoCortinaGlobos10);
}

function abrirJuegoDia10(tarjeta) {
  tarjetaDia10Pendiente = tarjeta;
  alternarModal(modalJuegoDia10, true);
  iniciarJuegoDia10();
}

function cerrarJuegoDia10(limpiar = true) {
  sesionJuegoDia10++;
  juegoDia10Activo = false;
  limpiarTimersDia10();
  limpiarEscenaGlobos10();
  alternarModal(modalJuegoDia10, false);
  if (limpiar) tarjetaDia10Pendiente = null;
}

document.getElementById('cerrar-juego-dia-10')?.addEventListener('click', () => cerrarJuegoDia10(true));
modalJuegoDia10?.addEventListener('click', (e) => { if (e.target === modalJuegoDia10) cerrarJuegoDia10(true); });

// Cadena Días 11, 12 y 13: preguntas secuenciales para desbloquear el siguiente día
const DIAS_CADENA_11_13 = [11, 12, 13];
const STORAGE_CADENA_11_13 = 'calendario_cadena_11_13_resueltos';

const CADENA_DIAS_11_13 = {
  11: {
    titulo: "Pregunta del Día 11",
    pregunta: "Eslabón 1/3: ¿Cuál es una palabra que me hace muy feliz?",
    respuestasValidas: ["alekey"]
  },
  12: {
    titulo: "Pregunta del Día 12",
    pregunta: "Eslabón 2/3: ¿Qué es algo que me gusta mucho recibir de ti?",
    respuestasValidas: ["abrazos", "abrazo", "un abrazo", "tus abrazos"]
  },
  13: {
    titulo: "Pregunta del Día 13",
    pregunta: "Eslabón 3/3: ¿Qué es algo que me da mucho miedo?",
    respuestasValidas: ["perderla", "perderte", "perderme", "perder tu amistad", "ya no ser tu amigo", "que ya no seamos amigos"]
  }
};

const modalCadena1113 = document.getElementById('modal-cadena-11-13');
const badgeCadena1113 = document.getElementById('badge-cadena-11-13');
const tituloCadena1113 = document.getElementById('titulo-cadena-11-13');
const preguntaCadena1113 = document.getElementById('pregunta-cadena-11-13');
const formCadena1113 = document.getElementById('form-cadena-11-13');
const inputCadena1113 = document.getElementById('respuesta-cadena-11-13');
const estadoCadena1113 = document.getElementById('estado-cadena-11-13');

let diaCadenaPendiente = null;
let tarjetaCadenaPendiente = null;

function normalizarRespuestaCadena(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

function obtenerDiasCadenaResueltos() {
  try {
    const raw = localStorage.getItem(STORAGE_CADENA_11_13);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch (_) {
    return [];
  }
}

function marcarDiaCadenaResuelto(dia) {
  const resueltos = new Set(obtenerDiasCadenaResueltos());
  resueltos.add(dia);
  try {
    localStorage.setItem(STORAGE_CADENA_11_13, JSON.stringify(Array.from(resueltos)));
  } catch (_) {}
}

function eslabonAnteriorResuelto(dia) {
  const idx = DIAS_CADENA_11_13.indexOf(dia);
  if (idx <= 0) return true;
  const diaAnterior = DIAS_CADENA_11_13[idx - 1];
  return obtenerDiasCadenaResueltos().includes(diaAnterior);
}

function puedeAccederCadena(dia) {
  return puedeAbrirTarjeta(dia) && eslabonAnteriorResuelto(dia);
}

function sincronizarEstadoVisualCadena() {
  DIAS_CADENA_11_13.forEach((dia) => {
    const tarjeta = tarjetasPorDia.get(dia);
    if (!tarjeta) return;
    const desbloqueado = puedeAccederCadena(dia);
    tarjeta.classList.toggle('bloqueada', !desbloqueado);
    const frente = tarjeta.querySelector('.tarjeta-frente');
    if (frente) {
      const candado = frente.querySelector('.candado');
      if (!desbloqueado && !candado) {
        const small = document.createElement('small');
        small.className = 'candado';
        small.textContent = '🔒';
        frente.appendChild(small);
      } else if (desbloqueado && candado) {
        candado.remove();
      }
    }
  });
}

function lanzarConfetiCadena1113() {
  document.getElementById('confeti-cadena-11-13')?.remove();

  const capa = document.createElement('div');
  capa.id = 'confeti-cadena-11-13';
  capa.setAttribute('aria-hidden', 'true');

  const colores = ['#FF5C77', '#FFD166', '#72EFDD', '#FFF2A0', '#C084FC', '#FF85B3'];
  const cantidad = window.innerWidth <= 600 ? 56 : 85;
  let duracionMaximaMs = 0;

  for (let i = 0; i < cantidad; i++) {
    const pieza = document.createElement('span');
    pieza.className = 'pieza-confeti-11-13';

    const ancho = Math.round(Math.random() * 6 + 7);
    const alto = i % 3 === 0 ? ancho : Math.round(ancho * 0.58);
    const duracionMs = Math.round(Math.random() * 1400 + 2400);
    const retrasoMs = Math.round(Math.random() * 1400);
    const derivaX = Math.round((Math.random() - 0.5) * 200);
    const rotacion = (Math.random() < 0.5 ? -1 : 1) * Math.round(Math.random() * 720 + 360);

    pieza.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    pieza.style.width = `${ancho}px`;
    pieza.style.height = `${alto}px`;
    if (i % 3 === 0) pieza.style.borderRadius = '50%';
    pieza.style.backgroundColor = colores[i % colores.length];
    pieza.style.setProperty('--deriva-x', `${derivaX}px`);
    pieza.style.setProperty('--rotacion', `${rotacion}deg`);
    pieza.style.animationDuration = `${duracionMs}ms`;
    pieza.style.animationDelay = `${retrasoMs}ms`;

    duracionMaximaMs = Math.max(duracionMaximaMs, duracionMs + retrasoMs);
    capa.appendChild(pieza);
  }

  document.body.appendChild(capa);
  setTimeout(() => capa.remove(), duracionMaximaMs + 200);
}

function abrirModalCadena(dia, tarjeta) {
  const cfg = CADENA_DIAS_11_13[dia];
  if (!cfg) return;
  diaCadenaPendiente = dia;
  tarjetaCadenaPendiente = tarjeta;

  const indice = DIAS_CADENA_11_13.indexOf(dia) + 1;
  badgeCadena1113.textContent = `🔗 CADENA ${indice}/${DIAS_CADENA_11_13.length} · DÍA ${dia}`;
  tituloCadena1113.textContent = cfg.titulo;
  preguntaCadena1113.textContent = cfg.pregunta;
  estadoCadena1113.textContent = "";
  estadoCadena1113.classList.remove('exito');
  inputCadena1113.value = "";

  alternarModal(modalCadena1113, true);
  setTimeout(() => inputCadena1113?.focus(), 60);
}

function cerrarModalCadena() {
  alternarModal(modalCadena1113, false);
  diaCadenaPendiente = null;
  tarjetaCadenaPendiente = null;
  if (estadoCadena1113) {
    estadoCadena1113.textContent = "";
    estadoCadena1113.classList.remove('exito');
  }
}

formCadena1113?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!diaCadenaPendiente) return;

  const cfg = CADENA_DIAS_11_13[diaCadenaPendiente];
  const respuestaUsuario = normalizarRespuestaCadena(inputCadena1113?.value);
  const esCorrecta = Array.isArray(cfg.respuestasValidas) &&
    cfg.respuestasValidas.some((r) => normalizarRespuestaCadena(r) === respuestaUsuario);

  if (!esCorrecta) {
    estadoCadena1113.textContent = "Respuesta incorrecta. El siguiente día sigue bloqueado, inténtalo de nuevo.";
    estadoCadena1113.classList.remove('exito');
    inputCadena1113?.focus();
    return;
  }

  const diaActual = diaCadenaPendiente;
  const tarjetaActual = tarjetaCadenaPendiente;
  marcarDiaCadenaResuelto(diaActual);
  sincronizarEstadoVisualCadena();

  const siguienteDia = DIAS_CADENA_11_13[DIAS_CADENA_11_13.indexOf(diaActual) + 1];
  estadoCadena1113.classList.add('exito');

  if (!siguienteDia) {
    lanzarConfetiCadena1113();
    estadoCadena1113.textContent =
      "¡Cadena superada! Pasaste las tres pruebas de mejor amiga. Ahora sí, abre tu sorpresa del Día 13.";
  } else {
    estadoCadena1113.textContent =
      `¡Correcto! Se desbloqueó el Día ${siguienteDia}. Abriendo Día ${diaActual}...`;
  }

  const esperaCierreMs = siguienteDia ? 3300 : 4800;

  setTimeout(() => {
    cerrarModalCadena();
    if (tarjetaActual) {
      cerrarTodasLasTarjetas();
      tarjetaActual.classList.add('volteada');
      programarActualizacionIndicadores();
    }
  }, esperaCierreMs);
});

document.getElementById('cerrar-cadena-11-13')?.addEventListener('click', cerrarModalCadena);
modalCadena1113?.addEventListener('click', (e) => { if (e.target === modalCadena1113) cerrarModalCadena(); });

// Día 15: minijuego de secuencia (3 niveles: 3, 4 y 5 pasos)
const modalJuegoDia15 = document.getElementById('modal-juego-dia-15');
const badgeJuegoDia15 = document.getElementById('badge-juego-dia-15');
const estadoJuegoDia15 = document.getElementById('estado-juego-dia-15');
const tableroJuegoDia15 = document.getElementById('tablero-juego-dia-15');
const progresoJuegoDia15 = document.getElementById('progreso-juego-dia-15');

const PADS_SECUENCIA_15 = [
  { simbolo: "🎄", nombre: "Árbol" },
  { simbolo: "⭐", nombre: "Estrella" },
  { simbolo: "❄️", nombre: "Copo" },
  { simbolo: "🔔", nombre: "Campana" }
];

const LONGITUDES_NIVEL_15 = [3, 4, 5];

let tarjetaDia15Pendiente = null;
let sesionJuegoDia15 = 0;
let nivelActualDia15 = 0;
let secuenciaActual15 = [];
let indiceEntrada15 = 0;
let aceptandoEntrada15 = false;
let botonesSecuencia15 = [];
let timersDia15 = [];

function limpiarTimersDia15() {
  timersDia15.forEach((id) => clearTimeout(id));
  timersDia15 = [];
}

function programarTimer15(fn, ms) {
  const id = setTimeout(fn, ms);
  timersDia15.push(id);
  return id;
}

function setBotonesHabilitados15(habilitado) {
  botonesSecuencia15.forEach((btn) => {
    btn.disabled = !habilitado;
  });
}

function iluminarPad15(indice, duracionMs = 360) {
  const btn = botonesSecuencia15[indice];
  if (!btn) return;
  btn.classList.add('iluminado');
  programarTimer15(() => {
    btn.classList.remove('iluminado');
  }, duracionMs);
}

function actualizarProgreso15() {
  if (!progresoJuegoDia15) return;
  progresoJuegoDia15.textContent = `Paso ${indiceEntrada15} de ${secuenciaActual15.length}`;
}

function construirPads15() {
  if (!tableroJuegoDia15) return;
  tableroJuegoDia15.innerHTML = "";
  botonesSecuencia15 = [];

  PADS_SECUENCIA_15.forEach((pad, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pad-secuencia-dia-15';
    btn.dataset.pad = String(idx);
    btn.textContent = pad.simbolo;
    btn.setAttribute('aria-label', pad.nombre);

    btn.addEventListener('click', () => manejarToquePad15(idx));
    tableroJuegoDia15.appendChild(btn);
    botonesSecuencia15.push(btn);
  });
}

function reproducirSecuenciaNivel15(sesion) {
  aceptandoEntrada15 = false;
  setBotonesHabilitados15(false);
  indiceEntrada15 = 0;
  actualizarProgreso15();
  estadoJuegoDia15.textContent = "Observa bien la secuencia...";

  const pasoIntervalo = Math.max(520, 660 - nivelActualDia15 * 60);
  const duracionLuz = Math.max(300, 390 - nivelActualDia15 * 40);

  secuenciaActual15.forEach((padIdx, paso) => {
    programarTimer15(() => {
      if (sesion !== sesionJuegoDia15 || !modalJuegoDia15?.classList.contains('abierta')) return;
      iluminarPad15(padIdx, duracionLuz);
    }, 350 + paso * pasoIntervalo);
  });

  const tiempoTotal = 350 + secuenciaActual15.length * pasoIntervalo + 120;
  programarTimer15(() => {
    if (sesion !== sesionJuegoDia15 || !modalJuegoDia15?.classList.contains('abierta')) return;
    aceptandoEntrada15 = true;
    setBotonesHabilitados15(true);
    estadoJuegoDia15.textContent = "¡Tu turno! Repite la secuencia en orden.";
  }, tiempoTotal);
}

function iniciarNivelSecuencia15(nivelIdx, sesion) {
  limpiarTimersDia15();
  nivelActualDia15 = nivelIdx;
  const longitud = LONGITUDES_NIVEL_15[nivelIdx] || 3;

  secuenciaActual15 = Array.from({ length: longitud }, () =>
    Math.floor(Math.random() * PADS_SECUENCIA_15.length)
  );
  indiceEntrada15 = 0;

  if (badgeJuegoDia15) {
    badgeJuegoDia15.textContent = `✨ SECUENCIA · NIVEL ${nivelIdx + 1}/${LONGITUDES_NIVEL_15.length}`;
  }

  reproducirSecuenciaNivel15(sesion);
}

function manejarToquePad15(idx) {
  const sesion = sesionJuegoDia15;
  if (!aceptandoEntrada15 || !modalJuegoDia15?.classList.contains('abierta')) return;

  iluminarPad15(idx, 220);

  if (idx !== secuenciaActual15[indiceEntrada15]) {
    aceptandoEntrada15 = false;
    setBotonesHabilitados15(false);
    estadoJuegoDia15.textContent = "¡Ese no era el paso! Repitamos este nivel.";
    programarTimer15(() => {
      if (sesion !== sesionJuegoDia15 || !modalJuegoDia15?.classList.contains('abierta')) return;
      reproducirSecuenciaNivel15(sesion);
    }, 850);
    return;
  }

  indiceEntrada15++;
  actualizarProgreso15();

  if (indiceEntrada15 < secuenciaActual15.length) return;

  aceptandoEntrada15 = false;
  setBotonesHabilitados15(false);

  if (nivelActualDia15 + 1 < LONGITUDES_NIVEL_15.length) {
    estadoJuegoDia15.textContent = `¡Nivel ${nivelActualDia15 + 1} superado! Viene el siguiente...`;
    programarTimer15(() => {
      if (sesion !== sesionJuegoDia15 || !modalJuegoDia15?.classList.contains('abierta')) return;
      iniciarNivelSecuencia15(nivelActualDia15 + 1, sesion);
    }, 800);
  } else {
    estadoJuegoDia15.textContent = "¡Secuencia completada! Abriendo el Día 15...";
    programarTimer15(() => {
      if (sesion !== sesionJuegoDia15) return;
      const objetivo = tarjetaDia15Pendiente;
      cerrarJuegoDia15(false);
      if (objetivo && !objetivo.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        objetivo.classList.add('volteada');
        programarActualizacionIndicadores();
      }
    }, 800);
  }
}

function abrirJuegoDia15(tarjeta) {
  const sesion = ++sesionJuegoDia15;
  tarjetaDia15Pendiente = tarjeta;
  construirPads15();
  alternarModal(modalJuegoDia15, true);
  iniciarNivelSecuencia15(0, sesion);
}

function cerrarJuegoDia15(limpiar = true) {
  sesionJuegoDia15++;
  aceptandoEntrada15 = false;
  limpiarTimersDia15();
  alternarModal(modalJuegoDia15, false);
  if (limpiar) tarjetaDia15Pendiente = null;
}

document.getElementById('cerrar-juego-dia-15')?.addEventListener('click', () => cerrarJuegoDia15(true));
modalJuegoDia15?.addEventListener('click', (e) => {
  if (e.target === modalJuegoDia15) cerrarJuegoDia15(true);
});

// Día 16: minijuego atrapa al objetivo estilo Vete a la Versh
const modalJuegoDia16 = document.getElementById('modal-juego-dia-16');
const badgeJuegoDia16 = document.getElementById('badge-juego-dia-16');
const estadoJuegoDia16 = document.getElementById('estado-juego-dia-16');
const escenaJuegoDia16 = document.getElementById('escena-juego-dia-16');

const FRASES_VERSH_GOLPE = [
  "¡Ay, mi cabeza, pendeja!",
  "¡No mames, qué pedo contigo!",
  "¡Ya párale, cabrona!",
  "¡Pácatelas, pinche manca!",
  "¡Cálmate, idiota!",
  "¡Me duele, babosa!",
  "¡Tómala por imbécil!"
];

const FRASES_VERSH_FALLO = [
  "¡Estás bien pendeja, no le atinas!",
  "¡Aquí no estoy, idiota!",
  "¡Fallaste, pinche ciega!",
  "¡Qué pedo, no le atinas, babosa!"
];

let tarjetaDia16Pendiente = null;
let juegoDia16Activo = false;
let sesionJuegoDia16 = 0;
let atrapadasDia16 = 0;
let animFrameDia16 = null;
let ultimoTiempoDia16 = 0;
let timerCambioDir16 = null;
let timerCierreDia16 = null;

let posX16 = 50;
let posY16 = 50;
let velX16 = 46;
let velY16 = 38;

function svgAvatarVersh16() {
  return `
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="42" r="26" fill="#FDE68A" stroke="#18181B" stroke-width="4" />
      <path d="M16 34 L22 14 L34 24 L42 12 L50 24 L62 15 L64 34 Z" fill="#18181B" />
      <ellipse cx="31" cy="40" rx="6" ry="7" fill="#FFFFFF" stroke="#18181B" stroke-width="3" />
      <ellipse cx="49" cy="40" rx="6" ry="7" fill="#FFFFFF" stroke="#18181B" stroke-width="3" />
      <circle cx="32" cy="41" r="2.2" fill="#18181B" />
      <circle cx="48" cy="41" r="2.2" fill="#18181B" />
      <path d="M24 31 L37 35" stroke="#18181B" stroke-width="3.5" stroke-linecap="round" />
      <path d="M56 31 L43 35" stroke="#18181B" stroke-width="3.5" stroke-linecap="round" />
      <path d="M29 54 Q40 47 51 54 Q46 62 34 62 Z" fill="#EF4444" stroke="#18181B" stroke-width="3" />
    </svg>
  `;
}

function mostrarGloboVersh16(xPct, yPct, texto) {
  if (!escenaJuegoDia16) return;
  const globo = document.createElement('span');
  globo.className = 'globo-texto-versh-16';
  globo.style.left = `${xPct.toFixed(1)}%`;
  globo.style.top = `${yPct.toFixed(1)}%`;
  globo.textContent = texto;
  escenaJuegoDia16.appendChild(globo);
  setTimeout(() => globo.remove(), 1360);
}

function actualizarMarcadorDia16() {
  if (badgeJuegoDia16) {
    badgeJuegoDia16.textContent = `💀 MODO VERSH · ${atrapadasDia16}/${dia16Config.metaAtrapadas}`;
  }
}

function impulsarVelocidadAleatoria16() {
  const factor = 1 + atrapadasDia16 * 0.14;
  const base = 44 * factor;
  const angulo = Math.random() * Math.PI * 2;
  velX16 = Math.cos(angulo) * base;
  velY16 = Math.sin(angulo) * base;
  if (Math.abs(velX16) < 18) velX16 = (velX16 < 0 ? -1 : 1) * 24 * factor;
  if (Math.abs(velY16) < 18) velY16 = (velY16 < 0 ? -1 : 1) * 24 * factor;
}

function programarCambioDireccion16(sesion) {
  clearTimeout(timerCambioDir16);
  const espera = Math.max(420, 1050 - atrapadasDia16 * 75);
  timerCambioDir16 = setTimeout(() => {
    if (sesion !== sesionJuegoDia16 || !juegoDia16Activo) return;
    impulsarVelocidadAleatoria16();
    programarCambioDireccion16(sesion);
  }, espera);
}

function limpiarJuegoDia16() {
  clearTimeout(timerCambioDir16);
  timerCambioDir16 = null;
  clearTimeout(timerCierreDia16);
  timerCierreDia16 = null;
  if (animFrameDia16 !== null) {
    cancelAnimationFrame(animFrameDia16);
    animFrameDia16 = null;
  }
  ultimoTiempoDia16 = 0;
  if (escenaJuegoDia16) escenaJuegoDia16.replaceChildren();
}

function iniciarJuegoDia16() {
  const sesion = ++sesionJuegoDia16;
  limpiarJuegoDia16();

  atrapadasDia16 = 0;
  juegoDia16Activo = true;
  posX16 = 50;
  posY16 = 50;
  actualizarMarcadorDia16();
  estadoJuegoDia16.textContent = `Atrápalo ${dia16Config.metaAtrapadas} veces. Cada golpe lo pone más rápido.`;

  const objetivo = document.createElement('button');
  objetivo.type = 'button';
  objetivo.className = 'objetivo-versh-16';
  objetivo.style.left = `${posX16}%`;
  objetivo.style.top = `${posY16}%`;
  objetivo.setAttribute('aria-label', 'Atrapar objetivo');

  if (dia16Config.imagenObjetivo) {
    const img = document.createElement('img');
    img.src = dia16Config.imagenObjetivo;
    img.alt = "Objetivo";
    img.onerror = () => {
      objetivo.innerHTML = svgAvatarVersh16();
    };
    objetivo.appendChild(img);
  } else {
    objetivo.innerHTML = svgAvatarVersh16();
  }

  objetivo.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (sesion !== sesionJuegoDia16 || !juegoDia16Activo) return;

    atrapadasDia16++;
    actualizarMarcadorDia16();

    const fraseGolpe = FRASES_VERSH_GOLPE[(atrapadasDia16 - 1) % FRASES_VERSH_GOLPE.length];
    mostrarGloboVersh16(posX16, posY16, fraseGolpe);

    if (atrapadasDia16 >= dia16Config.metaAtrapadas) {
      juegoDia16Activo = false;
      clearTimeout(timerCambioDir16);
      if (animFrameDia16 !== null) {
        cancelAnimationFrame(animFrameDia16);
        animFrameDia16 = null;
      }
      estadoJuegoDia16.textContent = "¡Lo atrapaste! Abriendo el Día 16...";
      timerCierreDia16 = setTimeout(() => {
        if (sesion !== sesionJuegoDia16) return;
        const tarjetaObj = tarjetaDia16Pendiente;
        cerrarJuegoDia16(false);
        if (tarjetaObj && !tarjetaObj.classList.contains('volteada')) {
          cerrarTodasLasTarjetas();
          tarjetaObj.classList.add('volteada');
          programarActualizacionIndicadores();
        }
      }, 750);
      return;
    }

    posX16 = Math.random() * 68 + 16;
    posY16 = Math.random() * 64 + 18;
    objetivo.style.left = `${posX16.toFixed(1)}%`;
    objetivo.style.top = `${posY16.toFixed(1)}%`;
    impulsarVelocidadAleatoria16();
    programarCambioDireccion16(sesion);
    estadoJuegoDia16.textContent = `¡Bien! Te faltan ${dia16Config.metaAtrapadas - atrapadasDia16} golpes.`;
  });

  escenaJuegoDia16.onclick = (e) => {
    if (!juegoDia16Activo || e.target === objetivo) return;
    const rect = escenaJuegoDia16.getBoundingClientRect();
    const clickXPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clickYPct = ((e.clientY - rect.top) / rect.height) * 100;
    const fraseFallo = FRASES_VERSH_FALLO[Math.floor(Math.random() * FRASES_VERSH_FALLO.length)];
    mostrarGloboVersh16(clickXPct, clickYPct, fraseFallo);
  };

  escenaJuegoDia16.appendChild(objetivo);
  impulsarVelocidadAleatoria16();
  programarCambioDireccion16(sesion);

  function moverObjetivo16(timestamp) {
    if (!juegoDia16Activo || sesion !== sesionJuegoDia16) return;
    if (!ultimoTiempoDia16) ultimoTiempoDia16 = timestamp;
    const dt = Math.min((timestamp - ultimoTiempoDia16) / 1000, 0.05);
    ultimoTiempoDia16 = timestamp;

    posX16 += velX16 * dt;
    posY16 += velY16 * dt;

    if (posX16 <= 12) {
      posX16 = 12;
      velX16 = Math.abs(velX16);
    } else if (posX16 >= 88) {
      posX16 = 88;
      velX16 = -Math.abs(velX16);
    }

    if (posY16 <= 14) {
      posY16 = 14;
      velY16 = Math.abs(velY16);
    } else if (posY16 >= 86) {
      posY16 = 86;
      velY16 = -Math.abs(velY16);
    }

    objetivo.style.left = `${posX16.toFixed(2)}%`;
    objetivo.style.top = `${posY16.toFixed(2)}%`;

    animFrameDia16 = requestAnimationFrame(moverObjetivo16);
  }

  animFrameDia16 = requestAnimationFrame(moverObjetivo16);
}

function abrirJuegoDia16(tarjeta) {
  tarjetaDia16Pendiente = tarjeta;
  alternarModal(modalJuegoDia16, true);
  iniciarJuegoDia16();
}

function cerrarJuegoDia16(limpiar = true) {
  sesionJuegoDia16++;
  juegoDia16Activo = false;
  if (escenaJuegoDia16) escenaJuegoDia16.onclick = null;
  limpiarJuegoDia16();
  alternarModal(modalJuegoDia16, false);
  if (limpiar) tarjetaDia16Pendiente = null;
}

document.getElementById('cerrar-juego-dia-16')?.addEventListener('click', () => cerrarJuegoDia16(true));
modalJuegoDia16?.addEventListener('click', (e) => {
  if (e.target === modalJuegoDia16) cerrarJuegoDia16(true);
});

// Día 18: carta de disculpas
const modalCarta18 = document.getElementById('modal-carta-18');

function abrirCartaDia18() {
  const cuerpoEl = document.getElementById('cuerpo-carta-18');
  if (cuerpoEl) cuerpoEl.innerHTML = cartaDia18.parrafos.map((p) => `<p>${p}</p>`).join("");
  alternarModal(modalCarta18, true);
}

function cerrarCartaDia18() {
  alternarModal(modalCarta18, false);
  const tarjeta18 = tarjetasPorDia.get(18);
  if (tarjeta18) {
    tarjeta18.classList.remove('volteada');
  }
  programarActualizacionIndicadores();
}

document.getElementById('cerrar-carta-18')?.addEventListener('click', cerrarCartaDia18);
modalCarta18?.addEventListener('click', (e) => {
  if (e.target === modalCarta18) cerrarCartaDia18();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modalCarta18?.classList.contains('abierta')) cerrarCartaDia18();
  if (modalJuegoDia16?.classList.contains('abierta')) cerrarJuegoDia16(true);
  if (modalJuegoDia15?.classList.contains('abierta')) cerrarJuegoDia15(true);
  if (modalCadena1113?.classList.contains('abierta')) cerrarModalCadena();
  if (modalJuegoDia10?.classList.contains('abierta')) cerrarJuegoDia10(true);
  if (modalCarta?.classList.contains('abierta')) cerrarCartaDia8();
  if (modalDia4?.classList.contains('abierta')) cerrarModalDia4();
  if (modalJuegoDia5?.classList.contains('abierta')) cerrarJuegoDia5(true);
  if (modalJuegoDia6?.classList.contains('abierta')) cerrarJuegoDia6(true);
});

// Construcción del calendario (24 días de Adviento)
frases.slice(0, 24).forEach((frase, i) => {
  const dia = i + 1;
  const esPremio = DIAS_PREMIO.includes(dia);
  const disponible = DIAS_CADENA_11_13.includes(dia)
    ? puedeAccederCadena(dia)
    : puedeAbrirTarjeta(dia);

  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta';
  tarjeta.dataset.dia = String(dia);
  if (esPremio) tarjeta.classList.add('tarjeta-premio');
  if (dia === 3) tarjeta.classList.add('tarjeta-dia-3');
  if (dia === 5) tarjeta.classList.add('tarjeta-dia-5');
  if (dia === 6) tarjeta.classList.add('tarjeta-dia-6');
  if (dia === 8) tarjeta.classList.add('tarjeta-dia-8');
  if (dia === 10) tarjeta.classList.add('tarjeta-dia-10');
  if (dia === 15) tarjeta.classList.add('tarjeta-dia-15');
  if (dia === 16) tarjeta.classList.add('tarjeta-dia-16');
  if (dia === 18) tarjeta.classList.add('tarjeta-dia-18');
  if (dia === 24) tarjeta.classList.add('tarjeta-dia-24');
  if (!disponible) tarjeta.classList.add('bloqueada');

  const inner = document.createElement('div');
  inner.className = 'tarjeta-inner';

  const frente = document.createElement('div');
  frente.className = 'tarjeta-frente';
  frente.textContent = dia;

  if (!disponible) {
    const candado = document.createElement('small');
    candado.className = 'candado';
    candado.textContent = '🔒';
    frente.appendChild(candado);
  }

  const reverso = document.createElement('div');
  reverso.className = 'tarjeta-reverso';

  const { emoji, texto } = separarEmojiYTexto(frase);
  if (emoji) {
    const fondoEmoji = document.createElement('span');
    fondoEmoji.className = 'emoji-fondo-tarjeta';
    fondoEmoji.setAttribute('aria-hidden', 'true');
    fondoEmoji.textContent = emoji;
    reverso.appendChild(fondoEmoji);
  }

  const spanTexto = document.createElement('span');
  spanTexto.textContent = texto || frase;
  reverso.appendChild(spanTexto);

  if (dia === 5) {
    if (dia5Config.imagen) {
      const img = document.createElement('img');
      img.src = dia5Config.imagen;
      img.alt = dia5Config.alt;
      img.className = 'imagen-asomada-dia-5';
      tarjeta.appendChild(img);
    }
    if (dia5Config.audio) {
      const audio = document.createElement('audio');
      audio.src = dia5Config.audio;
      audio.controls = true;
      audio.preload = 'none';
      audio.className = 'audio-dia-5';
      audio.volume = dia5Config.volumen;
      audio.addEventListener('click', (e) => e.stopPropagation());
      reverso.appendChild(audio);
    }
  }

  if (dia === 24 && dia24Config.audio) {
    const audio = document.createElement('audio');
    audio.src = dia24Config.audio;
    audio.preload = 'none';
    audio.className = 'audio-dia-24';
    reverso.appendChild(audio);
  }

  inner.appendChild(frente);
  inner.appendChild(reverso);
  tarjeta.appendChild(inner);

  tarjeta.addEventListener('click', () => {
    if (DIAS_CADENA_11_13.includes(dia)) {
      if (!puedeAbrirTarjeta(dia) || !eslabonAnteriorResuelto(dia)) {
        tarjeta.classList.remove('sacudir');
        void tarjeta.offsetWidth;
        tarjeta.classList.add('sacudir');
        return;
      }
      if (!obtenerDiasCadenaResueltos().includes(dia)) {
        cerrarTodasLasTarjetas();
        abrirModalCadena(dia, tarjeta);
        return;
      }
    } else if (!puedeAbrirTarjeta(dia)) {
      tarjeta.classList.remove('sacudir');
      void tarjeta.offsetWidth;
      tarjeta.classList.add('sacudir');
      return;
    }

    if (esValeDesbloqueado(dia)) {
      const yaEstabaAbierto = tarjeta.classList.contains('volteada');
      cerrarTodasLasTarjetas(false);
      alternarTodosLosValesDesbloqueados(!yaEstabaAbierto);
      return;
    }

    if (dia === 8) {
      if (!tarjeta.classList.contains('es-sobre')) {
        cerrarTodasLasTarjetas();
        convertirTarjetaDia8EnSobre(tarjeta);
        return;
      }
      if (tarjeta.classList.contains('sobre-abierto')) return;
      tarjeta.classList.add('sobre-abierto');
      clearTimeout(timerAbrirSobreDia8);
      timerAbrirSobreDia8 = setTimeout(() => {
        abrirCartaDia8();
      }, 280);
      return;
    }

    if (dia === 4) {
      const yaEstabaAbierta = tarjeta.classList.contains('volteada');
      cerrarTodasLasTarjetas();
      if (!yaEstabaAbierta) {
        tarjeta.classList.add('volteada');
        abrirModalDia4();
      }
      programarActualizacionIndicadores();
      return;
    }

    if (dia === 5) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        programarActualizacionIndicadores();
        return;
      }
      cerrarTodasLasTarjetas();
      abrirJuegoDia5(tarjeta);
      return;
    }

    if (dia === 6) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        programarActualizacionIndicadores();
        return;
      }
      cerrarTodasLasTarjetas();
      abrirJuegoDia6(tarjeta);
      return;
    }

    if (dia === 10) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        programarActualizacionIndicadores();
        return;
      }
      cerrarTodasLasTarjetas();
      abrirJuegoDia10(tarjeta);
      return;
    }

    if (dia === 15) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        programarActualizacionIndicadores();
        return;
      }
      cerrarTodasLasTarjetas();
      abrirJuegoDia15(tarjeta);
      return;
    }

    if (dia === 16) {
      if (tarjeta.classList.contains('volteada')) {
        cerrarTodasLasTarjetas();
        programarActualizacionIndicadores();
        return;
      }
      cerrarTodasLasTarjetas();
      abrirJuegoDia16(tarjeta);
      return;
    }

    if (dia === 18) {
      const yaEstabaAbierta = tarjeta.classList.contains('volteada');
      cerrarTodasLasTarjetas();
      if (!yaEstabaAbierta) {
        tarjeta.classList.add('volteada');
        abrirCartaDia18();
      }
      programarActualizacionIndicadores();
      return;
    }

    const yaEstabaAbierta = tarjeta.classList.contains('volteada');
    cerrarTodasLasTarjetas();
    if (!yaEstabaAbierta) {
      tarjeta.classList.add('volteada');
      if (dia === 24) {
        controlarAudio(reverso.querySelector('.audio-dia-24'), true, 1.0);
        if (dia24Config.gif) {
          document.getElementById('gif-santa-pantalla')?.remove();
          const gifSanta = document.createElement('img');
          gifSanta.id = 'gif-santa-pantalla';
          gifSanta.src = dia24Config.gif;
          gifSanta.alt = dia24Config.alt;
          gifSanta.className = 'gif-dia-24';
          document.body.appendChild(gifSanta);
          setTimeout(() => gifSanta.remove(), 3500);
        }
      }
    }
    programarActualizacionIndicadores();
  });

  contenedor.appendChild(tarjeta);
  tarjetasPorDia.set(dia, tarjeta);
});

function rellenarHuecosMovilSnoopy() {
  contenedor.querySelectorAll('.tarjeta-relleno-snoopy').forEach((el) => el.remove());
  if (!Array.isArray(GIFS_SNOOPY) || GIFS_SNOOPY.length === 0) return;

  const elementos = Array.from(contenedor.children);
  let columnaActual = 0; // 0 o 1 en grid de 2 columnas
  let indiceSnoopy = 0;

  elementos.forEach((el) => {
    const esDoble = el.classList.contains('tarjeta-dia-8') || el.classList.contains('tarjeta-dia-24');
    const span = esDoble ? 2 : 1;

    if (span === 2 && columnaActual === 1) {
      const relleno = document.createElement('div');
      relleno.className = 'tarjeta-relleno-snoopy';
      relleno.setAttribute('aria-hidden', 'true');

      const rellenoInner = document.createElement('div');
      rellenoInner.className = 'tarjeta-relleno-inner';

      const gif = document.createElement('img');
      const snoopyElegido = GIFS_SNOOPY[indiceSnoopy % GIFS_SNOOPY.length];
      indiceSnoopy++;

      gif.src = snoopyElegido.src;
      gif.alt = snoopyElegido.alt;
      gif.className = 'gif-relleno-snoopy';

      rellenoInner.appendChild(gif);
      relleno.appendChild(rellenoInner);
      contenedor.insertBefore(relleno, el);

      columnaActual = 0;
    }

    columnaActual = (columnaActual + span) % 2;
  });

  if (columnaActual === 1) {
    const rellenoFinal = document.createElement('div');
    rellenoFinal.className = 'tarjeta-relleno-snoopy';
    rellenoFinal.setAttribute('aria-hidden', 'true');

    const rellenoInner = document.createElement('div');
    rellenoInner.className = 'tarjeta-relleno-inner';

    const gif = document.createElement('img');
    const snoopyElegido = GIFS_SNOOPY[indiceSnoopy % GIFS_SNOOPY.length];
    gif.src = snoopyElegido.src;
    gif.alt = snoopyElegido.alt;
    gif.className = 'gif-relleno-snoopy';

    rellenoInner.appendChild(gif);
    rellenoFinal.appendChild(rellenoInner);
    contenedor.appendChild(rellenoFinal);
  }
}

rellenarHuecosMovilSnoopy();
sincronizarEstadoVisualCadena();
actualizarIndicadoresVales();