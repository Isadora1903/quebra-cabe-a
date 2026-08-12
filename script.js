const tabuleiro = document.getElementById("tabuleiro");
const tempoElemento = document.getElementById("tempo");
const movimentosElemento = document.getElementById("movimentos");
const mensagem = document.getElementById("mensagem");
const botaoEmbaralhar = document.getElementById("embaralhar");

const tamanho = 4;

let pecas = [];
let pecaArrastada = null;

let movimentos = 0;
let segundos = 0;

let cronometro;

// Criar peças
function criarPecas() {

    pecas = [];

    for (let i = 0; i < tamanho * tamanho; i++) {

        pecas.push(i);

    }

}

// Criar tabuleiro
function criarTabuleiro() {

    tabuleiro.innerHTML = "";

    pecas.forEach((numero, posicao) => {

        const espaco = document.createElement("div");

        espaco.classList.add("espaco");

        espaco.dataset.posicao = posicao;

        const peca = document.createElement("div");

        peca.classList.add("peca");

        peca.draggable = true;

        peca.dataset.numero = numero;

        // Define a posição da imagem
        const linha = Math.floor(numero / tamanho);
        const coluna = numero % tamanho;

        peca.style.backgroundPosition = `
            ${coluna * 33.3333}%
            ${linha * 33.3333}%
        `;

        // Drag começa
        peca.addEventListener("dragstart", () => {

            pecaArrastada = peca;

            peca.classList.add("arrastando");

        });

        // Drag termina
        peca.addEventListener("dragend", () => {

            peca.classList.remove("arrastando");

            document.querySelectorAll(".espaco")
                .forEach(e => e.classList.remove("destaque"));

        });

        espaco.addEventListener("dragover", (evento) => {

            evento.preventDefault();

            espaco.classList.add("destaque");

        });

        espaco.addEventListener("dragleave", () => {

            espaco.classList.remove("destaque");

        });

        espaco.addEventListener("drop", (evento) => {

            evento.preventDefault();

            espaco.classList.remove("destaque");

            if (!pecaArrastada) {
                return;
            }

            const origem = pecaArrastada.parentElement;

            const destino = espaco;

            const pecaDestino = destino.querySelector(".peca");

            if (pecaDestino) {

                origem.appendChild(pecaDestino);

            }

            destino.appendChild(pecaArrastada);

            movimentos++;

            movimentosElemento.textContent = movimentos;

            verificarVitoria();

        });

        espaco.appendChild(peca);

        tabuleiro.appendChild(espaco);

    });

}

// Embaralhar
function embaralhar() {

    for (let i = pecas.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [pecas[i], pecas[j]] = [pecas[j], pecas[i]];

    }

    movimentos = 0;

    segundos = 0;

    movimentosElemento.textContent = "0";

    tempoElemento.textContent = "00:00";

    mensagem.textContent = "";

    iniciarCronometro();

    criarTabuleiro();

}

// Cronômetro
function iniciarCronometro() {

    clearInterval(cronometro);

    cronometro = setInterval(() => {

        segundos++;

        const minutos = Math.floor(segundos / 60);

        const segundosRestantes = segundos % 60;

        tempoElemento.textContent =
            String(minutos).padStart(2, "0") +
            ":" +
            String(segundosRestantes).padStart(2, "0");

    }, 1000);

}

// Verificar vitória
function verificarVitoria() {

    const espacos = document.querySelectorAll(".espaco");

    let venceu = true;

    espacos.forEach((espaco, index) => {

        const peca = espaco.querySelector(".peca");

        if (!peca) {
            venceu = false;
            return;
        }

        const numero = Number(peca.dataset.numero);

        if (numero !== index) {
            venceu = false;
        }

    });

    if (venceu) {

        clearInterval(cronometro);

        mensagem.textContent =
            `🎉 Parabéns! Você venceu em ${movimentos} movimentos!`;

    }

}

// Botão
botaoEmbaralhar.addEventListener("click", () => {

    embaralhar();

});

// Iniciar jogo
criarPecas();

embaralhar();