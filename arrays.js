// Lista de dados (string, number, boolean)

const nomes = ["Bruno", 'Michele', 'Lucy']

nomes.push("Martina") // adiciona no final
nomes.unshift("Mãe") // adiciona no início

console.log(nomes)

nomes.shift() // remove do início
nomes.pop() // remove do final

console.log(nomes)

console.log('Tamanho do array: ', nomes.length)
console.log('Nome da posição 1: ', nomes[0])
console.log('Nome da posição 2: ', nomes[1])
console.log('Último nome: ', nomes[nomes.length - 1])