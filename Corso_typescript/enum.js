var Stagione;
(function (Stagione) {
    Stagione[Stagione["Inverno"] = 0] = "Inverno";
    Stagione[Stagione["Primavera"] = 1] = "Primavera";
    Stagione[Stagione["Estate"] = 2] = "Estate";
    Stagione[Stagione["Autunno"] = 3] = "Autunno";
})(Stagione || (Stagione = {}));
function riceviStagione(s) {
    if (s === Stagione.Inverno) {
        console.log("Siamo in inverno");
    }
    else if (s === Stagione.Primavera) {
        console.log("Siamo in primavera");
    }
}
riceviStagione(Stagione.Primavera);
