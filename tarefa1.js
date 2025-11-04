// Exercício 1:
// Dada a lista de cidades:
const cidades = ['Rio', 'BH', 'SP', 'POA', 'Floripa']
// Imprimir primeira cidade
// Imprimir segunda cidade
// Adicione uma cidade ao início
// Imprima primeira cidade
// Adicione cidade ao final
// Imprima última cidade
// Obs.: sempre informe o que está sendo impresso

console.log(`Imprimir primeira cidade: ${cidades[0]}`)
console.log(`Imprimir segunda cidade: ${cidades[1]}`)
cidades.unshift('Canoas')
console.log(`Imprimir primeira cidade: ${cidades[0]}`)
cidades.push('Bal. Gaivota')
console.log(`Imprimir última cidade: ${cidades[(cidades.length - 1)]}`)
console.log('--------------------------------------------------')

// Exercício 2
// Em uma lista de nomes tenho
const nomes = ['Eduardo', 'Maria', 'José', 'Fernanda', 'Pedro']
// Percorra a lista de nomes imprimindo um a um

nomes.forEach((nome) => {
    console.log(nome)
})