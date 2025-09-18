// Estado global de la aplicación
const AppState = {
    kinkyPoints: 0,
    visitedLinks: new Set(),
    secretCodes: [],
    isLoaded: false,
    dailyCode: '',
    promoTimeLeft: 0
};

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    // Mostrar loader por 2 segundos
    setTimeout(() => {
        hideLoader();
        setupInteractiveElements();
        setupGamification();
        setupPromoTimer();
        setupMysteryFeatures();
        setupParticles();
        setupCustomCursor();
        animateEntrance();
    }, 2000);
}

// Ocultar loader y mostrar contenido
function hideLoader() {
    const loader = document.querySelector('.loader');
    loader.classList.add('hidden');
    AppState.isLoaded = true;
}

// Configurar elementos interactivos
function setupInteractiveElements() {
    const linkCards = document.querySelectorAll('.link-card');

    linkCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            handleLinkClick(card);
        });

        // Efectos de hover mejorados
        card.addEventListener('mouseenter', function() {
            createHoverEffect(card);
        });
    });
}

// Manejar clics en enlaces
function handleLinkClick(card) {
    const points = parseInt(card.dataset.points) || 0;
    const linkUrl = card.href;

    // Añadir puntos
    if (points > 0 && !AppState.visitedLinks.has(linkUrl)) {
        addKinkyPoints(points);
        AppState.visitedLinks.add(linkUrl);
        showPointsAnimation(card, points);
    }

    // Efecto visual de clic
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = '';
    }, 150);

    // Simular navegación (en producción, remover preventDefault y usar URLs reales)
    setTimeout(() => {
        showToast(`Conectando con ${card.querySelector('h3').textContent}...`, 'info');
    }, 300);
}

// Sistema de puntos Kinky
function addKinkyPoints(points) {
    AppState.kinkyPoints += points;
    updatePointsDisplay();
    checkRewards();

    // Animación de puntos
    animatePointsIncrease();
}

function updatePointsDisplay() {
    const pointsElement = document.getElementById('kinkyPoints');
    const pointsBar = document.querySelector('.points-fill');

    if (pointsElement) {
        // Animación de números
        animateNumber(pointsElement, AppState.kinkyPoints);
    }

    if (pointsBar) {
        const percentage = Math.min((AppState.kinkyPoints / 500) * 100, 100);
        pointsBar.style.width = `${percentage}%`;
    }
}

function animateNumber(element, targetNumber) {
    const currentNumber = parseInt(element.textContent) || 0;
    const increment = Math.ceil((targetNumber - currentNumber) / 20);
    const timer = setInterval(() => {
        const current = parseInt(element.textContent) || 0;
        if (current < targetNumber) {
            element.textContent = Math.min(current + increment, targetNumber);
        } else {
            clearInterval(timer);
        }
    }, 50);
}

function animatePointsIncrease() {
    const pointsElement = document.getElementById('kinkyPoints');
    pointsElement.style.transform = 'scale(1.2)';
    pointsElement.style.color = '#ffd700';

    setTimeout(() => {
        pointsElement.style.transform = 'scale(1)';
        pointsElement.style.color = '';
    }, 300);
}

// Sistema de recompensas
function setupGamification() {
    checkRewards();

    // Click en recompensas para mostrar progreso
    const rewardItems = document.querySelectorAll('.reward-item');
    rewardItems.forEach(item => {
        item.addEventListener('click', function() {
            const required = parseInt(item.dataset.required);
            const remaining = Math.max(0, required - AppState.kinkyPoints);

            if (remaining > 0) {
                showToast(`Te faltan ${remaining} puntos para desbloquear esta recompensa`, 'info');
            } else {
                showToast('¡Recompensa desbloqueada! 🎉', 'success');
            }
        });
    });
}

