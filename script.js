const STORAGE_KEY = 'site-lang';
const SIDEBAR_STORAGE_KEY = 'sidebar-collapsed';

const translations = {
    es: {
        title: 'Alan Hergenreder',
        'nav.applications': 'Aplicaciones',
        'nav.games': 'Juegos',
        'nav.about': 'Sobre mí',
        'nav.contact': 'Contacto',
        'nav.contactSubject': 'Contacto desde la Web',
        'sections.applications.title': 'Aplicaciones',
        'sections.applications.description': 'Hice algunas herramientas básicas compatibles con Windows y Linux.',
        'sections.games.title': 'Juegos',
        'sections.games.description': 'Me gusta desarrollar juegos, pero no tengo experiencia dibujando o creando música, acá voy a poner los proyectos que vaya realizando.',
        'sections.about.title': 'Sobre mí',
        'sections.about.description': 'Soy estudiante en ciencias de la computación. <br>Me gusta el ejercicio físico, los videojuegos y el ajedrez. <br>Creo en Dios. <br>',
        'cards.crono.alt': 'Previsualización de Crono',
        'cards.crono.description': 'Cronómetro con estética de speedrun',
        'cards.joystick.alt': 'Previsualización de Joystick Viewer',
        'cards.joystick.description': 'Visualizador de inputs de joystick de ps2 y ps4',
        'cards.selex.alt': 'Previsualización de Selex',
        'cards.selex.description': 'Selector aleatorio de imágenes locales',
        'common.viewOnGithub': 'Ver en GitHub',
        'carousel.prev': 'Tarjeta anterior',
        'carousel.next': 'Tarjeta siguiente',
        'carousel.region': 'Aplicaciones',
        'sidebar.collapse': 'Ocultar barra lateral',
        'sidebar.expand': 'Mostrar barra lateral',
    },
    en: {
        title: 'Alan Hergenreder',
        'nav.applications': 'Applications',
        'nav.games': 'Games',
        'nav.about': 'About me',
        'nav.contact': 'Contact',
        'nav.contactSubject': 'Contact from the Website',
        'sections.applications.title': 'Applications',
        'sections.applications.description': 'I built some basic tools compatible with Windows and Linux.',
        'sections.games.title': 'Games',
        'sections.games.description': 'I enjoy developing games, but I have no experience drawing or creating music. I will post the projects I work on here.',
        'sections.about.title': 'About me',
        'sections.about.description': 'I am a computer science student. <br>I enjoy physical exercise, video games, and chess. <br>I believe in God. <br>',
        'cards.crono.alt': 'Crono preview',
        'cards.crono.description': 'Chronometer with speedrun aesthetics',
        'cards.joystick.alt': 'Joystick Viewer preview',
        'cards.joystick.description': 'PS2 and PS4 joystick input viewer',
        'cards.selex.alt': 'Selex preview',
        'cards.selex.description': 'Random local image picker',
        'common.viewOnGithub': 'View on GitHub',
        'carousel.prev': 'Previous card',
        'carousel.next': 'Next card',
        'carousel.region': 'Applications',
        'sidebar.collapse': 'Hide sidebar',
        'sidebar.expand': 'Show sidebar',
    },
};

function getInitialLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) return stored;
    return navigator.language.startsWith('en') ? 'en' : 'es';
}

let currentLang = getInitialLang();

function t(key) {
    return translations[currentLang][key] ?? translations.es[key] ?? key;
}

let updateMenuToggleLabel = () => {};

function applyTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
        const [attr, key] = el.dataset.i18nAttr.split(':');
        el.setAttribute(attr, t(key));
    });

    const contactLink = document.querySelector('[data-i18n-mailto]');
    if (contactLink) {
        const subject = encodeURIComponent(t('nav.contactSubject'));
        contactLink.href = `mailto:alan.hergen@gmail.com?subject=${subject}`;
    }

    document.title = t('title');

    document.querySelectorAll('.lang-btn').forEach((langBtn) => {
        langBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';
        langBtn.setAttribute('aria-label', currentLang === 'es' ? 'Switch to English' : 'Cambiar a español');
    });

    updateMenuToggleLabel();
    updateSidebarToggleLabels();
    updateCarouselLabels();
}

