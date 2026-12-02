// 1. CONFIGURACIÓN PRINCIPAL
const FECHA_BODA = new Date("2027-02-13T14:30:00").getTime();
const TELEFONO_WHATSAPP = "5215573958069"; // Código de país + 10 dígitos

// 2. VENTANA INICIAL AZUL REY (SE QUEDA HASTA TOCAR "VER INVITACIÓN")
const splashRey = document.getElementById("splash-rey");
const btnEntrarSplash = document.getElementById("btn-entrar-splash");

btnEntrarSplash.addEventListener("click", () => {
  splashRey.classList.add("oculta");
  splashRey.setAttribute("aria-hidden", "true");
  if (!reproduciendo) {
    toggleMusica(true);
  }
});

// 3. CUENTA REGRESIVA
function actualizarContador() {
  const ahora = new Date().getTime();
  const diferencia = FECHA_BODA - ahora;

  if (diferencia <= 0) {
    document.querySelector(".contador-grid").innerHTML = "<p>¡Hoy es el gran día!</p>";
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  document.getElementById("dias").textContent = String(dias).padStart(2, "0");
  document.getElementById("horas").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
  document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}

setInterval(actualizarContador, 1000);
actualizarContador();

// 4. CONTROL DE MÚSICA
const btnMusica = document.getElementById("btn-musica");
const audioBoda = document.getElementById("audio-boda");
const iconoMusica = document.getElementById("icono-musica");
let reproduciendo = false;

function toggleMusica(forzarPlay = false) {
  if (reproduciendo && !forzarPlay) {
    audioBoda.pause();
    iconoMusica.textContent = "♫";
    reproduciendo = false;
  } else {
    audioBoda.play().then(() => {
      iconoMusica.textContent = "❚❚";
      reproduciendo = true;
    }).catch(() => {});
  }
}

btnMusica.addEventListener("click", () => toggleMusica(false));

// 5. COPIAR DIRECCIÓN
const btnCopiarDir = document.getElementById("btn-copiar-dir");
const direccionTexto = document.getElementById("direccion-jardin").textContent;
const feedbackDir = document.getElementById("feedback-dir");

btnCopiarDir.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(direccionTexto);
    feedbackDir.textContent = "¡Dirección copiada!";
    setTimeout(() => (feedbackDir.textContent = ""), 2500);
  } catch (err) {
    feedbackDir.textContent = "Mantén presionada la dirección para copiarla.";
  }
});

// 6. GALERÍA INTERACTIVA (LIGHTBOX)
const fotosBotones = document.querySelectorAll(".foto-item");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbContador = document.getElementById("lb-contador");
const btnCerrar = document.getElementById("lb-cerrar");
const btnPrev = document.getElementById("lb-prev");
const btnNext = document.getElementById("lb-next");

const rutasFotos = Array.from(fotosBotones).map((btn) => btn.querySelector("img").src);
let indiceActual = 0;

function mostrarFoto(indice) {
  indiceActual = (indice + rutasFotos.length) % rutasFotos.length;
  lbImg.src = rutasFotos[indiceActual];
  lbContador.textContent = `${indiceActual + 1} / ${rutasFotos.length}`;
  lightbox.classList.add("activo");
  lightbox.setAttribute("aria-hidden", "false");
}

function cerrarLightbox() {
  lightbox.classList.remove("activo");
  lightbox.setAttribute("aria-hidden", "true");
}

fotosBotones.forEach((btn, idx) => {
  btn.addEventListener("click", () => mostrarFoto(idx));
});

btnCerrar.addEventListener("click", cerrarLightbox);
btnPrev.addEventListener("click", () => mostrarFoto(indiceActual - 1));
btnNext.addEventListener("click", () => mostrarFoto(indiceActual + 1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) cerrarLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("activo")) return;
  if (e.key === "Escape") cerrarLightbox();
  if (e.key === "ArrowLeft") mostrarFoto(indiceActual - 1);
  if (e.key === "ArrowRight") mostrarFoto(indiceActual + 1);
});

// 7. ANIMACIONES AL HACER SCROLL + HILO ROJO CURSIVO
const secciones = document.querySelectorAll(".revelar");
const observador = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

secciones.forEach((sec) => observador.observe(sec));

// 8. ENVÍO DE CONFIRMACIÓN POR WHATSAPP
const formRsvp = document.getElementById("form-rsvp");

formRsvp.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre-invitado").value.trim();
  const asistencia = document.getElementById("asistencia").value;
  const personas = document.getElementById("num-personas").value;
  const mensaje = document.getElementById("mensaje-novios").value.trim();

  let textoWhats = `¡Hola! Soy *${nombre}*.\n`;
  textoWhats += `Confirmación: *${asistencia}*\n`;
  textoWhats += `Lugares solicitados: *${personas}*`;

  if (mensaje) {
    textoWhats += `\nMensaje: ${mensaje}`;
  }

  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(textoWhats)}`;
  window.open(url, "_blank");
});