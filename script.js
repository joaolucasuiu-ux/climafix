// ==========================================
// CLIMAPLAY - PLAYER HTML5 COM TRANSCRIÇÃO
// ==========================================

// 1. ELEMENTOS HTML
const player = document.getElementById("player");
const playBtn = document.getElementById("playBtn");
const timeDisplay = document.getElementById("time");
const bar = document.getElementById("bar");
const fill = document.getElementById("fill");
const knob = document.getElementById("knob");
const box = document.getElementById("transcript");
const lines = document.querySelectorAll(".line");

// 2. FORMATAR TEMPO
// Converte segundos brutos em MM:SS:CC (minutos:segundos:centésimos)
// Exemplo: 145.45 -> "02:25:45"
function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;

    // Trabalha com centésimos inteiros para evitar erros de ponto flutuante
    const totalCs = Math.round(seconds * 100);

    const cs = totalCs % 100;
    const s = Math.floor(totalCs / 100) % 60;
    const m = Math.floor(totalCs / 6000);

    const pad = function (n) {
        return String(n).padStart(2, "0");
    };

    return pad(m) + ":" + pad(s) + ":" + pad(cs);
}

// 3. PLAY E PAUSE
function togglePlay() {
    if (player.paused) {
        player.play();
    } else {
        player.pause();
    }
}

playBtn.addEventListener("click", togglePlay);
player.addEventListener("click", togglePlay);

// Bloqueia o menu de clique direito (no Chrome ele tem "Mostrar controles")
player.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

// 4. ATUALIZAR TEXTO DO BOTÃO
player.addEventListener("play", function () {
    playBtn.textContent = "❚❚ Pause";
    startLoop();
});

player.addEventListener("pause", function () {
    playBtn.textContent = "▶ Play";
    stopLoop();
});

player.addEventListener("ended", function () {
    playBtn.textContent = "↻ Recomeçar";
    stopLoop();
    updateUI();
});

// 5. ATUALIZAR BARRA DE TEMPO E CONTADOR
function updateUI() {
    const duration = player.duration;
    const current = player.currentTime;

    if (Number.isFinite(duration) && duration > 0) {
        const percent = (current / duration) * 100;

        fill.style.width = percent + "%";
        knob.style.left = percent + "%";
        bar.setAttribute("aria-valuenow", Math.round(percent));

        timeDisplay.textContent =
            formatTime(current) + " / " + formatTime(duration);
    }
}

// 6. SINCRONIZAR TRANSCRIÇÃO
let activeLine = null;

function updateTranscript() {
    const currentTime = player.currentTime;
    let currentLine = null;

    lines.forEach(function (line) {
        // aceita decimais: data-time="8.4"
        if (currentTime >= Number(line.dataset.time)) {
            currentLine = line;
        }
    });

    // Só mexe no DOM quando a linha realmente muda
    if (currentLine === activeLine) return;

    if (activeLine) {
        activeLine.classList.remove("highlight");
    }

    if (currentLine) {
        currentLine.classList.add("highlight");

        // Rola somente o painel (scrollIntoView poderia rolar a página inteira)
        box.scrollTo({
            top:
                currentLine.offsetTop -
                box.clientHeight / 2 +
                currentLine.offsetHeight / 2,
            behavior: "smooth"
        });
    }

    activeLine = currentLine;
}

// 7. LOOP DE SINCRONIA
// O evento "timeupdate" dispara só ~4x por segundo (atraso de até 250 ms).
// Enquanto o vídeo toca, usamos requestAnimationFrame (~60x por segundo,
// alinhado com a tela). Ao pausar, o loop é cancelado para não gastar CPU.
let rafId = null;

function tick() {
    updateUI();
    updateTranscript();
    rafId = requestAnimationFrame(tick);
}

function startLoop() {
    if (!rafId) tick();
}

function stopLoop() {
    cancelAnimationFrame(rafId);
    rafId = null;
}

// Com o vídeo pausado o loop não roda; estes eventos cobrem pulos e arrastos
player.addEventListener("timeupdate", function () {
    updateUI();
    updateTranscript();
});

player.addEventListener("seeked", function () {
    updateUI();
    updateTranscript();
});

// 8. CLICAR NA TRANSCRIÇÃO
lines.forEach(function (line) {
    line.addEventListener("click", function () {
        player.currentTime = Number(this.dataset.time);
        player.play();
        updateTranscript();
    });
});

// 9. BARRA DE TEMPO (clicar e arrastar, mouse e toque)
function seekFromPointer(e) {
    const rect = bar.getBoundingClientRect();
    let ratio = (e.clientX - rect.left) / rect.width;
    ratio = Math.min(1, Math.max(0, ratio));

    if (Number.isFinite(player.duration) && player.duration > 0) {
        player.currentTime = ratio * player.duration;
    }
}

bar.addEventListener("pointerdown", function (e) {
    bar.setPointerCapture(e.pointerId);
    seekFromPointer(e);
});

bar.addEventListener("pointermove", function (e) {
    if (bar.hasPointerCapture(e.pointerId)) {
        seekFromPointer(e);
    }
});

// Teclado: setas na barra voltam/avançam 5s
bar.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") player.currentTime += 5;
    if (e.key === "ArrowLeft") player.currentTime -= 5;
});

// 10. CARREGAMENTO DO VÍDEO
player.addEventListener("loadedmetadata", function () {
    timeDisplay.textContent =
        formatTime(0) + " / " + formatTime(player.duration);
});

console.log("ClimaPlay iniciado com HTML5!");