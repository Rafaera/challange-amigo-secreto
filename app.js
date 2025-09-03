//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.


let amigos = []

function adicionarAmigo() {
    let nome = document.getElementById("amigo").value.trim();
    if (nome === "") {
        alert("Por favor, insira um nome.");
    } else {
        amigos.push(nome);
        atualizarLista();
        limparCampo();
    }
}

function limparCampo() {
    let nome = document.getElementById("amigo");
    nome.value = "";
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Não há amigos para sortear!");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    let elementoResultado = document.getElementById("resultado");
    elementoResultado.innerHTML = "<li>O amigo secreto sorteado é: " + amigoSorteado + "</li>";
}