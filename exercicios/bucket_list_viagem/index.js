/*
===========================================================
PROVA PRÁTICA DE JAVASCRIPT
Arquivo que deverá ser desenvolvido pelo aluno.
===========================================================

IMPORTANTE:
- Não altere os IDs existentes no index.html.
- As viagens deverão ser inseridas dentro de #listaViagens.
- Cada viagem deverá ser uma <tr> com a classe "viagem-item".
- Dentro da linha criada, utilize obrigatoriamente:

  .viagem-foto        -> célula que contém a imagem
  .viagem-pais        -> país/destino
  .viagem-data        -> data
  .viagem-descricao   -> descrição
  .viagem-status      -> "Já fui" ou "Quero ir"
  .btn-editar         -> botão de edição
  .btn-excluir        -> botão de exclusão

Isso permite que o sistema de correção automática identifique
o resultado gerado pelo seu programa.
*/

// Desenvolva sua solução abaixo.

let paisCampo = document.querySelector("#pais");
let fotoCampo = document.querySelector("#foto");
let dataCampo = document.querySelector("#dataViagem");
let descricaoCampo = document.querySelector("#descricao");
let checkBoxCampo = document.querySelector("#jaFui");
let listaViagens = document.querySelector("#listaViagens");
let btnSalvar = document.querySelector("#btnSalvar");
let mensagemErro = document.querySelector("#mensagemErro");
let listaVazia = document.querySelector("#listaVazia");
let contadorViagens = document.querySelector("#contadorViagens");
let linhaEmEdicao = null;

function salvarEditarViagens(){
  if(!linhaEmEdicao){
    cadastrarViagens();
  }else{
    editarViagens();
  }
}

function limparCampos(){
  paisCampo.value = "";
  paisCampo.focus();
  fotoCampo.value = "";
  dataCampo.value = "";
  descricaoCampo.value = "";
  checkBoxCampo.checked = false;
}

function cadastrarViagens(){
  let pais = paisCampo.value;
  let foto = fotoCampo.value;
  let data = dataCampo.value;
  let descricao = descricaoCampo.value;
  let checkBox = checkBoxCampo.checked ? "Já fui" : "Quero ir";
  let validacao = validarCampos(pais, foto, data, descricao);
  if(!validacao){
    return;
  }

  criarLinha(pais, foto, data, descricao, checkBox);
  atualizarContador();
  limparCampos();
}

function carregarDadosFormulario(linha){
  linhaEmEdicao = linha;
  let paisAtual = linha.querySelector(".viagem-pais").textContent;
  let fotoAtual = linha.querySelector(".viagem-foto img").src;
  let dataAtual = linha.querySelector(".viagem-data").textContent;
  let descricaoAtual = linha.querySelector(".viagem-descricao").textContent;
  let checkBoxAtual = linha.querySelector(".viagem-status").textContent;

  paisCampo.value = paisAtual;
  fotoCampo.value = fotoAtual;
  dataCampo.value = dataAtual;
  descricaoCampo.value = descricaoAtual;
  checkBoxCampo.checked = checkBoxAtual == "Já fui";

};

function criarLinha(pais, foto, data, descricao, checkBox){ 
  let linhaViagens = document.createElement("tr");
  linhaViagens.classList.add("viagem-item")
  linhaViagens.innerHTML = `<td class="viagem-foto">
                    <img src="${foto}" alt="${pais}" width="100">
                  </td>
                  <td class="viagem-pais">${pais}</td>
                  <td class="viagem-data">${data}</td>
                  <td class="viagem-descricao">${descricao}</td>
                  <td class="viagem-status">${checkBox}</td>
                  <td class="text-end">
                    <button type="button" class="btn btn-sm btn-outline-primary btn-editar">Editar</button>
                    <button type="button" class="btn btn-sm btn-outline-danger btn-excluir">Excluir</button>
                  </td>`

  let btnEditar = linhaViagens.querySelector(".btn-editar");
  let btnExcluir = linhaViagens.querySelector(".btn-excluir");

  btnEditar.addEventListener('click', function(){
    carregarDadosFormulario(linhaViagens);
  });

  btnExcluir.addEventListener('click', function(){
    excluirViagem(linhaViagens);
  });
  
  listaViagens.appendChild(linhaViagens);
}

function editarLinha(pais, foto, data, descricao, checkBox){
  let paisEmEdicao = linhaEmEdicao.querySelector('.viagem-pais');
  let fotoEmEdicao = linhaEmEdicao.querySelector('.viagem-foto');
  let dataEmEdicao = linhaEmEdicao.querySelector('.viagem-data');
  let descricaoEmEdicao = linhaEmEdicao.querySelector('.viagem-descricao');
  let checkBoxEmEdicao = linhaEmEdicao.querySelector('.viagem-status');
  paisEmEdicao.textContent = pais;
  fotoEmEdicao.textContent = foto;
  dataEmEdicao.textContent = data;
  descricaoEmEdicao.textContent = descricao;
  checkBoxEmEdicao.textContent = checkBox;
  linhaEmEdicao = null;
}

function editarViagens(){
  let pais = paisCampo.value;
  let foto = fotoCampo.value;
  let data = dataCampo.value;
  let descricao = descricaoCampo.value;
  let checkBox = checkBoxCampo.checked ? "Já fui" : "Quero ir";
  let validacao = validarCampos(pais, foto, data, descricao);
  if(!validacao){
    return;
  }
  editarLinha(pais, foto, data, descricao, checkBox);
  limparCampos();
}

function excluirViagem(linha){
  linha.remove();
  atualizarContador();
}

function validarCampos(pais, foto, data, descricao){
  if (pais.trim() === ""){
    mensagemErro.classList.remove("d-none");
    paisCampo.focus();
    return;
  } else{
    mensagemErro.classList.add("d-none");
    
    if (foto.trim() === ""){
      mensagemErro.classList.remove("d-none");
      fotoCampo.focus();
      return;
    } else{
      mensagemErro.classList.add("d-none");

      if (data.trim() === ""){
        mensagemErro.classList.remove("d-none");
        dataCampo.focus();
        return;
      } else{
        mensagemErro.classList.add("d-none");

        if (descricao.trim() === ""){
        mensagemErro.classList.remove("d-none");
        descricaoCampo.focus();
        return;
      } else{
        mensagemErro.classList.add("d-none");
      }
      }
    }
  }
  return true;
}

function atualizarContador(){
  let totalViagens = document.querySelectorAll(".viagem-item").length;
  contadorViagens.textContent = totalViagens > 1 ? `${totalViagens} Viagens` : `${totalViagens} Viagem`;
  if(totalViagens != 0){
    listaVazia.classList.add("d-none");
  }else{
    listaVazia.classList.remove("d-none");
  }
}

btnSalvar.addEventListener('click', salvarEditarViagens);

