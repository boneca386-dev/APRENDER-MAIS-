// APRENDER+ - Funções iniciais

// Alternar modo escuro
const btnTema = document.getElementById("btn-tema");

if (btnTema) {
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("modo-escuro");
    });
}

// Contador de cliques
const btnContador = document.getElementById("btn-contador");
const numeroCliques = document.getElementById("numero-cliques");

let cliques = 0;

if (btnContador && numeroCliques) {
    btnContador.addEventListener("click", () => {
        cliques++;
        numeroCliques.textContent = cliques;
    });
}

// Formulário e salvamento do estudante
const formulario = document.getElementById("meu-formulario");
const mensagem = document.getElementById("mensagem-dinamica");

if (formulario && mensagem) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

const nome = document.getElementById("nome").value;
const email = document.getElementById("email").value;
const senha = document.getElementById("senha").value;
        const estudante = {
    nome: nome,
    email: email,
    senha: senha
};

        localStorage.setItem("aprenderEstudante", JSON.stringify(estudante));

        mensagem.textContent = `Olá, ${nome}! Seja bem-vindo ao APRENDER+!`;
    });
}
// Recuperar estudante salvo no navegador
const estudanteSalvo = localStorage.getItem("aprenderEstudante");

if (estudanteSalvo && mensagem) {
    const estudante = JSON.parse(estudanteSalvo);

    mensagem.textContent = `Olá novamente, ${estudante.nome}! Que bom ter você de volta ao APRENDER+!`;
}
// Corrigir resposta da primeira pergunta
let acertos = 0;
let pergunta2Acertou = false;
let pergunta1Acertou = false;

function verificarResposta() {

    const resposta = document.querySelector('input[name="pergunta1"]:checked');
    const resultado = document.getElementById("resultado-pergunta1");

    if (!resposta) {
        resultado.textContent = "Por favor, escolha uma alternativa!";
        return;
    }

    if (resposta.value === "B") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!pergunta1Acertou) {
            acertos++;
            pergunta1Acertou = true;
            atualizarPontuacao();
        }

    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }
}


// Corrigir resposta da segunda pergunta
function verificarResposta2() {

    const resposta = document.querySelector('input[name="pergunta2"]:checked');
    const resultado = document.getElementById("resultado-pergunta2");

    if (!resposta) {
        resultado.textContent = "Por favor, escolha uma alternativa!";
        return;
    }

    if (resposta.value === "B") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!pergunta2Acertou) {
            acertos++;
            pergunta2Acertou = true;
            atualizarPontuacao();
        }

    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }
}
// Contar os acertos das perguntas


function atualizarPontuacao() {
    const pontuacao = document.getElementById("pontuacao");
    const textoProgresso = document.getElementById("texto-progresso");
    const porcentagemProgresso = document.getElementById("porcentagem-progresso");
    const mensagemConquista = document.getElementById("mensagem-conquista");

    const porcentagem = (acertos / 2) * 100;

    if (pontuacao) {
        pontuacao.textContent = `Você acertou ${acertos} de 2 perguntas.`;
    }

    if (textoProgresso) {
        textoProgresso.textContent = `Você acertou ${acertos} de 2 perguntas.`;
    }

    if (porcentagemProgresso) {
        porcentagemProgresso.textContent = `${porcentagem}% de aproveitamento`;
    }

    if (mensagemConquista) {
        if (acertos === 2) {
            mensagemConquista.textContent = "🏆 Parabéns! Você concluiu sua primeira atividade!";
        } else if (acertos === 1) {
            mensagemConquista.textContent = "⭐ Você já começou sua jornada! Continue praticando!";
        }
    }
}


// Abrir janela de login
function abrirLogin() {
    const estudanteSalvo = localStorage.getItem("aprenderEstudante");

    if (!estudanteSalvo) {
        alert("Faça seu cadastro primeiro no APRENDER+!");
        return;
    }

    const email = prompt("Digite seu e-mail:");
    const senha = prompt("Digite sua senha:");

    const estudante = JSON.parse(estudanteSalvo);

    if (email === estudante.email && senha === estudante.senha) {
        alert("Bem-vindo ao APRENDER+, " + estudante.nome + "!");

        const area = document.getElementById("area-estudante");

        if (area) {
            area.scrollIntoView({ behavior: "smooth" });
        }

    } else {
        alert("E-mail ou senha incorretos. Tente novamente.");
    }
}
// Sair e permitir a entrada de um novo aluno
function sairAluno() {
    localStorage.removeItem("aprenderEstudante");
    alert("Você saiu do APRENDER+. Um novo aluno já pode fazer o cadastro!");
    location.reload();
}
// ATIVIDADES DE CIÊNCIAS

let acertosCiencias = 0;
let ciencias1Acertou = false;
let ciencias2Acertou = false;

function verificarCiencias1() {
    const resposta = document.querySelector('input[name="ciencias1"]:checked');
    const resultado = document.getElementById("resultado-ciencias1");

    if (!resposta) {
        resultado.textContent = "Escolha uma alternativa!";
        return;
    }

    if (resposta.value === "A") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!ciencias1Acertou) {
            acertosCiencias++;
            ciencias1Acertou = true;
        }
    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }

    atualizarPontuacaoCiencias();
}

function verificarCiencias2() {
    const resposta = document.querySelector('input[name="ciencias2"]:checked');
    const resultado = document.getElementById("resultado-ciencias2");

    if (!resposta) {
        resultado.textContent = "Escolha uma alternativa!";
        return;
    }

    if (resposta.value === "B") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!ciencias2Acertou) {
            acertosCiencias++;
            ciencias2Acertou = true;
        }
    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }

    atualizarPontuacaoCiencias();
}

