const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('#mainNav a');

if (menuToggle && mainNav) {
  function toggleMenu() {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mainNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open')) {
        toggleMenu();
      }
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const section = document.querySelector(targetId);
        if (section) {
          section.focus({ preventScroll: true });
        }
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('open')) {
      const inside = e.composedPath().includes(mainNav) || e.composedPath().includes(menuToggle);
      if (!inside) toggleMenu();
    }
  });

}

// --- HEADER SCROLL BG ---
(function() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });
})();

// --- MODAL SPOT ---
const modal = document.getElementById('modalSpot');
const video = document.getElementById('videoSpot');
const portada = document.getElementById('spotPortada');
const cerrar = modal ? modal.querySelector('.cerrar') : null;

if (modal && video && portada && cerrar) {
  function abrirModal() {
    video.src = "videos/videospot.mp4";
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
    video.play().catch(()=>{ });
  }

  function cerrarModal() {
    video.pause();
    try { video.currentTime = 0; } catch(e) {}
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
    video.src = "videospot.mp4";
  }

  portada.addEventListener('click', abrirModal);
  cerrar.addEventListener('click', cerrarModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
  video.addEventListener('ended', cerrarModal);
  // ESC key to close
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.style.display === 'flex') cerrarModal(); });
}

// MODAL DEL PDF - CON RUTA DEL PDF INCLUIDA
document.addEventListener('DOMContentLoaded', () => {
  const modalLibro = document.getElementById('modalLibro');
  const cerrarBtn = document.getElementById('cerrarLibro');
  const libroImagen = document.querySelector('.libro-placeholder');
  const visorLibro = document.getElementById('visorLibro'); // El iframe donde se muestra el PDF
  
  // RUTA DEL PDF - MODIFICA ESTA LÍNEA CON TU RUTA REAL
  const rutaPDF = 'pdf/Libro.pdf'; // Cambia esto por la ruta correcta de tu PDF
  
  if (libroImagen) {
    libroImagen.addEventListener('click', () => {
      if (modalLibro && visorLibro) {
        // AQUÍ SE CARGA EL PDF EN EL IFRAME
        visorLibro.src = rutaPDF;
        modalLibro.classList.add('open');
        document.body.classList.add('modal-open');
      }
    });
  }
  
  if (cerrarBtn) {
    cerrarBtn.addEventListener('click', () => {
      if (modalLibro && visorLibro) {
        modalLibro.classList.remove('open');
        document.body.classList.remove('modal-open');
        // Limpiar el iframe para liberar memoria
        setTimeout(() => {
          visorLibro.src = '';
        }, 300);
      }
    });
  }
  
  // Cerrar al hacer clic fuera del iframe
  if (modalLibro) {
    modalLibro.addEventListener('click', (e) => {
      if (e.target === modalLibro) {
        modalLibro.classList.remove('open');
        document.body.classList.remove('modal-open');
        if (visorLibro) {
          visorLibro.src = '';
        }
      }
    });
  }
  
  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalLibro && modalLibro.classList.contains('open')) {
      modalLibro.classList.remove('open');
      document.body.classList.remove('modal-open');
      if (visorLibro) {
        visorLibro.src = '';
      }
    }
  });
});



// --- SLIDER EQUIPO (flechas) ---
const scrollEquipo = document.getElementById('scrollEquipo');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');

if (scrollEquipo) {
  const getScrollAmount = () => {
    const card = scrollEquipo.querySelector('.eq-card');
    return card ? card.clientWidth + 24 : 320;
  };

  if (btnNext) btnNext.addEventListener('click', () => scrollEquipo.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }));
  if (btnPrev) btnPrev.addEventListener('click', () => scrollEquipo.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }));

  scrollEquipo.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') scrollEquipo.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') scrollEquipo.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });
}

const eqCards = document.querySelectorAll('.eq-card .eq-inner');
if (eqCards && eqCards.length) {
  eqCards.forEach(inner => {
    inner.parentElement.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      inner.classList.toggle('flipped');
    });

    inner.parentElement.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inner.classList.toggle('flipped');
      }
    });
  });
}

(function() {
  function handleFirstTab(e) {
    if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
    window.removeEventListener('keydown', handleFirstTab);
  }
  window.addEventListener('keydown', handleFirstTab);
})();

document.addEventListener('DOMContentLoaded', () => {
  console.log('Página "Desde la Memoria" cargada correctamente (versión responsive corregida).');
});


const webAppUrl = "https://script.google.com/macros/s/AKfycby1QZfzzOvOHnlj0Y-5ab2NTcY8aPyza9AdC-t7V78lTtep3UcknB4sgOnZoBaZVlYDSQ/exec";

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

document.querySelector(".send-btn").addEventListener("click", () => {
  const msg = document.getElementById("msg").value.trim();

  if (!msg) return alert("Escribe un mensaje antes de enviar.");

  fetch(webAppUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ msg })
  });

  screen1.classList.remove("active");
  screen1.classList.add("exit-left");

  setTimeout(() => {
    screen3.classList.add("active");
  }, 300);
});