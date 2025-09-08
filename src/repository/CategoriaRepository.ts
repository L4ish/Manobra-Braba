import { Categoria } from '../model/Categoria'

export interface CategoriaRepository {
    procurarPorTipo (numero: number): void
    listarProdutos(): void
    cadastrar(categoria: Categoria): void
    atualizar(categoria: Categoria): void
    deletar(numero: number): void 
}