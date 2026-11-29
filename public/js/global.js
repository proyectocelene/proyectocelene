document.addEventListener("DOMContentLoaded", function () {
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer && navbarContainer.children.length === 0) {
        navbarContainer.innerHTML = `
            <div class="nav-links is-open" id="navLinksList">
                <a href="/index.html">Inicio</a>
                <a href="/carrera.html" class="nav-pill-pink">🏃‍♀️ Carrera</a>
                <a href="/quienes-somos.html">Nosotros</a>
                <a href="/modulos1.html">Módulos</a>
                <a href="/consultorio-comunitario.html">Consultorio</a>
                <a href="/servicios.html">Servicios</a>
                <a href="/farmacia-solidaria.html">Farmacia</a>
                <a href="/unete-a-nuestro-equipo.html">Únete / Apoya</a>
                <a href="/mapa-sitio.html" class="nav-pill-yellow">🔍 Buscar</a>
            </div>
        `;
    }

    // Menú móvil colapsable
    const navToggleBtn = document.getElementById('navToggleBtn');
    const navLinksList = document.getElementById('navLinksList');
    if (navToggleBtn && navLinksList) {
        navToggleBtn.addEventListener('click', () => {
            const isOpen = navLinksList.classList.toggle('is-open');
            navToggleBtn.setAttribute('aria-expanded', String(isOpen));
            navToggleBtn.textContent = isOpen ? 'Cerrar ✕' : 'Menú ☰';
        });
    }

    // Observer global para animaciones fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0) {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { root: null, rootMargin: '0px', threshold: 0.08 });
            fadeElements.forEach(el => observer.observe(el));
        } else {
            fadeElements.forEach(el => el.classList.add('visible'));
        }
    }

    // Inyectar Botón Flotante de WhatsApp Global y su Modal accesible
    if (!document.getElementById('globalWaModal')) {
        const globalWaHTML = `
            <button type="button" class="global-wa-float" id="globalWaBtn" aria-label="Abrir contacto por WhatsApp" title="Contacto WhatsApp">
                <span aria-hidden="true">💬</span>
            </button>
            <div id="globalWaModal" class="global-wa-modal" role="dialog" aria-modal="true" aria-labelledby="gwaModalTitle" aria-hidden="true">
                <div class="global-wa-modal-content">
                    <button type="button" class="global-wa-close" id="globalWaCloseBtn" aria-label="Cerrar ventana de contacto">✕</button>
                    <h3 id="gwaModalTitle" style="font-family: 'Handlee', cursive; color:#d81b60; font-size:1.8rem; margin-top:0; margin-bottom:10px;">Contacto Celene</h3>
                    <p style="margin-bottom:15px; font-weight: 600; color: #555; font-size: 0.95rem;">Déjanos tus datos y tu duda, te responderemos a la brevedad posible.</p>
                    <label for="gwa_nombre" class="sr-only">Nombre completo</label>
                    <input type="text" id="gwa_nombre" autocomplete="name" placeholder="Tu Nombre Completo" style="width:100%; padding:10px 12px; margin-bottom:10px; border-radius:8px; border:2px solid #333; font-family:'Nunito', sans-serif; outline: none;">
                    <label for="gwa_edad" class="sr-only">Edad</label>
                    <input type="number" id="gwa_edad" inputmode="numeric" min="1" max="120" placeholder="Tu Edad" style="width:100%; padding:10px 12px; margin-bottom:10px; border-radius:8px; border:2px solid #333; font-family:'Nunito', sans-serif; outline: none;">
                    <label for="gwa_duda" class="sr-only">¿En qué te podemos ayudar?</label>
                    <textarea id="gwa_duda" rows="3" placeholder="¿En qué te podemos ayudar?" style="width:100%; padding:10px 12px; margin-bottom:15px; border-radius:8px; border:2px solid #333; font-family:'Nunito', sans-serif; outline: none; resize: vertical;"></textarea>
                    <button type="button" id="gwaSendBtn" class="btn btn-wa" style="width:100%; max-width:none; margin-bottom:0; padding:12px;">Enviar Mensaje 💬</button>
                </div>
            </div>
        `;

        const globalTopPillHTML = `
            <a href="#" class="global-top-pill" id="globalTopPill" title="Volver arriba" aria-label="Volver al inicio de la página">
                <span aria-hidden="true">⬆️</span> Inicio
            </a>
        `;

        document.body.insertAdjacentHTML('beforeend', globalWaHTML + globalTopPillHTML);
    }

    let lastWaTrigger = null;
    const waModal = document.getElementById('globalWaModal');
    const waBtn = document.getElementById('globalWaBtn');
    const waCloseBtn = document.getElementById('globalWaCloseBtn');
    const waSendBtn = document.getElementById('gwaSendBtn');

    window.openGlobalWaModal = function () {
        if (!waModal) return;
        lastWaTrigger = document.activeElement;
        waModal.style.display = 'flex';
        waModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const nameInput = document.getElementById('gwa_nombre');
        if (nameInput) nameInput.focus();
    };

    window.closeGlobalWaModal = function (event, force = false) {
        if (!waModal) return;
        if (force || (event && event.target && event.target.id === 'globalWaModal')) {
            waModal.style.display = 'none';
            waModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastWaTrigger && typeof lastWaTrigger.focus === 'function') {
                lastWaTrigger.focus();
            }
        }
    };

    window.sendGlobalWa = function () {
        const n = document.getElementById('gwa_nombre')?.value.trim() || 'No especificado';
        const e = document.getElementById('gwa_edad')?.value.trim() || '-';
        const d = document.getElementById('gwa_duda')?.value.trim() || 'Necesito más información.';

        const pageTitle = document.title;
        const pageUrl = window.location.href;

        const msg = `Hola Proyecto Celene 🌸.\nSoy *${n}* (${e} años).\n\nMe contacto desde la sección: *${pageTitle}*\nLink: ${pageUrl}\n\nMi duda es la siguiente:\n"${d}"`;
        window.open(`https://wa.me/526611044050?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        window.closeGlobalWaModal(null, true);
    };

    if (waBtn) waBtn.addEventListener('click', window.openGlobalWaModal);
    if (waCloseBtn) waCloseBtn.addEventListener('click', () => window.closeGlobalWaModal(null, true));
    if (waModal) waModal.addEventListener('click', (e) => window.closeGlobalWaModal(e));
    if (waSendBtn) waSendBtn.addEventListener('click', window.sendGlobalWa);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && waModal && waModal.style.display === 'flex') {
            window.closeGlobalWaModal(null, true);
        }
    });

    // Lógica para la píldora de Volver Arriba
    const topPill = document.getElementById('globalTopPill');
    if (topPill) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                topPill.classList.add('visible');
            } else {
                topPill.classList.remove('visible');
            }
        }, { passive: true });

        topPill.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Actualizar fecha en los botones de calendario globales
    const dateElements = document.querySelectorAll('.date-today');
    if (dateElements.length > 0) {
        const today = new Date().getDate();
        dateElements.forEach(el => el.innerText = today);
    }

    // =========================================
    // TEMA NAVIDEÑO: NIEVE, MÚSICA Y EASTER EGGS
    // =========================================
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && !document.getElementById('pcSnowLayer')) {
        const snowLayer = document.createElement('div');
        snowLayer.id = 'pcSnowLayer';
        snowLayer.className = 'pc-snow-layer';
        snowLayer.setAttribute('aria-hidden', 'true');
        const flakes = ['❄', '❅', '❆', '✨'];
        const count = window.innerWidth < 640 ? 14 : 22;
        for (let i = 0; i < count; i++) {
            const flake = document.createElement('span');
            flake.className = 'pc-snowflake';
            flake.textContent = flakes[i % flakes.length];
            flake.style.left = `${(i * (100 / count) + Math.random() * 4).toFixed(1)}vw`;
            flake.style.fontSize = `${(11 + (i % 4) * 4)}px`;
            flake.style.opacity = `${(0.45 + (i % 3) * 0.2).toFixed(2)}`;
            flake.style.animationDuration = `${(9 + (i % 6) * 2.2).toFixed(1)}s`;
            flake.style.animationDelay = `${(-(i * 1.3)).toFixed(1)}s`;
            snowLayer.appendChild(flake);
        }
        document.body.appendChild(snowLayer);
    }

    // Toast festivo reutilizable
    window.showHolidayToast = function (text) {
        let toast = document.getElementById('pcHolidayToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'pcHolidayToast';
            toast.className = 'pc-holiday-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = text;
        toast.classList.add('is-visible');
        clearTimeout(window.__pcToastTimer);
        window.__pcToastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 4200);
    };

    // Sintetizador ligero de música navideña (Web Audio API, sin MP3 externos)
    let audioCtx = null;
    let musicTimer = null;
    let isPlayingMusic = false;
    let noteIdx = 0;

    // Melodía cálida de Jingle Bells (frecuencia Hz, duración en ms)
    const jingleNotes = [
        [659.25, 240], [659.25, 240], [659.25, 480],
        [659.25, 240], [659.25, 240], [659.25, 480],
        [659.25, 240], [783.99, 240], [523.25, 340], [587.33, 160], [659.25, 680],
        [698.46, 240], [698.46, 240], [698.46, 340], [698.46, 160],
        [698.46, 240], [659.25, 240], [659.25, 240], [659.25, 160],
        [659.25, 240], [587.33, 240], [587.33, 240], [659.25, 240], [587.33, 420], [783.99, 480],
        [0, 350]
    ];

    function playChime(freq, dur) {
        if (!audioCtx || freq <= 0) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur / 1000);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + dur / 1000 + 0.02);
    }

    function stepMelody() {
        if (!isPlayingMusic) return;
        const [freq, dur] = jingleNotes[noteIdx % jingleNotes.length];
        playChime(freq, dur);
        noteIdx++;
        musicTimer = setTimeout(stepMelody, dur + 35);
    }

    if (!document.getElementById('holidayMusicBtn')) {
        const musicBtn = document.createElement('button');
        musicBtn.type = 'button';
        musicBtn.id = 'holidayMusicBtn';
        musicBtn.className = 'pc-holiday-music-btn';
        musicBtn.setAttribute('aria-pressed', 'false');
        musicBtn.setAttribute('aria-label', 'Reproducir o pausar música navideña');
        musicBtn.innerHTML = '<span aria-hidden="true">🎄</span> Música';
        document.body.appendChild(musicBtn);

        let musicClicks = 0;
        musicBtn.addEventListener('click', () => {
            musicClicks++;
            if (!audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) audioCtx = new Ctx();
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            isPlayingMusic = !isPlayingMusic;
            musicBtn.classList.toggle('is-playing', isPlayingMusic);
            musicBtn.setAttribute('aria-pressed', String(isPlayingMusic));
            musicBtn.innerHTML = isPlayingMusic ? '<span aria-hidden="true">🔔</span> Pausar' : '<span aria-hidden="true">🎄</span> Música';

            if (isPlayingMusic) {
                stepMelody();
                if (musicClicks === 3) {
                    window.triggerChristmasBurst?.('✨ ¡Modo Espíritu Navideño activado! Gracias por ser parte de Proyecto Celene. 🎁');
                }
            } else {
                clearTimeout(musicTimer);
            }
        });
    }

    // Easter Egg: ráfaga festiva y palabra secreta "navidad"
    window.triggerChristmasBurst = function (customMsg) {
        if (customMsg) window.showHolidayToast(customMsg);
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'running') {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
                setTimeout(() => playChime(f, 260), idx * 90);
            });
        }
        if (prefersReducedMotion) return;
        const icons = ['❄️', '🎄', '⭐', '🎁', '🎀', '✨'];
        for (let i = 0; i < 18; i++) {
            const p = document.createElement('span');
            p.textContent = icons[i % icons.length];
            p.setAttribute('aria-hidden', 'true');
            p.style.cssText = `position:fixed;left:${(10 + Math.random() * 80).toFixed(1)}vw;top:-30px;font-size:${18 + (i % 3) * 6}px;z-index:10002;pointer-events:none;transition:transform 1.8s cubic-bezier(0.23,1,0.32,1),opacity 1.8s ease;`;
            document.body.appendChild(p);
            requestAnimationFrame(() => {
                p.style.transform = `translateY(${window.innerHeight + 60}px) rotate(${(Math.random() * 360 - 180).toFixed(0)}deg)`;
                p.style.opacity = '0';
            });
            setTimeout(() => p.remove(), 1900);
        }
    };

    let secretBuffer = '';
    document.addEventListener('keydown', (e) => {
        if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
        if (e.key && e.key.length === 1) {
            secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-7);
            if (secretBuffer === 'navidad') {
                secretBuffer = '';
                window.triggerChristmasBurst('🎅 ¡Felices Fiestas! Que esta Navidad traiga salud, paz y esperanza. 🌸');
            }
        }
    });
});
