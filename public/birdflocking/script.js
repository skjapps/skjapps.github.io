// Boids: separation, alignment, cohesion, plus a hawk that follows the pointer.
(() => {
    const canvas = document.getElementById('sky');
    const ctx = canvas.getContext('2d');
    const countIn = document.getElementById('count');
    const countOut = document.getElementById('count-out');
    const sepIn = document.getElementById('sep');
    const aliIn = document.getElementById('ali');
    const cohIn = document.getElementById('coh');
    const trailsIn = document.getElementById('trails');
    const pauseBtn = document.getElementById('pause');
    const scatterBtn = document.getElementById('scatter');

    const INK = '#0f0f0f';
    const SKY = '#f0f0f0';
    const HAWK = '#0f0f0f';

    const VIEW = 50;          // how far a bird can see
    const PERSONAL = 18;      // too-close distance
    const MAX_SPEED = 3.2;
    const MAX_FORCE = 0.06;
    const HAWK_RADIUS = 90;

    let W = 0, H = 0, dpr = 1;
    let birds = [];
    let hawk = null;
    let paused = false;

    function resize() {
        dpr = window.devicePixelRatio || 1;
        const r = canvas.getBoundingClientRect();
        W = r.width;
        H = r.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeBird() {
        const a = Math.random() * Math.PI * 2;
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            vx: Math.cos(a) * MAX_SPEED,
            vy: Math.sin(a) * MAX_SPEED,
        };
    }

    function setCount(n) {
        while (birds.length < n) birds.push(makeBird());
        birds.length = n;
        countOut.textContent = n;
    }

    function limit(x, y, max) {
        const m = Math.hypot(x, y);
        if (m > max) return [x / m * max, y / m * max];
        return [x, y];
    }

    // Shortest offset on a wrapping world, so the flock holds together across edges.
    function wrapDelta(d, size) {
        if (d > size / 2) return d - size;
        if (d < -size / 2) return d + size;
        return d;
    }

    function step() {
        const ws = parseFloat(sepIn.value);
        const wa = parseFloat(aliIn.value);
        const wc = parseFloat(cohIn.value);

        for (const b of birds) {
            let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
            for (const o of birds) {
                if (o === b) continue;
                const dx = wrapDelta(o.x - b.x, W);
                const dy = wrapDelta(o.y - b.y, H);
                const d = Math.hypot(dx, dy);
                if (d > VIEW || d === 0) continue;
                n++;
                ax += o.vx; ay += o.vy;
                cx += dx; cy += dy;
                if (d < PERSONAL) { sx -= dx / d; sy -= dy / d; }
            }

            let fx = 0, fy = 0;
            if (n > 0) {
                // alignment: steer toward the average heading
                let [tx, ty] = limit(ax / n, ay / n, MAX_SPEED);
                let [ux, uy] = limit(tx - b.vx, ty - b.vy, MAX_FORCE);
                fx += ux * wa; fy += uy * wa;
                // cohesion: steer toward the local centre
                [tx, ty] = limit(cx / n, cy / n, MAX_SPEED);
                [ux, uy] = limit(tx - b.vx, ty - b.vy, MAX_FORCE);
                fx += ux * wc; fy += uy * wc;
                // separation: steer away from anyone too close
                if (sx || sy) {
                    const m = Math.hypot(sx, sy);
                    [ux, uy] = limit(sx / m * MAX_SPEED - b.vx, sy / m * MAX_SPEED - b.vy, MAX_FORCE * 1.5);
                    fx += ux * ws; fy += uy * ws;
                }
            }

            if (hawk) {
                const dx = wrapDelta(b.x - hawk.x, W);
                const dy = wrapDelta(b.y - hawk.y, H);
                const d = Math.hypot(dx, dy);
                if (d < HAWK_RADIUS && d > 0) {
                    const push = (1 - d / HAWK_RADIUS) * 0.6;
                    fx += dx / d * push; fy += dy / d * push;
                }
            }

            b.vx += fx; b.vy += fy;
            [b.vx, b.vy] = limit(b.vx, b.vy, MAX_SPEED);
            // keep a minimum speed so nobody hovers
            const sp = Math.hypot(b.vx, b.vy);
            if (sp < 1.2) { b.vx = b.vx / (sp || 1) * 1.2; b.vy = b.vy / (sp || 1) * 1.2; }
        }

        for (const b of birds) {
            b.x = (b.x + b.vx + W) % W;
            b.y = (b.y + b.vy + H) % H;
        }
    }

    function draw() {
        if (trailsIn.checked) {
            ctx.fillStyle = 'rgba(240,240,240,0.25)';
        } else {
            ctx.fillStyle = SKY;
        }
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = INK;
        for (const b of birds) {
            const a = Math.atan2(b.vy, b.vx);
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(6, 0);
            ctx.lineTo(-4, 3.5);
            ctx.lineTo(-2, 0);
            ctx.lineTo(-4, -3.5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        if (hawk) {
            ctx.strokeStyle = HAWK;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(hawk.x, hawk.y, 10, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    function loop() {
        if (!paused) step();
        draw();
        requestAnimationFrame(loop);
    }

    function pointer(e) {
        const r = canvas.getBoundingClientRect();
        hawk = { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.addEventListener('pointermove', pointer);
    canvas.addEventListener('pointerdown', pointer);
    canvas.addEventListener('pointerleave', () => { hawk = null; });
    canvas.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') hawk = null; });

    countIn.addEventListener('input', () => setCount(parseInt(countIn.value, 10)));
    pauseBtn.addEventListener('click', () => {
        paused = !paused;
        pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    });
    scatterBtn.addEventListener('click', () => {
        for (const b of birds) {
            const a = Math.random() * Math.PI * 2;
            b.vx = Math.cos(a) * MAX_SPEED;
            b.vy = Math.sin(a) * MAX_SPEED;
        }
    });

    window.addEventListener('resize', () => {
        const oldW = W, oldH = H;
        resize();
        for (const b of birds) { b.x *= W / (oldW || W); b.y *= H / (oldH || H); }
    });

    resize();
    setCount(parseInt(countIn.value, 10));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        paused = true;
        pauseBtn.textContent = 'Resume';
    }
    loop();
})();
