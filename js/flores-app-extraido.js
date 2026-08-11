    // =============================================
    //  SECCION 1: INTRO CON MENSAJES
    // =============================================
    const messages = DATOS.mensajesIntro;

    let currentMsg = 0;
    let isAnimating = false;

    // Crear particulas decorativas en intro
    function createIntroParticles() {
        const screen = document.getElementById('intro-screen');

        // Estrellas titilantes de fondo
        for (let i = 0; i < 50; i++) {
            const s = document.createElement('div');
            s.className = 'intro-star';
            s.style.left = Math.random() * 100 + '%';
            s.style.top = Math.random() * 100 + '%';
            s.style.animationDelay = Math.random() * 3 + 's';
            s.style.animationDuration = (2 + Math.random() * 4) + 's';
            s.style.width = (1 + Math.random() * 2.5) + 'px';
            s.style.height = s.style.width;
            screen.appendChild(s);
        }

        // Particulas doradas subiendo
        for (let i = 0; i < 35; i++) {
            const p = document.createElement('div');
            p.className = 'intro-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = (40 + Math.random() * 55) + '%';
            p.style.animationDelay = Math.random() * 5 + 's';
            p.style.animationDuration = (3 + Math.random() * 4) + 's';
            p.style.background = ['#FFD700', '#FFEC8B', '#FF69B4'][Math.floor(Math.random() * 3)];
            screen.appendChild(p);
        }

        // Petalos cayendo suavemente
        for (let i = 0; i < 12; i++) {
            const petal = document.createElement('div');
            petal.className = 'falling-petal';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.top = '-20px';
            petal.style.animationDelay = Math.random() * 8 + 's';
            petal.style.animationDuration = (6 + Math.random() * 6) + 's';
            petal.style.width = (8 + Math.random() * 8) + 'px';
            petal.style.height = petal.style.width;
            const colors = [
                'radial-gradient(ellipse, #FFD700, #DAA520)',
                'radial-gradient(ellipse, #FF69B4, #FF1493)',
                'radial-gradient(ellipse, #FFEC8B, #FFD700)'
            ];
            petal.style.background = colors[Math.floor(Math.random() * 3)];
            screen.appendChild(petal);
        }

        // Corazones flotantes
        for (let i = 0; i < 12; i++) {
            const h = document.createElement('div');
            h.className = 'floating-heart';
            h.innerHTML = ['♥', '♡', '❤'][Math.floor(Math.random() * 3)];
            h.style.left = (5 + Math.random() * 90) + '%';
            h.style.top = (50 + Math.random() * 40) + '%';
            h.style.animationDelay = Math.random() * 8 + 's';
            h.style.animationDuration = (5 + Math.random() * 4) + 's';
            h.style.fontSize = (14 + Math.random() * 24) + 'px';
            h.style.color = ['#FF69B4', '#FFD700', '#FF1493', '#FFB6C1'][Math.floor(Math.random() * 4)];
            screen.appendChild(h);
        }
    }

    function nextMessage() {
        if (isAnimating) return;
        currentMsg++;

        if (currentMsg >= messages.length) {
            // Ultimo mensaje -> iniciar animacion de flores
            startFlowerTransition();
            return;
        }

        isAnimating = true;
        const btn = document.getElementById('message-btn');
        btn.classList.add('fade');

        setTimeout(() => {
            btn.textContent = messages[currentMsg];

            // Ajustar tamano si el texto es largo
            if (messages[currentMsg].length > 35) {
                btn.style.fontSize = '28px';
            } else {
                btn.style.fontSize = '36px';
            }

            btn.classList.remove('fade');
            isAnimating = false;
        }, 400);
    }

    function startFlowerTransition() {
        const intro = document.getElementById('intro-screen');
        const flowerScreen = document.getElementById('flower-screen');

        intro.classList.add('hidden');

        setTimeout(() => {
            flowerScreen.classList.add('visible');
            initFlowerAnimation();
        }, 1500);
    }

    // =============================================
    //  SECCION 2: ANIMACION DE FLORES EN CANVAS
    // =============================================
    let canvas, ctx, W, H;
    let animationTime = 0;
    let sparkles = [];
    let bgStars = [];

    function initFlowerAnimation() {
        canvas = document.getElementById('canvas');
        ctx = canvas.getContext('2d');

        function resize() {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Crear estrellas de fondo
        for (let i = 0; i < 80; i++) {
            bgStars.push({
                x: Math.random() * W,
                y: Math.random() * H * 0.5,
                size: Math.random() * 2.5 + 0.5,
                twinkle: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.03 + 0.01
            });
        }

        // Crear particulas/luciernagas
        for (let i = 0; i < 40; i++) {
            sparkles.push(createSparkle());
        }

        // Textos, tomados de datos.js
        document.getElementById('title-text').textContent = DATOS.tituloPrincipal;
        document.getElementById('subtitle-text').textContent = DATOS.subtituloPrincipal;
        document.getElementById('name-text').textContent = DATOS.pareja.nombreElla;
        document.getElementById('love-msg').textContent = DATOS.mensajeAmor;

        // Mostrar textos con delay
        setTimeout(() => document.getElementById('title-text').classList.add('show'), 2000);
        setTimeout(() => document.getElementById('subtitle-text').classList.add('show'), 3500);
        setTimeout(() => document.getElementById('name-text').classList.add('show'), 5000);
        setTimeout(() => document.getElementById('love-msg').classList.add('show'), 7000);
        setTimeout(() => {
            document.getElementById('flower-buttons').classList.add('show');
            positionSecretFlower();
            startFloatingPromises();
            if (window.Nav) Nav.mostrarBoton();
        }, 9000);

        // Contador de dias desde la fecha de inicio (datos.js)
        setTimeout(() => {
            const [y, m, d] = DATOS.pareja.fechaConocidos.split('-').map(Number);
            const start = new Date(y, m - 1, d);
            const now = new Date();
            const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
            document.getElementById('counter-num').textContent = days;
            document.getElementById('day-counter').classList.add('show');
        }, 6000);

        if (typeof revisarModoAniversario === 'function') revisarModoAniversario();
        // La capa decorativa (mariposas, luciérnagas, marco) arranca junto con
        // el jardín, no durante la intro, para no ensuciar la pantalla inicial.
        if (window.Decoracion && typeof Decoracion.init === 'function') Decoracion.init();
        // Mensaje del día: si es la primera vez que entra hoy, la saluda solo.
        if (window.MensajeDia && typeof MensajeDia.verSiEsNuevo === 'function') MensajeDia.verSiEsNuevo();

        animate();
    }

    function createSparkle() {
        return {
            x: Math.random() * (W || 800),
            y: H ? H * 0.3 + Math.random() * H * 0.5 : 300 + Math.random() * 400,
            size: Math.random() * 3 + 1,
            speedY: -(Math.random() * 1.2 + 0.3),
            speedX: (Math.random() - 0.5) * 0.5,
            life: Math.random() * 100 + 60,
            maxLife: 160,
            color: ['#FFD700', '#FFEC8B', '#FFF8DC', '#FFFACD', '#FFE4B5'][Math.floor(Math.random() * 5)]
        };
    }

    // --- Dibujar fondo ---
    function drawBackground() {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#0a0015');
        grad.addColorStop(0.4, '#1a0a2e');
        grad.addColorStop(0.7, '#15082a');
        grad.addColorStop(1, '#0d3b0d');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
    }

    // --- Dibujar estrellas ---
    function drawStars() {
        bgStars.forEach(s => {
            s.twinkle += s.speed;
            const alpha = 0.3 + Math.sin(s.twinkle) * 0.7;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 200, ${Math.max(0, alpha)})`;
            ctx.fill();
        });
    }

    // --- Dibujar suelo ---
    function drawGround() {
        const groundY = H * 0.78;
        const grad = ctx.createLinearGradient(0, groundY - 20, 0, H);
        grad.addColorStop(0, '#1a5c1a');
        grad.addColorStop(0.3, '#0d3b0d');
        grad.addColorStop(1, '#071f07');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let x = 0; x <= W; x += 8) {
            ctx.lineTo(x, groundY + Math.sin(x * 0.03 + 1) * 6 + Math.sin(x * 0.07) * 3);
        }
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        // Hierbas
        for (let i = 0; i < W; i += 15) {
            const hx = i + Math.sin(i) * 5;
            const hy = groundY + Math.sin(hx * 0.03 + 1) * 6;
            ctx.save();
            ctx.translate(hx, hy);
            ctx.rotate((-85 + Math.sin(animationTime * 0.5 + i) * 5) * Math.PI / 180);
            ctx.strokeStyle = `rgba(34, 120, 34, ${0.4 + Math.random() * 0.3})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            const hLen = 10 + Math.random() * 20;
            ctx.quadraticCurveTo(3, -hLen / 2, Math.sin(animationTime + i) * 3, -hLen);
            ctx.stroke();
            ctx.restore();
        }
    }

    // --- Dibujar tallo creciendo ---
    function drawStem(x, groundY, topY, progress, thickness, swayOffset) {
        if (progress <= 0) return;
        const currentTopY = groundY - (groundY - topY) * Math.min(progress, 1);
        const sway = Math.sin(animationTime * 0.8 + swayOffset) * 4;

        ctx.strokeStyle = '#228B22';
        ctx.lineWidth = thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, groundY);

        const steps = 30;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const py = groundY + t * (currentTopY - groundY);
            const px = x + Math.sin(t * Math.PI) * (sway + 6);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Hojas (aparecen cuando el tallo esta a medio crecer)
        if (progress > 0.4) {
            const leafProgress = Math.min((progress - 0.4) / 0.3, 1);
            drawLeaf(x, groundY, currentTopY, 0.35, 1, leafProgress, sway, thickness);
            drawLeaf(x, groundY, currentTopY, 0.55, -1, leafProgress, sway, thickness);
            if (progress > 0.6) {
                drawLeaf(x, groundY, currentTopY, 0.7, 1, Math.min((progress - 0.6) / 0.3, 1), sway, thickness * 0.8);
            }
        }

        return { x: x + Math.sin(Math.PI) * (sway + 6), y: currentTopY };
    }

    function drawLeaf(stemX, groundY, topY, posRatio, side, progress, sway, size) {
        const ly = groundY + posRatio * (topY - groundY);
        const lx = stemX + Math.sin(posRatio * Math.PI) * (sway + 6);
        const leafLen = 20 * progress * (size / 3);

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate((side * -40 + Math.sin(animationTime + posRatio * 10) * 5) * Math.PI / 180);

        ctx.fillStyle = '#2E8B2E';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * leafLen * 0.6, -leafLen * 0.4, side * leafLen, -leafLen * 0.1);
        ctx.quadraticCurveTo(side * leafLen * 0.6, leafLen * 0.3, 0, 0);
        ctx.fill();

        // Vena de la hoja
        ctx.strokeStyle = '#1a6e1a';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * leafLen * 0.4, -leafLen * 0.05, side * leafLen * 0.8, -leafLen * 0.05);
        ctx.stroke();

        ctx.restore();
    }

    // --- Dibujar flor brotando ---
    function drawFlower(cx, cy, size, bloomProgress, petalCount) {
        if (bloomProgress <= 0) return;
        const bp = Math.min(bloomProgress, 1);

        // Resplandor detras de la flor
        const glowSize = size * 60 * bp;
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowSize);
        glow.addColorStop(0, `rgba(255, 215, 0, ${0.15 * bp})`);
        glow.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(cx - glowSize, cy - glowSize, glowSize * 2, glowSize * 2);

        const petalLen = 28 * size * bp;
        const petalW = 12 * size * bp;

        // Petalos capa exterior (dorado oscuro)
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2 + Math.sin(animationTime * 0.3) * 0.02;
            drawPetal(cx, cy, angle, petalLen * 1.15, petalW * 1.1, '#B8860B', '#DAA520', bp);
        }

        // Petalos capa media (amarillo dorado)
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount;
            drawPetal(cx, cy, angle, petalLen, petalW, '#DAA520', '#FFD700', bp);
        }

        // Petalos capa interna (amarillo brillante)
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount / 2;
            drawPetal(cx, cy, angle, petalLen * 0.7, petalW * 0.7, '#FFD700', '#FFEC8B', bp);
        }

        // Centro de la flor
        const centerR = 10 * size * bp;
        const cGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, centerR);
        cGrad.addColorStop(0, '#654321');
        cGrad.addColorStop(0.5, '#8B4513');
        cGrad.addColorStop(1, '#A0522D');
        ctx.beginPath();
        ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
        ctx.fillStyle = cGrad;
        ctx.fill();

        // Semillas en el centro
        if (bp > 0.8) {
            for (let i = 0; i < 8; i++) {
                const sa = (i / 8) * Math.PI * 2;
                const sr = centerR * 0.5;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(sa) * sr, cy + Math.sin(sa) * sr, 1.5 * size, 0, Math.PI * 2);
                ctx.fillStyle = '#DAA520';
                ctx.fill();
            }
        }
    }

    function drawPetal(cx, cy, angle, length, width, color1, color2, progress) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        const grad = ctx.createLinearGradient(0, 0, length, 0);
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
            length * 0.3, -width,
            length * 0.7, -width,
            length, 0
        );
        ctx.bezierCurveTo(
            length * 0.7, width,
            length * 0.3, width,
            0, 0
        );
        ctx.fill();

        // Linea central del petalo
        ctx.strokeStyle = `rgba(139, 69, 19, ${0.15 * progress})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(2, 0);
        ctx.lineTo(length * 0.8, 0);
        ctx.stroke();

        ctx.restore();
    }

    // --- Particulas/luciernagas ---
    function updateSparkles() {
        sparkles.forEach(s => {
            s.y += s.speedY;
            s.x += s.speedX + Math.sin(animationTime + s.x * 0.01) * 0.3;
            s.life--;
            if (s.life <= 0 || s.y < 0) {
                Object.assign(s, createSparkle());
                s.y = H * 0.5 + Math.random() * H * 0.4;
            }
        });
    }

    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function drawSparkles() {
        sparkles.forEach(s => {
            const alpha = Math.min(s.life / 30, 1) * 0.8;

            // Punto brillante
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.fill();

            // Resplandor suave alrededor
            const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 4);
            glow.addColorStop(0, hexToRgba(s.color, alpha * 0.4));
            glow.addColorStop(1, hexToRgba(s.color, 0));
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 4, 0, Math.PI * 2);
            ctx.fillStyle = glow;
            ctx.fill();
        });
    }

    // --- Corazones flotantes en canvas ---
    let hearts = [];
    function spawnHeart() {
        if (hearts.length < 12) {
            hearts.push({
                x: Math.random() * W,
                y: H * 0.7 + Math.random() * H * 0.2,
                size: 5 + Math.random() * 12,
                speedY: -(0.5 + Math.random() * 1),
                speedX: (Math.random() - 0.5) * 0.5,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.02,
                alpha: 0.7,
                life: 200 + Math.random() * 200
            });
        }
    }

    function drawHeart(x, y, size, rotation, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.scale(size / 15, size / 15);
        ctx.globalAlpha = alpha;

        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.bezierCurveTo(-10, -15, -20, -5, 0, 10);
        ctx.moveTo(0, -5);
        ctx.bezierCurveTo(10, -15, 20, -5, 0, 10);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.restore();
    }

    function updateHearts() {
        hearts = hearts.filter(h => {
            h.y += h.speedY;
            h.x += h.speedX;
            h.rotation += h.rotSpeed;
            h.life--;
            h.alpha = Math.min(h.life / 50, 0.7);
            return h.life > 0;
        });
    }

    // --- Girasoles pequenos de fondo ---
    function drawSmallBackgroundFlowers(groundY, progress) {
        // Primera fila: muchas flores pequenas cerca del suelo
        const count1 = 25;
        for (let i = 0; i < count1; i++) {
            const bx = (W / (count1 + 1)) * (i + 1) + Math.sin(i * 3) * 8;
            const by = groundY + Math.sin(bx * 0.05) * 4;
            const stemH = 20 + Math.sin(i * 1.7) * 8;
            const p = Math.min(progress * 1.5, 1);
            const sway = Math.sin(animationTime * 0.5 + i) * 2;

            ctx.strokeStyle = '#1a6e1a';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + sway, by - stemH * p);
            ctx.stroke();

            if (p > 0.5) {
                const fp = (p - 0.5) * 2;
                const fy = by - stemH * p;
                const fx = bx + sway;
                for (let j = 0; j < 6; j++) {
                    const a = (j / 6) * Math.PI * 2;
                    ctx.fillStyle = '#DAA520';
                    ctx.beginPath();
                    ctx.ellipse(fx + Math.cos(a) * 5 * fp, fy + Math.sin(a) * 5 * fp,
                        3.5 * fp, 1.8 * fp, a, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.beginPath();
                ctx.arc(fx, fy, 2.5 * fp, 0, Math.PI * 2);
                ctx.fillStyle = '#8B4513';
                ctx.fill();
            }
        }

        // Segunda fila: flores medianas un poco mas atras
        const count2 = 18;
        for (let i = 0; i < count2; i++) {
            const bx = (W / (count2 + 1)) * (i + 1) + Math.sin(i * 5) * 12;
            const by = groundY + Math.sin(bx * 0.04) * 3 - 5;
            const stemH = 35 + Math.sin(i * 2.3) * 12;
            const p = Math.min(progress * 1.3, 1);
            const sway = Math.sin(animationTime * 0.4 + i * 1.5) * 3;

            ctx.strokeStyle = '#228B22';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.quadraticCurveTo(bx + sway * 2, by - stemH * p * 0.5, bx + sway, by - stemH * p);
            ctx.stroke();

            // Mini hoja
            if (p > 0.3) {
                const lx = bx + sway * 0.7;
                const ly = by - stemH * p * 0.4;
                ctx.fillStyle = '#2E8B2E';
                ctx.beginPath();
                ctx.ellipse(lx + 4 * (i % 2 === 0 ? 1 : -1), ly, 5 * p, 2 * p,
                    (i % 2 === 0 ? -0.5 : 0.5), 0, Math.PI * 2);
                ctx.fill();
            }

            if (p > 0.5) {
                const fp = (p - 0.5) * 2;
                const fy = by - stemH * p;
                const fx = bx + sway;
                // Petalos mas detallados
                for (let j = 0; j < 8; j++) {
                    const a = (j / 8) * Math.PI * 2 + animationTime * 0.02;
                    ctx.fillStyle = j % 2 === 0 ? '#FFD700' : '#DAA520';
                    ctx.beginPath();
                    ctx.ellipse(fx + Math.cos(a) * 7 * fp, fy + Math.sin(a) * 7 * fp,
                        5 * fp, 2.5 * fp, a, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.beginPath();
                ctx.arc(fx, fy, 3.5 * fp, 0, Math.PI * 2);
                ctx.fillStyle = '#8B4513';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(fx, fy, 2 * fp, 0, Math.PI * 2);
                ctx.fillStyle = '#654321';
                ctx.fill();
            }
        }

        // Tercera fila: flores mas altas en los laterales (debajo de las grandes)
        const sideFlowers = [
            0.03, 0.06, 0.10, 0.13, 0.17,
            0.83, 0.87, 0.90, 0.94, 0.97,
            0.23, 0.27, 0.40, 0.44,
            0.56, 0.60, 0.73, 0.77
        ];
        sideFlowers.forEach((xR, i) => {
            const bx = W * xR;
            const by = groundY + Math.sin(bx * 0.03) * 4;
            const stemH = 45 + Math.sin(i * 3.1) * 15;
            const p = Math.min((progress - 0.2) * 1.4, 1);
            if (p <= 0) return;
            const sway = Math.sin(animationTime * 0.6 + i * 2) * 3;

            ctx.strokeStyle = '#1f7a1f';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.quadraticCurveTo(bx + sway * 1.5, by - stemH * p * 0.5, bx + sway, by - stemH * p);
            ctx.stroke();

            if (p > 0.4) {
                const fp = Math.min((p - 0.4) / 0.6, 1);
                const fy = by - stemH * p;
                const fx = bx + sway;
                for (let j = 0; j < 8; j++) {
                    const a = (j / 8) * Math.PI * 2;
                    ctx.fillStyle = j % 2 === 0 ? '#FFD700' : '#FFEC8B';
                    ctx.beginPath();
                    ctx.ellipse(fx + Math.cos(a) * 6 * fp, fy + Math.sin(a) * 6 * fp,
                        4 * fp, 2 * fp, a, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.beginPath();
                ctx.arc(fx, fy, 3 * fp, 0, Math.PI * 2);
                ctx.fillStyle = '#A0522D';
                ctx.fill();
            }
        });
    }

    // --- Girasoles esparcidos dentro del pasto ---
    // Generar posiciones una sola vez con distribucion natural
    let fieldFlowersCache = null;
    function getFieldFlowers(groundY) {
        if (fieldFlowersCache) return fieldFlowersCache;

        fieldFlowersCache = [];
        // Zona del boton de recuerdos (centro-abajo) - evitar este espacio
        const btnCenterX = W * 0.5;
        const btnCenterY = H * 0.88;
        const btnSafeRadius = 120;

        // Generar flores con posiciones irregulares usando numeros primos
        const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];
        for (let i = 0; i < 45; i++) {
            const px = ((i * 137.508 + primes[i % 20] * 17.3) % 97) / 97;
            const py = ((i * 59.47 + primes[(i + 7) % 20] * 31.7) % 89) / 89;
            const x = W * (0.03 + px * 0.94);
            const y = groundY + 18 + py * (H - groundY - 45);

            // Saltar si esta en la zona del boton
            const dx = x - btnCenterX;
            const dy = y - btnCenterY;
            if (Math.sqrt(dx*dx + dy*dy) < btnSafeRadius) continue;

            fieldFlowersCache.push({
                x: x,
                y: y,
                size: 0.4 + ((i * 13) % 7) * 0.1,
                stemH: 10 + ((i * 17) % 11) * 3,
                phase: i * 2.37 // fase unica para movimiento
            });
        }
        return fieldFlowersCache;
    }

    function drawFieldFlowers(groundY, progress) {
        if (progress <= 0) return;
        const p = Math.min(progress, 1);
        const flowers = getFieldFlowers(groundY);

        flowers.forEach((f, i) => {
            const sway = Math.sin(animationTime * 0.35 + f.phase) * 2.5;

            // Tallito
            ctx.strokeStyle = '#1a6e1a';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(f.x, f.y);
            ctx.lineTo(f.x + sway, f.y - f.stemH * p);
            ctx.stroke();

            if (p > 0.4) {
                const fp = Math.min((p - 0.4) / 0.6, 1);
                const fy = f.y - f.stemH * p;
                const fx = f.x + sway;
                const petalSize = 4 * f.size * fp;

                for (let j = 0; j < 6; j++) {
                    const a = (j / 6) * Math.PI * 2 + f.phase * 0.1;
                    ctx.fillStyle = j % 2 === 0 ? '#FFD700' : '#DAA520';
                    ctx.beginPath();
                    ctx.ellipse(
                        fx + Math.cos(a) * petalSize * 1.5,
                        fy + Math.sin(a) * petalSize * 1.5,
                        petalSize, petalSize * 0.5, a, 0, Math.PI * 2
                    );
                    ctx.fill();
                }
                ctx.beginPath();
                ctx.arc(fx, fy, petalSize * 0.6, 0, Math.PI * 2);
                ctx.fillStyle = '#8B4513';
                ctx.fill();
            }
        });
    }

    // =============================================
    //  DATOS DE FLORES Y ANIMACION PRINCIPAL
    // =============================================

    // Definicion de flores principales
    const flowerDefs = [
        { xR: 0.08, stemTopR: 0.38, size: 0.75, petals: 10, delay: 0 },
        { xR: 0.20, stemTopR: 0.30, size: 0.95, petals: 10, delay: 0.6 },
        { xR: 0.35, stemTopR: 0.25, size: 1.1,  petals: 12, delay: 1.2 },
        { xR: 0.50, stemTopR: 0.42, size: 0.9,  petals: 10, delay: 1.8 },
        { xR: 0.65, stemTopR: 0.25, size: 1.1,  petals: 12, delay: 2.4 },
        { xR: 0.80, stemTopR: 0.30, size: 0.95, petals: 10, delay: 3.0 },
        { xR: 0.92, stemTopR: 0.38, size: 0.75, petals: 10, delay: 3.5 },
    ];

    const GROW_DURATION = 3.5;   // Segundos para que crezca tallo
    const BLOOM_DELAY = 2.5;     // Segundos despues de que el tallo termina
    const BLOOM_DURATION = 2.0;  // Segundos para que florezca

    function animate() {
        animationTime += 0.016;

        drawBackground();
        drawStars();

        const groundY = H * 0.78;
        drawGround();

        // Progreso global (segundos desde inicio)
        const globalProgress = animationTime;

        // Girasoles de fondo (sobre la linea del suelo)
        drawSmallBackgroundFlowers(groundY, Math.min(globalProgress / 3, 1));

        // Girasoles esparcidos dentro del campo de pasto
        drawFieldFlowers(groundY, Math.min(globalProgress / 4, 1));

        // Dibujar cada flor con animacion
        flowerDefs.forEach(f => {
            const x = W * f.xR;
            const topY = H * f.stemTopR;
            const elapsed = globalProgress - f.delay;

            if (elapsed <= 0) return;

            // Progreso del tallo (0 a 1)
            const stemProgress = Math.min(elapsed / GROW_DURATION, 1);
            // Easing suave
            const easedStem = 1 - Math.pow(1 - stemProgress, 3);

            const stemTop = drawStem(x, groundY, topY, easedStem, 3 * f.size, f.delay);

            // Progreso del florecimiento
            const bloomElapsed = elapsed - GROW_DURATION - (BLOOM_DELAY - GROW_DURATION);
            if (bloomElapsed > 0 && stemTop) {
                const bloomProgress = Math.min(bloomElapsed / BLOOM_DURATION, 1);
                // Easing elastico para el bloom
                const easedBloom = bloomProgress < 1
                    ? 1 - Math.pow(1 - bloomProgress, 3) * Math.cos(bloomProgress * Math.PI * 0.5)
                    : 1;
                drawFlower(stemTop.x, stemTop.y, f.size, easedBloom, f.petals);
            }
        });

        // Particulas y corazones
        updateSparkles();
        drawSparkles();

        if (globalProgress > 4) {
            if (Math.random() < 0.03) spawnHeart();
            updateHearts();
            hearts.forEach(h => drawHeart(h.x, h.y, h.size, h.rotation, h.alpha));
        }

        requestAnimationFrame(animate);
    }

    // =============================================
    //  SECCION 3: RECUERDOS (COLLAGE PANTALLA)
    // =============================================

    // El contenido real esta en datos.js (array DATOS.recuerdos)
    const recuerdos = DATOS.recuerdos;

    // Posiciones aleatorias estilo collage desordenado
    function generateCollagePositions(count, containerW, containerH) {
        const positions = [];
        const photoW = Math.min(220, containerW * 0.28);
        const cols = Math.ceil(Math.sqrt(count * (containerW / containerH)));
        const rows = Math.ceil(count / cols);
        const cellW = containerW / cols;
        const cellH = containerH / rows;

        for (let i = 0; i < count; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = col * cellW + (Math.random() * 0.5 - 0.1) * cellW;
            const y = row * cellH + (Math.random() * 0.4 - 0.1) * cellH;
            const rot = (Math.random() - 0.5) * 24; // -12 a 12 grados
            positions.push({
                left: Math.max(0, Math.min(x, containerW - photoW)),
                top: y,
                rotation: rot,
                width: photoW + (Math.random() - 0.5) * 40,
                zIndex: 205 + Math.floor(Math.random() * 10)
            });
        }
        return positions;
    }

    let collageBuilt = false;

    function buildCollage() {
        if (collageBuilt) return;
        collageBuilt = true;

        const collage = document.getElementById('collage');
        const containerW = collage.offsetWidth;
        const rows = Math.ceil(recuerdos.length / 3);
        const estimatedH = rows * 280;
        collage.style.minHeight = estimatedH + 'px';
        const positions = generateCollagePositions(recuerdos.length, containerW, estimatedH);

        recuerdos.forEach((r, i) => {
            const div = document.createElement('div');
            div.className = 'collage-photo';
            div.style.width = positions[i].width + 'px';
            div.style.left = positions[i].left + 'px';
            div.style.top = positions[i].top + 'px';
            div.style.zIndex = positions[i].zIndex;

            const finalRot = positions[i].rotation;
            // Animacion: cae desde arriba con rotacion
            const startRot = (Math.random() - 0.5) * 90;
            div.style.transform = `scale(0.3) rotate(${startRot}deg) translateY(-200px)`;

            if (r.thumb) {
                div.innerHTML = `<img src="${r.thumb}" loading="lazy" alt="${r.caption}"><div class="photo-caption">${r.caption}</div>`;
                div.onclick = () => openLightbox(r.src, r.caption);
            } else {
                div.innerHTML = `<div class="photo-placeholder">&#10087;<span>${r.caption}</span></div><div class="photo-caption">${r.caption}</div>`;
            }

            collage.appendChild(div);

            // Animacion escalonada: cada foto cae con delay
            setTimeout(() => {
                div.classList.add('landed');
                div.style.transition = `transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease`;
                div.style.transform = `scale(1) rotate(${finalRot}deg) translateY(0)`;
            }, 400 + i * 250);
        });

        // Particulas rosa en fondo
        const particles = document.getElementById('recuerdos-particles');
        for (let i = 0; i < 25; i++) {
            const p = document.createElement('div');
            p.className = 'r-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = (40 + Math.random() * 55) + '%';
            p.style.animationDelay = Math.random() * 5 + 's';
            p.style.animationDuration = (4 + Math.random() * 4) + 's';
            p.style.background = ['#FF69B4', '#FFD700', '#FFEC8B', '#FF1493'][Math.floor(Math.random() * 4)];
            particles.appendChild(p);
        }
    }

    function goToRecuerdos() {
        document.getElementById('flower-screen').style.display = 'none';
        document.getElementById('overlay-text').style.display = 'none';
        document.getElementById('bottom-text').style.display = 'none';
        document.getElementById('flower-buttons').style.display = 'none';
        document.getElementById('day-counter').style.display = 'none';
        document.getElementById('secret-flower').style.display = 'none';
        if (promiseInterval) { clearInterval(promiseInterval); promiseInterval = null; }
        document.getElementById('recuerdos-screen').classList.add('visible');
        document.getElementById('back-btn').classList.add('show');
        buildCollage();
    }

    function goToFlores() {
        document.getElementById('recuerdos-screen').classList.remove('visible');
        document.getElementById('back-btn').classList.remove('show');
        document.getElementById('flower-screen').style.display = 'block';
        document.getElementById('overlay-text').style.display = 'block';
        document.getElementById('bottom-text').style.display = 'block';
        document.getElementById('flower-buttons').style.display = 'flex';
        document.getElementById('day-counter').style.display = 'block';
        document.getElementById('secret-flower').style.display = 'block';
        startFloatingPromises();
    }

    function openLightbox(src, caption) {
        document.getElementById('lb-img').src = src;
        document.getElementById('lb-caption').textContent = caption || '';
        document.getElementById('lightbox').classList.add('open');
    }

    function closeLightbox() {
        document.getElementById('lightbox').classList.remove('open');
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeLightbox(); closeCarta(); }
    });

    // =============================================
    //  SECCION 4: CARTA SECRETA
    // =============================================

    function positionSecretFlower() {
        // Posicionar la zona clickeable sobre el girasol de xR: 0.92
        const hint = document.getElementById('secret-flower');
        const flowerX = window.innerWidth * 0.92;
        const flowerY = window.innerHeight * 0.38;
        hint.style.left = (flowerX - 30) + 'px';
        hint.style.top = (flowerY - 30) + 'px';
        hint.classList.add('show');

        window.addEventListener('resize', () => {
            const fx = window.innerWidth * 0.92;
            const fy = window.innerHeight * 0.38;
            hint.style.left = (fx - 30) + 'px';
            hint.style.top = (fy - 30) + 'px';
        });
    }

    function openCarta() {
        const fecha = new Date().toLocaleDateString('es-ES', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
        document.getElementById('carta-fecha').textContent = fecha;
        // El texto de la carta se toma de datos.js (para editarlo sin tocar HTML)
        if (window.DATOS && DATOS.carta) {
            const s = document.getElementById('carta-saludo');
            const b = document.getElementById('carta-body');
            const f = document.getElementById('carta-firma');
            if (s) s.textContent = DATOS.carta.saludo;
            if (b) b.textContent = DATOS.carta.cuerpo;
            if (f) f.innerHTML = DATOS.carta.firma; // firma puede traer <br> y entidades
        }
        document.getElementById('carta-screen').classList.add('visible');
    }

    function closeCarta() {
        document.getElementById('carta-screen').classList.remove('visible');
    }

    // =============================================
    //  SECCION 5: MUSICA
    // =============================================
    // El reproductor real vive en js/modulos/playlist.js (soporta varias
    // canciones desde DATOS.playlist). Esta funcion solo delega en el modulo
    // para que el boton "Nuestra Música" siga funcionando.

    function toggleMusic() {
        if (window.Playlist && typeof window.Playlist.toggle === 'function') {
            window.Playlist.toggle();
        }
    }

    // =============================================
    //  SECCION 6: PROMESAS FLOTANTES
    // =============================================

    const promesas = (window.DATOS && DATOS.promesas) ? DATOS.promesas : [
        "Te amaré por siempre",
        "Siempre juntos",
        "Casarnos",
        "Siempre lucharé por nuestro amor",
        "Te haré la más feliz",
        "Superaremos todo"
    ];

    let promiseIndex = 0;
    let promiseInterval = null;

    function startFloatingPromises() {
        launchPromise();
        promiseInterval = setInterval(launchPromise, 4000);
    }

    function launchPromise() {
        const text = promesas[promiseIndex % promesas.length];
        promiseIndex++;

        const el = document.createElement('div');
        el.className = 'floating-promise';
        el.textContent = text;

        // Posicion aleatoria horizontal
        const startX = 10 + Math.random() * 75;
        const startY = 65 + Math.random() * 20;
        el.style.left = startX + '%';
        el.style.top = startY + '%';

        document.body.appendChild(el);

        // Animar: aparece, sube y desaparece
        const duration = 7000 + Math.random() * 3000;
        const drift = (Math.random() - 0.5) * 100;
        el.animate([
            { opacity: 0, transform: 'translateY(0) translateX(0) scale(0.8)' },
            { opacity: 0.85, transform: 'translateY(-30px) translateX(' + drift * 0.2 + 'px) scale(1)', offset: 0.15 },
            { opacity: 0.7, transform: 'translateY(-120px) translateX(' + drift * 0.6 + 'px) scale(1)' , offset: 0.6 },
            { opacity: 0, transform: 'translateY(-220px) translateX(' + drift + 'px) scale(0.9)' }
        ], { duration: duration, easing: 'ease-out' });

        setTimeout(() => el.remove(), duration);
    }

    // --- Iniciar ---
    createIntroParticles();
