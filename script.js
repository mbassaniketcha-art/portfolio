/**
 * PORTFOLIO - KETCHA MBASSANI
 * Scripts d'interactivité :
 * - Canvas Réseau Cyber-Or & Bokeh Ambiant avec paquets de données dorés
 * - Barre de progression or liquide & navigation active dynamique au scroll
 * - Révélations chorégraphiées et variées au défilement (IntersectionObserver)
 * - Halo lumineux doré interactif sur les cartes
 * - Défilement fluide vers les ancres de navigation
 * - Fée dorée minimaliste (guide au scroll, étincelles & retour en haut)
 */

// ==========================================================================
// 1. CANVAS RÉSEAU CYBER-OR & IMPULSIONS DE DONNÉES
// ==========================================================================
class NetworkCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.bokehOrbs = [];
        this.pulses = [];
        this.maxDistance = 155;
        this.particleCount = 55;
        this.mouse = { x: null, y: null, radius: 175 };
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.init();
        this.bindEvents();
        if (this.reducedMotion) {
            this.drawFrame();
        } else {
            this.animate();
        }
    }

    init() {
        this.resize();
        this.createParticles();
        this.createBokehOrbs();
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        this.particleCount = Math.floor((this.width * this.height) / 21000);
        if (this.particleCount > 82) this.particleCount = 82;
        if (this.particleCount < 32) this.particleCount = 32;
    }

    createParticles() {
        this.particles = [];
        const goldShades = [
            'rgba(212, 175, 55, 0.9)',   // Or métallique
            'rgba(245, 158, 11, 0.85)',  // Ambre lumineux
            'rgba(254, 240, 138, 0.95)', // Or éclatant
            'rgba(184, 134, 11, 0.8)'    // Or profond
        ];

        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.48,
                vy: (Math.random() - 0.5) * 0.48,
                radius: Math.random() * 2 + 1.2,
                color: goldShades[i % goldShades.length],
                pulseSpeed: 0.025 + Math.random() * 0.02,
                pulseVal: Math.random() * Math.PI * 2
            });
        }
    }

    createBokehOrbs() {
        this.bokehOrbs = [];
        const orbCount = this.width < 768 ? 5 : 9;
        for (let i = 0; i < orbCount; i++) {
            this.bokehOrbs.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.16,
                vy: (Math.random() - 0.5) * 0.16,
                radius: 70 + Math.random() * 90,
                alpha: 0.03 + Math.random() * 0.035
            });
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
            this.createBokehOrbs();
            if (this.reducedMotion) this.drawFrame();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    drawFrame() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        // 1. Orbes champagne ambiants lents
        for (const orb of this.bokehOrbs) {
            if (!this.reducedMotion) {
                orb.x += orb.vx;
                orb.y += orb.vy;
                if (orb.x < -orb.radius) orb.x = this.width + orb.radius;
                if (orb.x > this.width + orb.radius) orb.x = -orb.radius;
                if (orb.y < -orb.radius) orb.y = this.height + orb.radius;
                if (orb.y > this.height + orb.radius) orb.y = -orb.radius;
            }
            const grad = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
            grad.addColorStop(0, `rgba(212, 175, 55, ${orb.alpha})`);
            grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
            this.ctx.fillStyle = grad;
            this.ctx.beginPath();
            this.ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // 2. Halo interactif autour du curseur
        if (this.mouse.x !== null && !this.reducedMotion) {
            const cursorGrad = this.ctx.createRadialGradient(
                this.mouse.x, this.mouse.y, 0,
                this.mouse.x, this.mouse.y, this.mouse.radius
            );
            cursorGrad.addColorStop(0, 'rgba(212, 175, 55, 0.09)');
            cursorGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
            this.ctx.fillStyle = cursorGrad;
            this.ctx.beginPath();
            this.ctx.arc(this.mouse.x, this.mouse.y, this.mouse.radius, 0, Math.PI * 2);
            this.ctx.fill();
        }

        const baseLineColor = 'rgba(212, 175, 55, ';

        // 3. Particules et connexions réseau 100% dorées
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            if (!this.reducedMotion) {
                p.x += p.vx;
                p.y += p.vy;
                p.pulseVal += p.pulseSpeed;

                if (p.x < 0 || p.x > this.width) p.vx *= -1;
                if (p.y < 0 || p.y > this.height) p.vy *= -1;

                if (this.mouse.x !== null) {
                    const dx = p.x - this.mouse.x;
                    const dy = p.y - this.mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < this.mouse.radius && dist > 1) {
                        const force = (this.mouse.radius - dist) / this.mouse.radius;
                        p.x += (dx / dist) * force * 1.1;
                        p.y += (dy / dist) * force * 1.1;

                        // Lien doré temporaire avec le curseur
                        this.ctx.beginPath();
                        this.ctx.moveTo(p.x, p.y);
                        this.ctx.lineTo(this.mouse.x, this.mouse.y);
                        this.ctx.strokeStyle = `rgba(245, 158, 11, ${force * 0.28})`;
                        this.ctx.lineWidth = 1;
                        this.ctx.stroke();
                    }
                }
            }

            const currentRadius = p.radius + Math.sin(p.pulseVal) * 0.45;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, Math.max(0.8, currentRadius), 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 9;
            this.ctx.shadowColor = 'rgba(212, 175, 55, 0.45)';
            this.ctx.fill();
            this.ctx.shadowBlur = 0;

            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.maxDistance) {
                    const alpha = (1 - dist / this.maxDistance) * 0.34;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = baseLineColor + alpha + ')';
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();

                    // Création ponctuelle d'un paquet lumineux doré entre deux nœuds
                    if (!this.reducedMotion && this.pulses.length < 14 && Math.random() < 0.0012) {
                        this.pulses.push({ from: p, to: p2, progress: 0, speed: 0.022 + Math.random() * 0.015 });
                    }
                }
            }
        }

        // 4. Animation des paquets de données dorés sur les liens
        for (let k = this.pulses.length - 1; k >= 0; k--) {
            const pulse = this.pulses[k];
            pulse.progress += pulse.speed;
            if (pulse.progress >= 1) {
                this.pulses.splice(k, 1);
                continue;
            }
            const px = pulse.from.x + (pulse.to.x - pulse.from.x) * pulse.progress;
            const py = pulse.from.y + (pulse.to.y - pulse.from.y) * pulse.progress;

            this.ctx.beginPath();
            this.ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(253, 230, 138, 0.95)';
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = 'rgba(245, 158, 11, 0.9)';
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        }
    }

    animate() {
        this.drawFrame();
        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================================================
// 2. BARRE DE PROGRESSION & NAVIGATION ACTIVE AU SCROLL
// ==========================================================================
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    function updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        bar.style.width = ratio + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

function initActiveNav() {
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!navLinks.length) return;

    const sectionElements = Array.from(navLinks).map(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            return document.getElementById(href.substring(1));
        }
        return null;
    }).filter(Boolean);

    function setActive(targetId) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === '#' + targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    function updateActive() {
        const scrollY = window.scrollY || window.pageYOffset;
        const viewportHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // Tout en haut de page -> Accueil
        if (scrollY < 120) {
            setActive('accueil');
            return;
        }

        // Tout en bas de page -> Contact
        if ((scrollY + viewportHeight) >= (documentHeight - 70)) {
            setActive('contact');
            return;
        }

        // Ligne de mire de lecture : 35% de la hauteur de fenêtre
        const focalLine = viewportHeight * 0.35;
        let activeId = 'accueil';

        for (let i = 0; i < sectionElements.length; i++) {
            const sec = sectionElements[i];
            const rect = sec.getBoundingClientRect();
            // La section couvre la ligne de lecture de l'utilisateur
            if (rect.top <= focalLine && rect.bottom > focalLine) {
                activeId = sec.id;
                break;
            }
        }

        setActive(activeId);
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateActive();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    window.addEventListener('resize', updateActive, { passive: true });
    updateActive();
}

