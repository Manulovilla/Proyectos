// Efecto Sticky Header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('#main-header');
    header.classList.toggle('sticky', window.scrollY > 50);
});

// Scroll suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animación de aparición suave (Reveal effect simple)
const revealElements = document.querySelectorAll('.menu-category, .event-item');
const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = revealElements[i].getBoundingClientRect().top;
        let elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            revealElements[i].style.opacity = "1";
            revealElements[i].style.transform = "translateY(0)";
        }
    }
};

// Estilos iniciales para la animación
revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
});

window.addEventListener("scroll", revealOnScroll);