function checkRewards() {
    const rewardItems = document.querySelectorAll('.reward-item');

    rewardItems.forEach(item => {
        const required = parseInt(item.dataset.required);
        if (AppState.kinkyPoints >= required) {
            item.classList.remove('locked');
            item.classList.add('unlocked');
        }
    });
}

// Timer de promoción
function setupPromoTimer() {
    // Establecer tiempo inicial (6 horas desde ahora)
    const now = new Date().getTime();
    const promoEnd = now + (6 * 60 * 60 * 1000); // 6 horas

    updatePromoTimer(promoEnd);

    setInterval(() => {
        updatePromoTimer(promoEnd);
    }, 1000);
}

function updatePromoTimer(endTime) {
    const now = new Date().getTime();
    const timeLeft = endTime - now;

    if (timeLeft > 0) {
        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    } else {
        // Promo expirada
        document.getElementById('activePromo').style.display = 'none';
    }
}

// Funciones de misterio y easter eggs
function setupMysteryFeatures() {
    generateDailyCode();
    setupSecretInteractions();
    setupKonamiCode();
}

function generateDailyCode() {
    const today = new Date();
    const dayCode = (today.getDate() + today.getMonth() + 1).toString().padStart(2, '0');
    AppState.dailyCode = `KNK${dayCode}`;

    const codeElement = document.getElementById('dateCode');
    if (codeElement) {
        codeElement.textContent = dayCode;
    }
}

function setupSecretInteractions() {
    let clickCount = 0;
    const avatar = document.querySelector('.avatar-mystery');

    avatar.addEventListener('click', function() {
        clickCount++;

        if (clickCount === 5) {
            revealSecret();
            clickCount = 0;
        }

        // Efecto visual en cada clic
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
}

function revealSecret() {
    const secretMessages = [
        "🔮 Diana susurra: 'Los verdaderos secretos están en el Diván...'",
        "💎 Código especial desbloqueado: KINKY2024",
        "✨ Has encontrado un easter egg. +50 puntos Kinky",
        "🌙 El misterio se profundiza... ¿Has visto mis otros canales?"
    ];

    const randomMessage = secretMessages[Math.floor(Math.random() * secretMessages.length)];
    showToast(randomMessage, 'secret');

    addKinkyPoints(50);
}

// Código Konami para super secreto
function setupKonamiCode() {
    const konamiCode = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    let userInput = [];

    document.addEventListener('keydown', function(e) {
        userInput.push(e.code);

        if (userInput.length > konamiCode.length) {
            userInput.shift();
        }

        if (JSON.stringify(userInput) === JSON.stringify(konamiCode)) {
            activateKonamiSecret();
            userInput = [];
        }
    });
}

function activateKonamiSecret() {
    showToast('🎮 ¡KONAMI CODE ACTIVADO! Acceso al Círculo Secreto desbloqueado', 'konami');
    addKinkyPoints(200);

    // Efecto visual especial
    document.body.style.filter = 'hue-rotate(180deg)';
    setTimeout(() => {
        document.body.style.filter = '';
    }, 2000);
}

// Sistema de partículas mejorado
function setupParticles() {
    const particlesContainer = document.querySelector('.particles-container');

    setInterval(() => {
        if (Math.random() < 0.3) {
            createParticle(particlesContainer);
        }
    }, 3000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const emojis = ['✨', '💫', '🔮', '💎', '🌙', '💋', '🖤', '🔥'];
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(particle);

    // Remover después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 8000);
}

// Cursor personalizado
function setupCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');

    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursor.style.opacity = '1';
    });

    document.addEventListener('mousedown', function() {
        cursor.style.transform = 'scale(0.8)';
    });

    document.addEventListener('mouseup', function() {
        cursor.style.transform = 'scale(1)';
    });

    document.addEventListener('mouseleave', function() {
        cursor.style.opacity = '0';
    });
}

