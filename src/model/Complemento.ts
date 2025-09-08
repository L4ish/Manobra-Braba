import { Categoria } from './Categoria'

export class Complemento extends Categoria {

    private _marca: string
    private _valor: number
    

    constructor(categoria: string, tipo: number, marca: string, valor: number) {
        super(categoria, tipo)
        this._marca = marca
        this._valor = valor
    }

    public get marca() {
        return this._marca
    }

    public set marca(marca: string) {
        this._marca = marca
    }

    public get valor() {
        return this._valor
    }

    public set valor(valor: number) {
        this._valor = valor
    }

     public visualizar(): void {
        super.visualizar()
        console.log('Marca: ' + this._marca)
        console.log('Valor da peça (R$): ' + this._valor.toFixed(2))
     }

}
