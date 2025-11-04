// Tipos:
// let - pode ter o valor alterado. Mais usado atualmente
// var - pode ter o valor alterado. Antigo
// const - NÃO pode ter o valor alterado
// Exemplo de declaração: const cidade = 'Porto alegre'

// Dados:
// null - variável sem qualquer valor
// undefined - variável não criada
// vazia - 0 ou ""
// valor - number, string e boolean

let nome = "Bruno"

nome = nome + " Zanardi"
//nome = `Meu nome é ${nome} Zanardi`

const idade = 44

console.log("Nome: " + nome + ", " + "Idade: " + idade)

console.log('----------------------------------------------------------')

// Operações Numércas

var numero1 = 30
var numero2 = 5

console.log('Soma: ', numero1 + numero2)
console.log('Subtraçãp: ', numero1 - numero2)
console.log('Multiplicação: ', numero1 * numero2)
console.log('Divisão: ', numero1 / numero2)

let maior_de_idade = true

console.log(maior_de_idade)