// Efectos visuales
function createHoverEffect(element) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '100px';
    ripple.style.height = '100px';
    ripple.style.background = 'radial-gradient(circle, rgba(255,23,68,0.3) 0%, transparent 70%)';
    ripple.style.borderRadius = '50%';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.animation = 'rippleEffect 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    element.style.position = 'relative';
    element.appendChild(ripple);

    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

function showPointsAnimation(element, points) {
    const pointsPopup = document.createElement('div');
    pointsPopup.textContent = `+${points} pts`;
    pointsPopup.style.position = 'absolute';
    pointsPopup.style.top = '10px';
    pointsPopup.style.right = '10px';
    pointsPopup.style.background = 'linear-gradient(135deg, #ffd700, #ffb300)';
    pointsPopup.style.color = 'black';
    pointsPopup.style.padding = '0.5rem 1rem';
    pointsPopup.style.borderRadius = '20px';
    pointsPopup.style.fontSize = '0.8rem';
    pointsPopup.style.fontWeight = 'bold';
    pointsPopup.style.zIndex = '1000';
    pointsPopup.style.animation = 'pointsFloat 2s ease-out forwards';

    element.style.position = 'relative';
    element.appendChild(pointsPopup);

    setTimeout(() => {
        if (pointsPopup.parentNode) {
            pointsPopup.parentNode.removeChild(pointsPopup);
        }
    }, 2000);
}

// Sistema de notificaciones/toasts
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    const styles = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        color: 'white',
        fontSize: '0.9rem',
        fontWeight: '500',
        zIndex: '10000',
        maxWidth: '300px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backdropFilter: 'blur(10px)'
    };

    const typeStyles = {
        info: { background: 'rgba(44, 62, 80, 0.9)' },
        success: { background: 'rgba(39, 174, 96, 0.9)' },
        secret: { background: 'linear-gradient(135deg, rgba(255,23,68,0.9), rgba(233,30,99,0.9))' },
        konami: { background: 'linear-gradient(135deg, rgba(156,39,176,0.9), rgba(103,58,183,0.9))' }
    };

    Object.assign(toast.style, styles, typeStyles[type]);

    document.body.appendChild(toast);

    // Animación de entrada
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);

    // Animación de salida
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Animaciones de entrada
function animateEntrance() {
    const elements = document.querySelectorAll('.link-card, .promo-card, .reward-item');

    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Agregar estilos CSS dinámicos
const dynamicStyles = `
    @keyframes rippleEffect {
        to { transform: translate(-50%, -50%) scale(4); opacity: 0; }
    }

    @keyframes pointsFloat {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-50px) scale(1.2); opacity: 0; }
    }

    .toast {
        cursor: pointer;
    }

    .toast:hover {
        transform: translateX(-10px) !important;
    }
`;

// Insertar estilos dinámicos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Funciones de utilidad
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Persistencia local (opcional)
function saveState() {
    localStorage.setItem('kinkyBiolinkState', JSON.stringify({
        kinkyPoints: AppState.kinkyPoints,
        visitedLinks: Array.from(AppState.visitedLinks),
        secretCodes: AppState.secretCodes
    }));
}

function loadState() {
    const saved = localStorage.getItem('kinkyBiolinkState');
    if (saved) {
        const state = JSON.parse(saved);
        AppState.kinkyPoints = state.kinkyPoints || 0;
        AppState.visitedLinks = new Set(state.visitedLinks || []);
        AppState.secretCodes = state.secretCodes || [];
        updatePointsDisplay();
    }
}

// Cargar estado al iniciar
document.addEventListener('DOMContentLoaded', loadState);

// Guardar estado al cambiar
window.addEventListener('beforeunload', saveState);

// Performance: Throttle de eventos costosos
const throttledMouseMove = debounce((e) => {
    // Eventos de mouse throttled si es necesario
}, 16); // ~60fps

// Exportar funciones globales para debugging (desarrollo)
if (typeof window !== 'undefined') {
    window.KinkyBiolink = {
        addPoints: addKinkyPoints,
        showToast,
        AppState,
        revealSecret
    };
}