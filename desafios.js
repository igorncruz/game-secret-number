// Desafios

//     Criar uma função que exibe "Olá, mundo!" no console.
function helloWorld () {
    console.log("Olá, mundo!");
}
//     Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
function hellWorld (nome) {
    console.log(`Olá, ${nome}`);
}
//     Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function doubleNumber (a) {
    return a * 2;
}
//     Criar uma função que recebe três números como parâmetros e retorna a média deles.
function averageNumbers (a, b, c) {
    return (a + b + c) / 3;
}
//     Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function biggerNumber (a, b) {
    if (a > b) {
        return a;
    } else {
        if (a < b) {
            return b;
        } else {
            return a = b;
        }
    }
}
// Ou
function biggerNumber (a, b) {
    return a > b ? a : b;
}
//     Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function multiplicationNumber (a) {
    return a * a;
}

//Desafios

//Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.
let altura = 1.80;
let peso = 100;
function indiceMassaCorporal(altura, peso){
    let imc = peso / altura * altura;
    return imc;
}
//Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
let fat=1;
let num = 5;
function fatorial(num){
    while (num >= 0){
        if (num == 1 || num == 0){
            return 1;
        } else {
            return fat * num;
            num--;
        }
    }
}
//Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.
let dolar = 4.80;
let real = 200;
function convertDolar(dolar, real){
    return dolar * real;
}
//Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.
let alt;
let largura;
function calculoRetangulo(alt, largura){
    let arear = alt * largura;
    let perr = 2 * (alt + largura);
    return `A área é ${arear} e o perímetro é ${perr} do retângulo.`;
}
//Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.
let raio;
let pi = 3.14;
function calculoCirculo(pi, raio){
    let areac = pi * raio * raio;
    let perc = 2 * pi * raio;
    return `A área é ${areac} e o perímetro é ${perc} do círculo.`;
}
//Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
let tabuada;
let number;
let cont = 0;
let tipo;
function tabuadaNumero(){
while(number >= 0){
    if (tipo == '+'){
        let soma;
        
        return soma;
    } else {
        if (tipo == '-'){
            
            return
        } else {
            if (tipo == '*'){
                
                return
            } else {
                if (tipo == '/'){
                    
                    return
                }
            }
        }
    }
}
}

// Desafios

//     Crie uma lista vazia, com o nome listaGenerica.
let listaGenerica = [];
//     Crie uma lista de linguagens de programação chamada linguagensDeProgramacao com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.
let linguagensDeProgramacao = ['JavaScript','C','C++', 'Kotlin' , 'Python'];
//     Adicione à lista linguagensDeProgramacao os seguintes elementos: 'Java', 'Ruby' e 'GoLang'.
linguagensDeProgramacao.push('Java' , 'Ruby' , 'GoLang');
//     Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.
let nomesConsole = ['Igor' , 'Fabiano' , 'Cruz'];
console.log(nomesConsole[0]);
//     Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.
console.log(nomesConsole[1]);
//     Crie uma lista com 3 nomes e exiba no console apenas o último elemento.
console.log(nomesConsole[2]);