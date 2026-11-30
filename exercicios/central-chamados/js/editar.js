const API_URL = "URL DISPONIBILIZADA"

let id = new URLSearchParams(window.location.search).get("id");

carregarChamados();

async function carregarChamados(){

    let resposta = await fetch(`${API_URL}/${id}`, {
        headers: {
            "Authorization": "Bearer + TOKEN"
        }
    });

    let corpo = await resposta.json();

    if(!resposta.ok){
        alert(corpo.erro.mensagem);
        return;
    }

    let chamados = corpo.dados;

    document.querySelector("#titulo").value = chamados.titulo ;
    document.querySelector("#descricao").value = chamados.descricao ;
    document.querySelector("#categoria").value = chamados.categoria ;
    document.querySelector("#prioridade").value = chamados.prioridade ;
    document.querySelector("#status").value = chamados.status ;
}

async function salvarAlteracoes(){

    if (!document.querySelector("#formEditarChamado").reportValidity()) {
    return;
    }

    let chamado = {
        titulo: document.querySelector("#titulo").value,
        descricao: document.querySelector("#descricao").value,  
        categoria: document.querySelector("#categoria").value,
        prioridade: document.querySelector("#prioridade").value,
        status: document.querySelector("#status").value
    };

    let resposta = await fetch (`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer + TOKEN",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(chamado)
    });

    if(resposta.ok){
        alert("Chamado alterado com sucesso!");
        window.location.href = "index.html";
    }else{
        let corpo = await resposta.json();
        alert(corpo.erro.mensagem);
    }
}