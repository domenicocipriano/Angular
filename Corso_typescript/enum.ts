enum Stagione {
    Inverno,
    Primavera,
    Estate,
    Autunno
}


function riceviStagione(s: Stagione) {
    if(s === Stagione.Inverno) {
        console.log("Siamo in inverno");
    }else if(s === Stagione.Primavera) {
        console.log("Siamo in primavera");
    }
}
function saluta() {
    console.log("Ciao a tutti");
}

riceviStagione(Stagione.Primavera);