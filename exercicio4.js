function calcular() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let op = document.getElementById("operacao").value;

    let resultado = 0;

    if (op === "soma") {
        resultado = num1 + num2;
    }

    if (op === "subtracao") {
        resultado = num1 - num2;
    }

    if (op === "multiplicacao") {
        resultado = num1 * num2;
    }

    if (op === "divisao") {
        resultado = num1 / num2;
    }

    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}