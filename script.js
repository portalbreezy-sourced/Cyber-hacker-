const start = document.getElementById("start");
const retry = document.getElementById("retry");
const loading = document.getElementById("loading");
const alertBox = document.getElementById("alert");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

let timers = [];

function limparTimers() {
    timers.forEach(clearTimeout);
    timers = [];
}

function iniciarAnalise() {
    limparTimers();

    const numero = document.getElementById("usuario").value.trim();

    if (!numero) {
        message.textContent = "Introduza um número fictício de teste.";
        loading.style.display = "block";
        return;
    }

    start.disabled = true;
    start.textContent = "PROCESSAMENTO...";
    alertBox.style.display = "none";
    loading.style.display = "block";

    message.innerHTML = "";
    bar.style.width = "0%";
    percentage.textContent = "0%";

    const terminal = document.createElement("div");
    terminal.className = "terminal";
    terminal.setAttribute("aria-live", "polite");
    message.replaceWith(terminal);
    
    const linhas = [
        ["[SYSTEM] Inicializando módulos...", "yellow"],
        ["[NETWORK] Verificando interface local...", "yellow"],
        ["[ENGINE] Carregando módulos de análise...", "green"],
        ["[DATA] Processando dados de teste...", "green"],
        ["[SECURITY] Executando verificação interna...", "green"],
        ["[SYSTEM] Aguardando resposta do serviço...", "yellow"],
        ["[ERROR] SERVER CONNECTION FAILED", "red"],
        ["[ERROR] OTP EXPIRED", "red"],
        ["[SYSTEM] Tente novamente mais tarde.", "red"]
    ];

    const inicio = Date.now();

    function atualizar() {
        const segundos = Math.floor((Date.now() - inicio) / 1000);
        const progresso = Math.min(100, Math.floor(segundos / 40 * 100));

        bar.style.width = progresso + "%";
        percentage.textContent = progresso + "%";

        if (segundos >= 40) {
            terminal.innerHTML +=
                '<div class="terminal-line red">[ERROR] SERVER CONNECTION FAILED</div>' +
                '<div class="terminal-line red">[ERROR] OTP EXPIRED</div>' +
                '<div class="terminal-line red">[SYSTEM] Tente novamente mais tarde.</div>';

            clearInterval(intervalo);
            loading.style.display = "none";
            alertBox.style.display = "block";
            start.disabled = false;
            start.textContent = "INICIAR ANÁLISE";
            return;
        }

        const indice = Math.min(
            linhas.length - 4,
            Math.floor(segundos / 5)
        );

        if (segundos % 5 === 0) {
            const [texto, cor] = linhas[indice];
            terminal.innerHTML +=
                `<div class="terminal-line ${cor}"></div>`;
            terminal.lastElementChild.textContent = texto;
        }
    }

    const intervalo = setInterval(atualizar, 1000);
    timers.push(intervalo);
    atualizar();
}

start.addEventListener("click", iniciarAnalise);
retry.addEventListener("click", iniciarAnalise);

// SELEÇÃO DE PLATAFORMA PARA SIMULAÇÃO LOCAL
const platformButtons = document.querySelectorAll(".platform-btn");
const selectedPlatform = document.getElementById("selected-platform");

platformButtons.forEach(button => {
    button.addEventListener("click", () => {
        platformButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        selectedPlatform.textContent =
            "Modo selecionado: " + button.dataset.platform;
    });
});

// CAMPOS DINÂMICOS POR PLATAFORMA
platformButtons.forEach(button => {
    button.addEventListener("click", () => {
        const campo = document.getElementById("usuario");
        const label = document.getElementById("campo-label");
        const otpLabel = document.querySelector('label[for="otp"]');
        const otp = document.getElementById("otp");

        const plataforma = button.dataset.platform;

        if (plataforma === "WhatsApp") {
            label.textContent = "NÚMERO DE TESTE";
            campo.placeholder = "Ex.: +244 900 000 000";
        } else {
            label.textContent = "LINK DO PERFIL";
            campo.placeholder = plataforma === "Facebook"
                ? "https://facebook.com/perfil-exemplo"
                : "https://instagram.com/perfil-exemplo";
        }

        campo.value = "";
    });
});
