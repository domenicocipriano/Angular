export class Messaggio {
    public idmessaggio:number; //identificativo messaggio
    public idtreno:number;
    public idutente:number;
    public testo:string;

    constructor(idmessaggio:number,idtreno:number,idutente:number,testo:string){
        this.idmessaggio=idmessaggio;
        this.idtreno=idtreno;
        this.idutente=idutente;
        this.testo=testo;
    }



}