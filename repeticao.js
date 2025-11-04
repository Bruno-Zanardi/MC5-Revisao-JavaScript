// Bloco repetido até atender condição

// por tamanho do array

const cidades = ['Rio', 'BH', 'SP', 'POA', 'Floripa']

cidades.forEach((cidade, indice) => {
    console.log('Cidade: ', cidade, ', na posição: ', indice + 1)
})
console.log('--------------------------------------------------')

// por quantidade

for(let i = 0; i < 7; i++){
    console.log('For: ', cidades[i])
}
console.log('--------------------------------------------------')

// até condição ser atendida

while (cidades.length > 0){
    console.log('Tamanho: ', cidades.length)
    cidades.pop()
}