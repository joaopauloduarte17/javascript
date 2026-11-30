const API_URL = "URL DISPONIBILIZADA"

async function adicionarChamado(){

    if (!document.querySelector("#formAdicionarChamado").reportValidity()) {
    return;
    }

    let chamado = {
        titulo: document.querySelector("#titulo").value,
        descricao: document.querySelector("#descricao").value,  
        categoria: document.querySelector("#categoria").value,
        prioridade: document.querySelector("#prioridade").value
    };

    let resposta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Authorization": "Bearer + TOKEN",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(chamado)
    });

    if(resposta.ok){
        alert("Chamado cadastrado com sucesso!");
        window.location.href = "index.html";
    }else{
        let corpo = await resposta.json();
        alert(corpo.erro.mensagem);
    }

}