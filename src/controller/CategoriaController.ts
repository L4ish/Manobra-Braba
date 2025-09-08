import { Categoria } from '../model/Categoria';
import { CategoriaRepository } from '../repository/CategoriaRepository'
import { colors } from '../util/Colors';

export class CategoriaController implements CategoriaRepository {

    private listaCategoria: Array<Categoria> = new Array<Categoria>()
    numero: number = 0
    
    procurarPorTipo(numero: number): void {
        throw new Error('Method not implemented.');
    }
    listarProdutos(): void {
        for (let produtos of this.listaCategoria) {
            produtos.visualizar
        }
    }
    cadastrar(categoria: Categoria): void {
        this.listaCategoria.push(categoria)
        console.log(colors.fg.yellowstrong, '\n O produto')
    }
    atualizar(categoria: Categoria): void {
        throw new Error('Method not implemented.');
    }
    deletar(numero: number): void {
        throw new Error('Method not implemented.');
    }


    //Métodos auxiliares
    public gerarNumero(): number { //gerar número do produto
        return ++ this.numero
    }


}