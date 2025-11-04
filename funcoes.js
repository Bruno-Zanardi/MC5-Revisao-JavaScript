// Bloco de código que precisa ser chamado para ser executado
// Pode ou não receber parâmetros e retornar dados

function soma(num1, num2){
    console.log(num1 + num2)
}

soma(100, 50)

console.log('-------------------------------------')


function calculaMedia(nome, nota1, nota2, nota3){
    let media = (nota1 + nota2 + nota3)/3
    media = `Nome: ${nome}, Média: ${media}.`
    return media
}

console.log(calculaMedia("Bruno", 10, 9, 8))

console.log('-------------------------------------')


