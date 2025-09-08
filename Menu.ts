import { Complemento } from './src/model/Complemento'
import recebe = require('readline-sync')
import { colors } from './src/util/Colors'
import { CategoriaController } from './src/controller/CategoriaController'


export function main() {

    //Instância da controller
    let categoria: CategoriaController = new CategoriaController()

    let escolha: number


    while (true) {
         console.log(colors.fg.bluestrong + //aplicando cor ao menu
            `
        =====================================================                                                    
                            Manobra Braba
                                                                                            
        =====================================================

                    1 - Cadastrar Produtos                         
                    2 - Listar todos os produtos               
                    3 - Buscar produto por categoria              
                    4 - Atualizar Dados do produto             
                    5 - Apagar produto                        
                    6 - Sair                                

        =====================================================  
        `                                                     
        + colors.reset) // retira a cor

        console.log('Digite a opção desejada: ')
        escolha = recebe.questionInt('')

        
        if (escolha === 6) { //finaliza o loop
            console.log(colors.fg.yellowstrong + '\nManobra Braba - as quedas te fazem evoluir!')
            sobre()
            process.exit(0)
        }

        switch (escolha) {
            case 1:
                console.log(colors.fg.yellowstrong + '\nCadastrar produtos\n' + colors.reset)
                keyPress()
                break
            case 2:
                console.log(colors.fg.yellowstrong + '\nListar todos os produtos\n' + colors.reset)

                categoria.listarProdutos()

                keyPress()
                break
            case 3:
                console.log(colors.fg.yellowstrong + '\nBuscar produtos por tipo\n' + colors.reset)
                keyPress()
                break
            case 4:
                console.log(colors.fg.yellowstrong + '\nAtualizar dados de produtos\n' + colors.reset)
                keyPress()
                break
            case 5:
                console.log(colors.fg.yellowstrong + '\nApagar produto(s)\n' + colors.reset)
                keyPress()
                break
            default:
                console.log(colors.fg.yellowstrong + '\nOpção inválida!\n' + colors.reset)
                keyPress()
                break
        }

        

    }




}

export function sobre(): void {
    console.log('=====================================================')
    console.log('Projeto Desenvolvido por - Laish Rodrigues')
    console.log('Generation Brasil - laishr@genstudents.org')
    console.log('Portfolio - github.com/L4ish/Manobra-Braba.git')
    console.log('=====================================================')
}

function keyPress(): void {
    console.log(colors.reset)
    console.log('\nPressione entrer para continuar...')
    recebe.prompt()
}

main () 