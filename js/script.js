
/* =========================
   LOGIN
========================= */

const formLogin = document.getElementById('formLogin');

if (formLogin) {

    formLogin.addEventListener('submit', function(event) {

        event.preventDefault();

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        if (email === '' || senha === '') {
            alert('Preencha todos os campos!');
            return;
        }

        window.location.href = 'TelaInicial.html';

    });

}


/* =========================
   CADASTRO
========================= */

const formCadastro = document.getElementById('formCadastro');

if (formCadastro) {

    formCadastro.addEventListener('submit', function(event) {

        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const senha = document.getElementById('senha').value;
        const confirmarSenha = document.getElementById('confirmarSenha').value;
        const termosAceitos = document.getElementById('termos').checked;

        if (senha !== confirmarSenha) {
            alert('As senhas não são iguais!');
            return;
        }

        if (!termosAceitos) {
            alert('Aceite os termos de uso!');
            return;
        }

        alert('Cadastro realizado com sucesso!');

        window.location.href = 'index.html';

    });

}


/* =========================
   MOSTRAR E ESCONDER SENHA
========================= */

const iconesSenha = document.querySelectorAll('.VerSenha');

iconesSenha.forEach(function(icone) {

    icone.addEventListener('click', function() {

        const campoSenha = icone.parentElement.querySelector('input');

        if (campoSenha.type === 'password') {

            campoSenha.type = 'text';
            icone.src = 'img/EyeOff.png';
            icone.alt = 'Esconder senha';

        } else {

            campoSenha.type = 'password';
            icone.src = 'img/EyeOn.png';
            icone.alt = 'Mostrar senha';

        }

    });

});

const ClienteSelecionado = document.getElementById('usuario');
const ParceiroSelecionado = document.getElementById('empresa');

const iconeTurista = document.querySelector('.iconeTurista');
const iconeParceiro = document.querySelector('.iconeParceiro');

if (ClienteSelecionado && iconeTurista && iconeParceiro) {

    ClienteSelecionado.addEventListener('change', function() {

        iconeTurista.src = 'img/TuristaAtivo.png';
        iconeParceiro.src = 'img/ParceiroNaoAtivo.png';

    });

}

// Quando selecionar Parceiro
ParceiroSelecionado.addEventListener('change', function() {

    iconeTurista.src = 'img/TuristaNaoAtivo.png';
    iconeParceiro.src = 'img/ParceiroAtivo.png';

});


const cardsCupons = document.querySelectorAll(".cardOff");

const painelQR = document.getElementById("painelQR");
const qrCode = document.getElementById("qrCode");

const tituloQR = document.getElementById("tituloQR");
const validadeQR = document.getElementById("validadeQR");

const baixarQR = document.getElementById("baixarQR");

cardsCupons.forEach(card => {

    card.addEventListener("click", () => {

        const codigo = card.dataset.codigo;
        const titulo = card.dataset.titulo;
        const validade = card.dataset.validade;

        qrCode.innerHTML = "";

        cardsCupons.forEach(item => {
            item.classList.remove("selecionado");
        });

        card.classList.add("selecionado");

        painelQR.classList.add("ativo");

        tituloQR.textContent = titulo;
        validadeQR.textContent = "Válido somente até " + validade;

        new QRCode(qrCode, {
            text: codigo,
            width: 180,
            height: 180
        });

    });

});

baixarQR.addEventListener("click", () => {

    const imagemQR = qrCode.querySelector("img");

    if (imagemQR) {
        const link = document.createElement("a");

        link.href = imagemQR.src;
        link.download = "cupom-show-trip.png";

        link.click();
    }

});
