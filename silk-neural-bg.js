(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const backdrop = document.getElementById('silkNeuralBackdrop');
    const silkCanvas = document.getElementById('liquidSilkCanvas');
    const neuralCanvas = document.getElementById('neuralNetworkCanvas');

    if (!backdrop || !silkCanvas || !neuralCanvas) {
        return;
    }

    const neuralCtx = neuralCanvas.getContext('2d');
    if (!neuralCtx) return;

    /* ---------------------------------------------------------------------
       1) SECTION PERSONALITIES & RUNTIME STATE
       --------------------------------------------------------------------- */
    const SECTION_PROFILES = {
        about: {
            silkAmp: 1.05,
            silkSpeed: 0.90,
            silkSheen: 0.95,
            networkOpacity: 0.78,
            connDistScale: 0.95,
            pulseRate: 0.45,
            verticalFlow: 0.0,
            cursorWeight: 0.75,
            ambientGlow: 0.15
        },
        experience: {
            silkAmp: 0.95,
            silkSpeed: 0.85,
            silkSheen: 0.85,
            networkOpacity: 0.92,
            connDistScale: 1.06,
            pulseRate: 0.80,
            verticalFlow: 0.55,
            cursorWeight: 0.85,
            ambientGlow: 0.12
        },
        projects: {
            silkAmp: 1.15,
            silkSpeed: 1.00,
            silkSheen: 1.05,
            networkOpacity: 0.72,
            connDistScale: 0.96,
            pulseRate: 0.65,
            verticalFlow: 0.0,
            cursorWeight: 0.65,
            ambientGlow: 0.14
        },
        skills: {
            silkAmp: 0.90,
            silkSpeed: 0.85,
            silkSheen: 0.92,
            networkOpacity: 1.00,
            connDistScale: 1.24,
            pulseRate: 1.00,
            verticalFlow: 0.0,
            cursorWeight: 1.35,
            ambientGlow: 0.22
        },
        hackathons: {
            silkAmp: 1.18,
            silkSpeed: 1.16,
            silkSheen: 1.08,
            networkOpacity: 1.00,
            connDistScale: 1.10,
            pulseRate: 1.75,
            verticalFlow: 0.0,
            cursorWeight: 1.00,
            ambientGlow: 0.20
        },
        certifications: {
            silkAmp: 0.85,
            silkSpeed: 0.68,
            silkSheen: 0.85,
            networkOpacity: 0.74,
            connDistScale: 0.92,
            pulseRate: 0.35,
            verticalFlow: 0.0,
            cursorWeight: 0.70,
            ambientGlow: 0.15
        },
        contact: {
            silkAmp: 1.00,
            silkSpeed: 0.80,
            silkSheen: 1.02,
            networkOpacity: 0.96,
            connDistScale: 1.16,
            pulseRate: 0.90,
            verticalFlow: 0.0,
            cursorWeight: 1.42,
            ambientGlow: 0.88
        }
    };

    const currentProfile = { ...SECTION_PROFILES.about };
    let targetProfile = SECTION_PROFILES.about;
    let activeSectionId = 'about';

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;

    let isVisibleArea = false;
    let isRunning = false;
    let rafId = null;
    let lastTime = 0;
    let elapsedSilkTime = 0;

    let themeMix = document.documentElement.classList.contains('dark') ? 0 : 1;
    let targetThemeMix = themeMix;

    const pointer = {
        targetX: width * 0.5,
        targetY: height * 0.5,
        x: width * 0.5,
        y: height * 0.5,
        active: false
    };

    let lastScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;
    let horizontalPhase = 0;
    let lastHorizontalPhase = 0;

    /* ---------------------------------------------------------------------
       2) THREE.JS / WEBGL LIQUID SILK SHADER (+ 2D CANVAS FALLBACK)
       --------------------------------------------------------------------- */
    let renderer = null;
    let scene = null;
    let camera = null;
    let silkMaterial = null;
    let usingWebGL = false;

    const VERTEX_SHADER = `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
        }
    `;

    const FRAGMENT_SHADER = `
        precision highp float;

        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uScroll;
        uniform float uHorizontal;
        uniform float uThemeMix;
        uniform float uSilkAmp;
        uniform float uSilkSheen;
        uniform float uAmbientGlow;

        float silkHeight(vec2 p, float t) {
            float aspect = uResolution.x / max(uResolution.y, 1.0);
            vec2 q = vec2(p.x * aspect, p.y);

            // Scroll + horizontal exhibition coupling
            q.y -= uScroll * 0.55;
            q.x += uHorizontal * 1.45;

            // Subtle cursor ripple displacement
            vec2 m = vec2(uMouse.x * aspect, uMouse.y);
            float distM = length(q - m);
            float mouseRipple = exp(-distM * 1.65) * 0.085;

            // Domain-warped fabric folds
            vec2 warp = vec2(
                sin(q.y * 2.15 + t * 0.42 + cos(q.x * 1.35 - t * 0.28)),
                cos(q.x * 1.85 - t * 0.36 + sin(q.y * 1.55 + t * 0.24))
            );
            vec2 w = q + warp * 0.34;

            float wave1 = sin(w.x * 2.6 + w.y * 1.9 - t * 0.55);
            float wave2 = sin(w.x * 4.4 - w.y * 2.8 + t * 0.38) * 0.46;
            float wave3 = cos(w.y * 5.6 + w.x * 1.4 - t * 0.62) * 0.24;

            return (wave1 + wave2 + wave3) * 0.32 * uSilkAmp + mouseRipple;
        }

        void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float t = uTime;

            float eps = 0.012;
            float hC = silkHeight(p, t);
            float hR = silkHeight(p + vec2(eps, 0.0), t);
            float hU = silkHeight(p + vec2(0.0, eps), t);

            vec3 normal = normalize(vec3((hC - hR) * 3.4, (hC - hU) * 3.4, 1.0));

            // Soft directional key light + cursor-responsive fill
            vec3 lightDir = normalize(vec3(-0.42 + uMouse.x * 0.22, 0.54 + uMouse.y * 0.18, 0.82));
            vec3 viewDir = vec3(0.0, 0.0, 1.0);
            vec3 halfVec = normalize(lightDir + viewDir);

            float wrapDiff = clamp(dot(normal, lightDir) * 0.5 + 0.5, 0.0, 1.0);
            float sheen = pow(max(dot(normal, halfVec), 0.0), 14.0) * uSilkSheen;
            float rim = pow(1.0 - max(normal.z, 0.0), 2.4);

            // Soft ambient spotlight (enhanced in Contact section)
            float aspect = uResolution.x / max(uResolution.y, 1.0);
            vec2 dAmb = (p - uMouse * 0.45) * vec2(aspect, 1.0);
            float ambSpot = exp(-dot(dAmb, dAmb) * 1.1) * (0.20 + 0.55 * uAmbientGlow);

            // Dark mode: black & charcoal silk with silver/cream highlights
            vec3 darkTrough = vec3(0.032, 0.032, 0.039);
            vec3 darkMid    = vec3(0.088, 0.090, 0.105);
            vec3 darkSheen  = vec3(0.88, 0.86, 0.81);
            vec3 darkColor  = mix(darkTrough, darkMid, smoothstep(0.16, 0.86, wrapDiff));
            darkColor += darkSheen * (sheen * 0.21 + rim * 0.08 + ambSpot * 0.065);

            // Light mode: ivory & warm cream silk with soft grey-taupe shadows
            vec3 lightShadow = vec3(0.835, 0.800, 0.737);
            vec3 lightBase   = vec3(0.945, 0.918, 0.863);
            vec3 lightSheen  = vec3(0.992, 0.984, 0.965);
            vec3 lightColor  = mix(lightShadow, lightBase, smoothstep(0.14, 0.88, wrapDiff));
            lightColor = mix(lightColor, lightSheen, clamp(sheen * 0.42 + rim * 0.14 + ambSpot * 0.18, 0.0, 0.75));

            vec3 finalColor = mix(darkColor, lightColor, uThemeMix);

            // Gentle edge vignette for editorial depth
            float vig = smoothstep(1.65, 0.35, length(p * vec2(0.85, 0.95)));
            finalColor *= mix(0.88, 1.0, vig);

            gl_FragColor = vec4(finalColor, 1.0);
        }
    `;

    function initWebGLSilk() {
        if (!window.THREE) return false;
        try {
            renderer = new window.THREE.WebGLRenderer({
                canvas: silkCanvas,
                alpha: false,
                antialias: false,
                powerPreference: 'high-performance'
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
            renderer.setSize(width, height, false);

            scene = new window.THREE.Scene();
            camera = new window.THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

            silkMaterial = new window.THREE.ShaderMaterial({
                vertexShader: VERTEX_SHADER,
                fragmentShader: FRAGMENT_SHADER,
                depthWrite: false,
                depthTest: false,
                uniforms: {
                    uTime: { value: 0 },
                    uResolution: { value: new window.THREE.Vector2(width, height) },
                    uMouse: { value: new window.THREE.Vector2(0, 0) },
                    uScroll: { value: 0 },
                    uHorizontal: { value: 0 },
                    uThemeMix: { value: themeMix },
                    uSilkAmp: { value: currentProfile.silkAmp },
                    uSilkSheen: { value: currentProfile.silkSheen },
                    uAmbientGlow: { value: currentProfile.ambientGlow }
                }
            });

            const quad = new window.THREE.Mesh(new window.THREE.PlaneGeometry(2, 2), silkMaterial);
            scene.add(quad);

            silkCanvas.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                usingWebGL = false;
                backdrop.dataset.renderer = 'canvas2d';
            });

            usingWebGL = true;
            backdrop.dataset.renderer = 'webgl';
            return true;
        } catch (err) {
            usingWebGL = false;
            backdrop.dataset.renderer = 'canvas2d';
            return false;
        }
    }

    // Smooth 2D Canvas Silk Fallback when WebGL is unavailable
    const silk2dCtx = !window.THREE ? silkCanvas.getContext('2d') : null;
    function renderFallbackSilk(t) {
        const ctx = silk2dCtx || silkCanvas.getContext('2d');
        if (!ctx) return;

        const w = silkCanvas.width;
        const h = silkCanvas.height;
        const isLight = themeMix > 0.5;

        ctx.fillStyle = isLight ? '#f1eadc' : '#0a0a0c';
        ctx.fillRect(0, 0, w, h);

        const bands = 6;
        for (let b = 0; b < bands; b++) {
            const grad = ctx.createLinearGradient(0, 0, w, h);
            if (isLight) {
                grad.addColorStop(0, 'rgba(221, 212, 195, 0.25)');
                grad.addColorStop(0.5, 'rgba(250, 247, 240, 0.35)');
                grad.addColorStop(1, 'rgba(216, 206, 188, 0.2)');
            } else {
                grad.addColorStop(0, 'rgba(18, 18, 22, 0.35)');
                grad.addColorStop(0.5, 'rgba(234, 228, 214, 0.05)');
                grad.addColorStop(1, 'rgba(10, 10, 12, 0.35)');
            }

            ctx.fillStyle = grad;
            ctx.beginPath();
            const baseY = (h / (bands + 1)) * (b + 1);
            ctx.moveTo(0, h);
            for (let x = 0; x <= w; x += Math.max(24, Math.floor(w / 24))) {
                const wave = Math.sin(x * 0.004 + t * 0.55 + b * 0.9 + horizontalPhase * 3.0) * 42 * currentProfile.silkAmp
                    + Math.cos(x * 0.0025 - t * 0.35 + smoothScrollY * 0.0015 + b) * 28;
                ctx.lineTo(x, baseY + wave);
            }
            ctx.lineTo(w, h);
            ctx.closePath();
            ctx.fill();
        }
    }

    /* ---------------------------------------------------------------------
       3) INTERACTIVE NEURAL NETWORK CANVAS
       --------------------------------------------------------------------- */
    let nodes = [];
    let pulses = [];

    function getTargetNodeCount() {
        if (width < 768) return 20;
        if (width < 1024) return 36;
        return 56;
    }

    function initNodes() {
        const count = getTargetNodeCount();
        nodes = [];
        pulses = [];
        for (let i = 0; i < count; i++) {
            const depth = 0.45 + Math.random() * 0.55;
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.28 * depth,
                vy: (Math.random() - 0.5) * 0.28 * depth,
                depth,
                radius: (1.2 + Math.random() * 1.4) * (0.65 + depth * 0.45),
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    function spawnPulse(maxDistSq) {
        const maxPulses = Math.round((isMobile ? 6 : 14) * currentProfile.pulseRate);
        if (pulses.length >= maxPulses || nodes.length < 2) return;

        const aIdx = Math.floor(Math.random() * nodes.length);
        const a = nodes[aIdx];
        for (let tries = 0; tries < 6; tries++) {
            const bIdx = Math.floor(Math.random() * nodes.length);
            if (bIdx === aIdx) continue;
            const b = nodes[bIdx];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            if (dx * dx + dy * dy < maxDistSq) {
                pulses.push({
                    from: aIdx,
                    to: bIdx,
                    t: 0,
                    speed: (0.007 + Math.random() * 0.008) * (0.7 + currentProfile.pulseRate * 0.45)
                });
                return;
            }
        }
    }

    function updateAndDrawNeural(dtFactor, scrollDeltaY, horizDelta, staticOnly) {
        const ctx = neuralCtx;
        ctx.clearRect(0, 0, width, height);

        const baseConnDist = (isMobile ? 112 : width < 1024 ? 132 : 156) * currentProfile.connDistScale;
        const maxDistSq = baseConnDist * baseConnDist;
        const cursorDist = (isMobile ? 115 : 175) * currentProfile.cursorWeight;
        const cursorDistSq = cursorDist * cursorDist;

        // Palette interpolation (Dark: cream/silver, Light: charcoal)
        const r = Math.round(234 + (28 - 234) * themeMix);
        const g = Math.round(228 + (28 - 228) * themeMix);
        const b = Math.round(214 + (28 - 214) * themeMix);
        const netAlpha = currentProfile.networkOpacity;

        if (!staticOnly) {
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += (n.vx - horizDelta * n.depth * 0.24) * dtFactor;
                n.y += (n.vy - currentProfile.verticalFlow * 0.22 * n.depth - scrollDeltaY * n.depth * 0.14) * dtFactor;
                n.phase += 0.02 * dtFactor;

                // Gentle cursor attraction/drift on desktop
                if (pointer.active && finePointerQuery.matches) {
                    const dx = pointer.x - n.x;
                    const dy = pointer.y - n.y;
                    const dSq = dx * dx + dy * dy;
                    if (dSq < cursorDistSq && dSq > 4) {
                        const d = Math.sqrt(dSq);
                        const pull = (1 - d / cursorDist) * 0.12 * currentProfile.cursorWeight;
                        n.x += (dx / d) * pull * dtFactor;
                        n.y += (dy / d) * pull * dtFactor;
                    }
                }

                // Wrap cleanly around viewport margins
                const pad = 24;
                if (n.x < -pad) n.x = width + pad;
                else if (n.x > width + pad) n.x = -pad;
                if (n.y < -pad) n.y = height + pad;
                else if (n.y > height + pad) n.y = -pad;
            }
        }

        // Draw neural pathway connections
        ctx.lineCap = 'round';
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const c = nodes[j];
                const dx = c.x - a.x;
                const dy = c.y - a.y;
                const dSq = dx * dx + dy * dy;
                if (dSq >= maxDistSq) continue;

                const dist = Math.sqrt(dSq);
                const proximity = 1 - dist / baseConnDist;
                const avgDepth = (a.depth + c.depth) * 0.5;
                const lineAlpha = proximity * (0.20 + 0.14 * avgDepth) * netAlpha * (themeMix > 0.5 ? 1.0 : 1.15);

                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha.toFixed(3)})`;
                ctx.lineWidth = 0.75 + avgDepth * 0.5;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(c.x, c.y);
                ctx.stroke();
            }

            // Cursor-to-node synaptic threads
            if (pointer.active && finePointerQuery.matches) {
                const mdx = pointer.x - a.x;
                const mdy = pointer.y - a.y;
                const mdSq = mdx * mdx + mdy * mdy;
                if (mdSq < cursorDistSq) {
                    const md = Math.sqrt(mdSq);
                    const cAlpha = (1 - md / cursorDist) * 0.34 * netAlpha;
                    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${cAlpha.toFixed(3)})`;
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.stroke();
                }
            }
        }

        // Draw traveling synaptic pulses
        if (!staticOnly) {
            if (Math.random() < 0.24 * currentProfile.pulseRate) {
                spawnPulse(maxDistSq);
            }

            for (let pIdx = pulses.length - 1; pIdx >= 0; pIdx--) {
                const p = pulses[pIdx];
                p.t += p.speed * dtFactor;
                if (p.t >= 1) {
                    pulses.splice(pIdx, 1);
                    continue;
                }
                const a = nodes[p.from];
                const c = nodes[p.to];
                if (!a || !c) {
                    pulses.splice(pIdx, 1);
                    continue;
                }

                const px = a.x + (c.x - a.x) * p.t;
                const py = a.y + (c.y - a.y) * p.t;
                const tTail = Math.max(0, p.t - 0.16);
                const tx = a.x + (c.x - a.x) * tTail;
                const ty = a.y + (c.y - a.y) * tTail;
                const pulseAlpha = Math.sin(p.t * Math.PI) * 0.85 * netAlpha;

                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(pulseAlpha * 0.75).toFixed(3)})`;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(tx, ty);
                ctx.lineTo(px, py);
                ctx.stroke();

                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pulseAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(px, py, 2.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Draw floating neural nodes
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const twinkle = 0.78 + 0.22 * Math.sin(n.phase);
            const nodeAlpha = (0.34 + 0.40 * n.depth) * twinkle * netAlpha * (themeMix > 0.5 ? 0.95 : 1.15);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${nodeAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    /* ---------------------------------------------------------------------
       4) RESIZE, VISIBILITY & RENDER LOOP
       --------------------------------------------------------------------- */
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        isMobile = width < 768;

        const dprNeural = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
        neuralCanvas.width = Math.round(width * dprNeural);
        neuralCanvas.height = Math.round(height * dprNeural);
        neuralCtx.setTransform(dprNeural, 0, 0, dprNeural, 0, 0);

        if (usingWebGL && renderer && silkMaterial) {
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
            renderer.setSize(width, height, false);
            silkMaterial.uniforms.uResolution.value.set(width, height);
        } else {
            const dprSilk = Math.min(window.devicePixelRatio || 1, 1.25);
            silkCanvas.width = Math.round(width * dprSilk);
            silkCanvas.height = Math.round(height * dprSilk);
        }

        initNodes();
        if (reducedQuery.matches && isVisibleArea) {
            renderSingleFrame();
        }
    }

    function lerpProfile(factor) {
        for (const key in currentProfile) {
            currentProfile[key] += (targetProfile[key] - currentProfile[key]) * factor;
        }
    }

    function syncScrollTriggersData() {
        let heroProgress = 1;
        let projHorizontal = horizontalPhase;

        if (window.ScrollTrigger) {
            const triggers = window.ScrollTrigger.getAll();
            for (let i = 0; i < triggers.length; i++) {
                const st = triggers[i];
                if (st.trigger && st.trigger.id === 'heroAboutStage') {
                    heroProgress = st.progress;
                } else if (st.trigger && st.trigger.id === 'projects') {
                    projHorizontal = st.progress;
                }
            }
        }

        // Keep hero 100% preserved and pause backdrop rendering when Hero covers screen
        const pastHero = reducedQuery.matches
            ? window.scrollY > height * 0.25
            : heroProgress >= 0.12 || window.scrollY > height * 0.85;

        setBackdropVisibility(pastHero);
        horizontalPhase = projHorizontal;
    }

    function setBackdropVisibility(visible) {
        backdrop.dataset.paused = String(!visible || reducedQuery.matches);
        if (visible === isVisibleArea) return;
        isVisibleArea = visible;
        backdrop.classList.toggle('is-visible', visible);

        if (visible) {
            if (reducedQuery.matches) {
                renderSingleFrame();
            } else {
                startLoop();
            }
        } else {
            stopLoop();
        }
    }

    function renderSingleFrame() {
        targetThemeMix = document.documentElement.classList.contains('dark') ? 0 : 1;
        themeMix = targetThemeMix;
        Object.assign(currentProfile, targetProfile);

        if (usingWebGL && renderer && silkMaterial) {
            silkMaterial.uniforms.uThemeMix.value = themeMix;
            silkMaterial.uniforms.uSilkAmp.value = currentProfile.silkAmp;
            silkMaterial.uniforms.uSilkSheen.value = currentProfile.silkSheen;
            silkMaterial.uniforms.uAmbientGlow.value = currentProfile.ambientGlow;
            renderer.render(scene, camera);
        } else {
            renderFallbackSilk(elapsedSilkTime);
        }

        updateAndDrawNeural(0, 0, 0, true);
    }

    function frame(now) {
        if (!isRunning) return;
        if (reducedQuery.matches) {
            stopLoop();
            if (isVisibleArea) renderSingleFrame();
            return;
        }
        rafId = window.requestAnimationFrame(frame);

        if (document.hidden || !isVisibleArea) {
            return;
        }

        const dtMs = lastTime ? Math.min(48, now - lastTime) : 16.67;
        lastTime = now;
        const dtFactor = dtMs / 16.67;

        targetThemeMix = document.documentElement.classList.contains('dark') ? 0 : 1;
        themeMix += (targetThemeMix - themeMix) * Math.min(1, 0.08 * dtFactor);

        lerpProfile(Math.min(1, 0.06 * dtFactor));

        pointer.x += (pointer.targetX - pointer.x) * Math.min(1, 0.08 * dtFactor);
        pointer.y += (pointer.targetY - pointer.y) * Math.min(1, 0.08 * dtFactor);

        const curScrollY = window.scrollY;
        const scrollDeltaY = curScrollY - lastScrollY;
        lastScrollY = curScrollY;
        smoothScrollY += (curScrollY - smoothScrollY) * Math.min(1, 0.14 * dtFactor);

        syncScrollTriggersData();
        const horizDelta = (horizontalPhase - lastHorizontalPhase) * width * 1.4;
        lastHorizontalPhase = horizontalPhase;

        elapsedSilkTime += (dtMs * 0.001) * currentProfile.silkSpeed;

        if (usingWebGL && renderer && silkMaterial) {
            const u = silkMaterial.uniforms;
            u.uTime.value = elapsedSilkTime;
            u.uMouse.value.set(
                (pointer.x / Math.max(width, 1)) * 2 - 1,
                -((pointer.y / Math.max(height, 1)) * 2 - 1)
            );
            u.uScroll.value = smoothScrollY / Math.max(height, 1);
            u.uHorizontal.value = horizontalPhase;
            u.uThemeMix.value = themeMix;
            u.uSilkAmp.value = currentProfile.silkAmp;
            u.uSilkSheen.value = currentProfile.silkSheen;
            u.uAmbientGlow.value = currentProfile.ambientGlow;
            renderer.render(scene, camera);
        } else {
            renderFallbackSilk(elapsedSilkTime);
        }

        updateAndDrawNeural(dtFactor, scrollDeltaY, horizDelta, false);
    }

    function startLoop() {
        if (isRunning || reducedQuery.matches || document.hidden || !isVisibleArea) return;
        isRunning = true;
        lastTime = 0;
        lastScrollY = window.scrollY;
        backdrop.dataset.paused = 'false';
        rafId = window.requestAnimationFrame(frame);
    }

    function stopLoop() {
        isRunning = false;
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
        backdrop.dataset.paused = 'true';
    }

    /* ---------------------------------------------------------------------
       5) GSAP SCROLLTRIGGER SECTION SYNC + THEME + EVENTS
       --------------------------------------------------------------------- */
    function setupSectionScrollSync() {
        const sectionIds = ['about', 'experience', 'projects', 'skills', 'hackathons', 'certifications', 'contact'];

        function activateSection(id) {
            if (!SECTION_PROFILES[id]) return;
            activeSectionId = id;
            targetProfile = SECTION_PROFILES[id];
            backdrop.dataset.activeSection = id;
        }

        if (window.ScrollTrigger) {
            const heroStage = document.getElementById('heroAboutStage');
            if (heroStage) {
                window.ScrollTrigger.create({
                    trigger: heroStage,
                    start: 'top top',
                    end: 'bottom top',
                    onEnter: () => activateSection('about'),
                    onEnterBack: () => activateSection('about')
                });
            }

            sectionIds.forEach((id) => {
                if (id === 'about') return;
                const el = document.getElementById(id);
                if (!el) return;
                window.ScrollTrigger.create({
                    trigger: el,
                    start: 'top 55%',
                    end: 'bottom 45%',
                    onEnter: () => activateSection(id),
                    onEnterBack: () => activateSection(id)
                });
            });
        }
    }

    window.addEventListener('mousemove', (e) => {
        pointer.targetX = e.clientX;
        pointer.targetY = e.clientY;
        pointer.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
        pointer.active = false;
    });

    window.addEventListener('scroll', () => {
        syncScrollTriggersData();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else if (isVisibleArea && !reducedQuery.matches) startLoop();
    });

    // Observe theme class changes on <html> for smooth Silk + Neural transitions
    const themeObserver = new MutationObserver(() => {
        targetThemeMix = document.documentElement.classList.contains('dark') ? 0 : 1;
        if (reducedQuery.matches && isVisibleArea) {
            renderSingleFrame();
        }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
    });

    reducedQuery.addEventListener('change', () => {
        if (reducedQuery.matches) {
            stopLoop();
            if (isVisibleArea) renderSingleFrame();
        } else if (isVisibleArea) {
            startLoop();
        }
    });

    function init() {
        backdrop.dataset.paused = 'true';
        initWebGLSilk();
        resize();
        setupSectionScrollSync();
        backdrop.dataset.activeSection = activeSectionId;
        syncScrollTriggersData();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.addEventListener('load', () => {
        syncScrollTriggersData();
    });
})();
