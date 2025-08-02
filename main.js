let c1 = "", c2 = "", c3 = "";
let c4 = "", c5 = "", c6 = "";
let c7 = "", c8 = "", c9 = "";

let jogoAtivo = true;
let jogador = "♥";

const mensagem = document.querySelector("#mensagem");

function jogar (casa)
{
    if(jogoAtivo == false) return;

    // Seleciona a casa que foi pressionada
    const botao = document.getElementById("c" + casa);

    // Substituindo o espaço em branco pelo valor de variavel do jogador
    botao.textContent = jogador;

    // Verificar qual casa foi pressionada
    if (casa == 1) c1 = jogador;
    if (casa == 2) c2 = jogador;
    if (casa == 3) c3 = jogador;
    if (casa == 4) c4 = jogador;
    if (casa == 5) c5 = jogador;
    if (casa == 6) c6 = jogador;
    if (casa == 7) c7 = jogador;
    if (casa == 8) c8 = jogador;
    if (casa == 9) c9 = jogador;

    verificar_vitoria()
    trocar_jogador()
}

function trocar_jogador()
{
    if(jogoAtivo == false) return;

    // blablabla
    if (jogador == "♥") jogador = "♥"
    else if(jogador == "♥") jogador = "♥"
}

function verificar_vitoria()
{
    if(c1 == jogador && c2 == jogador && c3 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c4 == jogador && c5 == jogador && c6 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c7 == jogador && c8 == jogador && c9 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c1 == jogador && c4 == jogador && c7 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c2 == jogador && c5 == jogador && c8 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c3 == jogador && c6 == jogador && c9 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c1 == jogador && c5 == jogador && c9 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
    else if(c3 == jogador && c5 == jogador && c7 == jogador)
    {
        mensagem.textContent = "Você Venceu o meu Coração, eu te amo!!!";
        jogoAtivo = false;
    }
}