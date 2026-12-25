// In-page demo of the Chrome visualiser: Web Audio analyser drawn to a canvas.
(() => {
    const canvas = document.getElementById('spectrum');
    const ctx = canvas.getContext('2d');
    const audio = document.getElementById('track');
    const playBtn = document.getElementById('play');
    const barsInput = document.getElementById('bars');
    const styleSelect = document.getElementById('style');

    const INK = '#0f0f0f';
    const BAR = '#f0f0f0';
    const PEAK = '#45c8d4';

    let audioCtx = null;
    let analyser = null;
    let data = null;
    let peaks = [];
    let running = false;

    function setup() {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 2048;
        analyser.smoothingTimeConstant = 0.8;
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        data = new Uint8Array(analyser.frequencyBinCount);
    }

    // Group FFT bins into n bars on a log scale so bass doesn't hog the left.
    function bands(n) {
        const out = new Array(n).fill(0);
        const maxBin = Math.floor(data.length * 0.7);
        for (let i = 0; i < n; i++) {
            const lo = Math.floor(Math.pow(maxBin, i / n));
            const hi = Math.max(lo + 1, Math.floor(Math.pow(maxBin, (i + 1) / n)));
            let sum = 0;
            for (let b = lo; b < hi; b++) sum += data[b];
            out[i] = sum / (hi - lo) / 255;
        }
        return out;
    }

    function draw() {
        const w = canvas.width;
        const h = canvas.height;
        const n = parseInt(barsInput.value, 10);
        const style = styleSelect.value;

        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, w, h);

        let values;
        if (analyser && running) {
            analyser.getByteFrequencyData(data);
            values = bands(n);
        } else {
            values = new Array(n).fill(0.02);
        }
        if (peaks.length !== n) peaks = new Array(n).fill(0);

        const gap = 2;
        const bw = w / n;

        if (style === 'line') {
            ctx.strokeStyle = BAR;
            ctx.lineWidth = 2;
            ctx.beginPath();
            values.forEach((v, i) => {
                const x = i * bw + bw / 2;
                const y = h - 8 - v * (h - 16);
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.stroke();
        } else {
            values.forEach((v, i) => {
                const x = i * bw + gap / 2;
                const barW = Math.max(1, bw - gap);
                if (style === 'mirror') {
                    const bh = v * (h / 2 - 8);
                    ctx.fillStyle = BAR;
                    ctx.fillRect(x, h / 2 - bh, barW, bh * 2 || 1);
                } else {
                    const bh = v * (h - 16);
                    ctx.fillStyle = BAR;
                    ctx.fillRect(x, h - bh, barW, bh);
                    peaks[i] = Math.max(peaks[i] - 0.01, v);
                    ctx.fillStyle = PEAK;
                    ctx.fillRect(x, h - peaks[i] * (h - 16) - 4, barW, 3);
                }
            });
        }
        requestAnimationFrame(draw);
    }

    playBtn.addEventListener('click', async () => {
        if (!audioCtx) setup();
        if (audioCtx.state === 'suspended') await audioCtx.resume();
        if (audio.paused) {
            await audio.play();
            running = true;
            playBtn.textContent = 'Pause';
        } else {
            audio.pause();
            running = false;
            playBtn.textContent = 'Play demo';
        }
    });

    audio.addEventListener('ended', () => {
        running = false;
        playBtn.textContent = 'Play demo';
    });

    requestAnimationFrame(draw);
})();
