// Exercicio 1 - Decisão
// Dado que tenho o valor de uma compra, o metodo de pagamento e o frete a ser pago.
// Faça uma estrutura onde:

// Se o valor da compra for maior que 200 e o metodo de pagamento for dinheiro, o frete seja gratis
// Se o valor da compra for maior que 200 e o metodo de pagamento for cartão, o frete seja de 20 reais
// Se o valor da compra for menor ou igual a 200 e o metodo de pagamento for dinheiro, o frete seja de 30 reais
// Se o valor da compra for menor ou igual a 200 e o metodo de pagamento for cartão, o frete seja de 50 reais

// Imprima na tela o valor da compra, metodo de pagamento e o valor do frete.

const valor = 201
const pagamento = 'dinheiro'
let frete = 0

if (valor > 200 && pagamento == 'dinheiro') {
    console.log(`Valor da Compra: ${valor}`)
    console.log(`Método de Pagamento: ${pagamento} `)
    console.log(`Valor do Frete: ${frete}`)
} else if (valor > 200 && pagamento == 'cartão') {
    console.log(`Valor da Compra: ${valor}`)
    console.log(`Método de Pagamento: ${pagamento} `)
    console.log(`Valor do Frete: ${frete + 20}`)
} else if (valor <= 200 && pagamento == 'dinheiro') {
    console.log(`Valor da Compra: ${valor}`)
    console.log(`Método de Pagamento: ${pagamento} `)
    console.log(`Valor do Frete: ${frete + 30}`)
} else if (valor <= 200 && pagamento == 'cartão'){
    console.log(`Valor da Compra: ${valor}`)
    console.log(`Método de Pagamento: ${pagamento} `)
    console.log(`Valor do Frete: ${frete + 50}`)
}

console.log('==============================================')


// Exercicio 2 - Estrutura de repetição

// Percorrer uma lista de nomes, contendo os nomes:
// Eduardo, Maria, Fernando, Joao e Francisco
// Numero da execução, começando em 1
// Nome que está sendo executado
// Separadores

// Execução: 1
// Nome: Eduardo
// -------------------

const nomes = ['Eduardo', 'Maria', 'Fernando', 'João', 'Francisco']
let execucao = 0

nomes.forEach((nome, execucao) => {
    console.log ('Execução: ', execucao + 1)
    console.log ('Nome: ', nome)
    console.log ('-------------------')
})

console.log('==============================================')

// Exercicio 3 - Estrutura de repetição e decisãp

// Percorrer uma lista de cidades, contendo as cidades:
// Florianópolis, São Paulo, Recife, Salvador, Rio de Janeiro, Porto Alegre, Teresina
// Quando encontrar a cidade Salvador, pare a execução, e diga em que posição está

const cidades = ['Florianópolis', 'São Paulo', 'Recife', 'Salvador', 'Rio de Janeiro', 'Porto Alegre', 'Teresina']

cidades.forEach((cidade, indice) => {
    if (cidade == 'Salvador') {
        console.log('Salvador está na posição: ', indice + 1)
    }
})

console.log('==============================================')

// Exercicio 4 - Funções
// Criar uma função
// Que soma 2 numeros e retorna esses numeros somados
// Deve ser enviado por parametros os 2 numeros da conta

function soma(num1, num2) {
    let soma = num1 + num2
    return soma
}

console.log('Soma = ', soma(10, 11))