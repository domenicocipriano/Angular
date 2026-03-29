var nome = "Davide";
var cognome = "Cipriano";
function saluta(n, c) {
    return "Ciao ".concat(n, " ").concat(c, ", benvenuto nel corso di TypeScript!");
}
console.log(saluta(nome, cognome));
