// Condições e Fluxos

// Quando uma condição é atendida, acontece algo
// Senão, acontece outra coisa
// if - else
// É igual? => ==
// É diferente? => !=
// >= , <=
// Compara Strings e Numbers
// && para juntar condições (E)
// || para OU

let idade = 18

if (idade >= 18) { // a resposta é sempre Boolean
    console.log('É maior!')
    // return => caso tivessem outros IFs e eu quisesse sair deles
} else {
    console.log('Não é maior.')
}


// if ternário

idade >= 18 ? console.log('GG') : console.log('FAIL')


// switch

const opcao = 3

switch (opcao) {
    case 1:
        console.log('Opção 1')
        break
    case 2:
        console.log('Opção 2')
        break
    default:
        console.log('Nenhuma opção')
        break
}