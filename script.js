const contenedor = document.querySelector('.contenedor');

const TU_NUMERO = "5214421391786";

// Configura aquí el contenido especial del Día 8
const cartaDia8 = {
  titulo: "Para ti, Calabaza. 💌",
  imagen: "carta-dia-8.jpg", // Cambia por el nombre exacto de tu imagen en la misma carpeta
  alt: "Imagen especial para el día 8",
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
  "💪 Eres mucho más fuerte y capaz de lo que a veces crees.",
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
  "🎅 ¡Feliz Nochebuena! Te tengo un regalo, haber cuando te lo puedo dar.",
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
  2: "¡Hola! Abrí el Día 2 del calendario, vale por un combo de Burger King con juguete de Snoopy 🍔",
  6: "¡Hola! Abrí el Día 6 del calendario, vale por una salida por café o algo rico ☕",
  9: "¡Hola! Abrí el Día 9 del calendario, vale para ir a comer sushi 🍣",
  13: "¡Hola! Abrí el Día 13 del calendario, vale por una salida al cine 🎬",
  28: "¡Hola! Abrí el Día 28 del calendario, vale para una salida a comer o hacer lo que quiera 🎟️"
};

const modalCarta = document.getElementById('modal-carta');
const btnCerrarCarta = document.getElementById('cerrar-carta');
const tituloCarta = document.getElementById('titulo-carta');
const imagenCarta = document.getElementById('imagen-carta');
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
}

function cerrarCartaDia8() {
  if (!modalCarta) return;
  modalCarta.classList.remove('abierta');
  modalCarta.setAttribute('aria-hidden', 'true');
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
  if (e.key === 'Escape' && modalCarta && modalCarta.classList.contains('abierta')) {
    cerrarCartaDia8();
  }
});

function puedeAbrirTarjeta(diaTarjeta) {
  const hoy = new Date();
  const anioActual = hoy.getFullYear(); // 2026, 2027, etc.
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

frases.forEach((frase, index) => {
  const diaTarjeta = index + 1;
  const tarjeta = document.createElement('div');
  tarjeta.classList.add('tarjeta');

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

  tarjeta.innerHTML = `
    <div class="tarjeta-inner">
      <div class="tarjeta-frente">
        <span>${diaTarjeta}</span>
        ${!disponible ? '<small class="candado">🔒</small>' : ''}
      </div>
      <div class="tarjeta-reverso">
        <p>${frase}</p>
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

    if (diaTarjeta === 8) {
      abrirCartaDia8();
      return;
    }

    tarjeta.classList.toggle('volteada');
  });

  contenedor.appendChild(tarjeta);
});
