let novoTexto = prompt("Digite um novo texto para o parágrafo:");

if (novoTexto !== null && novoTexto !== "") {
    document.getElementById("paragrafo").innerText = novoTexto;
}
 else {
    alert("Você não digitou nada");
 }