function setupSidebarToggle() {
    const collapseBtn = document.querySelector('.sidebar-collapse-btn');
    const expandBtn = document.querySelector('.sidebar-expand-btn');

    if (!collapseBtn || !expandBtn) return;

    function setSidebarCollapsed(collapsed) {
        if (window.innerWidth <= 900) return;

        document.body.classList.toggle('sidebar-collapsed', collapsed);
        expandBtn.hidden = !collapsed;
        collapseBtn.hidden = collapsed;
        aside.setAttribute('aria-hidden', String(collapsed));
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
        updateSidebarToggleLabels();
        window.dispatchEvent(new Event('resize'));
    }

    const aside = document.getElementById('sidebar');
    if (!aside) return;

    const isCollapsed = localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    if (isCollapsed && window.innerWidth > 900) {
        document.body.classList.add('sidebar-collapsed');
        expandBtn.hidden = false;
        collapseBtn.hidden = true;
        aside.setAttribute('aria-hidden', 'true');
    } else {
        aside.setAttribute('aria-hidden', 'false');
    }

    collapseBtn.addEventListener('click', () => setSidebarCollapsed(true));
    expandBtn.addEventListener('click', () => setSidebarCollapsed(false));

    window.addEventListener('resize', () => {
        if (window.innerWidth <= 900) {
            document.body.classList.remove('sidebar-collapsed');
            expandBtn.hidden = true;
            collapseBtn.hidden = false;
            aside.setAttribute('aria-hidden', 'false');
        } else if (localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true') {
            document.body.classList.add('sidebar-collapsed');
            expandBtn.hidden = false;
            collapseBtn.hidden = true;
            aside.setAttribute('aria-hidden', 'true');
        } else {
            expandBtn.hidden = true;
            collapseBtn.hidden = false;
            aside.setAttribute('aria-hidden', 'false');
        }
    });
}

function updateSidebarToggleLabels() {
    document.querySelector('.sidebar-collapse-btn')?.setAttribute('aria-label', t('sidebar.collapse'));
    document.querySelector('.sidebar-expand-btn')?.setAttribute('aria-label', t('sidebar.expand'));
}

function setupCardsCarousel() {
    const carousel = document.querySelector('.cards-carousel');
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const dotsContainer = document.querySelector('.carousel-dots');

    if (!carousel || !track || !prevBtn || !nextBtn || !dotsContainer) return;

    const cards = Array.from(track.querySelectorAll('.card'));
    let activeIndex = 0;

    function getCardStep() {
        const card = cards[0];
        if (!card) return track.clientWidth;
        const trackStyles = getComputedStyle(track);
        const gap = parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
        return card.offsetWidth + gap;
    }

    function getVisibleCardsCount() {
        const step = getCardStep();
        if (!step) return 1;
        return Math.max(1, Math.round(track.clientWidth / step));
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - getVisibleCardsCount());
    }

    function updateOverflowState() {
        const hasOverflow = track.scrollWidth > track.clientWidth + 2;
        carousel.classList.toggle('has-overflow', hasOverflow);
        return hasOverflow;
    }

    function updateDots() {
        dotsContainer.innerHTML = '';
        if (!updateOverflowState()) return;

        const maxIndex = getMaxIndex();
        for (let index = 0; index <= maxIndex; index += 1) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `${index + 1}`);
            dot.addEventListener('click', () => scrollToIndex(index));
            dotsContainer.appendChild(dot);
        }
        updateActiveDot();
    }

    function updateActiveDot() {
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeIndex);
            dot.setAttribute('aria-selected', String(index === activeIndex));
        });
    }

    function updateNavButtons() {
        const hasOverflow = updateOverflowState();
        prevBtn.disabled = !hasOverflow || activeIndex <= 0;
        nextBtn.disabled = !hasOverflow || activeIndex >= getMaxIndex();
    }

    function scrollToIndex(index) {
        const maxIndex = getMaxIndex();
        activeIndex = Math.max(0, Math.min(index, maxIndex));
        track.scrollTo({ left: activeIndex * getCardStep(), behavior: 'smooth' });
        updateActiveDot();
        updateNavButtons();
    }

    function syncActiveIndexFromScroll() {
        const step = getCardStep();
        if (!step) return;
        activeIndex = Math.round(track.scrollLeft / step);
        activeIndex = Math.max(0, Math.min(activeIndex, getMaxIndex()));
        updateActiveDot();
        updateNavButtons();
    }

    prevBtn.addEventListener('click', () => scrollToIndex(activeIndex - 1));
    nextBtn.addEventListener('click', () => scrollToIndex(activeIndex + 1));
    track.addEventListener('scroll', () => {
        window.requestAnimationFrame(syncActiveIndexFromScroll);
    }, { passive: true });

    track.addEventListener('wheel', (event) => {
        if (!updateOverflowState()) return;
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

        event.preventDefault();
        track.scrollLeft += event.deltaY;
    }, { passive: false });

    function refreshCarousel() {
        updateDots();
        scrollToIndex(Math.min(activeIndex, getMaxIndex()));
    }

    window.addEventListener('resize', refreshCarousel);

    if (typeof ResizeObserver !== 'undefined') {
        const resizeObserver = new ResizeObserver(() => refreshCarousel());
        resizeObserver.observe(track);
        resizeObserver.observe(carousel);
    }

    refreshCarousel();
}