// ==========================================================================
// 3. RÉVÉLATIONS CHORÉGRAPHIÉES & VARIÉES AU DÉFILEMENT (SCROLL REVEAL)
// ==========================================================================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    function updateNavState() {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateNavState, { passive: true });
    updateNavState();
}

function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const targetSet = new Set();
    function register(el, variant, delayMs) {
        if (!el || targetSet.has(el)) return;
        targetSet.add(el);
        el.classList.add('reveal-ready');
        if (variant) el.classList.add(variant);
        if (delayMs) el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    }

    // En-têtes de section : filet doré depuis la gauche, titre + sous-texte en fondu montant
    document.querySelectorAll('section').forEach(section => {
        register(section.querySelector('.section-eyebrow'), 'reveal-left', 0);
        register(section.querySelector('.section-heading'), null, 70);
        register(section.querySelector('.section-subtext'), null, 130);
    });

    // Grandes cartes phares : zoom élégant
    document.querySelectorAll('.entity-info-card, .flagship-project-card, .contact-channels-card').forEach(el => {
        register(el, 'reveal-zoom', 60);
    });

    // Frise chronologique École : glissement prononcé depuis la droite en cascade + ligne dorée tracée
    document.querySelectorAll('.timeline-entry').forEach((el, index) => {
        register(el, 'reveal-timeline', Math.min(index * 130, 390));
    });

    const timelineStems = document.querySelectorAll('.timeline-stem');
    if (timelineStems.length) {
        const stemObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('stem-drawn');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        timelineStems.forEach(stem => stemObserver.observe(stem));
    }

    // Pastilles d'infos dans H3 Hitema & ABC Sécurité : cascade pop
    document.querySelectorAll('.entity-info-card').forEach(card => {
        card.querySelectorAll('.preview-status-pill').forEach((pill, index) => {
            register(pill, 'reveal-pop', 120 + index * 75);
        });
    });

    // Grilles à 2 colonnes (Compétences, Projets 2-3, Documents, Veille) : entrée symétrique gauche / droite
    document.querySelectorAll('.grid-2-cols, .watch-card-grid').forEach(grid => {
        Array.from(grid.children).forEach((card, index) => {
            const side = index % 2 === 0 ? 'reveal-left' : 'reveal-right';
            register(card, side, (index % 2) * 90);
        });
    });

    // Grilles à 3 colonnes (Présentation, Missions Entreprise) : zoom progressif
    document.querySelectorAll('.grid-3-cols').forEach(grid => {
        Array.from(grid.children).forEach((card, index) => {
            register(card, 'reveal-zoom', index * 100);
        });
    });

    // Bandeaux de catégories Projets
    document.querySelectorAll('.category-banner-header').forEach(el => {
        register(el, 'reveal-left', 0);
    });

    // Cartes individuelles restantes (SafeWalk, K-QUIZ)
    document.querySelectorAll('.luxury-card').forEach(card => {
        register(card, 'reveal-zoom', 80);
    });

    // Micro-cascades sur les pastilles Compétences, puces Veille et cartes Contact
    document.querySelectorAll('.tech-pill-group').forEach(list => {
        list.querySelectorAll('li').forEach((pill, index) => {
            register(pill, 'reveal-pop', Math.min(index * 35, 280));
        });
    });

    document.querySelectorAll('.watch-list').forEach(list => {
        list.querySelectorAll('li').forEach((item, index) => {
            register(item, 'reveal-left', 80 + index * 70);
        });
    });

    document.querySelectorAll('.contact-channels-list .channel-item').forEach((item, index) => {
        register(item, 'reveal-pop', 80 + index * 90);
    });

    // Footer
    register(document.querySelector('footer .footer-content'), null, 50);

    const targets = Array.from(targetSet);
    if (!targets.length) return;

    function revealElement(el, obs) {
        if (el.classList.contains('reveal-visible')) return;
        el.classList.add('reveal-visible');
        if (obs) obs.unobserve(el);
        const delayStr = el.style.getPropertyValue('--reveal-delay') || '0ms';
        const delayNum = parseInt(delayStr, 10) || 0;
        setTimeout(() => {
            el.classList.add('reveal-done');
        }, delayNum + 720);
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealElement(entry.target, obs);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -65px 0px'
    });

    targets.forEach(el => observer.observe(el));

    // Sécurité fin de page : garantit que Contact & Footer s'animent toujours en bas du scroll
    window.addEventListener('scroll', () => {
        if ((window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 90)) {
            targets.forEach(el => {
                if (!el.classList.contains('reveal-visible')) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight + 120) {
                        revealElement(el, observer);
                    }
                }
            });
        }
    }, { passive: true });
}

