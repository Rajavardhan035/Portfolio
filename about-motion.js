(() => {
    const PORTRAIT_ASPECT = 1159 / 1358;
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const stage = document.getElementById('heroAboutStage');
    const home = document.getElementById('home');
    const about = document.getElementById('about');
    const heroBounds = document.getElementById('heroPortraitBounds');
    const heroAnchor = document.getElementById('heroPortraitAnchor');
    const aboutPortrait = document.getElementById('about-portrait');
    const portraitLayer = document.getElementById('stagePortraitLayer');
    const portraitImg = document.getElementById('stagePortraitImg');

    if (!stage || !home || !about || !heroBounds || !heroAnchor || !aboutPortrait || !portraitLayer || !portraitImg) {
        return;
    }

    const heroBg = home.querySelector('.hero-bg-layer');
    const heroMarquee = home.querySelector('.hero-marquee-layer');
    const heroRule = home.querySelector('.hero-rule-layer');
    const heroHeader = home.querySelector('.hero-header-layer');
    const heroFooter = home.querySelector('.hero-footer-layer');

    const aboutIndex = about.querySelector('.editorial-index');
    const maskInners = about.querySelectorAll('.about-mask-inner');
    const bioPara = document.getElementById('charRevealParagraph');
    const statCards = about.querySelectorAll('.about-stat-card');
    const ctaWrap = about.querySelector('.about-cta-wrap');

    let timeline = null;
    let stageTrigger = null;
    let metrics = null;
    let fallbackAboutImg = null;
    let refreshListenerAttached = false;

    const portraitState = {
        pathT: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1
    };

    function getScrollDistance() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        if (vw < 768) return Math.round(vh * 1.9);
        if (vw < 1024) return Math.round(vh * 2.2);
        return Math.round(vh * 2.6);
    }

    function computeHeroBox() {
        const stageRect = stage.getBoundingClientRect();
        const boundsRect = heroBounds.getBoundingClientRect();

        let width = boundsRect.height * PORTRAIT_ASPECT;
        let height = boundsRect.height;
        if (width > boundsRect.width) {
            width = boundsRect.width;
            height = width / PORTRAIT_ASPECT;
        }

        const left = boundsRect.left - stageRect.left + (boundsRect.width - width) / 2;
        const top = boundsRect.bottom - stageRect.top - height;

        return { left, top, width, height, stageWidth: stageRect.width, stageHeight: stageRect.height };
    }

    function measurePortraitMetrics() {
        const box = computeHeroBox();

        heroAnchor.style.width = `${box.width}px`;
        heroAnchor.style.height = `${box.height}px`;

        portraitLayer.style.left = `${box.left}px`;
        portraitLayer.style.top = `${box.top}px`;
        portraitLayer.style.width = `${box.width}px`;
        portraitLayer.style.height = `${box.height}px`;

        const anchorRect = heroAnchor.getBoundingClientRect();
        const targetRect = aboutPortrait.getBoundingClientRect();

        let endX = (targetRect.left + targetRect.width / 2) - (anchorRect.left + anchorRect.width / 2);
        let endY = (targetRect.top + targetRect.height / 2) - (anchorRect.top + anchorRect.height / 2);
        let endScale = anchorRect.width > 0 ? targetRect.width / anchorRect.width : 0.65;

        if (window.Flip && anchorRect.width > 0 && targetRect.width > 0) {
            const fitVars = window.Flip.fit(heroAnchor, aboutPortrait, { scale: true, getVars: true });
            if (fitVars && Number.isFinite(fitVars.x) && Number.isFinite(fitVars.y) && Number.isFinite(fitVars.scaleX)) {
                endX = fitVars.x;
                endY = fitVars.y;
                endScale = fitVars.scaleX;
            }
        }

        // Smooth curved diagonal Bezier control point
        const hasHorizontalShift = Math.abs(endX) > 40;
        const ctrlX = hasHorizontalShift
            ? endX * 0.24
            : Math.min(54, box.stageWidth * 0.13);
        const ctrlY = hasHorizontalShift
            ? Math.min(0, endY * 0.45) - Math.min(115, box.stageHeight * 0.14)
            : endY * 0.46;

        return { endX, endY, endScale, ctrlX, ctrlY };
    }

    function applyPortraitTransform() {
        if (!metrics) return;
        const t = Math.max(0, Math.min(1, portraitState.pathT));
        const oneMinusT = 1 - t;

        // Quadratic Bezier curve from (0, 0) through (ctrlX, ctrlY) to (endX, endY)
        const x = 2 * oneMinusT * t * metrics.ctrlX + t * t * metrics.endX;
        const y = 2 * oneMinusT * t * metrics.ctrlY + t * t * metrics.endY;

        window.gsap.set(portraitImg, {
            x,
            y,
            scale: portraitState.scale,
            rotateY: portraitState.rotateY,
            rotateZ: portraitState.rotateZ,
            transformPerspective: 1800,
            transformOrigin: '50% 50%',
            force3D: true
        });
    }

    let heroCssAnimsCleared = false;
    function clearHeroCssAnims() {
        if (heroCssAnimsCleared) return;
        heroCssAnimsCleared = true;
        [heroBg, heroMarquee, heroRule, heroHeader, heroFooter, portraitLayer].filter(Boolean).forEach((el) => {
            el.style.animation = 'none';
        });
        portraitLayer.style.opacity = '1';
        portraitLayer.style.transform = 'none';
    }

    function teardownMotion() {
        if (timeline) {
            timeline.kill();
            timeline = null;
        }
        if (stageTrigger) {
            stageTrigger.kill();
            stageTrigger = null;
        }
        stage.classList.remove('is-pinned-stage');
        stage.classList.add('is-static-stage');

        const clearTargets = [
            portraitImg, about, aboutIndex, bioPara, ctaWrap,
            heroBg, heroMarquee, heroRule, heroHeader, heroFooter,
            ...maskInners, ...statCards
        ].filter(Boolean);

        if (window.gsap) {
            window.gsap.set(clearTargets, { clearProps: 'all' });
        }

        home.style.pointerEvents = 'auto';
        about.style.pointerEvents = 'auto';

        const box = computeHeroBox();
        heroAnchor.style.width = `${box.width}px`;
        heroAnchor.style.height = `${box.height}px`;
        portraitLayer.style.left = `${box.left}px`;
        portraitLayer.style.top = `${box.top}px`;
        portraitLayer.style.width = `${box.width}px`;
        portraitLayer.style.height = `${box.height}px`;

        if (!fallbackAboutImg) {
            fallbackAboutImg = document.createElement('img');
            fallbackAboutImg.src = 'mypic.png';
            fallbackAboutImg.alt = 'Rajavardhan Perugu';
            aboutPortrait.appendChild(fallbackAboutImg);
        }
    }

    function setupMotion() {
        if (reducedQuery.matches || !window.gsap || !window.ScrollTrigger) {
            teardownMotion();
            return;
        }

        if (fallbackAboutImg && fallbackAboutImg.parentNode) {
            fallbackAboutImg.parentNode.removeChild(fallbackAboutImg);
            fallbackAboutImg = null;
        }

        if (timeline) {
            timeline.kill();
            timeline = null;
        }
        if (stageTrigger) {
            stageTrigger.kill();
            stageTrigger = null;
        }

        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (window.Flip) {
            gsap.registerPlugin(ScrollTrigger, window.Flip);
        } else {
            gsap.registerPlugin(ScrollTrigger);
        }

        stage.classList.remove('is-static-stage');
        stage.classList.add('is-pinned-stage');

        // Initial states at progress = 0
        gsap.set(about, { opacity: 0, pointerEvents: 'none' });
        if (aboutIndex) gsap.set(aboutIndex, { opacity: 0, y: -10 });
        if (maskInners.length) gsap.set(maskInners, { yPercent: 115, opacity: 0 });
        if (bioPara) gsap.set(bioPara, { opacity: 0, y: 26 });
        if (statCards.length) gsap.set(statCards, { opacity: 0, y: 26 });
        if (ctaWrap) gsap.set(ctaWrap, { opacity: 0, y: 24 });

        gsap.set([heroBg, heroMarquee, heroHeader, heroFooter].filter(Boolean), {
            opacity: 1,
            y: 0,
            scale: 1
        });
        if (heroRule) gsap.set(heroRule, { opacity: 1, scaleX: 1, transformOrigin: 'center center' });

        portraitState.pathT = 0;
        portraitState.rotateY = 0;
        portraitState.rotateZ = 0;
        portraitState.scale = 1;

        metrics = measurePortraitMetrics();
        applyPortraitTransform();

        if (window.scrollY > 10) {
            clearHeroCssAnims();
        }

        timeline = gsap.timeline({
            defaults: { ease: 'none' },
            onUpdate: applyPortraitTransform
        });

        // ---------------------------------------------------------------
        // STAGE 1 (0% -> 20%): Pin hero, begin 3D portrait rotation, fade hero typography
        // ---------------------------------------------------------------
        timeline.to(portraitState, {
            pathT: 0.04,
            rotateY: 36,
            rotateZ: -4.5,
            scale: () => gsap.utils.interpolate(1, metrics.endScale, 0.24),
            duration: 0.20,
            ease: 'sine.inOut'
        }, 0);

        if (heroMarquee) {
            timeline.to(heroMarquee, { opacity: 0, y: -28, scale: 0.96, duration: 0.20, ease: 'power2.out' }, 0);
        }
        if (heroRule) {
            timeline.to(heroRule, { opacity: 0, scaleX: 0.35, duration: 0.16, ease: 'power2.out' }, 0);
        }
        if (heroHeader) {
            timeline.to(heroHeader, { opacity: 0, y: -16, duration: 0.18, ease: 'power2.out' }, 0);
        }
        if (heroFooter) {
            timeline.to(heroFooter, { opacity: 0, y: 16, duration: 0.18, ease: 'power2.out' }, 0);
        }

        // ---------------------------------------------------------------
        // STAGE 2 (20% -> 60%): Revolve 3D portrait along curved path, reveal About background
        // ---------------------------------------------------------------
        timeline.to(portraitState, {
            pathT: 0.72,
            rotateY: 270,
            rotateZ: 3.5,
            scale: () => gsap.utils.interpolate(1, metrics.endScale, 0.68),
            duration: 0.40,
            ease: 'sine.inOut'
        }, 0.20);

        timeline.to(about, { opacity: 1, duration: 0.38, ease: 'power1.inOut' }, 0.20);
        if (heroBg) {
            timeline.to(heroBg, { opacity: 0, duration: 0.38, ease: 'power1.inOut' }, 0.20);
        }
        if (aboutIndex) {
            timeline.to(aboutIndex, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, 0.36);
        }

        // ---------------------------------------------------------------
        // STAGE 3 (60% -> 85%): Complete 360° rotation, settle into left slot, masked heading reveal
        // ---------------------------------------------------------------
        timeline.to(portraitState, {
            pathT: 1,
            rotateY: 360,
            rotateZ: 0,
            scale: () => metrics.endScale,
            duration: 0.25,
            ease: 'power2.out'
        }, 0.60);

        if (maskInners.length) {
            timeline.to(maskInners, {
                yPercent: 0,
                opacity: 1,
                duration: 0.19,
                stagger: 0.04,
                ease: 'power3.out'
            }, 0.62);
        }

        // ---------------------------------------------------------------
        // STAGE 4 (85% -> 100%): Staggered fade-up of bio, stat cards & CTA, then release pin
        // ---------------------------------------------------------------
        if (bioPara) {
            timeline.to(bioPara, { opacity: 1, y: 0, duration: 0.07, ease: 'power3.out' }, 0.85);
        }
        if (statCards.length) {
            timeline.to(statCards, {
                opacity: 1,
                y: 0,
                duration: 0.07,
                stagger: 0.015,
                ease: 'power3.out'
            }, 0.87);
        }
        if (ctaWrap) {
            timeline.to(ctaWrap, { opacity: 1, y: 0, duration: 0.06, ease: 'power3.out' }, 0.91);
        }
        timeline.to({}, { duration: 0.03 }, 0.97);

        stageTrigger = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            animation: timeline,
            onUpdate: (self) => {
                const p = self.progress;
                if (p > 0.002) {
                    clearHeroCssAnims();
                }
                home.style.pointerEvents = p < 0.18 ? 'auto' : 'none';
                about.style.pointerEvents = p > 0.65 ? 'auto' : 'none';
            }
        });

        if (!refreshListenerAttached) {
            refreshListenerAttached = true;
            ScrollTrigger.addEventListener('refreshInit', () => {
                if (!reducedQuery.matches && stage.classList.contains('is-pinned-stage')) {
                    metrics = measurePortraitMetrics();
                }
            });
        }
    }

    // Smoothly scroll to revealed About Me state when clicking Story / #about links
    document.querySelectorAll('a[href="#about"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (reducedQuery.matches || !stageTrigger) return;
            e.preventDefault();
            const targetY = stageTrigger.start + (stageTrigger.end - stageTrigger.start) * 0.99;
            if (window.portfolioLenis) {
                window.portfolioLenis.scrollTo(targetY);
            } else {
                window.scrollTo({ top: targetY, behavior: 'smooth' });
            }
        });
    });

    function init() {
        setupMotion();
        if (window.ScrollTrigger && !reducedQuery.matches) {
            window.ScrollTrigger.refresh();
        }
        if (window.location.hash === '#about' && stageTrigger && !reducedQuery.matches) {
            const targetY = stageTrigger.start + (stageTrigger.end - stageTrigger.start) * 0.99;
            window.scrollTo({ top: targetY, behavior: 'instant' });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.addEventListener('load', () => {
        if (!reducedQuery.matches && window.ScrollTrigger) {
            metrics = measurePortraitMetrics();
            window.ScrollTrigger.refresh();
            applyPortraitTransform();
        }
    });

    if (portraitImg.complete === false) {
        portraitImg.addEventListener('load', () => {
            if (!reducedQuery.matches && window.ScrollTrigger) {
                metrics = measurePortraitMetrics();
                window.ScrollTrigger.refresh();
                applyPortraitTransform();
            }
        });
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (reducedQuery.matches) {
                teardownMotion();
            } else if (window.ScrollTrigger) {
                metrics = measurePortraitMetrics();
                window.ScrollTrigger.refresh();
                applyPortraitTransform();
            }
        }, 120);
    });

    reducedQuery.addEventListener('change', () => {
        setupMotion();
        if (window.ScrollTrigger && !reducedQuery.matches) {
            window.ScrollTrigger.refresh();
        }
    });
})();
