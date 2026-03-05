let A = 20; 
let B = 5;
let operador = "*";
let result;

console.log("primeiro valor  =", A)
console.log("segundo valor =", B)
console.log("operador =", operador)

switch (operador) {
    case "+":
        result = A + B;
        console.log("Resultado:", result);
        break;

    case "-":
        result = A - B;
        console.log("Resultado:", result);
        break;

    case "*": 
        result = A * B; 
        console.log("Resultado:", result);
        break;

    case "/":
        if (b !== 0) {
            result = A / B;
            console.log("Resultado:", result);
        } else {
            console.log("Erro: divisão por zero não existe!");
        }
        break;

    
    default:
        console.log("Opçao de operador inválida");
}