function atualizarPontuacaoCiencias() {
    const pontuacao = document.getElementById("pontuacao-ciencias");

    if (pontuacao) {
        pontuacao.textContent =
            `Você acertou ${acertosCiencias} de 2 perguntas.`;
    }
}


// ATIVIDADES DE MATEMÁTICA
let acertosMatematica = 0;
let matematica1Acertou = false;
let matematica2Acertou = false;

function verificarMatematica1() {
    const resposta = document.querySelector('input[name="matematica1"]:checked');
    const resultado = document.getElementById("resultado-matematica1");

    if (!resposta) {
        resultado.textContent = "Escolha uma alternativa!";
        return;
    }

    if (resposta.value === "B") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!matematica1Acertou) {
            acertosMatematica++;
            matematica1Acertou = true;
        }
    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }

    atualizarPontuacaoMatematica();
}

function verificarMatematica2() {
    const resposta = document.querySelector('input[name="matematica2"]:checked');
    const resultado = document.getElementById("resultado-matematica2");

    if (!resposta) {
        resultado.textContent = "Escolha uma alternativa!";
        return;
    }

    if (resposta.value === "C") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";

        if (!matematica2Acertou) {
            acertosMatematica++;
            matematica2Acertou = true;
        }
    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente. 😊";
    }

    atualizarPontuacaoMatematica();
}

function atualizarPontuacaoMatematica() {
    const pontuacao = document.getElementById("pontuacao-matematica");

    if (pontuacao) {
        pontuacao.textContent =
            `Você acertou ${acertosMatematica} de 2 perguntas.`;
    }
}
// ASSISTENTE VIRTUAL ANA

document.addEventListener("DOMContentLoaded", function () {

    const botaoAna = document.getElementById("ana-botao");
    const chatAna = document.getElementById("ana-chat");
    const fecharAna = document.getElementById("ana-fechar");
    const mensagensAna = document.getElementById("ana-mensagens");
    const campoAna = document.getElementById("ana-pergunta");
    const enviarAna = document.getElementById("ana-enviar-botao");

    if (!botaoAna || !chatAna || !fecharAna ||
        !mensagensAna || !campoAna || !enviarAna) {
        return;
    }

    // Abrir e fechar a conversa
    botaoAna.addEventListener("click", function () {
        chatAna.style.display =
            chatAna.style.display === "none" ? "block" : "none";
    });

    fecharAna.addEventListener("click", function () {
        chatAna.style.display = "none";
    });

    // Mostrar mensagens
    function adicionarMensagem(remetente, texto) {
        const paragrafo = document.createElement("p");
        const nome = document.createElement("strong");

        nome.textContent = remetente + ": ";
        paragrafo.appendChild(nome);
        paragrafo.appendChild(document.createTextNode(texto));

        mensagensAna.appendChild(paragrafo);
        mensagensAna.scrollTop = mensagensAna.scrollHeight;
    }

    // Respostas da Ana
    function responderAna(pergunta) {
        const texto = pergunta.toLowerCase();

        let resposta = "Posso ajudar com Português, Matemática, Ciências ou atividades. Escolha uma opção ou escreva sua dúvida.";

        if (texto.includes("português")) {
            resposta = "Vamos estudar Português! Leia o texto da aula e depois responda às perguntas em Minhas atividades.";

        } else if (texto.includes("matemática")) {
            resposta = "Vamos estudar Matemática! Adição junta quantidades. Subtração retira uma quantidade. Exemplo: 5 + 3 = 8.";

        } else if (texto.includes("ciências")) {
            resposta = "Vamos estudar Ciências! Na aula de higiene das mãos, observe a animação e siga as etapas com atenção.";

        } else if (texto.includes("simulado") || texto.includes("atividade")) {
            resposta = "Para fazer o simulado, abra Minhas atividades, escolha uma matéria e responda às perguntas.";

        } else if (texto.includes("oi") || texto.includes("olá")) {
            resposta = "Olá! Que bom ter você aqui. Qual matéria deseja estudar hoje?";

        } else if (texto.includes("obrigad")) {
            resposta = "Por nada! Continue estudando. Estou aqui para ajudar! 💜";

        } else if (texto.includes("adição")) {
            resposta = "Adição é juntar quantidades. Por exemplo: 5 + 3 = 8.";

        } else if (texto.includes("subtração")) {
            resposta = "Subtração é retirar uma quantidade. Por exemplo: 10 - 4 = 6.";

        } else if (texto.includes("lavar") || texto.includes("mãos") || texto.includes("higiene")) {
            resposta = "Lavar as mãos com água e sabonete ajuda a remover sujeiras e microrganismos.";

        } else if (texto.includes("leitura")) {
            resposta = "A leitura ajuda a compreender textos, ampliar o vocabulário e desenvolver a escrita.";
        }

        adicionarMensagem("Você", pergunta);
        adicionarMensagem("Ana", resposta);
    }

    // Botões de matérias
    document.querySelectorAll("#ana-opcoes button").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const pergunta = botao.getAttribute("data-pergunta");
            responderAna(pergunta);
        });
    });

    // Enviar pergunta digitada
    function enviarPergunta() {
        const pergunta = campoAna.value.trim();

        if (pergunta !== "") {
            responderAna(pergunta);
            campoAna.value = "";
        }
    }

    enviarAna.addEventListener("click", enviarPergunta);

    campoAna.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            enviarPergunta();
        }
    });

});

   