// ==========================================================================
// 4. HALO LUMINEUX DORÉ INTERACTIF SUR LES CARTES
// ==========================================================================
function initInteractiveLighting() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = document.querySelectorAll('.luxury-card, .entity-info-card, .watch-card, .contact-channels-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--mx', '-300px');
            card.style.setProperty('--my', '-300px');
        });
    });
}

// ==========================================================================
// 5. DÉFILEMENT FLUIDE
// ==========================================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================================================
// 6. FÉE DORÉE MINIMALISTE (VOL AU SCROLL, ÉTINCELLES & RETOUR EN HAUT)
// ==========================================================================
function initGoldenFairy() {
    const fairy = document.getElementById('golden-fairy-guide');
    const sparklesLayer = document.getElementById('fairy-sparkles-layer');
    const tooltip = document.getElementById('fairy-tooltip');
    if (!fairy) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentY = window.innerHeight * 0.16;
    let targetY = currentY;
    let lastScrollY = window.scrollY;
    let lastSparkleTime = 0;
    let flyStopTimer = null;
    let animFrameId = null;

    function computeTargetY() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        const minY = Math.max(96, window.innerHeight * 0.15);
        const maxY = Math.max(minY + 40, window.innerHeight - 104);
        return minY + progress * (maxY - minY);
    }

    function spawnSparkle(x, y, spread) {
        if (!sparklesLayer || reducedMotion) return;
        const dot = document.createElement('span');
        dot.className = 'fairy-sparkle';
        const size = 6 + Math.random() * 6;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${x + (Math.random() - 0.5) * 14}px`;
        dot.style.top = `${y + (Math.random() - 0.5) * 14}px`;
        dot.style.setProperty('--sx', `${(Math.random() - 0.5) * spread}px`);
        dot.style.setProperty('--sy', `${(Math.random() - 0.5) * spread}px`);
        sparklesLayer.appendChild(dot);
        setTimeout(() => dot.remove(), 880);
    }

    function stepGlide() {
        const diff = targetY - currentY;
        if (Math.abs(diff) > 0.4) {
            currentY += diff * 0.11;
            fairy.style.setProperty('--fairy-y', `${currentY.toFixed(1)}px`);
            animFrameId = requestAnimationFrame(stepGlide);
        } else {
            currentY = targetY;
            fairy.style.setProperty('--fairy-y', `${currentY.toFixed(1)}px`);
            animFrameId = null;
        }
    }

    function onScroll() {
        const scrollY = window.scrollY;
        const delta = scrollY - lastScrollY;
        lastScrollY = scrollY;

        targetY = computeTargetY();

        if (scrollY > 240) {
            fairy.classList.add('mobile-visible');
            if (tooltip) tooltip.textContent = 'Retour en haut ↑';
        } else {
            fairy.classList.remove('mobile-visible');
            if (tooltip) tooltip.textContent = 'Guide lumineux ✨';
        }

        if (reducedMotion) {
            currentY = targetY;
            fairy.style.setProperty('--fairy-y', `${currentY.toFixed(1)}px`);
            return;
        }

        if (!animFrameId) {
            animFrameId = requestAnimationFrame(stepGlide);
        }

        if (Math.abs(delta) > 2) {
            fairy.classList.add('is-flying');
            fairy.classList.toggle('flying-down', delta > 0);
            fairy.classList.toggle('flying-up', delta < 0);

            const now = Date.now();
            if (now - lastSparkleTime > 75 && window.innerWidth > 1220) {
                lastSparkleTime = now;
                const rect = fairy.getBoundingClientRect();
                spawnSparkle(rect.left + rect.width * 0.52, rect.top + rect.height * 0.62, 28);
            }

            if (flyStopTimer) clearTimeout(flyStopTimer);
            flyStopTimer = setTimeout(() => {
                fairy.classList.remove('is-flying', 'flying-down', 'flying-up');
            }, 260);
        }
    }

    // Clic sur la fée : petite pluie d'étincelles + retour fluide en haut
    fairy.addEventListener('click', () => {
        const rect = fairy.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        for (let i = 0; i < 6; i++) {
            setTimeout(() => spawnSparkle(cx, cy, 48), i * 35);
        }
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
        targetY = computeTargetY();
        currentY = targetY;
        fairy.style.setProperty('--fairy-y', `${currentY.toFixed(1)}px`);
    }, { passive: true });

    targetY = computeTargetY();
    currentY = targetY;
    fairy.style.setProperty('--fairy-y', `${currentY.toFixed(1)}px`);
    if (window.scrollY > 240) {
        fairy.classList.add('mobile-visible');
    } else if (tooltip) {
        tooltip.textContent = 'Guide lumineux ✨';
    }
}

// ==========================================================================
// 7. INITIALISATION AU CHARGEMENT DU DOM
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    new NetworkCanvas('network-canvas');
    initNavbarScroll();
    initScrollProgress();
    initActiveNav();
    initSmoothScroll();
    initScrollReveal();
    initInteractiveLighting();
    initGoldenFairy();

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
