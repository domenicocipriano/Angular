let nome:string = "Davide"; //dichiarazione di una variabile di tipo stringa
let cognome:string = "Cipriano";  //dichiarazione di una variabile di tipo stringa
let eta:number = 30; //dichiarazione di una variabile di tipo numero
let nomi:string[] = ["Davide", "Marco", "Luca"]; // Array di stringhe
let numeri:number[] = [10, 20, 30]; // Array di numeri


function saluta(n:string, c:string){
    return `Ciao ${n} ${c}, benvenuto nel corso di TypeScript!`;
}


console.log(saluta(nome, cognome));