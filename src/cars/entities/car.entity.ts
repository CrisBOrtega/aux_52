export class Car {

     constructor(
            private _id: number,
            private _model: string,
            private _releaseDate: Date,
            private _placa: string,
            private _isActive: boolean
    ) {}

    //metodos accesores(getters):
    //permiten acceder a atributos
    //privados: 
    public get id():number{
        return this._id;
    }

    public get model():string{
        return this._model;
    }

    public get releaseDate(): Date{
        return this._releaseDate
    }

    public get placa(): string{
        return this._placa
    }






}
