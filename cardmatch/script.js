// Card Match: classic pairs memory game with the original card art.
(() => {
    const board = document.getElementById('board');
    const sizeIn = document.getElementById('size');
    const backIn = document.getElementById('back');
    const newBtn = document.getElementById('new');
    const movesOut = document.getElementById('moves');
    const timeOut = document.getElementById('time');
    const bestOut = document.getElementById('best');
    const winOut = document.getElementById('win');

    const CARD_COUNT = 48; // A–Q of each suit
    const COLS = { 8: 4, 12: 6, 18: 6 };

    let first = null;
    let lock = false;
    let moves = 0;
    let matched = 0;
    let pairs = 8;
    let start = 0;
    let timer = null;

    // card-01..12 spades, 13..24 hearts, 25..36 diamonds, 37..48 clubs; A..Q in each
    const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];
    const RANKS = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen'];
    const cardName = (n) => `${RANKS[(n - 1) % 12]} of ${SUITS[Math.floor((n - 1) / 12)]}`;
    const status = document.getElementById('sr-status');
    const say = (msg) => { status.textContent = msg; };

    const cardUrl =(n) => `/cardmatch/assets/cards/card-${String(n).padStart(2, '0')}.png`;
    const backUrl = () => `/cardmatch/assets/cards/back-${backIn.value}.png`;
    const bestKey = () => `cardmatch-best-${pairs}`;

    function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function fmt(ms) {
        const s = Math.floor(ms / 1000);
        return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }

    function showBest() {
        const best = JSON.parse(localStorage.getItem(bestKey()) || 'null');
        bestOut.textContent = best ? `${best.moves} moves, ${fmt(best.ms)}` : '–';
    }

    function tick() {
        timeOut.textContent = fmt(Date.now() - start);
    }

    function newGame() {
        pairs = parseInt(sizeIn.value, 10);
        board.style.setProperty('--cols', COLS[pairs]);
        first = null; lock = false; moves = 0; matched = 0; start = 0;
        clearInterval(timer); timer = null;
        movesOut.textContent = '0';
        timeOut.textContent = '0:00';
        winOut.hidden = true;
        showBest();

        const ids = shuffle([...Array(CARD_COUNT)].map((_, i) => i + 1)).slice(0, pairs);
        const deck = shuffle([...ids, ...ids]);

        board.innerHTML = '';
        deck.forEach((id, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'card';
            btn.dataset.id = id;
            btn.dataset.pos = i + 1;
            btn.setAttribute('aria-label', `Card ${i + 1}, face down`);
            btn.innerHTML = `<span class="face back" style="background-image:url('${backUrl()}')"></span>` +
                `<span class="face front" style="background-image:url('${cardUrl(id)}')"></span>`;
            btn.addEventListener('click', () => flip(btn));
            board.appendChild(btn);
        });
    }

    function flip(card) {
        if (lock || card === first || card.classList.contains('done')) return;
        if (!timer) { start = Date.now(); timer = setInterval(tick, 250); }

        card.classList.add('up');
        const name = cardName(+card.dataset.id);
        card.setAttribute('aria-label', `Card ${card.dataset.pos}, ${name}`);

        if (!first) { first = card; say(name); return; }

        moves++;
        movesOut.textContent = moves;

        if (first.dataset.id === card.dataset.id) {
            first.classList.add('done');
            card.classList.add('done');
            first.disabled = card.disabled = true;
            first.setAttribute('aria-label', `Card ${first.dataset.pos}, ${name}, matched`);
            card.setAttribute('aria-label', `Card ${card.dataset.pos}, ${name}, matched`);
            say(`${name}. Match! ${matched + 1} of ${pairs} pairs found.`);
            first = null;
            matched++;
            if (matched === pairs) finish();
        } else {
            lock = true;
            say(`${name}. No match.`);
            const a = first;
            first = null;
            setTimeout(() => {
                a.classList.remove('up');
                card.classList.remove('up');
                a.setAttribute('aria-label', `Card ${a.dataset.pos}, face down`);
                card.setAttribute('aria-label', `Card ${card.dataset.pos}, face down`);
                lock = false;
            }, 800);
        }
    }

    function finish() {
        clearInterval(timer);
        const ms = Date.now() - start;
        tick();
        const best = JSON.parse(localStorage.getItem(bestKey()) || 'null');
        const isBest = !best || moves < best.moves || (moves === best.moves && ms < best.ms);
        if (isBest) localStorage.setItem(bestKey(), JSON.stringify({ moves, ms }));
        winOut.textContent = isBest
            ? `Done in ${moves} moves and ${fmt(ms)}. New best!`
            : `Done in ${moves} moves and ${fmt(ms)}.`;
        winOut.hidden = false;
        showBest();
    }

    backIn.addEventListener('change', () => {
        board.querySelectorAll('.face.back').forEach((el) => {
            el.style.backgroundImage = `url('${backUrl()}')`;
        });
    });
    sizeIn.addEventListener('change', newGame);
    newBtn.addEventListener('click', newGame);

    newGame();
})();
