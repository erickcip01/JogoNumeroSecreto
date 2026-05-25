// Função com parâmetro para manipular o conteúdo do documento HTML:
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

// Chamando a função exibirTextoNaTela:
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Chute um número entre 1 a 10:');
}
exibirMensagemInicial();

// Lista de números já sorteados:
let listaNumerosAleatorios = [];

// Número aleatório limite
let numeroLimite = 10;

// Variável que recebe o retorno da função gerarNumeroAleatorio
let numeroSecreto = gerarNumeroAleatorio();

// Função com retorno de um número aleatório:
function gerarNumeroAleatorio() {
   let numeroAleatorio = parseInt(Math.random()* numeroLimite +1);

   // Verificando de alista está cheia:
   if(listaNumerosAleatorios.length == numeroLimite) {
        listaNumerosAleatorios = [];
   } 

    // Verificando se a lista já possui um caractere:
    if(listaNumerosAleatorios.includes(numeroAleatorio)) {
        // A função chamando ela novamemte:
        return gerarNumeroAleatorio();
    } else {
         // Adicionando ao final da lista um caractere ao final da lista:
         listaNumerosAleatorios.push(numeroAleatorio);
         return numeroAleatorio;
    }
}

// Mostrando a saída para o desenvolvedor:
console.log(`Número secreto ${numeroSecreto}`);
console.log(`Lista de numeros sorteados ${listaNumerosAleatorios}`);

// Variáveis que armazenam quantidade e o nome tentativa:
let tentativas = 0;
let nomeTentativa;

// Função de verificar o chute
function verificarChute() {
    // Somando as tentativas:
    tentativas++;
    // Pegando o valor do chute colocado pela pessoa usuário no site a partir do documento HTML:
    let chute = document.querySelector('input').value;
    // verificando se usuário acertou a resposta:
    if(chute == numeroSecreto){
        nomeTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; 
        exibirTextoNaTela('p', `Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${nomeTentativa}!`);
        // manipulando a tag HTML pelo id:
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
         if (chute > numeroSecreto) {
            exibirTextoNaTela('p', `O número secreto é menor do que ${chute}!`);
        } else {
            exibirTextoNaTela('p', `O número secreto é maior do que ${chute}!`);
        }
        limparChute();
    }
} 

function limparChute() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparChute();
    tentativas = 0;
    exibirMensagemInicial();
    // Reabilitando o 'disabled' da tag HTMl button novo jogo:
    document.getElementById('reiniciar').setAttribute('disabled', true);
    // Mostrando a saída para o desenvolvedor:
    console.log(`Número secreto ${numeroSecreto}`);
    console.log(`Lista de numeros sorteados ${listaNumerosAleatorios}`);
}