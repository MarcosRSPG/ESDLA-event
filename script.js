// ================================================
// EFECTOS DE PARTÍCULAS DE FONDO
// ================================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Posición aleatoria
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(166, 124, 43, ${Math.random() * 0.6 + 0.4});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 5}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// ================================================
// SCROLL SUAVE Y EFECTOS DE NAVEGACIÓN
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    // Crear partículas
    createParticles();

    // Navegación suave
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offset = 80; // Altura de la navbar
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Resaltar enlace activo en navegación
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
});

// ================================================
// ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
// ================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animación especial para tarjetas
            if (entry.target.classList.contains('rule-card') ||
                entry.target.classList.contains('interest-card') ||
                entry.target.classList.contains('security-card')) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        }
    });
}, observerOptions);

// Observar elementos
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.rule-card, .interest-card, .security-card, .info-card, .stand-rule');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
});

// ================================================
// EFECTO DE PARALLAX EN EL HEADER
// ================================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
        header.style.opacity = 1 - scrolled / 500;
    }
});

// ================================================
// CONTADOR ANIMADO PARA SECCIÓN DE INFORMACIÓN
// ================================================
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ================================================
// TOOLTIP INTERACTIVO
// ================================================
const createTooltip = (text) => {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(44, 24, 16, 0.98);
        color: #f4d160;
        padding: 10px 15px;
        border-radius: 8px;
        border: 2px solid #a67c2b;
        font-size: 0.9rem;
        z-index: 9999;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
    `;
    return tooltip;
};

// ================================================
// EFECTO DE BRILLO EN TARJETAS
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.rule-card, .interest-card, .security-card, .info-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 12px 40px rgba(139, 111, 71, 0.5)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 8px 25px rgba(62, 39, 35, 0.5)';
        });
    });
});

// ================================================
// BOTÓN DE SCROLL TO TOP
// ================================================
const createScrollTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '⬆️';
    button.className = 'scroll-top-btn';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #a67c2b, #6d5333);
        color: #f5f0e8;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 20px rgba(44, 24, 16, 0.7);
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.pointerEvents = 'auto';
        } else {
            button.style.opacity = '0';
            button.style.pointerEvents = 'none';
        }
    });
    
    document.body.appendChild(button);
};

document.addEventListener('DOMContentLoaded', createScrollTopButton);

// ================================================
// EFECTO DE ESCRITURA EN EL TÍTULO
// ================================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ================================================
// CAMBIO DE COLOR DEL NAVBAR AL HACER SCROLL
// ================================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(180deg, rgba(109, 76, 65, 1) 0%, rgba(139, 111, 71, 0.98) 100%)';
        navbar.style.boxShadow = '0 4px 20px rgba(62, 39, 35, 0.7)';
    } else {
        navbar.style.background = 'linear-gradient(180deg, rgba(109, 76, 65, 0.97) 0%, rgba(139, 111, 71, 0.95) 100%)';
        navbar.style.boxShadow = '0 3px 15px rgba(62, 39, 35, 0.5)';
    }
});

// ================================================
// VALIDACIÓN Y MEJORA DEL MAPA
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    const mapIframe = document.querySelector('.map-container iframe');
    
    if (mapIframe) {
        mapIframe.addEventListener('load', () => {
            console.log('Mapa cargado correctamente');
        });
        
        mapIframe.addEventListener('error', () => {
            console.error('Error al cargar el mapa');
            const mapContainer = document.querySelector('.map-container');
            mapContainer.innerHTML = `
                <div style="padding: 50px; text-align: center; background: rgba(139, 0, 0, 0.3); border-radius: 10px;">
                    <h3 style="color: #ff4444;">Error al cargar el mapa</h3>
                    <p>Por favor, visita <a href="https://maps.google.com/?q=IFEMA+Madrid" target="_blank" style="color: #d4af37;">Google Maps</a> para obtener direcciones.</p>
                </div>
            `;
        });
    }
});

// ================================================
// ANIMACIÓN DE ENTRADA PARA TARJETAS
// ================================================
const addCardAnimations = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardEntrance {
            from {
                opacity: 0;
                transform: translateY(30px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .card-animated {
            animation: cardEntrance 0.6s ease-out forwards;
        }
        
        .nav-menu li a.active {
            color: #d4af37;
            border-color: #d4af37;
            background: rgba(212, 175, 55, 0.1);
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
};

document.addEventListener('DOMContentLoaded', addCardAnimations);

// ================================================
// INTERACCIÓN CON BOTONES
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// ================================================
// CONSOLA DE BIENVENIDA
// ================================================
console.log('%c🗡️ Bienvenido al Evento del Señor de los Anillos 🗡️', 
    'font-size: 20px; font-weight: bold; color: #f4d160; text-shadow: 2px 2px 4px #000;');
console.log('%c"Un Anillo para gobernarlos a todos..."', 
    'font-size: 14px; font-style: italic; color: #e8dcc4;');
console.log('%cDesarrollado por un fan de la Tierra Media', 
    'font-size: 12px; color: #7a9e6b;');

// ================================================
// PROTECCIÓN CONTRA CLIC DERECHO (OPCIONAL)
// ================================================
// Descomenta si quieres proteger las imágenes
/*
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
        alert('Las imágenes están protegidas');
    }
});
*/

// ================================================
// EASTER EGG - Código Konami
// ================================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        document.body.style.animation = 'rainbow 2s infinite';
        alert('🧙‍♂️ ¡Has desbloqueado el poder de Gandalf! 🧙‍♂️');
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
});

// ================================================
// CARGA DIFERIDA DE IMÁGENES
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.style.backgroundImage = `url(${img.dataset.src})`;
                    observer.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
});
