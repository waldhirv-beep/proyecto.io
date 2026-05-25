const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-list a');

// Abrir / Cerrar menú
navToggle.addEventListener('click', function() {
  mainNav.classList.toggle('active');
});

// Cerrar al hacer clic en enlace
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    mainNav.classList.remove('active');
  });
});