let listaNumerosSorteados = [];
let numeroLimite = 10;
let numSecreto = gerarNumeroAleatorio();
let tentativas = 1;

// Código com Variável (Mais extensível)
// let titulo = document.querySelector('h1');
// titulo.innerHTML = 'Jogo do número secreto';
// Código Direto (Conciso, mas menos flexível)
// document.querySelector('h1').innerHTML = 'Jogo do número secreto';

// let paragrafo = document.querySelector('p');
// paragrafo.innerHTML = 'Escolha o número entre 1 a 10.';
// document.querySelector('p').innerHTML = 'Escolha o número entre 1 a 10.'
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto , 'Brazilian Portuguese Female' , {rate:1.2})
    // document.querySelector(tag).innerHTML = texto;
}

function exibirNaTela(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha o número entre 1 a 10.');
}

exibirNaTela();

function verificarChute(){
    let chute = document.querySelector('input').value;
    // console.log(chute == numSecreto);
    if (chute == numSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto com ${tentativas} ${palavraTentativa}!`
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numSecreto) {
            exibirTextoNaTela('h1', 'Errou!');
            exibirTextoNaTela('p', 'O número secreto é menor!');
        } else {
            exibirTextoNaTela('h1', 'Errou!');
            exibirTextoNaTela('p', 'O número secreto é maior!');
        }
        tentativas++;
    }
}


function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumerosSorteados.length;
    if (quantidadeElementosLista == numeroLimite) {
        listaNumerosSorteados = [];
    }
    if (listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
            listaNumerosSorteados.push(numeroEscolhido);
            console.log(listaNumerosSorteados);
            return numeroEscolhido;
    }
}

function limpaCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numSecreto = gerarNumeroAleatorio();
    limpaCampo();
    tentativas = 1;
    exibirNaTela();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}