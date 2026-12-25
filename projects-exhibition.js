(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const section = document.getElementById('projects');
    const stage = document.getElementById('projectsStage');
    const viewport = document.getElementById('projectsViewport');
    const track = document.getElementById('projectsTrack');
    const emptyState = document.getElementById('projectsEmptyState');
    const resetBtn = document.getElementById('projectsResetBtn');
    const searchInput = document.getElementById('projectSearch');
    const filterBtns = [...document.querySelectorAll('#projects .filter-btn')];
    const allSlides = [...document.querySelectorAll('#projects .project-slide')];

    const countBadge = document.getElementById('projectsCountBadge');
    const statusText = document.getElementById('projectsStatusText');
    const prevBtn = document.getElementById('projectPrev');
    const nextBtn = document.getElementById('projectNext');
    const progressBar = document.getElementById('projectsProgressBar');
    const journeyWrap = document.getElementById('projectsJourneyWrap');
    const journeyBasePath = document.getElementById('journeyBasePath');
    const journeyActivePath = document.getElementById('journeyActivePath');
    const journeyTraveler = document.getElementById('journeyTraveler');
    const milestonesWrap = document.getElementById('projectsMilestones');
    const ambientLines = document.querySelector('#projects .projects-ambient-lines');
    const mobileSpineFill = document.getElementById('projectsMobileSpineFill');

    if (!section || !stage || !viewport || !track || !allSlides.length) {
        return;
    }

    let lenis = null;
    let lenisTicker = null;
    let masterTrigger = null;
    let masterTimeline = null;
    let verticalTriggers = [];
    let mouseCleanups = [];
    let visibleSlides = [];
    let milestoneBtns = [];
    let centerProgressPoints = [];
    let journeyPathLength = 0;
    let activeChapterIndex = 0;
    let lastViewportMode = null;
    let holdStart = 0.03;
    let travelSpan = 0.92;

    const pad2 = (n) => String(n).padStart(2, '0');

    /* ---------------------------------------------------------------------
       1) LENIS SMOOTH SCROLLING + GSAP TICKER SYNC
       --------------------------------------------------------------------- */
    function initLenis() {
        if (reducedQuery.matches || !window.Lenis || !window.gsap || !window.ScrollTrigger) {
            destroyLenis();
            return;
        }
        if (lenis) return;

        lenis = new window.Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.4
        });
        window.portfolioLenis = lenis;

        lenis.on('scroll', window.ScrollTrigger.update);
        lenisTicker = (time) => {
            if (lenis) lenis.raf(time * 1000);
        };
        window.gsap.ticker.add(lenisTicker);
        window.gsap.ticker.lagSmoothing(0);
    }

    function destroyLenis() {
        if (lenisTicker && window.gsap) {
            window.gsap.ticker.remove(lenisTicker);
            lenisTicker = null;
        }
        if (lenis) {
            lenis.destroy();
            lenis = null;
        }
        window.portfolioLenis = null;
    }

    function scrollToTarget(target, instant = false) {
        if (lenis && !reducedQuery.matches) {
            lenis.scrollTo(target, { immediate: instant });
        } else if (typeof target === 'number') {
            window.scrollTo({ top: target, behavior: instant || reducedQuery.matches ? 'instant' : 'smooth' });
        } else if (target && target.scrollIntoView) {
            target.scrollIntoView({ behavior: instant || reducedQuery.matches ? 'instant' : 'smooth' });
        }
    }

    // Bind smooth anchor jumps for all sections (except #about handled by about-motion.js)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href === '#about') return;
        anchor.addEventListener('click', (e) => {
            const targetEl = document.querySelector(href);
            if (!targetEl) return;
            e.preventDefault();
            scrollToTarget(targetEl);
        });
    });

    /* ---------------------------------------------------------------------
       2) CLEANUP HELPERS
       --------------------------------------------------------------------- */
    function clearMouseParallax() {
        mouseCleanups.forEach((fn) => fn());
        mouseCleanups = [];
    }

    function cleanupExhibitionAnimations() {
        clearMouseParallax();

        if (masterTrigger) {
            masterTrigger.kill();
            masterTrigger = null;
        }
        if (masterTimeline) {
            masterTimeline.kill();
            masterTimeline = null;
        }
        verticalTriggers.forEach((t) => t.kill());
        verticalTriggers = [];

        if (window.gsap) {
            const clearEls = [
                track,
                ambientLines,
                mobileSpineFill,
                ...allSlides,
                ...allSlides.flatMap((s) => [
                    s.querySelector('.project-card'),
                    s.querySelector('.slide-ghost-index'),
                    s.querySelector('.slide-media-frame'),
                    s.querySelector('.slide-media-reveal'),
                    s.querySelector('.slide-media-img'),
                    s.querySelector('.slide-title'),
                    s.querySelector('.slide-desc'),
                    s.querySelector('.slide-actions'),
                    ...s.querySelectorAll('.slide-tech-badge')
                ])
            ].filter(Boolean);

            window.gsap.set(clearEls, { clearProps: 'all' });
        }

        allSlides.forEach((slide) => {
            slide.style.width = '';
            slide.style.flex = '';
            slide.style.pointerEvents = '';
            slide.removeAttribute('inert');
            slide.setAttribute('aria-hidden', slide.hidden ? 'true' : 'false');
        });
    }

    /* ---------------------------------------------------------------------
       3) FILTERING & SLIDE RENUMBERING
       --------------------------------------------------------------------- */
    function getFilteredSlides() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const activeCategory = document.querySelector('#projects .filter-btn.active')?.dataset.category || 'all';

        visibleSlides = [];
        allSlides.forEach((slide) => {
            const cat = slide.dataset.category || '';
            const title = (slide.dataset.title || '').toLowerCase();
            const match = (activeCategory === 'all' || cat === activeCategory) && title.includes(query);

            slide.hidden = !match;
            if (match) {
                visibleSlides.push(slide);
            } else {
                slide.setAttribute('inert', '');
                slide.setAttribute('aria-hidden', 'true');
            }
        });

        const total = visibleSlides.length;
        visibleSlides.forEach((slide, idx) => {
            const numEl = slide.querySelector('.slide-number');
            const ghostEl = slide.querySelector('.slide-ghost-index');
            if (numEl) numEl.textContent = `${pad2(idx + 1)} / ${pad2(total)}`;
            if (ghostEl) ghostEl.textContent = pad2(idx + 1);
        });

        if (countBadge) {
            if (total === 0) countBadge.textContent = '00 Matches';
            else if (total === 1) countBadge.textContent = '01 Chapter';
            else countBadge.textContent = `${pad2(total)} Chapters`;
        }

        if (emptyState) emptyState.hidden = total > 0;
        track.hidden = total === 0;
    }

    /* ---------------------------------------------------------------------
       4) ANIMATED SVG JOURNEY PATH & MILESTONE DOTS
       --------------------------------------------------------------------- */
    function buildJourneySvg(count) {
        if (!journeyWrap || !journeyBasePath || !journeyActivePath || !milestonesWrap) return;

        milestonesWrap.innerHTML = '';
        milestoneBtns = [];

        if (count <= 1) {
            journeyWrap.hidden = count === 0;
            if (count === 1) {
                const d = 'M 16 16 L 984 16';
                journeyBasePath.setAttribute('d', d);
                journeyActivePath.setAttribute('d', d);
                journeyPathLength = journeyActivePath.getTotalLength();
                journeyActivePath.style.strokeDasharray = `${journeyPathLength}`;
                journeyActivePath.style.strokeDashoffset = '0';
                if (journeyTraveler) {
                    journeyTraveler.setAttribute('cx', '500');
                    journeyTraveler.setAttribute('cy', '16');
                }
                const btn = createMilestoneButton(0, 1, 50);
                btn.classList.add('is-active');
                milestonesWrap.appendChild(btn);
                milestoneBtns.push(btn);
            }
            return;
        }

        journeyWrap.hidden = false;
        const startX = 16;
        const endX = 984;
        const span = endX - startX;
        const pts = [];
        let d = `M ${startX} 16`;

        for (let i = 0; i < count; i++) {
            const x = startX + (i / (count - 1)) * span;
            pts.push(x);
            if (i > 0) {
                const prevX = pts[i - 1];
                const midX = (prevX + x) / 2;
                const midY = i % 2 === 1 ? 8 : 24;
                d += ` Q ${midX.toFixed(1)} ${midY} ${x.toFixed(1)} 16`;
            }
        }

        journeyBasePath.setAttribute('d', d);
        journeyActivePath.setAttribute('d', d);

        journeyPathLength = journeyActivePath.getTotalLength();
        journeyActivePath.style.strokeDasharray = `${journeyPathLength}`;
        journeyActivePath.style.strokeDashoffset = `${journeyPathLength}`;

        if (journeyTraveler) {
            journeyTraveler.setAttribute('cx', String(startX));
            journeyTraveler.setAttribute('cy', '16');
        }

        pts.forEach((x, idx) => {
            const pct = (x / 1000) * 100;
            const btn = createMilestoneButton(idx, count, pct);
            milestonesWrap.appendChild(btn);
            milestoneBtns.push(btn);
        });
    }

    function createMilestoneButton(idx, total, pctLeft) {
        const slideTitle = visibleSlides[idx]?.querySelector('.slide-title')?.textContent?.trim() || `Project ${idx + 1}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'milestone-dot';
        btn.style.left = `${pctLeft}%`;
        btn.dataset.index = pad2(idx + 1);
        btn.setAttribute('aria-label', `Go to project ${pad2(idx + 1)} of ${pad2(total)}: ${slideTitle}`);
        btn.addEventListener('click', () => goToChapter(idx));
        return btn;
    }

    function updateProgressUI(travelProgress, activeIdx) {
        const total = visibleSlides.length;
        activeChapterIndex = activeIdx;

        if (statusText) {
            statusText.textContent = total
                ? `${pad2(activeIdx + 1)} / ${pad2(total)} — EXPLORE PROJECTS`
                : '00 / 00 — NO MATCHES';
        }

        if (prevBtn) prevBtn.disabled = activeIdx <= 0 || total <= 1;
        if (nextBtn) nextBtn.disabled = activeIdx >= total - 1 || total <= 1;

        if (progressBar) {
            const pct = total <= 1
                ? (total === 1 ? 100 : 0)
                : ((1 / total) + travelProgress * (1 - 1 / total)) * 100;
            progressBar.style.width = `${pct.toFixed(2)}%`;
        }

        if (total > 1 && journeyActivePath && journeyPathLength > 0) {
            const clamped = Math.max(0, Math.min(1, travelProgress));
            journeyActivePath.style.strokeDashoffset = `${journeyPathLength * (1 - clamped)}`;
            if (journeyTraveler) {
                const pt = journeyActivePath.getPointAtLength(journeyPathLength * clamped);
                journeyTraveler.setAttribute('cx', pt.x.toFixed(2));
                journeyTraveler.setAttribute('cy', pt.y.toFixed(2));
            }
        }

        milestoneBtns.forEach((btn, idx) => {
            btn.classList.toggle('is-active', idx === activeIdx);
            btn.classList.toggle('is-completed', idx < activeIdx);
            btn.setAttribute('aria-current', idx === activeIdx ? 'step' : 'false');
        });

        visibleSlides.forEach((slide, idx) => {
            const isActive = idx === activeIdx;
            if (isActive) {
                slide.removeAttribute('inert');
                slide.setAttribute('aria-hidden', 'false');
                slide.style.pointerEvents = 'auto';
            } else {
                slide.setAttribute('inert', '');
                slide.setAttribute('aria-hidden', 'true');
                slide.style.pointerEvents = 'none';
            }
        });
    }

    function goToChapter(idx) {
        const total = visibleSlides.length;
        if (total <= 1 || !masterTrigger) return;
        const clamped = Math.max(0, Math.min(total - 1, idx));
        const p = centerProgressPoints[clamped] ?? (holdStart + (clamped / (total - 1)) * travelSpan);
        const targetY = masterTrigger.start + (masterTrigger.end - masterTrigger.start) * p;
        scrollToTarget(targetY);
    }

    /* ---------------------------------------------------------------------
       5) DESKTOP MOUSE PARALLAX ON ACTIVE IMAGE
       --------------------------------------------------------------------- */
    function bindMouseParallax() {
        clearMouseParallax();
        if (!finePointerQuery.matches || reducedQuery.matches || !window.gsap) return;

        visibleSlides.forEach((slide, idx) => {
            const img = slide.querySelector('.slide-media-img');
            if (!img) return;
            const qx = window.gsap.quickTo(img, 'x', { duration: 0.55, ease: 'power3.out' });
            const qy = window.gsap.quickTo(img, 'y', { duration: 0.55, ease: 'power3.out' });

            const onMove = (e) => {
                if (idx !== activeChapterIndex) return;
                if (masterTrigger && !masterTrigger.isActive) return;
                const rect = slide.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width) - 0.5;
                const ny = ((e.clientY - rect.top) / rect.height) - 0.5;
                qx(nx * -16);
                qy(ny * -10);
            };
            const onLeave = () => {
                qx(0);
                qy(0);
            };

            slide.addEventListener('mousemove', onMove);
            slide.addEventListener('mouseleave', onLeave);
            mouseCleanups.push(() => {
                slide.removeEventListener('mousemove', onMove);
                slide.removeEventListener('mouseleave', onLeave);
            });
        });
    }

    /* ---------------------------------------------------------------------
       6) HORIZONTAL EXHIBITION ENGINE (>= 768px)
       --------------------------------------------------------------------- */
    function getHorizontalScrollDistance(count) {
        return Math.max(960, (count - 1) * Math.round(window.innerHeight * 1.18));
    }

    function syncSlideWidths() {
        const vw = viewport.clientWidth;
        visibleSlides.forEach((slide) => {
            slide.style.width = `${vw}px`;
            slide.style.flex = `0 0 ${vw}px`;
        });
    }

    function buildHorizontalExhibition() {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        const N = visibleSlides.length;

        section.classList.remove('is-vertical-mode', 'is-reduced-motion');
        section.classList.add('is-horizontal-mode');

        buildJourneySvg(N);

        if (N === 0) {
            updateProgressUI(0, 0);
            return;
        }

        syncSlideWidths();

        if (N === 1) {
            // Single matching project: centered without unnecessary pinning
            updateProgressUI(1, 0);
            const card = visibleSlides[0].querySelector('.project-card');
            const reveal = visibleSlides[0].querySelector('.slide-media-reveal');
            const img = visibleSlides[0].querySelector('.slide-media-img');
            gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
            if (reveal) gsap.fromTo(reveal, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.out' });
            if (img) gsap.fromTo(img, { scale: 1.05 }, { scale: 1, duration: 0.9, ease: 'power3.out' });
            return;
        }

        holdStart = 0.03;
        const holdEnd = 0.05;
        travelSpan = 1 - holdStart - holdEnd;
        const step = travelSpan / (N - 1);
        centerProgressPoints = visibleSlides.map((_, i) => holdStart + (i / (N - 1)) * travelSpan);

        masterTimeline = gsap.timeline({ defaults: { ease: 'none' } });

        // Main horizontal track movement
        masterTimeline.to(track, {
            x: () => -(track.scrollWidth - viewport.clientWidth),
            duration: travelSpan,
            ease: 'none'
        }, holdStart);

        if (ambientLines) {
            masterTimeline.to(ambientLines, {
                x: -48,
                duration: travelSpan,
                ease: 'none'
            }, holdStart);
        }

        // Per-slide masked transitions + multi-layer parallax
        visibleSlides.forEach((slide, i) => {
            const card = slide.querySelector('.project-card');
            const ghost = slide.querySelector('.slide-ghost-index');
            const mediaFrame = slide.querySelector('.slide-media-frame');
            const mediaReveal = slide.querySelector('.slide-media-reveal');
            const mediaImg = slide.querySelector('.slide-media-img');
            const title = slide.querySelector('.slide-title');
            const desc = slide.querySelector('.slide-desc');
            const badges = slide.querySelectorAll('.slide-tech-badge');
            const actions = slide.querySelector('.slide-actions');

            if (i === 0) {
                gsap.set(card, { opacity: 1, scale: 1, x: 0 });
                if (ghost) gsap.set(ghost, { opacity: 0.04, x: 0 });
                if (mediaFrame) gsap.set(mediaFrame, { x: 0 });
                if (mediaReveal) gsap.set(mediaReveal, { clipPath: 'inset(0% 0% 0% 0%)' });
                if (mediaImg) gsap.set(mediaImg, { scale: 1, x: 0 });
                if (title) gsap.set(title, { yPercent: 0, opacity: 1 });
                if (desc) gsap.set(desc, { opacity: 1, y: 0 });
                if (badges.length) gsap.set(badges, { opacity: 1, y: 0 });
                if (actions) gsap.set(actions, { opacity: 1, y: 0 });
            } else {
                gsap.set(card, { opacity: 0, scale: 0.95, x: 34 });
                if (ghost) gsap.set(ghost, { opacity: 0, x: 52 });
                if (mediaFrame) gsap.set(mediaFrame, { x: 24 });
                if (mediaReveal) gsap.set(mediaReveal, { clipPath: 'inset(0% 0% 0% 100%)' });
                if (mediaImg) gsap.set(mediaImg, { scale: 1.06, x: -14 });
                if (title) gsap.set(title, { yPercent: 108, opacity: 0 });
                if (desc) gsap.set(desc, { opacity: 0, y: 18 });
                if (badges.length) gsap.set(badges, { opacity: 0, y: 12 });
                if (actions) gsap.set(actions, { opacity: 0, y: 14 });

                const enterDur = 0.48 * step;
                const enterStart = centerProgressPoints[i] - enterDur;

                masterTimeline.to(card, { opacity: 1, scale: 1, x: 0, duration: enterDur * 0.48, ease: 'power2.out' }, enterStart);
                if (ghost) masterTimeline.to(ghost, { opacity: 0.04, x: 0, duration: enterDur * 0.85, ease: 'power2.out' }, enterStart);
                if (mediaFrame) masterTimeline.to(mediaFrame, { x: 0, duration: enterDur * 0.85, ease: 'power3.out' }, enterStart);
                if (mediaReveal) masterTimeline.to(mediaReveal, { clipPath: 'inset(0% 0% 0% 0%)', duration: enterDur * 0.72, ease: 'power3.out' }, enterStart);
                if (mediaImg) masterTimeline.to(mediaImg, { scale: 1, x: 0, duration: enterDur * 0.9, ease: 'power3.out' }, enterStart);
                if (title) masterTimeline.to(title, { yPercent: 0, opacity: 1, duration: enterDur * 0.58, ease: 'power3.out' }, enterStart + enterDur * 0.12);
                if (desc) masterTimeline.to(desc, { opacity: 1, y: 0, duration: enterDur * 0.52, ease: 'power3.out' }, enterStart + enterDur * 0.24);
                if (badges.length) masterTimeline.to(badges, { opacity: 1, y: 0, duration: enterDur * 0.44, stagger: enterDur * 0.06, ease: 'power3.out' }, enterStart + enterDur * 0.34);
                if (actions) masterTimeline.to(actions, { opacity: 1, y: 0, duration: enterDur * 0.44, ease: 'power3.out' }, enterStart + enterDur * 0.44);
            }

            // Exit outgoing project cleanly BEFORE midpoint so adjacent cards never peek
            if (i < N - 1) {
                const exitStart = centerProgressPoints[i];
                const exitDur = 0.44 * step;
                masterTimeline.to(card, { opacity: 0, scale: 0.95, x: -34, duration: exitDur, ease: 'power2.in' }, exitStart);
                if (mediaReveal) masterTimeline.to(mediaReveal, { clipPath: 'inset(0% 100% 0% 0%)', duration: exitDur * 0.85, ease: 'power2.in' }, exitStart);
                if (ghost) masterTimeline.to(ghost, { opacity: 0, x: -46, duration: exitDur * 0.9, ease: 'power2.in' }, exitStart);
                if (mediaFrame) masterTimeline.to(mediaFrame, { x: -24, duration: exitDur * 0.9, ease: 'power2.in' }, exitStart);
            }
        });

        masterTimeline.to({}, { duration: holdEnd }, 1 - holdEnd);

        masterTrigger = ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: () => `+=${getHorizontalScrollDistance(N)}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.0,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            animation: masterTimeline,
            snap: {
                snapTo: centerProgressPoints,
                directional: false,
                inertia: false,
                duration: { min: 0.2, max: 0.45 },
                delay: 0.14,
                ease: 'power2.out'
            },
            onRefreshInit: () => {
                syncSlideWidths();
            },
            onUpdate: (self) => {
                const travelP = Math.max(0, Math.min(1, (self.progress - holdStart) / travelSpan));
                const nearestIdx = Math.round(travelP * (N - 1));
                updateProgressUI(travelP, nearestIdx);
            }
        });

        updateProgressUI(0, 0);
        bindMouseParallax();
    }

    /* ---------------------------------------------------------------------
       7) MOBILE VERTICAL STORYTELLING / REDUCED MOTION / FALLBACK
       --------------------------------------------------------------------- */
    function buildVerticalExhibition(animate) {
        section.classList.remove('is-horizontal-mode');
        section.classList.add('is-vertical-mode');
        if (reducedQuery.matches) {
            section.classList.add('is-reduced-motion');
        } else {
            section.classList.remove('is-reduced-motion');
        }

        visibleSlides.forEach((slide) => {
            slide.removeAttribute('inert');
            slide.setAttribute('aria-hidden', 'false');
            slide.style.pointerEvents = 'auto';
        });

        if (!animate || !window.gsap || !window.ScrollTrigger || visibleSlides.length === 0) {
            return;
        }

        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;

        visibleSlides.forEach((slide) => {
            const card = slide.querySelector('.project-card');
            if (!card) return;
            const tween = gsap.fromTo(card,
                { opacity: 0, y: 28 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: slide,
                        start: 'top 86%',
                        once: true
                    }
                }
            );
            if (tween.scrollTrigger) verticalTriggers.push(tween.scrollTrigger);
        });

        if (mobileSpineFill) {
            const spineTween = gsap.fromTo(mobileSpineFill,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: track,
                        start: 'top 75%',
                        end: 'bottom 75%',
                        scrub: 0.6
                    }
                }
            );
            if (spineTween.scrollTrigger) verticalTriggers.push(spineTween.scrollTrigger);
        }
    }

    /* ---------------------------------------------------------------------
       8) ORCHESTRATOR & EVENT HANDLERS
       --------------------------------------------------------------------- */
    function rebuildExhibition(resetScrollIfInside = false) {
        const isWide = window.innerWidth >= 768;
        const canAnimate = !reducedQuery.matches && !!window.gsap && !!window.ScrollTrigger;
        const mode = isWide && canAnimate ? 'horizontal' : 'vertical';
        lastViewportMode = mode;

        const wasInside = section.getBoundingClientRect().top <= 0 && section.getBoundingClientRect().bottom > 0;

        cleanupExhibitionAnimations();
        getFilteredSlides();

        if (mode === 'horizontal') {
            window.gsap.registerPlugin(window.ScrollTrigger);
            buildHorizontalExhibition();
        } else {
            buildVerticalExhibition(canAnimate);
        }

        if (window.ScrollTrigger) {
            window.ScrollTrigger.refresh();
        }

        if (resetScrollIfInside && wasInside) {
            const resetY = masterTrigger ? masterTrigger.start : section;
            scrollToTarget(resetY, true);
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => rebuildExhibition(true));
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            rebuildExhibition(true);
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
            rebuildExhibition(true);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => goToChapter(activeChapterIndex - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => goToChapter(activeChapterIndex + 1));
    }

    // Keyboard Left/Right navigation when interacting inside #projects
    section.addEventListener('keydown', (e) => {
        if (lastViewportMode !== 'horizontal') return;
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goToChapter(activeChapterIndex + 1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToChapter(activeChapterIndex - 1);
        }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const isWide = window.innerWidth >= 768;
            const canAnimate = !reducedQuery.matches && !!window.gsap && !!window.ScrollTrigger;
            const nextMode = isWide && canAnimate ? 'horizontal' : 'vertical';

            if (nextMode !== lastViewportMode) {
                rebuildExhibition(false);
            } else if (nextMode === 'horizontal' && window.ScrollTrigger) {
                syncSlideWidths();
                window.ScrollTrigger.refresh();
            }
        }, 150);
    });

    reducedQuery.addEventListener('change', () => {
        if (reducedQuery.matches) destroyLenis();
        else initLenis();
        rebuildExhibition(false);
    });

    function init() {
        initLenis();
        rebuildExhibition(false);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.addEventListener('load', () => {
        if (lastViewportMode === 'horizontal') {
            syncSlideWidths();
        }
        if (window.ScrollTrigger) {
            window.ScrollTrigger.refresh();
        }
    });
})();
