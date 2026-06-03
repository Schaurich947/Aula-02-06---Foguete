// Verificação de sessão: bloqueia acesso direto sem login
if (sessionStorage.getItem("usuarioLogado") !== "sim") {
    alert("Acesso negado! Faça o login.");
    window.location.href = "login.html";
}

// 1. MAPEANDO O PAINEL
const displayStatus = document.getElementById('display-status');
const displayAltitude = document.getElementById('display-altitude');
const displayCombustivel = document.getElementById('display-combustivel');

const switchBaterias = document.getElementById('switch-baterias');
const switchOxigenio = document.getElementById('switch-oxigenio');
const switchComunicacao = document.getElementById('switch-comunicacao');

const alavancaCarga = document.getElementById('alavanca-carga');
const alavancaMotor = document.getElementById('alavanca-motor');

const btnLancar = document.getElementById('btn-lancar');
const btnAbortar = document.getElementById('btn-abortar');

// Variáveis de voo
let timerSimulacao;
let altitude = 0;
let velocidade = 0;
let combustivelAtual = 0;
let emVoo = false;

// 2. LANÇAMENTO
btnLancar.addEventListener('click', function () {

    if (!switchBaterias.checked || !switchOxigenio.checked || !switchComunicacao.checked) {
        alert("ERRO NO CHECKLIST! Ligue todos os sistemas de segurança antes de lançar.");
        return;
    }

    combustivelAtual = parseInt(alavancaCarga.value);
    let potenciaInicial = parseInt(alavancaMotor.value);

    if (potenciaInicial === 0) {
        alert("A potência do motor está em 0. O foguete não sairá do chão!");
        return;
    }

    emVoo = true;
    btnLancar.disabled = true;
    displayStatus.innerText = "Iniciando Contagem Regressiva...";
    displayStatus.style.color = "orange";

    // Contagem regressiva
    let contagem = 10;
    let timerContagem = setInterval(() => {
        displayStatus.innerText = "Lançamento em T-Minus " + contagem + "...";
        contagem--;

        if (contagem < 0) {
            clearInterval(timerContagem);
            iniciarSimulacaoFisica(potenciaInicial);
        }
    }, 1000);
});

// 3. FÍSICA DO VOO
function iniciarSimulacaoFisica(potenciaMotor) {
    displayStatus.innerText = "LIFTOFF! Foguete em Voo!";
    displayStatus.style.color = "green";

    timerSimulacao = setInterval(() => {

        let pesoFoguete = 20 + (combustivelAtual * 0.5);
        let empuxoAtual = (combustivelAtual > 0) ? potenciaMotor : 0;
        let aceleracao = empuxoAtual - pesoFoguete;

        velocidade += aceleracao * 0.1;
        altitude += velocidade * 0.1;

        if (combustivelAtual > 0) {
            combustivelAtual -= 1;
        } else {
            combustivelAtual = 0;
            displayStatus.innerText = "Combustível Esgotado! Cairá pela gravidade.";
            displayStatus.style.color = "red";
        }

        if (altitude <= 0 && emVoo) {
            altitude = 0;
            velocidade = 0;
            emVoo = false;
            clearInterval(timerSimulacao);
            btnLancar.disabled = false;
            displayStatus.innerText = "Missão Encerrada. Foguete tocou o solo.";
            displayStatus.style.color = "black";
        }

        displayAltitude.innerText = Math.max(0, altitude).toFixed(2);
        displayCombustivel.innerText = Math.max(0, combustivelAtual);

    }, 100);
}

// 4. ABORTAR
btnAbortar.addEventListener('click', function () {
    if (emVoo || btnLancar.disabled) {
        clearInterval(timerSimulacao);
        emVoo = false;
        altitude = 0;
        displayAltitude.innerText = "0.00";
        displayStatus.innerText = "MISSÃO ABORTADA PELO COMANDANTE!";
        displayStatus.style.color = "red";
        btnLancar.disabled = false;
    }
});