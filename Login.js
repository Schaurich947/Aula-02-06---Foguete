const botaoLogin = document.getElementById('Login');
const telaInicial = document.getElementById('telaInicial');
const areaLogin = document.getElementById('areaLogin');

botaoLogin.addEventListener('click', function () {

    const temCerteza = confirm('O acesso a esta página é restrito, tem certeza que quer continuar?');

    if (temCerteza) {
        telaInicial.style.display = 'none';
        areaLogin.style.display = 'block';
    } else {
        areaLogin.style.display = 'none';
    }
});

function validarLogin() {
    const campoUsuario = document.getElementById('usuarioLogin').value;
    const campoSenha = document.getElementById('usuarioSenha').value;
    const usuarioCorreto = "admin@sapf.fog.br";
    const senhaCorreta = "!Falcon400i";

    if (!campoUsuario.includes("@") || !campoUsuario.includes(".")) {
        alert("Por favor, insira um formato de e-mail válido.");
        document.getElementById('campoUsuario' && 'campoSenha').value = "";
    }

    else if (campoSenha.length < 8) {
        alert("A senha informada deve ter no mínimo 8 caracteres.");
        document.getElementById('campoUsuario' && 'campoSenha').value = "";
    }

    else if (campoUsuario === usuarioCorreto && campoSenha === senhaCorreta) {
        sessionStorage.setItem("usuarioLogado", "sim");
        alert("Acesso permitido! Bem-vindo ao sistema.");
        window.location.href = "home.html";

    } else {
        alert("Usuário ou senha incorretos. Tente novamente.");
        document.getElementById('usuarioSenha').value = "";
    }
}