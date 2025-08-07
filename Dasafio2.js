//Verifique se um número digitado pelo usuário é positivo ou negativo. 
// Mostre um alerta informando.

//Exibe uma mensagem, lê um número fornecido pelo usunário e salva numa variável. 
let numPosOuNeg = prompt ('Digite um número');

numPosOuNeg = Number(numPosOuNeg);

//Verifica se o número é positivo, negativo ou zero e fornece uma mensagem ratificando.
if (numPosOuNeg > 0) {
    alert ("O número é positivo.");
} else if (numPosOuNeg < 0) {
    alert ("O número é negativo.");
} else {
    alert ("O número é Zero!")
}