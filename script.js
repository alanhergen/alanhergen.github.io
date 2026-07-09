const STORAGE_KEY = 'site-lang';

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

applyTranslations();
setupMobileMenu();