function updateCarouselLabels() {
    document.querySelector('.carousel-btn-prev')?.setAttribute('aria-label', t('carousel.prev'));
    document.querySelector('.carousel-btn-next')?.setAttribute('aria-label', t('carousel.next'));
    document.querySelector('.carousel-track')?.setAttribute('aria-label', t('carousel.region'));
}

function setupMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const menuToggle = document.querySelector('.menu-toggle');
    const langBtnMobile = document.querySelector('.lang-btn-mobile');
    const langBtnSidebar = document.querySelector('.lang-btn-sidebar');

    if (!sidebar || !overlay || !menuToggle) return;

    function setMenuOpen(isOpen) {
        sidebar.classList.toggle('open', isOpen);
        overlay.classList.toggle('visible', isOpen);
        overlay.hidden = !isOpen;
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        updateMenuToggleLabel();
        menuToggle.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    updateMenuToggleLabel = () => {
        const isOpen = sidebar.classList.contains('open');
        const openLabel = currentLang === 'es' ? 'Abrir menú' : 'Open menu';
        const closeLabel = currentLang === 'es' ? 'Cerrar menú' : 'Close menu';
        menuToggle.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
    };

    menuToggle.addEventListener('click', () => setMenuOpen(!sidebar.classList.contains('open')));
    overlay.addEventListener('click', () => setMenuOpen(false));

    sidebar.querySelectorAll('nav a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    langBtnMobile?.addEventListener('click', toggleLang);
    langBtnSidebar?.addEventListener('click', toggleLang);

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setMenuOpen(false);
    });
}

function toggleLang() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem(STORAGE_KEY, currentLang);
    applyTranslations();
}

// --- Ajuste automático del ancho de la barra en PC ---
function actualizarAnchoSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    // Detectamos si la barra está oculta (por clase, atributo hidden o display)
    const estaOculta = sidebar.classList.contains('collapsed') || 
                       sidebar.hasAttribute('hidden') || 
                       window.getComputedStyle(sidebar).display === 'none';

    if (window.innerWidth >= 1024 && !estaOculta) {
        // Medimos el ancho exacto que le da el contenido (max-content)
        const anchoReal = sidebar.offsetWidth;
        // Actualizamos tu variable del body para que todo el diseño se mueva de forma exacta
        document.body.style.setProperty('--sidebar-panel-width', `${anchoReal}px`);
    } else {
        // En móvil o si está oculta, limpiamos la variable para que use tus estilos por defecto
        document.body.style.removeProperty('--sidebar-panel-width');
    }
}

// Ejecutar al cargar la página
actualizarAnchoSidebar();

// Ejecutar al cambiar el tamaño de la pantalla
window.addEventListener('resize', actualizarAnchoSidebar);

// Escucha los clicks en tus botones para recalcular el ancho justo después de que tu JS original haga su trabajo
document.querySelectorAll('.sidebar-collapse-btn, .sidebar-expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Espera 50 milisegundos a que tu script original termine de abrir/cerrar la barra para medirla
        setTimeout(actualizarAnchoSidebar, 50);
    });
});

applyTranslations();
setupMobileMenu();
setupSidebarToggle();
setupCardsCarousel();
