export abstract class Categoria {

    //Atributo
    private _categoria: string
    private _tipo: number

    //Construtor
    constructor (categoria: string, tipo: number) {
        this._categoria = categoria 
        this._tipo = tipo
    }

    // Métodos Getter e Setter
    public get categoria() {
        return this._categoria
    }

    public set categoria(categoria: string) {
        this._categoria = categoria
    }

    public get tipo() {
        return this._tipo
    }

    public set tipo(tipo: number) {
        this._tipo = tipo
    }

    public visualizar(): void {
        let tipo: string

        switch (this._tipo) {
            case 1:
                tipo = 'Peças Nacionais'
                break
            case 2:
                tipo = 'Peças importadas'
                break
            }

         console.log('\n====================================')
         console.log('Dados da compra:')
         console.log('======================================')
         console.log('Nome da peça: ', this._categoria)
         console.log('Tipo da peça: ', this._tipo)
    }
}


