let listaChamados = document.querySelector("#listaChamados");
let chamadosArr = [];

const API_URL = "URL DISPONIBILIZADA"

buscarChamados();

async function renderizarChamados(array){
    
    listaChamados.innerHTML = "";

    array.forEach(function(chamado){
        let {id, titulo, descricao, categoria, prioridade, status} = chamado;
        let conteudo = `<tr>
                        <td class="ps-4">
                            <span class="chamado-titulo">${titulo}</span>
                            <span class="chamado-descricao">${descricao}</span>
                        </td>

                        <td>
                            <span class="chamado-categoria">${categoria}</span>
                        </td>

                        <td>
                            <span class="chamado-prioridade">${prioridade}</span>
                        </td>

                        <td>
                            <span class="chamado-status">${status}</span>
                        </td>

                        <td class="pe-4">
                            <div class="acoes">
                                <a
                                    class="btn-editar"
                                    href="editar.html?id=${id}">
                                    Editar
                                </a>

                                <button
                                    class="btn-excluir"
                                    type="button"
                                    onclick="excluirChamado(${id})">
                                    Excluir
                                </button>
                            </div>
                        </td>
                    </tr>
                    `

        let listaVazia = document.querySelector("#listaVazia");

        if (array.length === 0) {
            listaVazia.innerHTML = "Nenhum chamado encontrado.";
            listaVazia.style.display = "block";
        } else {
            listaVazia.style.display = "none";
        }

        listaChamados.innerHTML += conteudo;
    });

    
}

async function buscarChamados(){
    let resposta = await fetch(API_URL, {
        method: "GET",
        headers: {
            "Authorization": "Bearer + TOKEN"
        }
    });

    let corpo = await resposta.json();
    
    chamadosArr = corpo.dados;

    renderizarChamados(chamadosArr);
    atualizarContadores(chamadosArr);
}

async function excluirChamado(id){
    let confirmacao = confirm("Deseja realmente excluir esse chamado?")
    if (!confirmacao) return;

    let resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer + TOKEN"
        }
    });

    if (resposta.ok){
        await buscarChamados();
    }else{
        let corpo = await resposta.json();
        alert(corpo.erro.mensagem);
    }
}

async function atualizarContadores(array){
    document.querySelector("#totalChamados").innerHTML = array.length;
    
    let totalAndamento = array.filter(function(item){
        return item.status?.toLocaleLowerCase() === "em_andamento";

    }).length;

    document.querySelector("#totalAndamento").innerHTML = totalAndamento;
    
    let totalConcluidos = array.filter(function(item){
        return item.status?.toLocaleLowerCase() === "concluido";

    }).length;

    document.querySelector("#totalConcluidos").innerHTML = totalConcluidos;
}

function filtrarChamados() {

    let titulo = document.querySelector("#pesquisaTitulo").value.toLocaleLowerCase();

    let status = document.querySelector("#filtroStatus").value;

    let prioridade = document.querySelector("#filtroPrioridade").value;

    let chamadosFiltrados = chamadosArr.filter(function(item) {

        let filtroTitulo = item.titulo.toLocaleLowerCase().includes(titulo);

        let filtroStatus = status === "" || item.status === status;

        let filtroPrioridade = prioridade === "" || item.prioridade === prioridade;

        return filtroTitulo && filtroStatus && filtroPrioridade;

    });

    renderizarChamados(chamadosFiltrados);
    atualizarContadores(chamadosFiltrados);
}